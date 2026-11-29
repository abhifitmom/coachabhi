import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Check, ArrowRight, MessageCircle } from 'lucide-react';
import { pricingData, siteConfig } from '../data/siteData';
import '../styles/Pricing.css';

const coachingVideos = [
  'https://fathom.video/embed/8mFPKSt_wnpSGxs_41-T8yMtcYxisegH?autoplay=0',
  'https://fathom.video/embed/xYsMUnRsoNHXLnuk4xgScBnVe1oG_Rg4?autoplay=0',
  'https://fathom.video/embed/SZmNBrG4EXB6Ks2rhjMs-sL6yCeVZSzz?autoplay=0',
  'https://fathom.video/embed/doAvYnYwFaK7GYbBvQgNcTzYxP5wSk3p?autoplay=0',
  'https://fathom.video/embed/YxG9RmTdvsKQ8K85CScXuQ-YixPaABjW?autoplay=0',
  'https://fathom.video/embed/JHfnQhRkdDRyNsyWNRdxUWjAY2yBp3vx?autoplay=0',
];

const PricingCard = ({ plan, type }) => (
  <div className={`pricing-card ${plan.popular ? 'pricing-card--popular' : ''}`}>
    {plan.popular && (
      <div className="pricing-card__badge">Most Popular</div>
    )}

    <div className="pricing-card__duration">{plan.duration}</div>

    {plan.sessions && (
      <div className="pricing-card__sessions">{plan.sessions}</div>
    )}

    <div className="pricing-card__price-wrap">
      {plan.originalPrice && plan.originalPrice !== plan.price && <span className="pricing-card__original">{plan.originalPrice}</span>}
      <div className="pricing-card__price">{plan.price}</div>
    </div>

    {/* Features list */}
    <ul className="pricing-card__features">
      {plan.features.map((f, i) => (
        <li key={i} className="pricing-card__feature">
          <Check size={13} className="pricing-card__check" />
          <span>{f}</span>
        </li>
      ))}
    </ul>

    <Link
      to={`/enroll?program=${plan.id === 2 ? '3-months' : plan.id === 1 ? '1-month' : plan.id === 3 ? '6-months' : plan.id === 4 ? '12-months' : '3-months'}`}
      className={`pricing-card__btn ${plan.popular ? 'pricing-card__btn--popular' : ''}`}
    >
      Enrol Now
    </Link>
  </div>
);

const Pricing = () => {
  const [showAllVideos, setShowAllVideos] = useState(false);

  return (
    <div className="pricing-page">

      {/* Back button */}
      <div className="pricing-back">
        <Link to="/" className="pricing-back__link">
          <ArrowLeft size={16} />
          Back to Home
        </Link>
      </div>

      {/* Header */}
      <div className="pricing-header">
        <span className="section-eyebrow">Transparent Pricing</span>
        <h1 className="pricing-header__title">Choose Your Plan</h1>
        <p className="pricing-header__sub">
          No hidden fees. No lock-ins. Just results.
        </p>
      </div>

      {/* ── ONLINE COACHING ── */}
      <div className="pricing-section">
        <div className="pricing-section__header">
          <h2 className="pricing-section__title">
            {pricingData.onlineCoaching.title}
          </h2>
          <p className="pricing-section__sub">
            {pricingData.onlineCoaching.subtitle}
          </p>
        </div>
        <div className="pricing-track-wrapper">
          <div className="pricing-track">
            {pricingData.onlineCoaching.plans.map((plan) => (
              <PricingCard
                key={plan.id}
                plan={plan}
                type="Online Coaching"
              />
            ))}
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="pricing-divider" />

      {/* ── ONLINE 1-1 TRAINING ── */}
      <div className="pricing-section">
        <div className="pricing-section__header">
          <h2 className="pricing-section__title">
            {pricingData.onlineTraining.title}
          </h2>
          <p className="pricing-section__sub">
            {pricingData.onlineTraining.subtitle}
          </p>
        </div>
        <div className="pricing-track-wrapper">
          <div className="pricing-track">
            {pricingData.onlineTraining.plans.map((plan) => (
              <PricingCard
                key={plan.id}
                plan={plan}
                type="Online 1-on-1 Training"
              />
            ))}
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="pricing-divider" />

      {/* ── COACHING SESSIONS VIDEOS ── */}
      <section className="pricing-videos-section">
        <div className="pricing-videos-header">
          <h2 className="pricing-videos-title">Sneak Peek of Exclusive 1-on-1 Coaching Sessions</h2>
          <p className="pricing-videos-sub">See real coaching sessions before you commit</p>
        </div>

        <div className="pricing-videos-grid">
          {coachingVideos.map((url, idx) => (
            <div
              key={idx}
              className="pricing-video-card"
              style={{ display: idx < 3 || showAllVideos ? 'block' : 'none' }}
            >
              <iframe
                src={url}
                scrolling="no"
                allowFullScreen
                allow="encrypted-media *; fullscreen *;"
                title={`Coaching Session ${idx + 1}`}
              />
            </div>
          ))}
        </div>

        {!showAllVideos && (
          <div style={{ textAlign: 'center', marginTop: '2.5rem' }}>
            <button
              type="button"
              onClick={() => setShowAllVideos(true)}
              className="pricing-videos-load-more"
            >
              Load More →
            </button>
          </div>
        )}
      </section>

      {/* ── TRIAL SESSION ── */}
      <div className="pricing-trial">
        <div className="pricing-trial__content">
          <h2 className="pricing-trial__title">
            {pricingData.trial.title}
          </h2>
          <p className="pricing-trial__sub">
            {pricingData.trial.subtitle}
          </p>
          <div className="pricing-trial__price">
            {pricingData.trial.price}
            <span>/ session</span>
          </div>
          <p className="pricing-trial__note">
            {pricingData.trial.note}
          </p>
          <div className="pricing-trial__btns">
            <a
              href={`${siteConfig.whatsapp}?text=Hi Abhi! I'd like to book a trial session for ₹750.`}
              target="_blank"
              rel="noopener noreferrer"
              className="pricing-trial__cta"
            >
              {pricingData.trial.cta} <ArrowRight size={18} />
            </a>
            <a
              href={siteConfig.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="pricing-trial__whatsapp"
            >
              <MessageCircle size={18} />
              Ask a Question
            </a>
          </div>
        </div>
      </div>

    </div>
  );
};

export default Pricing;
