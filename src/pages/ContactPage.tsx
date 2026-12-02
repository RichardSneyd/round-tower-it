import { useState, type FormEvent } from 'react';
import { ArrowRight, CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import { PageIntro } from '../components/PageIntro';
import { contactTowns, serviceAreas } from '../data/siteData';
import { usePageMeta } from '../hooks/usePageMeta';

interface Enquiry {
  name: string;
  business: string;
  email: string;
  phone: string;
  town: string;
  services: string[];
  timeline: string;
  details: string;
}

export function ContactPage() {
  const [searchParams] = useSearchParams();
  const preselectedService = searchParams.get('service');
  const preselectedTown = searchParams.get('town');
  const workshop = searchParams.get('workshop');
  const [enquiry, setEnquiry] = useState<Enquiry>(() => ({
    name: '',
    business: '',
    email: '',
    phone: '',
    town: contactTowns.find((town) => town === preselectedTown) ?? 'Ardmore',
    services: preselectedService ? [preselectedService] : [],
    timeline: 'Within 2–4 weeks',
    details: workshop ? `I'm interested in the "${workshop}" workshop.` : '',
  }));
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [consent, setConsent] = useState(false);
  usePageMeta(
    'Contact Round Tower IT | Waterford IT Support',
    'Contact Round Tower IT in Ardmore for managed IT support, business IT support, Microsoft 365, and cybersecurity in Waterford and East Cork.',
  );

  function update<K extends keyof Enquiry>(key: K, value: Enquiry[K]) {
    setEnquiry((current) => ({ ...current, [key]: value }));
  }

  function toggleService(service: string) {
    setEnquiry((current) => ({
      ...current,
      services: current.services.includes(service)
        ? current.services.filter((item) => item !== service)
        : [...current.services, service],
    }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!consent) {
      setSubmitError('Please accept the consent before sending.');
      return;
    }
    setSubmitting(true);
    setSubmitError('');

    try {
      const response = await fetch('https://portal.roundtowerit.ie/api/email.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...enquiry, website: '', consent }),
      });
      const result = await response.json();
      if (!response.ok || !result.success) {
        throw new Error(result.message || 'We could not send your enquiry');
      }
      setSubmitted(true);
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : 'We could not send your enquiry');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <PageIntro
        eyebrow="A real person, ready to help"
        title="Tell us what you need."
        description="Share a little about your business and what you have in mind. We’ll help you work out a sensible next step."
      />
      <section className="section contact-section">
        <div className="container contact-layout">
          <div>
            {submitted ? (
              <div className="enquiry-confirmation" role="status">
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
                <div className="form-heading"><span className="eyebrow">Send us a note</span><h2>What can we help with?</h2></div>
                <div className="form-grid">
                  <label className="form-field">Your name <span aria-hidden="true">*</span>
                    <input autoComplete="name" onChange={(event) => update('name', event.target.value)} required value={enquiry.name} />
                  </label>
                  <label className="form-field">Business / organisation <span aria-hidden="true">*</span>
                    <input autoComplete="organization" onChange={(event) => update('business', event.target.value)} required value={enquiry.business} />
                  </label>
                  <label className="form-field">Work email <span aria-hidden="true">*</span>
                    <input autoComplete="email" onChange={(event) => update('email', event.target.value)} required type="email" value={enquiry.email} />
                  </label>
                  <label className="form-field">Phone number
                    <input autoComplete="tel" onChange={(event) => update('phone', event.target.value)} type="tel" value={enquiry.phone} />
                  </label>
                  <label className="form-field">Your town
                    <select onChange={(event) => update('town', event.target.value)} value={enquiry.town}>
                      {contactTowns.map((town) => <option key={town}>{town}</option>)}
                    </select>
                  </label>
                  <label className="form-field">When are you looking?
                    <select onChange={(event) => update('timeline', event.target.value)} value={enquiry.timeline}>
                      {['As soon as possible', 'Within 2–4 weeks', 'Planning for later'].map((timeline) => <option key={timeline}>{timeline}</option>)}
                    </select>
                  </label>
                </div>
                <fieldset className="service-options">
                  <legend>What are you interested in?</legend>
                  <div className="service-option-list">
                    {serviceAreas.map((service) => (
                      <label className={enquiry.services.includes(service) ? 'service-option checked' : 'service-option'} key={service}>
                        <input checked={enquiry.services.includes(service)} onChange={() => toggleService(service)} type="checkbox" />
                        {service}
                      </label>
                    ))}
                  </div>
                </fieldset>
                <label className="form-field">A little more about it
                  <textarea onChange={(event) => update('details', event.target.value)} placeholder="What are you hoping to improve? Any useful details about your team or premises?" rows={5} value={enquiry.details} />
                </label>
                <label className="signup-consent">
                  <input checked={consent} onChange={(event) => setConsent(event.target.checked)} required type="checkbox" />
                  <span>I consent to Round Tower IT storing these details and contacting me about this enquiry.</span>
                </label>
                <p className="form-note">Your details are sent directly to Round Tower IT. We only use them to respond to this enquiry.</p>
                {submitError && <p className="signup-error" role="alert">{submitError}</p>}
                <button className="button button-primary form-submit" disabled={submitting} type="submit">
                  {submitting ? 'Sending…' : 'Send enquiry'} <ArrowRight size={16} />
                </button>
              </form>
            )}
          </div>
          <aside className="contact-aside">
            <div className="contact-direct">
              <span className="eyebrow">Get in touch directly</span>
              <h2>Prefer a quick chat?</h2>
              <p>Reach out directly and tell us what is going on.</p>
              <a href="tel:+353851620158"><Phone size={17} /> 085 162 0158</a>
              <a href="mailto:info@roundtowerit.ie"><Mail size={17} /> info@roundtowerit.ie</a>
              <Link to="/contact"><Phone size={17} /> Request a call back using the form</Link>
              <span><MapPin size={17} /> Ardmore, Co. Waterford · Serving West Waterford & East Cork</span>
            </div>
            <div className="survey-card">
              <h3>What happens next?</h3>
              <ol><li>Tell us what you’re looking for.</li><li>We’ll get back to you to understand the details.</li><li>If it makes sense, we’ll arrange a visit or outline the next steps.</li></ol>
            </div>
            <Link className="aside-link" to="/coverage">Check local coverage <ArrowRight size={15} /></Link>
          </aside>
        </div>
      </section>
    </>
  );
}
