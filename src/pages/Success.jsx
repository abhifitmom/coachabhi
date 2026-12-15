import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
  Bell,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  FileCheck2,
  Home,
  MessageCircle,
  ShieldCheck,
  Utensils,
  Video,
} from 'lucide-react';
import { paymentConfig } from '../data/siteData';
import '../styles/Success.css';

// Replace with Coach Sneha's official WhatsApp Community invite URL when ready
const WHATSAPP_COMMUNITY_URL = '';

const communityBenefits = [
  {
    icon: Video,
    title: 'Daily Zoom Session Links',
    desc: 'Direct joining links for all 5 days across our 10 AM, 4 PM & 7 PM IST live slots so you never hunt for links.',
  },
  {
    icon: FileCheck2,
    title: 'Core & Pelvic Floor Safety Checklists',
    desc: 'Daily self-check prompts and posture cues from Coach Sneha before each live movement session.',
  },
  {
    icon: Utensils,
    title: 'Nutrition & Recovery Reminders',
    desc: 'Simple postpartum food habits, hydration nudges, and energy-friendly meal ideas straight inside the group.',
  },
  {
    icon: Bell,
    title: 'Batch Alerts & Community Support',
    desc: 'Pre-class reminders, Q&A announcements, and guided support alongside mothers starting on the same reset.',
  },
];

