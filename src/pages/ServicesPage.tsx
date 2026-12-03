import {
  ArrowRight,
  Check,
  ChevronDown,
  Crown,
  Medal,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageIntro } from '../components/PageIntro';
import { services } from '../data/siteData';
import { usePageMeta } from '../hooks/usePageMeta';

const supportTiers = [
  {
    name: 'Pay-As-You-Go',
    tier: 'Tier 1',
    rank: 'Bronze',
    rankIcon: Medal,
    subtitle: 'Break-Fix',
    price: '€85/hour',
    priceDetail: 'Remote · €110/hour on-site · €160/hour emergency · 1-hour minimum',
    bestFor: 'Occasional repairs for micro-businesses',
    features: ['Remote or on-site support', 'Emergency and out-of-hours available'],
  },
  {
    name: 'Watchdog',
    tier: 'Tier 2',
    rank: 'Silver',
    rankIcon: Medal,
    subtitle: 'Managed Monitoring',
    price: 'Starting from €175/month',
    priceDetail: 'Includes up to 5 users; €35/user thereafter',
    bestFor: 'Small teams that want proactive patching and alerts',
    features: ['24/7 monitoring and patching', 'Managed EDR and DNS filtering'],
  },
  {
    name: 'Co-Managed IT',
    tier: 'Tier 3',
    rank: 'Gold',
    rankIcon: Medal,
    subtitle: 'Internal IT Partner',
    price: '€50/user/month',
    priceDetail: 'Minimum €500/month · 10+ users',
    bestFor: 'Businesses with 1 internal IT generalist',
    features: ['Shared RMM and Microsoft 365 access', 'Tier 2/3 escalation and leave cover'],
  },
  {
    name: 'Total Care',
    tier: 'Tier 4',
    rank: 'Platinum',
    rankIcon: Crown,
    subtitle: 'Fully Managed',
    price: 'Starting from €375/month',
    priceDetail: 'Includes up to 5 users; €75/user thereafter',
    bestFor: 'SMEs outsourcing their entire IT department',
    features: ['Unlimited remote helpdesk', 'Full Microsoft 365 administration'],
  },
];

const tierComparison = [
  ['Monitoring & patching', 'None', '24/7 RMM, OS & third-party patching', 'Shared RMM, OS/app patching & scripting', '24/7 RMM, OS & third-party patching'],
  ['Cybersecurity', 'Billed per incident', 'Antivirus / EDR + DNS filtering', 'EDR, DNS filtering, email anti-phishing & MFA', 'EDR, DNS filtering, email anti-phishing & MFA'],
  ['Backups', 'None', 'Automated backup checks · storage extra', 'M365 & server backup monitoring · quarterly test restores', 'M365 & server backup monitoring · quarterly test restores'],
  ['Helpdesk', 'Hourly · best effort', 'Discounted at €65/hour', 'Tier 2/3 escalation + annual leave/sick cover', 'Unlimited remote support · on-site visits included'],
  ['Response SLA', 'Best effort · 24–48 hours', 'Next business day', 'Under 4 hours · critical under 1 hour', 'Under 2 hours · critical under 30 minutes'],
  ['Vendor & M365 admin', 'Hourly', 'Basic licence management', 'Shared M365 admin + project/network escalations', 'Full M365 admin · joiners/leavers · vendor liaison'],
];

const otherServices = services.filter(({ id }) => id !== 'msp');

