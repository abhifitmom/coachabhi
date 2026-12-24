import React, { useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Download, MessageCircle, Sparkles } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { GUIDE_URL, WHATSAPP_COMMUNITY_URL } from '../config/leadConfig';
import { captureUtm } from '../lib/utm';
import '../styles/LeadPages.css';

export default function ThankYouGuide() {
  const [searchParams] = useSearchParams();

  useEffect(() => {
    captureUtm();
  }, []);

  const { firstName, isWaitReason } = useMemo(() => {
    const queryName = (searchParams.get('name') || '').trim();
    const reason = (searchParams.get('reason') || '').trim();
    let storedName = '';
    try {
      storedName = (window.sessionStorage.getItem('lead_name') || '').trim();
    } catch {
      // Ignore storage read errors
    }
    const fullName = queryName || storedName;
    const first = fullName ? fullName.split(/\s+/)[0] : '';
    return { firstName: first, isWaitReason: reason === 'wait' };
  }, [searchParams]);

  return (
    <div className="lp-page">
      <Navbar announcementHeight={0} />

      <main className="lp-main">
        <div className="lp-container lp-container--narrow">
          <div className="lp-card">
            <span className="lp-eyebrow">
              <Sparkles size={14} /> Free Core Starter Guide
            </span>
            <h1 className="lp-title">{firstName ? `Thank you, ${firstName}!` : 'Thank you!'}</h1>

            {isWaitReason && (
              <div className="lp-notice">
                Please wait for your doctor&apos;s clearance first. Here&apos;s our free guide
                meanwhile.
              </div>
            )}

            <p className="lp-subtitle">
              Your guide is ready below. Take it at your own pace and keep it handy as you
              recover.
            </p>

            <div className="lp-actions">
              {GUIDE_URL && (
                <a
                  href={GUIDE_URL}
                  className="lp-btn lp-btn--primary"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Download size={18} /> Download your free guide
                </a>
              )}

              {WHATSAPP_COMMUNITY_URL && (
                <a
                  href={WHATSAPP_COMMUNITY_URL}
                  className="lp-btn lp-btn--secondary"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle size={18} /> Join our WhatsApp community
                </a>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
