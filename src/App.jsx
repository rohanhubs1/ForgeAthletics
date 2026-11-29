import { lazy, Suspense, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { useSmoothScroll } from './hooks/useSmoothScroll';
import { Preloader } from './components/Preloader';
import { CustomCursor } from './components/CustomCursor';
import { Navigation } from './components/Navigation';
import { ScrollProgress } from './components/ScrollProgress';
import { FloatingJoinButton } from './components/FloatingJoinButton';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';

const ProgramsPage = lazy(() =>
  import('./pages/ProgramsPage').then((m) => ({ default: m.ProgramsPage }))
);
const TrainersPage = lazy(() =>
  import('./pages/TrainersPage').then((m) => ({ default: m.TrainersPage }))
);
const MembershipPage = lazy(() =>
  import('./pages/MembershipPage').then((m) => ({ default: m.MembershipPage }))
);
const FacilityPage = lazy(() =>
  import('./pages/FacilityPage').then((m) => ({ default: m.FacilityPage }))
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage }))
);

function AppShell() {
  const location = useLocation();
  useSmoothScroll(location.pathname);

  return (
    <>
      <div className="film-grain" aria-hidden="true" />
      <CustomCursor />
      <Navigation />
      <ScrollProgress />
      <FloatingJoinButton />

      <Suspense fallback={<div style={{ minHeight: '100dvh', background: '#050506' }} />}>
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<HomePage />} />
            <Route path="/programs" element={<ProgramsPage />} />
            <Route path="/trainers" element={<TrainersPage />} />
            <Route path="/membership" element={<MembershipPage />} />
            <Route path="/facility" element={<FacilityPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </AnimatePresence>
      </Suspense>

      <Footer />
    </>
  );
}

export default function App() {
  const [preloaded, setPreloaded] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        {!preloaded && <Preloader onComplete={() => setPreloaded(true)} />}
        <AppShell />
      </BrowserRouter>
    </MotionConfig>
  );
}
