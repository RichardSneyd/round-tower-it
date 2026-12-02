import {
  ArrowRight,
  Check,
  Crown,
  Medal,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageIntro } from '../components/PageIntro';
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
    features: ['Billed per incident', 'Hourly helpdesk support', 'Best-effort 24–48 hour response'],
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
    features: ['24/7 RMM monitoring and patching', 'Managed antivirus / EDR and DNS filtering', 'Next-business-day support'],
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
    features: ['Shared RMM and Microsoft 365 access', 'Tier 2/3 escalations and leave cover', 'Under 4-hour escalation response'],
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
    features: ['Unlimited remote support', 'Full Microsoft 365 administration', 'Under 2-hour response'],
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

export function ServicesPage() {
  usePageMeta(
    'Managed IT & Business IT Support in Waterford | Round Tower IT',
    'Managed IT services for small businesses in Waterford and East Cork. Get local IT support, Microsoft 365 administration, cybersecurity, backups, and helpdesk support.',
  );

  return (
    <>
      <PageIntro
        eyebrow="Local managed IT services · Ardmore, Co. Waterford"
        title="Business IT support for Waterford & East Cork."
        description="Choose the level of IT support that matches your team: from pay-as-you-go repairs to a complete outsourced IT department."
      />
      <section className="section services-detail">
        <div className="container tier-section">
          <div className="section-heading tier-heading">
            <span className="eyebrow">Choose the level of support that fits</span>
            <h2>Four clear ways to look after <em>your IT.</em></h2>
            <p>From occasional repairs to a fully managed IT department, compare the options and start at the level your business needs.</p>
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
                  Discuss {name} <ArrowRight size={15} />
                </Link>
              </article>
            ))}
          </div>
          <div className="tier-comparison">
            <div className="tier-comparison-heading">
              <div>
                <span className="eyebrow">Compare support tiers</span>
                <h2>What is included</h2>
              </div>
              <p>All prices exclude VAT unless agreed otherwise. Storage and specialist project work may be additional.</p>
            </div>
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
          </div>
        </div>
      </section>
    </>
  );
}
