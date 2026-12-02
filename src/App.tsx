import { Route, Routes } from 'react-router-dom';
import { SiteLayout } from './components/SiteLayout';
import { ContactPage } from './pages/ContactPage';
import { CoveragePage } from './pages/CoveragePage';
import { HomePage } from './pages/HomePage';
import { NotFoundPage } from './pages/NotFoundPage';
import { ServicesPage } from './pages/ServicesPage';
import { SignupPage } from './pages/SignupPage';
import { TrainingPage } from './pages/TrainingPage';

export default function App() {
  return (
    <SiteLayout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/training" element={<TrainingPage />} />
        <Route path="/coverage" element={<CoveragePage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </SiteLayout>
  );
}
