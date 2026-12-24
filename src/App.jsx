import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import Pricing from './pages/Pricing';
import FitmomProgram from './pages/FitmomProgram';
import GroupClasses from './pages/GroupClasses';
import Team from './pages/Team';
import FAQPage from './pages/FAQPage';
import Enroll from './pages/Enroll';
import Payment from './pages/Payment';
import Success from './pages/Success';
import ThankYouCall from './pages/ThankYouCall';
import ThankYouGuide from './pages/ThankYouGuide';
import FreeGuide from './pages/FreeGuide';
import { LeadFormProvider } from './components/LeadForm';
import { captureUtm } from './lib/utm';

// Scroll to top or hash target on route change
const ScrollToTop = () => {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
};

function App() {
  useEffect(() => {
    captureUtm();
  }, []);

  return (
    <BrowserRouter>
      <LeadFormProvider>
        {/* Font imports */}
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,100..1000;1,9..40,100..1000&family=Playfair+Display:ital,wght@0,400..900;1,400..900&family=Space+Mono:ital,wght@0,400;0,700;1,400;1,700&display=swap');
        `}</style>
        
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/fitmom-program" element={<FitmomProgram />} />
          <Route path="/group-classes" element={<GroupClasses />} />
          <Route path="/team" element={<Team />} />
          <Route path="/faq" element={<FAQPage />} />
          <Route path="/enroll" element={<Enroll />} />
          <Route path="/payment" element={<Payment />} />
          <Route path="/success" element={<Success />} />
          <Route path="/thank-you-call" element={<ThankYouCall />} />
          <Route path="/thank-you-guide" element={<ThankYouGuide />} />
          <Route path="/free-guide" element={<FreeGuide />} />
        </Routes>
      </LeadFormProvider>
    </BrowserRouter>
  );
}

export default App;
