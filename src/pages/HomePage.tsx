import {
  ArrowRight,
  Check,
  Crown,
  LifeBuoy,
  MapPin,
  Medal,
  MessagesSquare,
  MousePointerClick,
  ShieldCheck,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { usePageMeta } from '../hooks/usePageMeta';

const supportPlans = [
  {
    tier: 'Tier 1',
    name: 'Pay-As-You-Go',
    rank: 'Bronze',
    price: '€85/hr remote',
    detail: 'On-site €110/hr · after hours €160/hr',
    tone: 'bronze',
    Icon: Medal,
  },
  {
    tier: 'Tier 2',
    name: 'Watchdog',
    rank: 'Silver',
    price: 'From €175/mo',
    detail: 'Up to 5 users · then €35/user',
    tone: 'silver',
    Icon: Medal,
  },
  {
    tier: 'Tier 3',
    name: 'Co-Managed IT',
    rank: 'Gold',
    price: '€50/user/mo',
    detail: 'Minimum €500/mo',
    tone: 'gold',
    Icon: Medal,
  },
  {
    tier: 'Tier 4',
    name: 'Total Care',
    rank: 'Platinum',
    price: 'From €375/mo',
    detail: 'Up to 5 users · then €75/user',
    tone: 'platinum',
    Icon: Crown,
  },
];

export function HomePage() {
  usePageMeta(
    'Managed IT Support in Waterford & East Cork | Round Tower IT',
    'Choose clear IT support tiers for your business in Waterford and East Cork, from pay-as-you-go repairs to fully managed IT.',
  );

  return (
    <>
      <section className="hero hero-support">
        <div className="hero-grid-pattern" />
        <div className="container hero-layout">
          <div className="hero-copy">
            <span className="eyebrow eyebrow-pill"><MapPin size={14} /> Ardmore-based · Waterford & East Cork</span>
            <h1>IT support that helps your business <em>keep moving.</em></h1>
            <p className="hero-lede">
              Local, dependable support for your people, devices and Microsoft 365.
              Choose the level that fits—from occasional repairs to a fully managed IT team.
            </p>
            <div className="hero-actions">
              <Link className="button button-primary" to="/services">Compare support plans <ArrowRight size={17} /></Link>
              <Link className="text-link" to="/contact?service=Managed%20IT%20%26%20MSP">Talk to a local IT partner</Link>
            </div>
            <div className="hero-proof">
              <span><Check size={15} /> Clear support tiers</span>
              <span><Check size={15} /> Local, personal service</span>
              <span><Check size={15} /> Support that can grow with you</span>
            </div>
          </div>
          <div className="plan-picker">
            <div className="plan-picker-heading">
              <span className="eyebrow">Four ways to work together</span>
              <h2>Choose your support level</h2>
            </div>
            <div className="plan-picker-list">
              {supportPlans.map(({ tier, name, rank, price, detail, tone, Icon }) => (
                <Link
                  className={`plan-picker-row plan-picker-${tone}`}
                  key={tier}
                  to={`/signup?plan=${encodeURIComponent(`${tier}: ${name}`)}`}
                >
                  <span className="plan-picker-icon"><Icon size={18} /></span>
                  <span className="plan-picker-name">
                    <span>{rank} · {tier}</span>
                    <strong>{name}</strong>
                  </span>
                  <span className="plan-picker-price">
                    <strong>{price}</strong>
                    <small>{detail}</small>
                  </span>
                  <ArrowRight className="plan-picker-arrow" size={17} />
                </Link>
              ))}
            </div>
            <Link className="plan-picker-compare" to="/services">
              Compare all inclusions and response times <ArrowRight size={15} />
            </Link>
            <small className="plan-picker-disclaimer">Prices exclude VAT. See full plan details for terms.</small>
          </div>
        </div>
      </section>

      <section className="section support-steps">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow"><ShieldCheck size={14} /> Straightforward from day one</span>
            <h2>Support that fits the way <em>your team works.</em></h2>
            <p>From choosing a plan to getting help, we’ll make each step clear.</p>
          </div>
          <div className="support-step-grid">
            <article>
              <div className="support-step-icon">
                <MousePointerClick size={20} aria-hidden="true" />
                <span>01</span>
              </div>
              <h3>Choose a tier</h3>
              <p>Compare the plans, or tell us what kind of help you need.</p>
            </article>
            <article>
              <div className="support-step-icon">
                <MessagesSquare size={20} aria-hidden="true" />
                <span>02</span>
              </div>
              <h3>Talk it through</h3>
              <p>We’ll review your setup, confirm the fit, and answer your questions.</p>
            </article>
            <article>
              <div className="support-step-icon">
                <LifeBuoy size={20} aria-hidden="true" />
                <span>03</span>
              </div>
              <h3>Get the right support</h3>
              <p>Know who to contact and what’s included from day one.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section local-section">
        <div className="container local-layout">
          <div>
            <span className="eyebrow">Small enough to know you</span>
            <h2>Nearby when it matters.<br /><em>Thoughtful all the time.</em></h2>
            <p>
              Work with a local IT partner who gets to know your systems and
              your people. Supporting businesses across Waterford and East Cork.
            </p>
            <Link className="button button-light" to="/coverage">Where we work <ArrowRight size={16} /></Link>
          </div>
          <div className="local-note">
            <span className="local-note-icon"><MapPin size={20} /></span>
            <span className="eyebrow">Your local technology partner</span>
            <strong>From Ardmore along the N25.</strong>
            <span>Youghal · Dungarvan · Cappoquin · Lismore · Midleton</span>
            <Link to="/coverage">Explore local coverage <ArrowRight size={15} /></Link>
          </div>
        </div>
      </section>

      <section className="other-services-band">
        <div className="container other-services-band-inner">
          <div>
            <span className="eyebrow">More than managed IT</span>
            <p>Need Wi-Fi or cabling, a website, custom software, or team training?</p>
          </div>
          <Link className="text-link" to="/services#other-services">
            Explore other services <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      <section className="closing-band">
        <div className="container closing-inner">
          <div><span className="eyebrow">Not sure where to start?</span><h2>Talk to a local IT partner about <em>what your business needs.</em></h2></div>
          <Link className="button button-light" to="/contact?service=Managed%20IT%20%26%20MSP">Start a conversation <ArrowRight size={16} /></Link>
        </div>
      </section>
    </>
  );
}
