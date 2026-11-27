import { ArrowRight, CheckCircle2, GraduationCap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageIntro } from '../components/PageIntro';
import { trainingModules } from '../data/siteData';
import { usePageMeta } from '../hooks/usePageMeta';

export function TrainingPage() {
  usePageMeta(
    'IT & Cybersecurity Training | Round Tower IT',
    'Friendly, practical cybersecurity, Microsoft 365, and data-protection training for Waterford and East Cork teams.',
  );

  return (
    <>
      <PageIntro
        eyebrow="Useful skills, shared with confidence"
        title="Practical IT training for your people."
        description="Friendly, hands-on workshops that help your team use technology confidently and make safer everyday choices."
      >
        <Link className="button button-primary" to="/contact?service=IT%20Training">Plan a workshop <ArrowRight size={16} /></Link>
      </PageIntro>
      <section className="section training-section">
        <div className="container">
          <div className="training-callout">
            <div className="training-callout-icon"><GraduationCap size={24} /></div>
            <div><span className="eyebrow">Designed for real working days</span><h2>Relevant to your tools. Comfortable for your team.</h2><p>We can tailor sessions to your business, deliver them on-site or remotely, and keep the focus on things people can put into practice straight away.</p></div>
            <Link className="text-link" to="/contact?service=IT%20Training">Talk through your needs <ArrowRight size={15} /></Link>
          </div>
          <div className="section-heading section-heading-left">
            <span className="eyebrow">A few ways we can help</span>
            <h2>Choose a useful place to begin.</h2>
          </div>
          <div className="training-grid">
            {trainingModules.map((module) => (
              <article className="training-card" key={module.title}>
                <div className="training-card-top"><span>{module.duration}</span><span className="badge">{module.badge}</span></div>
                <h3>{module.title}</h3><p>{module.description}</p>
                <span className="outcomes-title">Your team will learn to</span>
                <ul className="check-list">
                  {module.outcomes.map((outcome) => <li key={outcome}><CheckCircle2 size={16} />{outcome}</li>)}
                </ul>
                <div className="training-card-bottom"><span>For {module.audience.toLowerCase()}</span><Link to={`/contact?service=IT%20Training&workshop=${encodeURIComponent(module.title)}`}>Ask about this session <ArrowRight size={14} /></Link></div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
