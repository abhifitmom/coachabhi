import React, { useEffect, useMemo, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Calendar } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { CALENDLY_URL } from '../config/leadConfig';
import { captureUtm } from '../lib/utm';
import '../styles/LeadPages.css';

const CALENDLY_SCRIPT_SRC = 'https://assets.calendly.com/assets/external/widget.js';

export default function ThankYouCall() {
  const [searchParams] = useSearchParams();
  const widgetRef = useRef(null);

  const { firstName, widgetUrl } = useMemo(() => {
    const queryName = (searchParams.get('name') || '').trim();
    const queryEmail = (searchParams.get('email') || '').trim();
    let storedName = '';
    let storedEmail = '';
    try {
      storedName = (window.sessionStorage.getItem('lead_name') || '').trim();
      storedEmail = (window.sessionStorage.getItem('lead_email') || '').trim();
    } catch {
      // Ignore storage read errors
    }

    const fullName = queryName || storedName;
    const email = queryEmail || storedEmail;
    const first = fullName ? fullName.split(/\s+/)[0] : '';

    const base = new URL(CALENDLY_URL);
    base.searchParams.set('hide_gdpr_banner', '1');
    if (fullName) base.searchParams.set('name', fullName);
    if (email) base.searchParams.set('email', email);

    return { firstName: first, widgetUrl: base.toString() };
  }, [searchParams]);

  useEffect(() => {
    captureUtm();
  }, []);

  useEffect(() => {
    let active = true;

    const mountCalendly = () => {
      if (!active || !widgetRef.current || !window.Calendly) return;
      widgetRef.current.innerHTML = '';
      window.Calendly.initInlineWidget({
        url: widgetUrl,
        parentElement: widgetRef.current,
      });
    };

    const existingScript = document.querySelector(`script[src="${CALENDLY_SCRIPT_SRC}"]`);
    if (window.Calendly) {
      mountCalendly();
    } else if (existingScript) {
      existingScript.addEventListener('load', mountCalendly, { once: true });
    } else {
      const script = document.createElement('script');
      script.src = CALENDLY_SCRIPT_SRC;
      script.async = true;
      script.addEventListener('load', mountCalendly, { once: true });
      document.body.appendChild(script);
    }

    const handleCalendlyMessage = (e) => {
      if (e.data && e.data.event === 'calendly.event_scheduled') {
        if (window.fbq) {
          window.fbq('track', 'Schedule');
        }
      }
    };
    window.addEventListener('message', handleCalendlyMessage);

    return () => {
      active = false;
      window.removeEventListener('message', handleCalendlyMessage);
    };
  }, [widgetUrl]);

  return (
    <div className="lp-page">
      <Navbar announcementHeight={0} />

      <main className="lp-main">
        <div className="lp-container">
          <div className="lp-card">
            <span className="lp-eyebrow">
              <Calendar size={14} /> Free Consultation Call
            </span>
            <h1 className="lp-title">
              {firstName ? `Thank you, ${firstName}! Pick a time for your call.` : 'Thank you!'}
            </h1>
            {!firstName && <p className="lp-subtitle">Pick a time for your call.</p>}

            <div
              ref={widgetRef}
              className="lp-calendly-wrap"
              style={{ height: '700px' }}
              data-url={widgetUrl}
            />

            <p className="lp-calendly-note">
              If your husband is part of the decision, please join the call together.
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