export function ServicesPage() {
  usePageMeta(
    'Managed IT & Business IT Support in Waterford | Round Tower IT',
    'Managed IT services for small businesses in Waterford and East Cork. Get local IT support, Microsoft 365 administration, cybersecurity, backups, and helpdesk support.',
  );

  return (
    <div className="support-plans-page">
      <PageIntro
        eyebrow="Managed IT support plans · Ardmore, Co. Waterford"
        title="Choose a support tier for your business."
        description="Four clear plans—from occasional repairs to a fully managed IT department. Compare your options and request the tier that suits your team."
      />
      <section className="section services-detail">
        <div className="container tier-section" id="support-plans">
          <div className="section-heading tier-heading">
            <span className="eyebrow">Choose the level of support that fits</span>
            <h2>Four clear <em>support tiers.</em></h2>
            <p>From occasional repairs to fully managed IT, start at the level your business needs.</p>
          </div>
          <div className="tier-grid">
            {supportTiers.map(({ name, tier, rank, rankIcon: RankIcon, subtitle, price, priceDetail, bestFor, features }) => (
              <article className={`tier-card tier-card-${rank.toLowerCase()}`} key={name}>
                <div className="tier-card-top">
                  <span className="tier-icon" aria-label={`${rank} tier`} title={`${rank} tier`}>
                    <RankIcon size={24} strokeWidth={1.8} />
                  </span>
                  <span className="tier-label">{tier}<span>{subtitle}</span></span>
                </div>
                <h3>{name}</h3>
                <div className="tier-price">{price}</div>
                <p className="tier-price-detail">{priceDetail}</p>
                <p className="tier-best-fit"><span>Best for</span>{bestFor}</p>
                <ul className="tier-features">
                  {features.map((feature) => (
                    <li key={feature}><Check size={15} />{feature}</li>
                  ))}
                </ul>
                <Link
                  className="button button-primary tier-button"
                  to={`/signup?plan=${encodeURIComponent(`${tier}: ${name}`)}`}
                >
                  Request this tier <ArrowRight size={15} />
                </Link>
              </article>
            ))}
          </div>
          <details className="tier-comparison">
            <summary className="tier-comparison-heading">
              <div>
                <span className="eyebrow">Compare support tiers</span>
                <h2>Full feature comparison</h2>
              </div>
              <span className="tier-comparison-action">View details <ChevronDown size={17} /></span>
            </summary>
            <p className="tier-comparison-note">All prices exclude VAT unless agreed otherwise. Storage and specialist project work may be additional.</p>
            <div className="tier-table-wrap">
              <table className="tier-table">
                <thead>
                  <tr>
                    <th>Feature / Metric</th>
                    <th><span>Tier 1</span><Medal className="table-rank rank-bronze" size={21} aria-label="Bronze" /><b>Pay-As-You-Go</b></th>
                    <th><span>Tier 2</span><Medal className="table-rank rank-silver" size={21} aria-label="Silver" /><b>Watchdog</b></th>
                    <th><span>Tier 3</span><Medal className="table-rank rank-gold" size={21} aria-label="Gold" /><b>Co-Managed IT</b></th>
                    <th><span>Tier 4</span><Crown className="table-rank rank-platinum" size={21} aria-label="Platinum" /><b>Total Care</b></th>
                  </tr>
                </thead>
                <tbody>
                  {tierComparison.map((row) => (
                    <tr key={row[0]}>
                      {row.map((cell, index) => index === 0
                        ? <th scope="row" key={cell}>{cell}</th>
                        : <td key={`${row[0]}-${index}`}>{cell}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </details>
        </div>
      </section>

      <section className="section other-services-section" id="other-services">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">Additional expertise</span>
            <h2>Other services, <em>when you need them.</em></h2>
            <p>Managed IT is the core. You can also call on us for focused projects and practical help around your wider technology.</p>
          </div>
          <div className="other-service-grid">
            {otherServices.map(({ id, category, title, tagline, icon: Icon }) => (
              <article className="other-service-card" key={id}>
                <span className="icon-tile"><Icon size={20} /></span>
                <span className="other-service-category">{category}</span>
                <h3>{title}</h3>
                <p>{tagline}</p>
                <Link
                  className="card-link"
                  to={id === 'training' ? '/training' : `/contact?service=${encodeURIComponent(category)}`}
                >
                  {id === 'training' ? 'Explore training' : 'Discuss a project'} <ArrowRight size={15} />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
