<?php

declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');

$allowedOrigins = [
    'https://roundtowerit.ie',
    'https://www.roundtowerit.ie',
    'http://127.0.0.1:5173',
    'http://localhost:5173',
];

$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin !== '' && in_array($origin, $allowedOrigins, true)) {
    header('Access-Control-Allow-Origin: ' . $origin);
    header('Vary: Origin');
    header('Access-Control-Allow-Headers: Content-Type');
    header('Access-Control-Allow-Methods: POST, OPTIONS');
}

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

function respond(int $status, array $body): never
{
    http_response_code($status);
    echo json_encode($body);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    respond(405, ['success' => false, 'message' => 'Method not allowed']);
}

if ($origin === '' || !in_array($origin, $allowedOrigins, true)) {
    respond(403, ['success' => false, 'message' => 'Request origin not allowed']);
}

$configPaths = [
    '/etc/roundtower-it/signup.env',
    __DIR__ . '/../.env',
];

$config = [];
foreach ($configPaths as $path) {
    if (!is_readable($path)) {
        continue;
    }
    foreach (file($path, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES) as $line) {
        if (str_starts_with(ltrim($line), '#') || !str_contains($line, '=')) {
            continue;
        }
        [$key, $value] = explode('=', $line, 2);
        $config[trim($key)] = trim($value, " \t\n\r\0\x0B\"'");
    }
}

$apiUrl = rtrim($config['ITFLOW_API_URL'] ?? 'https://portal.roundtowerit.ie', '/');
$apiKey = $config['ITFLOW_API_KEY'] ?? $config['ITFLOW_KEY'] ?? '';

if ($apiKey === '') {
    respond(503, ['success' => false, 'message' => 'Signup service is not configured']);
}

$rawBody = file_get_contents('php://input');
$input = json_decode($rawBody ?: '{}', true);
if (!is_array($input)) {
    respond(400, ['success' => false, 'message' => 'Invalid JSON']);
}

if (trim((string) ($input['website'] ?? '')) !== '') {
    respond(200, ['success' => true, 'message' => 'Request received']);
}

$tier = trim((string) ($input['tier'] ?? ''));
$company = trim((string) ($input['company'] ?? ''));
$name = trim((string) ($input['name'] ?? ''));
$email = strtolower(trim((string) ($input['email'] ?? '')));
$phone = trim((string) ($input['phone'] ?? ''));
$locationName = trim((string) ($input['location_name'] ?? ''));
$locationAddress = trim((string) ($input['location_address'] ?? ''));
$locationCity = trim((string) ($input['location_city'] ?? ''));
$locationCounty = trim((string) ($input['location_county'] ?? ''));
$locationEircode = trim((string) ($input['location_eircode'] ?? ''));
$users = filter_var($input['users'] ?? null, FILTER_VALIDATE_INT, ['options' => ['min_range' => 1, 'max_range' => 10000]]);
$details = trim((string) ($input['details'] ?? ''));
$consent = (bool) ($input['consent'] ?? false);

$allowedTiers = ['Tier 1: Pay-As-You-Go', 'Tier 2: Watchdog', 'Tier 3: Co-Managed IT', 'Tier 4: Total Care'];
if (!in_array($tier, $allowedTiers, true)) {
    respond(422, ['success' => false, 'message' => 'Please select a valid support tier']);
}
if ($company === '' || $name === '' || $email === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    respond(422, ['success' => false, 'message' => 'Company, name and a valid email address are required']);
}
if ($users === false) {
    respond(422, ['success' => false, 'message' => 'Please enter a valid number of users or devices']);
}
if (
    strlen($locationName) > 100
    || strlen($locationAddress) > 255
    || strlen($locationCity) > 100
    || strlen($locationCounty) > 100
    || strlen($locationEircode) > 32
) {
    respond(422, ['success' => false, 'message' => 'Please shorten the primary location details']);
}
if (!$consent) {
    respond(422, ['success' => false, 'message' => 'Please accept the contact and processing consent']);
}

$ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
$rateKey = preg_replace('/[^a-zA-Z0-9_.:-]/', '_', $ip);
$rateFile = sys_get_temp_dir() . '/roundtower-signup-' . $rateKey;
$now = time();
$timestamps = [];
if (is_readable($rateFile)) {
    $timestamps = array_filter(
        array_map('intval', explode(',', (string) file_get_contents($rateFile))),
        static fn(int $timestamp): bool => $timestamp > $now - 3600
    );
}
if (count($timestamps) >= 5) {
    respond(429, ['success' => false, 'message' => 'Too many signup requests. Please try again later']);
}
$timestamps[] = $now;
file_put_contents($rateFile, implode(',', $timestamps), LOCK_EX);

function itflowRequest(string $apiUrl, string $apiKey, string $method, string $path, array $body = []): array
{
    $url = $apiUrl . $path;
    if ($method === 'GET' && $body !== []) {
        $url .= '?' . http_build_query($body);
    }

    $ch = curl_init($url);
    curl_setopt_array($ch, [
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_CUSTOMREQUEST => $method,
        CURLOPT_HTTPHEADER => [
            'X-API-Key: ' . $apiKey,
            'Accept: application/json',
            'Content-Type: application/json',
        ],
        CURLOPT_USERAGENT => 'Round Tower IT signup bridge',
        CURLOPT_TIMEOUT => 20,
    ]);

    if ($method === 'POST') {
        curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($body));
    }

    $response = curl_exec($ch);
    $status = (int) curl_getinfo($ch, CURLINFO_HTTP_CODE);
    $error = curl_error($ch);
    curl_close($ch);

    if ($error !== '' || $status >= 400) {
        error_log(sprintf(
            'ITFlow signup API request failed: %s %s (HTTP %d)%s',
            $method,
            $path,
            $status,
            $error !== '' ? ': ' . $error : ''
        ));
        return ['success' => false, 'http_status' => $status, 'message' => $error ?: 'ITFlow request failed'];
    }

    $decoded = json_decode((string) $response, true);
    return is_array($decoded) ? $decoded : ['success' => false, 'message' => 'ITFlow returned an invalid response'];
}

$existingClient = itflowRequest($apiUrl, $apiKey, 'GET', '/api/v1/clients/read.php', ['client_name' => $company]);
$clientId = null;

if (($existingClient['success'] ?? '') === 'True') {
    $clientId = intval($existingClient['data'][0]['client_id'] ?? 0);
}

if (!$clientId) {
    $clientResult = itflowRequest($apiUrl, $apiKey, 'POST', '/api/v1/clients/create.php', [
        'client_name' => $company,
        'client_type' => 'Business',
        'client_website' => '',
        'client_referral' => 'Website signup',
        'client_is_lead' => 1,
        'client_notes' => "Website signup\nTier: {$tier}\nUsers/devices: {$users}\nPhone: {$phone}\nDetails: {$details}",
    ]);

    if (($clientResult['success'] ?? '') !== 'True') {
        respond(502, ['success' => false, 'message' => 'Could not create the ITFlow lead']);
    }
    $clientId = intval($clientResult['data'][0]['insert_id'] ?? 0);
}

if (!$clientId) {
    respond(502, ['success' => false, 'message' => 'ITFlow did not return a client identifier']);
}

$locationId = 0;
$hasLocationDetails = $locationName !== ''
    || $locationAddress !== ''
    || $locationCity !== ''
    || $locationCounty !== ''
    || $locationEircode !== '';

