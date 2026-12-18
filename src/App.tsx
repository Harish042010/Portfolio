import { useState } from 'react';
import Navbar from './components/Navbar';
import SocialDock from './components/SocialDock';
import About from './components/About';
import Gallery from './components/Gallery';
import Experience from './components/Experience';
import Toolbox from './components/Toolbox';
import Education from './components/Education';
import Contact from './components/Contact';
import ResumeModal from './components/ResumeModal';
import ScrollProgress from './components/ScrollProgress';
import BackToTop from './components/BackToTop';

import NotFound from './components/NotFound';

export default function App() {
  const [is404, setIs404] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const p = window.location.pathname;
      const base = import.meta.env.BASE_URL || '/';
      const cleanPath = p.replace(base, '/').replace(/\/+/g, '/');
      return cleanPath !== '/' && cleanPath !== '/index.html' && cleanPath !== '';
    }
    return false;
  });

  const [resumeOpen, setResumeOpen] = useState<boolean>(false);

  if (is404) {
    return (
      <NotFound
        onGoHome={() => {
          window.history.pushState(null, '', '/');
          setIs404(false);
        }}
      />
    );
  }

  return (
    <>
      <ScrollProgress />
      <div className="bg-cream text-ink min-h-screen relative selection:bg-lilac selection:text-ink w-full max-w-full overflow-x-hidden">
        {/* Floating Left Center Social Dock */}
        <SocialDock onOpenResume={() => setResumeOpen(true)} />

        {/* Top Pill Navigation */}
        <Navbar onOpenResume={() => setResumeOpen(true)} />

        <main>
          <About onOpenResume={() => setResumeOpen(true)} />
          <Gallery />
          <Experience />
          <Education />
          <Toolbox />
        </main>

        <Contact />

        {/* Back to Top Floating Button with Scroll Ring */}
        <BackToTop />

        {/* Executive Resume Modal */}
        <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
      </div>
    </>
  );
}
