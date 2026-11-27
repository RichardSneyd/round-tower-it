import { useState } from 'react';
import { ArrowRight, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageIntro } from '../components/PageIntro';
import { coverageTowns } from '../data/siteData';
import { usePageMeta } from '../hooks/usePageMeta';

export function CoveragePage() {
  const [selectedTown, setSelectedTown] = useState(coverageTowns[0]);
  usePageMeta(
    'Local IT Support Coverage | Round Tower IT',
    'Local IT and network support from Ardmore across West Waterford and East Cork, including Youghal, Dungarvan, and Midleton.',
  );

  return (
    <>
      <PageIntro
        eyebrow="Rooted in Ardmore · Along the N25"
        title="Local support, across Waterford & East Cork."
        description="Based in Ardmore and working with businesses across the surrounding towns. Choose a location to learn more about the area we cover."
      />
      <section className="section coverage-section">
        <div className="container">
          <div className="coverage-layout">
            <div className="town-list" aria-label="Choose a town">
              {coverageTowns.map((town) => (
                <button
                  aria-pressed={selectedTown.name === town.name}
                  className={selectedTown.name === town.name ? 'town-button selected' : 'town-button'}
                  key={town.name}
                  onClick={() => setSelectedTown(town)}
                  type="button"
                >
                  <span className="town-pin"><MapPin size={18} /></span>
                  <span className="town-name"><strong>{town.name}</strong><small>{town.county}</small></span>
                  <span className="town-time">{town.driveTime}</span>
                </button>
              ))}
            </div>
            <article className="town-detail">
              <span className="eyebrow">{selectedTown.county} · Local service area</span>
              <h2>{selectedTown.name}</h2>
              <p>{selectedTown.summary}</p>
              <div className="response-note"><span>On-site availability</span><strong>{selectedTown.response}</strong><small>Travel and response times depend on the request, traffic, and engineer availability. We’ll confirm when you get in touch.</small></div>
              <span className="eyebrow">Local businesses we support</span>
              <div className="industry-list">{selectedTown.industries.map((industry) => <span key={industry}>{industry}</span>)}</div>
              <Link className="button button-primary" to={`/contact?town=${encodeURIComponent(selectedTown.name)}`}>Talk about support in {selectedTown.name} <ArrowRight size={15} /></Link>
            </article>
          </div>
          <div className="coverage-footnote"><MapPin size={18} /><p>Not on the list? Get in touch anyway. We may be able to help nearby or arrange a visit further afield.</p><Link to="/contact">Ask about your location <ArrowRight size={14} /></Link></div>
        </div>
      </section>
    </>
  );
}
