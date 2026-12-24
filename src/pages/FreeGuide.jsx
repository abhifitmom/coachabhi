import React, { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, Download, Sparkles } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useLeadForm } from '../components/LeadForm';
import { GUIDE_URL } from '../config/leadConfig';
import { COUNTRY_CODES, STAGE_OPTIONS, submitLead } from '../lib/submitLead';
import { captureUtm } from '../lib/utm';
import '../styles/LeadPages.css';

const BENEFITS = [
  'A simple 7-day plan for your core',
  'Short sessions you can do at home',
  'What to avoid after birth',
];

export default function FreeGuide() {
  const { openLeadForm } = useLeadForm();
  const [answers, setAnswers] = useState({
    name: '',
    countryCode: '+91',
    phone: '',
    email: '',
    stage: '',
  });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    captureUtm();
  }, []);

  const triggerDownload = () => {
    if (!GUIDE_URL) return;
    const link = document.createElement('a');
    link.href = GUIDE_URL;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.download = '';
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;

    const name = answers.name.trim();
    const phone = answers.phone.trim();
    const email = answers.email.trim();
    const stage = answers.stage.trim();

    if (!name) {
      setError('Please enter your full name.');
      return;
    }
    if (!phone || !/^\d{7,15}$/.test(phone)) {
      setError('Please enter a valid WhatsApp number (digits only).');
      return;
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!stage) {
      setError('Please select how many months postpartum you are.');
      return;
    }

    setError('');
    setSubmitting(true);
    try {
      await submitLead(
        {
          name,
          countryCode: answers.countryCode,
          phone,
          email,
          stage,
        },
        {
          source: 'Lead magnet',
          offer: 'Free guide only',
          formType: 'guide',
        }
      );

      if (window.fbq) {
        window.fbq('track', 'CompleteRegistration');
      }

      setSubmitted(true);
      triggerDownload();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="lp-page">
      <Navbar announcementHeight={0} />

      <main className="lp-main">
        <div className="lp-container lp-container--narrow">
          <div className="lp-card">
            <span className="lp-eyebrow">
              <Sparkles size={14} /> Free 7-Day Guide
            </span>
            <h1 className="lp-title">Mummy Tummy Reset: your free 7-day core starter plan</h1>

            <ul className="lp-benefits">
              {BENEFITS.map((item) => (
                <li key={item} className="lp-benefit">
                  <CheckCircle2 size={20} className="lp-benefit__icon" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {!submitted ? (
              <form className="lp-form" onSubmit={handleSubmit} noValidate>
                <div className="lp-field">
                  <label htmlFor="fg-name" className="lp-label">
                    Full name
                  </label>
                  <input
                    id="fg-name"
                    type="text"
                    className="lp-input"
                    value={answers.name}
                    onChange={(e) => setAnswers({ ...answers, name: e.target.value })}
                    placeholder="Enter your full name"
                    required
                  />
                </div>

                <div className="lp-field">
                  <label htmlFor="fg-phone" className="lp-label">
                    WhatsApp number
                  </label>
                  <div className="lp-phone-row">
                    <select
                      className="lp-select"
                      aria-label="Country code"
                      value={answers.countryCode}
                      onChange={(e) => setAnswers({ ...answers, countryCode: e.target.value })}
                    >
                      {COUNTRY_CODES.map((code) => (
                        <option key={code} value={code}>
                          {code}
                        </option>
                      ))}
                    </select>
                    <input
                      id="fg-phone"
                      type="tel"
                      inputMode="numeric"
                      className="lp-input"
                      value={answers.phone}
                      onChange={(e) => setAnswers({ ...answers, phone: e.target.value })}
                      placeholder="Digits only (e.g. 9876543210)"
                      required
                    />
                  </div>
                </div>

                <div className="lp-field">
                  <label htmlFor="fg-email" className="lp-label">
                    Email
                  </label>
                  <input
                    id="fg-email"
                    type="email"
                    className="lp-input"
                    value={answers.email}
                    onChange={(e) => setAnswers({ ...answers, email: e.target.value })}
                    placeholder="you@example.com"
                    required
                  />
                </div>

                <div className="lp-field">
                  <label htmlFor="fg-stage" className="lp-label">
                    Months postpartum
                  </label>
                  <select
                    id="fg-stage"
                    className="lp-select"
                    value={answers.stage}
                    onChange={(e) => setAnswers({ ...answers, stage: e.target.value })}
                    required
                  >
                    <option value="">Select an option</option>
                    {STAGE_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                {error && (
                  <p className="lp-error" role="alert">
                    {error}
                  </p>
                )}

                <button type="submit" className="lp-btn lp-btn--primary" disabled={submitting}>
                  {submitting ? 'Sending...' : 'Get My Free Guide'} <ArrowRight size={18} />
                </button>
              </form>
            ) : (
              <div>
                <div className="lp-notice">
                  Your guide download has started. If it did not start automatically, click the
                  button below.
                </div>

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

                <div className="lp-assessment-box">
                  <p className="lp-subtitle">Want a plan made for your body?</p>
                  <button
                    type="button"
                    className="lp-btn lp-btn--secondary"
                    onClick={() => openLeadForm('Free guide assessment CTA')}
                  >
                    Book your free 15-minute assessment <ArrowRight size={18} />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
