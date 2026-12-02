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

$configPaths = ['/etc/roundtower-it/email.env', '/etc/roundtower-it/signup.env', __DIR__ . '/../.env'];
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

$input = json_decode(file_get_contents('php://input') ?: '{}', true);
if (!is_array($input)) {
    respond(400, ['success' => false, 'message' => 'Invalid request']);
}
if (trim((string) ($input['website'] ?? '')) !== '') {
    respond(200, ['success' => true, 'message' => 'Your enquiry has been received']);
}

$name = trim((string) ($input['name'] ?? ''));
$business = trim((string) ($input['business'] ?? ''));
$email = strtolower(trim((string) ($input['email'] ?? '')));
$phone = trim((string) ($input['phone'] ?? ''));
$town = trim((string) ($input['town'] ?? ''));
$timeline = trim((string) ($input['timeline'] ?? ''));
$services = is_array($input['services'] ?? null) ? array_values(array_filter(array_map('trim', $input['services']))) : [];
$details = trim((string) ($input['details'] ?? ''));
$consent = (bool) ($input['consent'] ?? false);

if ($name === '' || $business === '' || $email === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    respond(422, ['success' => false, 'message' => 'Name, business and a valid email address are required']);
}
if (!$consent) {
    respond(422, ['success' => false, 'message' => 'Please accept the consent before sending']);
}

$ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
$rateKey = preg_replace('/[^a-zA-Z0-9_.:-]/', '_', $ip);
$rateFile = sys_get_temp_dir() . '/roundtower-email-' . $rateKey;
$now = time();
$timestamps = [];
if (is_readable($rateFile)) {
    $timestamps = array_filter(
        array_map('intval', explode(',', (string) file_get_contents($rateFile))),
        static fn(int $timestamp): bool => $timestamp > $now - 3600
    );
}
if (count($timestamps) >= 5) {
    respond(429, ['success' => false, 'message' => 'Too many enquiries sent. Please try again later']);
}
$timestamps[] = $now;
file_put_contents($rateFile, implode(',', $timestamps), LOCK_EX);

$recipient = $config['EMAIL_TO'] ?? 'info@roundtowerit.ie';
$sender = $config['SMTP_FROM'] ?? 'website@roundtowerit.ie';
$subject = 'Website enquiry from ' . $business;
$body = implode("\n", [
    'Website enquiry',
    '',
    'Name: ' . $name,
    'Business: ' . $business,
    'Email: ' . $email,
    'Phone: ' . ($phone !== '' ? $phone : 'Not provided'),
    'Location: ' . ($town !== '' ? $town : 'Not provided'),
    'Interested in: ' . ($services !== [] ? implode(', ', $services) : 'General enquiry'),
    'Preferred timeline: ' . ($timeline !== '' ? $timeline : 'Not provided'),
    '',
    'Details:',
    $details !== '' ? $details : 'Not provided',
]);

function smtpRead($socket): string
{
    $response = '';
    while ($line = fgets($socket, 515)) {
        $response .= $line;
        if (isset($line[3]) && $line[3] === ' ') {
            break;
        }
    }
    return $response;
}

function smtpCommand($socket, string $command, array $accepted = [250]): void
{
    if ($command !== '') {
        fwrite($socket, $command . "\r\n");
    }
    $response = smtpRead($socket);
    $code = (int) substr($response, 0, 3);
    if (!in_array($code, $accepted, true)) {
        throw new RuntimeException('SMTP server rejected a command');
    }
}

function sendThroughSmtp(array $config, string $recipient, string $replyTo, string $sender, string $subject, string $body): void
{
    $host = $config['SMTP_HOST'] ?? '';
    $port = (int) ($config['SMTP_PORT'] ?? 587);
    $user = $config['SMTP_USER'] ?? '';
    $pass = $config['SMTP_PASS'] ?? '';
    if ($host === '') {
        throw new RuntimeException('SMTP is not configured');
    }

    $scheme = $port === 465 ? 'ssl' : 'tcp';
    $socket = @stream_socket_client($scheme . '://' . $host . ':' . $port, $errorNumber, $errorMessage, 20);
    if (!$socket) {
        throw new RuntimeException('Could not connect to the mail server');
    }
    stream_set_timeout($socket, 20);
    smtpRead($socket);
    smtpCommand($socket, 'EHLO roundtowerit.ie');
    if ($port !== 465) {
        smtpCommand($socket, 'STARTTLS', [220]);
        if (!stream_socket_enable_crypto($socket, true, STREAM_CRYPTO_METHOD_TLS_CLIENT)) {
            throw new RuntimeException('Could not enable SMTP TLS');
        }
    }
    smtpCommand($socket, 'EHLO roundtowerit.ie');

    if ($user !== '' && $pass !== '') {
        smtpCommand($socket, 'AUTH LOGIN', [334]);
        smtpCommand($socket, base64_encode($user), [334]);
        smtpCommand($socket, base64_encode($pass), [235]);
    }

    smtpCommand($socket, 'MAIL FROM:<' . $sender . '>', [250]);
    smtpCommand($socket, 'RCPT TO:<' . $recipient . '>', [250, 251]);
    smtpCommand($socket, 'DATA', [354]);

    $headers = [
        'From: Round Tower IT Website <' . $sender . '>',
        'To: <' . $recipient . '>',
        'Reply-To: <' . $replyTo . '>',
        'Subject: ' . $subject,
        'MIME-Version: 1.0',
        'Content-Type: text/plain; charset=UTF-8',
    ];
    fwrite($socket, implode("\r\n", $headers) . "\r\n\r\n" . str_replace("\n.", "\n..", $body) . "\r\n.\r\n");
    smtpRead($socket);
    smtpCommand($socket, 'QUIT', [221]);
    fclose($socket);
}

try {
    if (($config['SMTP_HOST'] ?? '') !== '') {
        sendThroughSmtp($config, $recipient, $email, $sender, $subject, $body);
    } else {
        $headers = [
            'From: ' . $sender,
            'Reply-To: ' . $email,
            'Content-Type: text/plain; charset=UTF-8',
        ];
        if (!mail($recipient, $subject, $body, implode("\r\n", $headers))) {
            throw new RuntimeException('Local mail delivery failed');
        }
    }
} catch (Throwable $error) {
    error_log('Round Tower IT website email failed: ' . $error->getMessage());
    respond(502, ['success' => false, 'message' => 'We could not send your enquiry. Please call or email us directly']);
}

respond(200, ['success' => true, 'message' => 'Your enquiry has been sent']);
