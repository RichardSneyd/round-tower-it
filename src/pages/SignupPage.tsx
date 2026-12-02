import { useState, type FormEvent } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { PageIntro } from '../components/PageIntro';
import { usePageMeta } from '../hooks/usePageMeta';

const plans = [
  'Tier 1: Pay-As-You-Go',
  'Tier 2: Watchdog',
  'Tier 3: Co-Managed IT',
  'Tier 4: Total Care',
] as const;

export function SignupPage() {
  const [searchParams] = useSearchParams();
  const initialPlan = searchParams.get('plan');
  const [plan, setPlan] = useState(
    plans.find((item) => item === initialPlan) ?? 'Tier 2: Watchdog',
  );
  const [company, setCompany] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [locationName, setLocationName] = useState('');
  const [locationAddress, setLocationAddress] = useState('');
  const [locationTown, setLocationTown] = useState('');
  const [locationCounty, setLocationCounty] = useState('');
  const [locationEircode, setLocationEircode] = useState('');
  const [users, setUsers] = useState('5');
  const [details, setDetails] = useState('');
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  usePageMeta(
    'Start managed IT support | Round Tower IT',
    'Choose a managed IT support tier and send your signup details to Round Tower IT.',
  );

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setError('');

    try {
      const response = await fetch('https://portal.roundtowerit.ie/api/signup.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          tier: plan,
          company,
          name,
          email,
          phone,
          location_name: locationName,
          location_address: locationAddress,
          location_city: locationTown,
          location_county: locationCounty,
          location_eircode: locationEircode,
          users: Number(users),
          details,
          consent,
          website,
        }),
      });
      const result = await response.json();
      if (!response.ok || !result.success) {
        throw new Error(result.message || 'We could not submit your request');
      }
      setSubmitted(true);
      await fetch('https://portal.roundtowerit.ie/api/email.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          business: company,
          email,
          phone,
          town: 'Website signup',
          services: [plan],
          timeline: `${users} users/devices`,
          details,
          website: '',
          consent: true,
        }),
      }).catch(() => undefined);
    } catch (caughtError) {
      setError(caughtError instanceof Error ? caughtError.message : 'We could not submit your request');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <PageIntro
        eyebrow="Start your IT support"
        title="Choose support and tell us about your business."
        description="Send your details securely. We’ll create a lead in our portal and get in touch to confirm fit, terms and onboarding."
      />
      <section className="section contact-section">
        <div className="container signup-layout">
          {submitted ? (
            <div className="enquiry-confirmation signup-confirmation" role="status">
              <span className="confirmation-icon"><CheckCircle2 size={26} /></span>
              <span className="eyebrow">Enquiry sent</span>
              <h2>Thank you for getting in touch.</h2>
              <p>We have received your details and will respond as soon as possible.</p>
              <button className="text-button" onClick={() => setSubmitted(false)} type="button">
                Send another enquiry
              </button>
            </div>
          ) : (
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-heading">
                <span className="eyebrow">Signup request</span>
                <h2>About your business</h2>
              </div>
              <div className="form-grid">
                <label className="form-field">
                  Support tier
                  <select value={plan} onChange={(event) => setPlan(event.target.value as typeof plan)}>
                    {plans.map((item) => <option key={item}>{item}</option>)}
                  </select>
                </label>
                <label className="form-field">
                  Users or devices
                  <input min="1" max="10000" onChange={(event) => setUsers(event.target.value)} required type="number" value={users} />
                </label>
                <label className="form-field">
                  Business / organisation <span aria-hidden="true">*</span>
                  <input autoComplete="organization" onChange={(event) => setCompany(event.target.value)} required value={company} />
                </label>
                <label className="form-field">
                  Your name <span aria-hidden="true">*</span>
                  <input autoComplete="name" onChange={(event) => setName(event.target.value)} required value={name} />
                </label>
                <label className="form-field">
                  Work email <span aria-hidden="true">*</span>
                  <input autoComplete="email" onChange={(event) => setEmail(event.target.value)} required type="email" value={email} />
                </label>
                <label className="form-field">
                  Phone number
                  <input autoComplete="tel" onChange={(event) => setPhone(event.target.value)} type="tel" value={phone} />
                </label>
              </div>
              <div className="form-heading signup-location-heading">
                <span className="eyebrow">Optional</span>
                <h2>Primary business location</h2>
              </div>
              <div className="form-grid">
                <label className="form-field">
                  Location name
                  <input maxLength={100} onChange={(event) => setLocationName(event.target.value)} placeholder="Main office" value={locationName} />
                </label>
                <label className="form-field">
                  Street address
                  <input autoComplete="street-address" maxLength={255} onChange={(event) => setLocationAddress(event.target.value)} value={locationAddress} />
                </label>
                <label className="form-field">
                  Town / city
                  <input autoComplete="address-level2" maxLength={100} onChange={(event) => setLocationTown(event.target.value)} value={locationTown} />
                </label>
                <label className="form-field">
                  County
                  <input autoComplete="address-level1" maxLength={100} onChange={(event) => setLocationCounty(event.target.value)} value={locationCounty} />
                </label>
                <label className="form-field">
                  Eircode
                  <input autoComplete="postal-code" maxLength={32} onChange={(event) => setLocationEircode(event.target.value)} value={locationEircode} />
                </label>
              </div>
              <label className="form-field signup-details">
                Anything we should know?
                <textarea onChange={(event) => setDetails(event.target.value)} placeholder="Current IT setup, urgent issues, internal IT, or preferred start date" rows={5} value={details} />
              </label>
              <label className="signup-honeypot" aria-hidden="true">
                Website
                <input autoComplete="off" onChange={(event) => setWebsite(event.target.value)} tabIndex={-1} value={website} />
              </label>
              <label className="signup-consent">
                <input checked={consent} onChange={(event) => setConsent(event.target.checked)} required type="checkbox" />
                <span>I consent to Round Tower IT storing these details and contacting me about this request.</span>
              </label>
              {error && <p className="signup-error" role="alert">{error}</p>}
              <button className="button button-primary form-submit" disabled={submitting} type="submit">
                {submitting ? 'Sending…' : 'Request this support tier'} <ArrowRight size={16} />
              </button>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
