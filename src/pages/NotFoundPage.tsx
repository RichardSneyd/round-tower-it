import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { usePageMeta } from '../hooks/usePageMeta';

export function NotFoundPage() {
  usePageMeta('Page not found | Round Tower IT', 'The requested page could not be found.');

  return (
    <section className="not-found">
      <div className="container">
        <span className="eyebrow">404 · Page not found</span>
        <h1>Looks like this page took a wrong turn.</h1>
        <p>Try heading back to the home page or get in touch if you need a hand.</p>
        <div className="hero-actions">
          <Link className="button button-primary" to="/"><ArrowLeft size={16} /> Back home</Link>
          <Link className="text-link" to="/contact">Contact us <ArrowRight size={16} /></Link>
        </div>
      </div>
    </section>
  );
}
