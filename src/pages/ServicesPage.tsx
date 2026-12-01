import { useMemo, useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageIntro } from '../components/PageIntro';
import { services } from '../data/siteData';
import { usePageMeta } from '../hooks/usePageMeta';

const filters = ['All services', ...services.map((service) => service.category)];

export function ServicesPage() {
  const [activeFilter, setActiveFilter] = useState('All services');
  const visibleServices = useMemo(
    () => activeFilter === 'All services'
      ? services
      : services.filter((service) => service.category === activeFilter),
    [activeFilter],
  );
  usePageMeta(
    'Managed IT & Business IT Support in Waterford | Round Tower IT',
    'Managed IT services for small businesses in Waterford and East Cork. Get local IT support, Microsoft 365 administration, cybersecurity, backups, and helpdesk support.',
  );

  return (
    <>
      <PageIntro
        eyebrow="Local managed IT services · Ardmore, Co. Waterford"
        title="Business IT support for Waterford & East Cork."
        description="Get managed IT support, Microsoft 365 help, cybersecurity, and on-site IT services for your small business. Add network, website, or software support as needed."
      >
        <div className="filter-list" role="group" aria-label="Filter services">
          {filters.map((filter) => (
            <button
              aria-pressed={activeFilter === filter}
              className={activeFilter === filter ? 'filter-chip selected' : 'filter-chip'}
              key={filter}
              onClick={() => setActiveFilter(filter)}
              type="button"
            >
              {filter}
            </button>
          ))}
        </div>
      </PageIntro>
      <section className="section services-detail">
        <div className="container detail-list">
          {visibleServices.map(({ id, category, title, tagline, summary, deliverables, idealFor, icon: Icon }) => (
            <article className="detail-card" key={id}>
              <div className="detail-heading">
                <div className="detail-title">
                  <span className="icon-tile"><Icon size={23} /></span>
                  <div><span className="eyebrow">{category}</span><h2>{title}</h2><p>{tagline}</p></div>
                </div>
                <Link className="button button-primary" to={`/contact?service=${encodeURIComponent(category)}`}>
                  Ask us about this <ArrowRight size={15} />
                </Link>
              </div>
              <div className="detail-content">
                <div><p>{summary}</p><div className="ideal-box"><span>Well suited to</span><strong>{idealFor}</strong></div></div>
                <div>
                  <h3>How we can help</h3>
                  <ul className="check-list">
                    {deliverables.map((item) => <li key={item}><Check size={16} />{item}</li>)}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
        <div className="container msp-intro">
          <span className="eyebrow">Managed IT support for local businesses</span>
          <h2>Looking for an outsourced IT support partner?</h2>
          <p>Talk with a local engineer about your team, devices, Microsoft 365, cybersecurity, and the level of ongoing support your business needs.</p>
          <Link className="button button-dark" to="/contact?service=Managed%20IT%20%26%20MSP">Discuss managed IT support <ArrowRight size={16} /></Link>
        </div>
      </section>
    </>
  );
}