if ($hasLocationDetails) {
    if ($locationName === '') {
        $locationName = 'Main location';
    }

    $existingLocations = itflowRequest($apiUrl, $apiKey, 'GET', '/api/v1/locations/read.php', ['client_id' => $clientId]);
    if (($existingLocations['success'] ?? '') !== 'True') {
        respond(502, ['success' => false, 'message' => 'Lead created, but existing locations could not be checked']);
    }

    $locationPayload = [
        'client_id' => $clientId,
        'location_name' => $locationName,
        'location_description' => '',
        'location_country' => 'Ireland',
        'location_address' => $locationAddress,
        'location_city' => $locationCity,
        'location_state' => $locationCounty,
        'location_zip' => $locationEircode,
        'location_primary' => 1,
    ];
    $existingLocation = null;
    foreach (($existingLocations['data'] ?? []) as $location) {
        if (
            is_array($location)
            && (string) ($location['location_name'] ?? '') === $locationName
            && (string) ($location['location_address'] ?? '') === $locationAddress
            && (string) ($location['location_city'] ?? '') === $locationCity
            && (string) ($location['location_state'] ?? '') === $locationCounty
            && (string) ($location['location_zip'] ?? '') === $locationEircode
        ) {
            $existingLocation = $location;
            break;
        }
    }

    if (is_array($existingLocation)) {
        $locationId = intval($existingLocation['location_id'] ?? 0);
        if ($locationId && intval($existingLocation['location_primary'] ?? 0) !== 1) {
            $locationPayload['location_id'] = $locationId;
            $locationResult = itflowRequest($apiUrl, $apiKey, 'POST', '/api/v1/locations/update.php', $locationPayload);
            if (($locationResult['success'] ?? '') !== 'True') {
                respond(502, ['success' => false, 'message' => 'Lead created, but the primary location could not be updated']);
            }
        }
    } else {
        $locationResult = itflowRequest($apiUrl, $apiKey, 'POST', '/api/v1/locations/create.php', $locationPayload);
        if (($locationResult['success'] ?? '') !== 'True') {
            respond(502, ['success' => false, 'message' => 'Lead created, but the primary location could not be created']);
        }
        $locationId = intval($locationResult['data'][0]['insert_id'] ?? 0);
    }

    if (!$locationId) {
        respond(502, ['success' => false, 'message' => 'ITFlow did not return a primary location identifier']);
    }
}

$existingContact = itflowRequest($apiUrl, $apiKey, 'GET', '/api/v1/contacts/read.php', ['contact_email' => $email]);
$contactId = 0;
$existingContactRow = $existingContact['data'][0] ?? null;
if (is_array($existingContactRow) && intval($existingContactRow['contact_client_id'] ?? 0) === $clientId) {
    $contactId = intval($existingContactRow['contact_id'] ?? 0);
}

$contactPayload = [
    'contact_name' => $name,
    'contact_email' => $email,
    'contact_phone' => $phone,
    'contact_primary' => 1,
    'contact_billing' => 1,
    'contact_technical' => 1,
    'client_id' => $clientId,
];
if ($locationId) {
    $contactPayload['contact_location_id'] = $locationId;
}

if (!$contactId) {
    $contactPayload['contact_notes'] = "Website signup\nTier: {$tier}\nUsers/devices: {$users}\nConsent accepted";
    $contactResult = itflowRequest($apiUrl, $apiKey, 'POST', '/api/v1/contacts/create.php', $contactPayload);

    if (($contactResult['success'] ?? '') !== 'True') {
        respond(502, ['success' => false, 'message' => 'Lead created, but the contact could not be created']);
    }
    $contactId = intval($contactResult['data'][0]['insert_id'] ?? 0);
} elseif (
    (string) ($existingContactRow['contact_name'] ?? '') !== $name
    || (string) ($existingContactRow['contact_phone'] ?? '') !== $phone
    || intval($existingContactRow['contact_primary'] ?? 0) !== 1
    || intval($existingContactRow['contact_billing'] ?? 0) !== 1
    || intval($existingContactRow['contact_technical'] ?? 0) !== 1
    || ($locationId && intval($existingContactRow['contact_location_id'] ?? 0) !== $locationId)
) {
    $contactPayload['contact_id'] = $contactId;
    $contactResult = itflowRequest($apiUrl, $apiKey, 'POST', '/api/v1/contacts/update.php', $contactPayload);
    if (($contactResult['success'] ?? '') !== 'True') {
        respond(502, ['success' => false, 'message' => 'Lead created, but the primary contact could not be updated']);
    }
}

respond(201, [
    'success' => true,
    'message' => 'Your signup request has been received',
    'client_id' => $clientId,
    'contact_id' => $contactId,
]);
