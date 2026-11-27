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
    'IT Services | Round Tower IT, Waterford & East Cork',
    'Explore managed IT support, cabling and Wi-Fi, software, and practical IT training for local businesses.',
  );

  return (
    <>
      <PageIntro
        eyebrow="The right help, without the runaround"
        title="Practical technology services for local businesses."
        description="Ask for help with a single challenge or build a dependable relationship across your IT, networks, and software."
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
          <span className="eyebrow">Ongoing support</span>
          <h2>A support plan that fits your business.</h2>
          <p>Every business is different. Let’s talk about your team, your systems, and the level of support that makes sense before recommending a plan.</p>
          <Link className="button button-dark" to="/contact?service=Managed%20IT%20%26%20MSP">Discuss ongoing support <ArrowRight size={16} /></Link>
        </div>
      </section>
    </>
  );
}
