import { useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  Check,
  MapPin,
  MoveUpRight,
  Radio,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { services } from '../data/siteData';
import { usePageMeta } from '../hooks/usePageMeta';

const recommendations: Record<string, { title: string; detail: string }> = {
  'Managed IT & MSP': {
    title: 'A calmer, more secure day-to-day',
    detail: 'Start with a conversation about support, devices, Microsoft 365, and what is keeping your team from working smoothly.',
  },
  'Cabling & Wi-Fi': {
    title: 'A network that works where you do',
    detail: 'Plan a site visit to review Wi-Fi coverage, cabling, and connectivity across your premises.',
  },
  'Web & Custom Software': {
    title: 'A useful next step for your business',
    detail: 'Talk through a new website, a small custom tool, or a repetitive process that could be automated.',
  },
  'IT Training': {
    title: 'Practical skills for your whole team',
    detail: 'Find a friendly, hands-on training session that fits the tools and needs of your staff.',
  },
};

export function HomePage() {
  const [focus, setFocus] = useState('Managed IT & MSP');
  const [team, setTeam] = useState('5–15 people');
  usePageMeta(
    'Round Tower IT | Local IT, networks & software in Waterford and East Cork',
    'Managed IT support, business networks, custom software, and practical training for businesses in Waterford and East Cork.',
  );

  return (
    <>
      <section className="hero">
        <div className="hero-grid-pattern" />
        <div className="container hero-layout">
          <div className="hero-copy">
            <span className="eyebrow eyebrow-pill"><MapPin size={14} /> Ardmore-based · Waterford & East Cork</span>
            <h1>Good technology makes <em>good work</em> possible.</h1>
            <p className="hero-lede">
              A local engineer for the whole picture: dependable IT support,
              better business networks, and software that fits the way you work.
            </p>
            <div className="hero-actions">
              <Link className="button button-primary" to="/contact">Let’s talk <ArrowRight size={17} /></Link>
              <Link className="text-link" to="/services">See what we do <MoveUpRight size={16} /></Link>
            </div>
            <div className="hero-proof">
              <span><Check size={15} /> Straight answers</span>
              <span><Check size={15} /> Local, personal support</span>
              <span><Check size={15} /> From networks to software</span>
            </div>
          </div>
          <div className="hero-art" aria-label="Illustration of the Round Tower IT network">
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="tower-illustration">
              <div className="tower-cap" />
              <div className="tower-level"><i /><i /><span /></div>
              <div className="tower-level"><i /><i /><span /></div>
              <div className="tower-level"><i /><i /><span /></div>
              <div className="tower-base"><span /></div>
            </div>
            <div className="art-chip chip-network"><Radio size={16} /><span>Connected</span><i /></div>
            <div className="art-chip chip-secure"><ShieldCheck size={17} /><span>Well looked after</span></div>
            <span className="art-caption">A solid foundation for your business</span>
          </div>
        </div>
        <div className="hero-bottom">
          <div className="container hero-bottom-inner">
            <span>Built around your business</span>
            <ArrowDown size={16} />
            <span>Rooted in Ardmore, reaching along the N25</span>
          </div>
        </div>
      </section>

      <section className="section section-services">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">One partner, connected solutions</span>
            <h2>Technology that works <em>together.</em></h2>
            <p>Get help with one project or a long-term partner for the moving parts of your business technology.</p>
          </div>
          <div className="service-grid">
            {services.map(({ id, title, summary, icon: Icon, category }) => (
              <article className="service-card" key={id}>
                <div className="service-card-top">
                  <span className="icon-tile"><Icon size={21} /></span>
                  <span className="service-index">{category}</span>
                </div>
                <h3>{title}</h3>
                <p>{summary}</p>
                <Link className="card-link" to={id === 'training' ? '/training' : '/services'}>
                  Find out more <ArrowRight size={15} />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section local-section">
        <div className="container local-layout">
          <div>
            <span className="eyebrow">Small enough to know you</span>
            <h2>Nearby when it matters.<br /><em>Thoughtful all the time.</em></h2>
            <p>
              No hand-offs between unrelated contractors. Talk directly with
              the person who understands your systems, whether you need a
              network sorted or a better way to handle everyday work.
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

      <section className="section section-finder">
        <div className="container finder-layout">
          <div className="finder-intro">
            <span className="eyebrow"><Sparkles size={14} /> A helpful place to start</span>
            <h2>What would make work <em>a little easier?</em></h2>
            <p>Choose what is on your mind and we’ll point you toward a useful first conversation. No automated quotes or guesswork.</p>
          </div>
          <div className="finder-card">
            <label className="field-label" htmlFor="focus">What are you looking at?</label>
            <select id="focus" value={focus} onChange={(event) => setFocus(event.target.value)}>
              {Object.keys(recommendations).map((item) => <option key={item}>{item}</option>)}
            </select>
            <label className="field-label" htmlFor="team-size">Your team</label>
            <select id="team-size" value={team} onChange={(event) => setTeam(event.target.value)}>
              {['Just me', '2–4 people', '5–15 people', '16–50 people', '50+ people'].map((item) => <option key={item}>{item}</option>)}
            </select>
            <div className="recommendation">
              <span className="recommendation-tag">A good first conversation</span>
              <h3>{recommendations[focus].title}</h3>
              <p>{recommendations[focus].detail}</p>
              <span className="recommendation-team">For a team of {team.toLowerCase()}</span>
              <Link className="button button-primary" to={`/contact?service=${encodeURIComponent(focus)}`}>
                Tell us a little more <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="closing-band">
        <div className="container closing-inner">
          <div><span className="eyebrow">A good first step</span><h2>Let’s make your technology <em>make sense.</em></h2></div>
          <Link className="button button-light" to="/contact">Start a conversation <ArrowRight size={16} /></Link>
        </div>
      </section>
    </>
  );
}