const Success = () => {
  const [searchParams] = useSearchParams();
  const [successData, setSuccessData] = useState(null);

  useEffect(() => {
    const rawData = localStorage.getItem('abhiSuccessData');
    if (rawData) {
      try {
        setSuccessData(JSON.parse(rawData));
      } catch (e) {
        console.error('Failed to parse success data', e);
      }
    }
  }, []);

  const isSnehaFlow =
    successData?.coach === 'sneha' || searchParams.get('coach') === 'sneha';

  const communityHref =
    WHATSAPP_COMMUNITY_URL ||
    successData?.whatsappUrl ||
    `https://wa.me/${paymentConfig.phone}`;

  const handleOpenCommunity = () => {
    window.open(communityHref, '_blank', 'noopener,noreferrer');
  };

  const handleReopenWhatsapp = () => {
    if (successData?.whatsappUrl) {
      window.open(successData.whatsappUrl, '_blank', 'noopener,noreferrer');
    }
  };

  /* ============================================================
     COACH SNEHA 5-DAY RESET CONFIRMATION PAGE (Matches Reference Screenshots)
     ============================================================ */
  if (isSnehaFlow) {
    return (
      <div className="sn-suc-page">
        <div className="sn-suc-container">
          {/* Top White Check Circle */}
          <div className="sn-suc-top-check">
            <Check size={28} color="#16A34A" strokeWidth={3} />
          </div>

          {/* Congrats Pill */}
          <div className="sn-suc-pill-wrap">
            <span className="sn-suc-congrats-pill">
              <Check size={13} strokeWidth={3} /> CONGRATS!
            </span>
          </div>

          {/* Main Confirmed Headline */}
          <h1 className="sn-suc-title">
            Your 5-Day Postpartum Reset is{' '}
            <span className="sn-suc-title--accent">Confirmed.</span>
          </h1>

          <p className="sn-suc-sub">
            You are officially enrolled in the 5-Day{' '}
            <strong>Fit Mom Postpartum Recovery Challenge</strong>. Please read this
            page carefully — your access depends on the next step.
          </p>

          {/* Info Cards: Challenge Date & Live Session Timings */}
          <div className="sn-suc-info-stack">
            <div className="sn-suc-info-card">
              <span className="sn-suc-info-icon">
                <Calendar size={20} color="#FF6835" />
              </span>
              <div className="sn-suc-info-body">
                <span className="sn-suc-info-label">CHALLENGE DATE</span>
                <strong className="sn-suc-info-val">
                  Next Live Batch · Mon – Sat
                </strong>
              </div>
            </div>

            <div className="sn-suc-info-card">
              <span className="sn-suc-info-icon">
                <Clock size={20} color="#FF6835" />
              </span>
              <div className="sn-suc-info-body">
                <span className="sn-suc-info-label">LIVE SESSION TIMINGS</span>
                <strong className="sn-suc-info-val">10 AM, 4 PM &amp; 7 PM IST</strong>
                <span className="sn-suc-info-note">
                  {successData?.batch
                    ? `Selected slot: ${successData.batch}`
                    : 'Choose the batch that fits your schedule'}
                </span>
              </div>
            </div>
          </div>

          {/* Green IMPORTANT Community CTA Card */}
          <div className="sn-suc-wa-card">
            <span className="sn-suc-wa-badge">
              <AlertTriangle size={12} /> IMPORTANT · STEP 1 OF 1
            </span>

            <h2 className="sn-suc-wa-title">Join the WhatsApp Community now.</h2>

            <p className="sn-suc-wa-copy">
              All updates, Zoom links, reminders, and daily instructions will be shared inside
              the WhatsApp Community.{' '}
              <strong>Your access to the challenge depends on joining this group.</strong>
            </p>

            <button
              type="button"
              onClick={handleOpenCommunity}
              className="sn-suc-wa-btn"
            >
              <MessageCircle size={18} />
              <span>Join the Community Here</span>
              <ArrowRight size={17} />
            </button>

            <p className="sn-suc-wa-foot">Opens in WhatsApp · 1-click join</p>
          </div>

          {/* What You'll Receive Inside */}
          <section className="sn-suc-receive">
            <div className="sn-suc-pill-wrap">
              <span className="sn-suc-receive-pill">
                <span className="sn-suc-receive-dot" />
                WHAT YOU&apos;LL RECEIVE INSIDE
              </span>
            </div>

            <h2 className="sn-suc-receive-title">
              What you&apos;ll receive in the{' '}
              <span className="sn-suc-title--accent">community.</span>
            </h2>

            <div className="sn-suc-receive-list">
              {communityBenefits.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div key={idx} className="sn-suc-receive-card">
                    <span className="sn-suc-receive-icon">
                      <Icon size={20} color="#FF6835" />
                    </span>
                    <div>
                      <h3 className="sn-suc-receive-card-title">{item.title}</h3>
                      <p className="sn-suc-receive-card-desc">{item.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Compact Receipt Summary (when coming directly from Payment submission) */}
          {successData && (
            <div className="sn-suc-receipt">
              <div className="sn-suc-receipt__head">
                <ShieldCheck size={16} color="#FF6835" />
                <span>Enrollment Receipt Summary</span>
              </div>
              <div className="sn-suc-receipt__grid">
                <div>
                  <span>Student</span>
                  <strong>{successData.name}</strong>
                </div>
                <div>
                  <span>Program</span>
                  <strong>{successData.programName}</strong>
                </div>
                <div>
                  <span>Amount Paid</span>
                  <strong className="sn-suc-receipt__price">
                    ₹{successData.amount?.toLocaleString('en-IN')}
                  </strong>
                </div>
                <div>
                  <span>UTR Reference</span>
                  <strong>{successData.transactionId}</strong>
                </div>
              </div>
            </div>
          )}

          {/* Back to Group Classes / Home */}
          <div className="sn-suc-home-wrap">
            <Link to="/group-classes" className="sn-suc-home-link">
              <Home size={16} /> Back to Group Classes Page
            </Link>
          </div>
        </div>

        {/* Bottom Sticky Green Bar */}
        <div className="sn-suc-sticky">
          <div className="sn-suc-sticky__inner">
            <button
              type="button"
              onClick={handleOpenCommunity}
              className="sn-suc-sticky__btn"
            >
              <MessageCircle size={18} />
              <span>Join the WhatsApp Community</span>
              <ArrowRight size={17} />
            </button>
          </div>
        </div>
      </div>
    );
  }

  /* ============================================================
     DEFAULT COACH ABHI RECEIPT VIEW (Preserved Untouched)
     ============================================================ */
  return (
    <div className="success-page">
      <div className="success-container">
        <div className="success-icon-wrap">
          <CheckCircle2 size={64} className="success-icon" />
        </div>

        <h1 className="success-title">Enrollment Submitted!</h1>
        <p className="success-sub">
          Thank you for registering with Coach Abhi. Your payment reference has been recorded.
        </p>

        {successData && (
          <div className="success-card">
            <h2 className="success-card__title">Enrollment Receipt Summary</h2>

            <div className="success-grid">
              <div className="success-col">
                <span className="success-label">Student Name</span>
                <strong className="success-val">{successData.name}</strong>
              </div>

              <div className="success-col">
                <span className="success-label">Phone Number</span>
                <strong className="success-val">{successData.phone}</strong>
              </div>

              <div className="success-col">
                <span className="success-label">Program Enrolled</span>
                <strong className="success-val">{successData.programName}</strong>
              </div>

              <div className="success-col">
                <span className="success-label">Batch Slot</span>
                <strong className="success-val">{successData.batch}</strong>
              </div>

              <div className="success-col">
                <span className="success-label">Amount Paid</span>
                <strong className="success-val success-val--price">
                  ₹{successData.amount?.toLocaleString('en-IN')}
                </strong>
              </div>

              <div className="success-col">
                <span className="success-label">Transaction ID (UTR)</span>
                <strong className="success-val success-val--utr">
                  {successData.transactionId}
                </strong>
              </div>

              <div className="success-col">
                <span className="success-label">Date &amp; Time</span>
                <strong className="success-val">
                  {successData.dateString} at {successData.timeString}
                </strong>
              </div>
            </div>

            <div className="success-instruction">
              <ShieldCheck size={18} color="#FF6835" />
              <span>
                Please send your payment screenshot on WhatsApp so Coach Abhi can confirm
                your batch slot &amp; share your custom diet plan.
              </span>
            </div>
          </div>
        )}

        <div className="success-actions">
          {successData?.whatsappUrl && (
            <button onClick={handleReopenWhatsapp} className="success-btn-whatsapp">
              <MessageCircle size={18} /> Open WhatsApp Chat Again
            </button>
          )}

          <Link to="/" className="success-btn-home">
            <Home size={18} /> Return to Homepage
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Success;
