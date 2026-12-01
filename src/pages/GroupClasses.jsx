import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, Clock, ChevronLeft, ChevronRight, Instagram, Play, Sunrise, Sun, Coffee, Sunset, Moon } from 'lucide-react';
import { groupClassesData } from '../data/siteData';
import FAQ from '../components/FAQ';
import '../styles/Testimonials.css';
import '../styles/GroupClasses.css';

const SNEHA_IMAGE =
  "https://res.cloudinary.com/db9wu2abk/image/upload/v1790528607/ChatGPT_Image_Sep_27_2026_10_33_12_PM_qqb7g2.png";

const groupResultsImages = [
  "https://res.cloudinary.com/db9wu2abk/image/upload/v1792155914/3_qvk7xu.png",
  "https://res.cloudinary.com/db9wu2abk/image/upload/v1792155913/20_tajodo.png",
  "https://res.cloudinary.com/db9wu2abk/image/upload/v1792154871/26_a1qj7y.png",
  "https://res.cloudinary.com/db9wu2abk/image/upload/v1792154870/23_cipiei.png",
  "https://res.cloudinary.com/db9wu2abk/image/upload/v1792154867/13_f9mgkc.png",
  "https://res.cloudinary.com/db9wu2abk/image/upload/v1792154867/24_csv0jc.png",
  "https://res.cloudinary.com/db9wu2abk/image/upload/v1792154866/1_1_g73sbf.png",
  "https://res.cloudinary.com/db9wu2abk/image/upload/v1792154866/3_nspcxv.png",
];

const testimonialVideos = [
  { type: 'video', src: "https://res.cloudinary.com/db9wu2abk/video/upload/v1776880292/SaveClip.App_AQN_ghmhtUGRA8PRBbaQ8No0k7Xit-mJ6jpHxFE1qab_tC74Jb6PaQMh0XVwPcaBsdrfD_AWKtV8G_hSLdc7HKYE_h1gskz.mp4" },
  { type: 'video', src: "https://res.cloudinary.com/db9wu2abk/video/upload/v1776880253/SaveClip.App_AQPIvWV2JBoK1KtRG9z6z1-Mys_orkl8xCVwvOaYxoNKrayRZsHIH6oFX4x5JHbvElTMP7vE1QPTO0J84fmJYzyq_gyy1za.mp4" },
  { type: 'video', src: "https://res.cloudinary.com/db9wu2abk/video/upload/v1776880252/SaveClip.App_AQOySzByWsARja6PkmhAPolkzNtXCa4T_Eq0J97YufecnAeE_Zn24YJwWNXIlhB1moNU-1oiyaT62pGxuGN-bKG3_yxtut8.mp4" },
  { type: 'video', src: "https://res.cloudinary.com/db9wu2abk/video/upload/v1776880252/SaveClip.App_AQNrNfdseFa2M_22ViOeyWZqkd0AO7eby6z6tBI0f2Deq0aewFuToFKwNroxYldIp6TU_QV1f0BbUq4WnbKR6HXnQxtWY7fcwXZG0gY_pe4nb4.mp4" },
  { type: 'video', src: "https://res.cloudinary.com/db9wu2abk/video/upload/v1776880235/SaveClip.App_AQPdoKsnFU9bQ21EEM9CjlmL3g-1NmoUDIOB1OcRyWhQjsDmZV4AnZhTur-qRCuDesdio5REERSKjUTp1WY7idW-_cyasgm.mp4" },
  { type: 'fathom', src: "https://fathom.video/embed/8mFPKSt_wnpSGxs_41-T8yMtcYxisegH?autoplay=0" },
  { type: 'fathom', src: "https://fathom.video/embed/xYsMUnRsoNHXLnuk4xgScBnVe1oG_Rg4?autoplay=0" },
  { type: 'fathom', src: "https://fathom.video/embed/SZmNBrG4EXB6Ks2rhjMs-sL6yCeVZSzz?autoplay=0" },
  { type: 'fathom', src: "https://fathom.video/embed/doAvYnYwFaK7GYbBvQgNcTzYxP5wSk3p?autoplay=0" },
  { type: 'fathom', src: "https://fathom.video/embed/YxG9RmTdvsKQ8K85CScXuQ-YixPaABjW?autoplay=0" },
  { type: 'fathom', src: "https://fathom.video/embed/JHfnQhRkdDRyNsyWNRdxUWjAY2yBp3vx?autoplay=0" },
];

const SNEHA_ENROLL_PATH = "/enroll?program=group-classes&coach=sneha";

const getSlotIcon = (time) => {
  const t = time.toLowerCase();
  if (t.startsWith('6:30')) return Sunrise;
  if (t.startsWith('7:30')) return Sun;
  if (t.startsWith('9:30')) return Coffee;
  if (t.startsWith('6:00')) return Sunset;
  if (t.startsWith('7:00')) return Moon;
  return Clock;
};

const GroupClasses = () => {
  const d = groupClassesData;
  const resultsTrackRef = useRef(null);
  const [resultIndex, setResultIndex] = useState(0);
  const videoTrackRef = useRef(null);
  const [videoIndex, setVideoIndex] = useState(0);

  const scrollResults = (dir) => {
    const track = resultsTrackRef.current;
    if (!track) return;
    const cardWidth = track.firstChild?.offsetWidth + 20 || 350;
    const next = dir === 'next'
      ? Math.min(resultIndex + 1, groupResultsImages.length - 1)
      : Math.max(resultIndex - 1, 0);
    setResultIndex(next);
    track.scrollTo({ left: next * cardWidth, behavior: 'smooth' });
  };

  const handleResultsScroll = () => {
    const track = resultsTrackRef.current;
    if (!track) return;
    const cardWidth = track.firstChild?.offsetWidth + 20 || 350;
    const idx = Math.min(Math.round(track.scrollLeft / cardWidth), groupResultsImages.length - 1);
    setResultIndex(idx);
  };

  const scrollVideo = (dir) => {
    const track = videoTrackRef.current;
    if (!track) return;
    const cardWidth = track.firstChild?.offsetWidth + 16 || 300;
    const next = dir === 'next'
      ? Math.min(videoIndex + 1, testimonialVideos.length - 1)
      : Math.max(videoIndex - 1, 0);
    setVideoIndex(next);
    track.scrollTo({ left: next * cardWidth, behavior: 'smooth' });
  };

  const handleVideoScroll = () => {
    const track = videoTrackRef.current;
    if (!track) return;
    const cardWidth = track.firstChild?.offsetWidth + 16 || 300;
    const idx = Math.round(track.scrollLeft / cardWidth);
    setVideoIndex(idx);
  };

  const scrollToPrograms = () => {
    const el = document.getElementById('gc-programs');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('gc-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -30px 0px',
      }
    );

    const animElements = document.querySelectorAll(
      '.gc-anim-heading, .gc-anim-card, .gc-anim-price, .gc-anim-result, .gc-anim-cta'
    );
    animElements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="gc-page">

      {/* Back */}
      <div className="gc-back">
        <Link to="/" className="gc-back__link">
          <ArrowLeft size={16} />
          Back to Home
        </Link>
      </div>

      {/* SECTION 1 — HERO */}
      <section className="gc-hero gc-anim-heading">
        <div className="gc-hero__left">
          <div className="gc-hero__badge">
            <Instagram size={15} color="#FF6835" />
            <span>Trusted by 100k+ fitness enthusiasts on Instagram</span>
          </div>

          <h1 className="gc-hero__title">
            Online Group Classes
            <span className="gc-hero__title--orange">For Postpartum Women</span>
          </h1>

          <p className="gc-hero__sub">
            Join mothers rebuilding their strength, confidence and energy through guided online fitness training.
          </p>

          <div className="gc-hero__actions">
            <Link to={SNEHA_ENROLL_PATH} className="gc-hero__btn-primary">
              Book Demo Class
            </Link>
            <button
              type="button"
              onClick={scrollToPrograms}
              className="gc-hero__btn-secondary"
            >
              Explore Programs
            </button>
          </div>
        </div>

        <div className="gc-hero__right">
          <div className="gc-hero__video-placeholder">
            <span className="gc-hero__play-circle">
              <Play size={26} fill="currentColor" style={{ marginLeft: '3px' }} />
            </span>
            <span className="gc-hero__placeholder-text">Video Coming Soon</span>
          </div>

          <div className="gc-hero__floating-card">
            <img
              src={SNEHA_IMAGE}
              alt="Coach Sneha"
              className="gc-hero__floating-avatar"
            />
            <div>
              <span className="gc-hero__floating-name">Coach Sneha</span>
              <span className="gc-hero__floating-status">Online Live</span>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2 — MEET YOUR COACH */}
      <section className="gc-section gc-section--warm">
        <div className="gc-coach-grid">
          <div className="gc-coach__photo-col gc-anim-card">
            <div className="gc-coach__photo-card">
              <img
                src={SNEHA_IMAGE}
                alt="Sneha Munian"
                className="gc-coach__photo"
                loading="lazy"
              />
            </div>
            <div className="gc-coach__photo-badge">
              <Check size={16} color="#FF6835" />
              <span>Certified Personal Trainer</span>
            </div>
          </div>

          <div className="gc-coach__info-col gc-anim-heading">
            <h2 className="gc-coach__heading">Meet Your Coach</h2>
            <div className="gc-coach__accent-bar" />

            <h3 className="gc-coach__name">Sneha Munian</h3>
            <p className="gc-coach__role">Certified Personal Trainer</p>

            <ul className="gc-coach__bullets">
              {[
                "Certified Personal Trainer",
                "Specialised in postpartum fitness",
                "Helping mums rebuild strength safely",
              ].map((item, i) => (
                <li key={i} className="gc-coach__bullet">
                  <span className="gc-coach__bullet-icon">
                    <Check size={14} />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <Link to={SNEHA_ENROLL_PATH} className="gc-hero__btn-primary">
              Book Demo Class <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 3 — REAL RESULTS (TRANSFORMATIONS) */}
      <section className="gc-section">
        <div className="gc-section__header gc-anim-heading">
          <span className="section-eyebrow">Transformations</span>
          <h2 className="gc-section__title">Real Results</h2>
        </div>
        <div className="gc-results-wrap">
          <button
            type="button"
            className="gc-results-arrow gc-results-arrow--left"
            onClick={() => scrollResults('prev')}
            aria-label="Previous results"
          >
            <ChevronLeft size={22} />
          </button>

          <div className="gc-results-track" ref={resultsTrackRef} onScroll={handleResultsScroll}>
            {groupResultsImages.map((src, i) => (
              <div key={i} className="gc-results-card gc-anim-result">
                <img
                  src={src}
                  alt={`Real Result ${i + 1}`}
                  className="gc-results-img"
                  loading="lazy"
                  draggable={false}
                />
              </div>
            ))}
          </div>

          <button
            type="button"
            className="gc-results-arrow gc-results-arrow--right"
            onClick={() => scrollResults('next')}
            aria-label="Next results"
          >
            <ChevronRight size={22} />
          </button>
        </div>

        <div className="gc-results-dots">
          {groupResultsImages.map((_, i) => (
            <button
              key={i}
              type="button"
              className={`testi-dot ${i === resultIndex ? 'testi-dot--active' : ''}`}
              onClick={() => {
                setResultIndex(i);
                const track = resultsTrackRef.current;
                if (!track) return;
                const cardWidth = track.firstChild?.offsetWidth + 20 || 350;
                track.scrollTo({ left: i * cardWidth, behavior: 'smooth' });
              }}
              aria-label={`Result ${i + 1}`}
            />
          ))}
        </div>
      </section>

      {/* SECTION 4 — PROGRAMS */}
      {d.plans && d.plans.length > 0 && (
        <section className="gc-section" id="gc-programs">
          <div className="gc-section__header gc-anim-heading">
            <span className="section-eyebrow">Pricing Plans</span>
            <h2 className="gc-section__title">Choose Your Batch Plan</h2>
          </div>
          <div className="gc-plans">
            {d.plans.map((plan) => (
              <div key={plan.id} className={`gc-plan-card gc-anim-card ${plan.popular ? 'gc-plan-card--popular' : ''}`}>
                {plan.popular && <span className="gc-plan-card__badge">Most Popular</span>}
                <div className="gc-plan-card__duration">{plan.duration}</div>
                {plan.sessions && <div className="gc-plan-card__sessions">{plan.sessions}</div>}
                <div className="pricing-card__price-wrap">
                  {plan.originalPrice && <span className="pricing-card__original">{plan.originalPrice}</span>}
                  <div className="pricing-card__price">{plan.price}</div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* SECTION 5 — BATCH TIMINGS + WHAT YOU GET */}
      <section className="gc-section">
        <div className="gc-section__header gc-anim-heading">
          <span className="section-eyebrow">Batch Timings</span>
          <h2 className="gc-section__title">Available Time Slots</h2>
          <p className="gc-section__sub">All slots run Monday to Saturday. Sunday is rest day.</p>
        </div>
        <div className="gc-slots">
          {d.slots.map((slot) => {
            const SlotIcon = getSlotIcon(slot.time);
            return (
              <div key={slot.id} className="gc-slot gc-anim-card">
                {slot.tag && <span className="gc-slot__tag">{slot.tag}</span>}
                <div className="gc-slot__head">
                  <span className="gc-slot__icon">
                    <SlotIcon size={22} />
                  </span>
                  <div className="gc-slot__time">{slot.time}</div>
                </div>
                <div className="gc-slot__label">{slot.label}</div>
                <p className="gc-slot__desc">{slot.desc}</p>
                <div className="gc-slot__days">
                  <Clock size={13} />
                  {slot.days}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="gc-section gc-section--warm">
        <div className="gc-section__header gc-anim-heading">
          <span className="section-eyebrow">What You Get</span>
          <h2 className="gc-section__title">Everything Included</h2>
        </div>
        <div className="gc-includes">
          {d.includes.map((item, i) => (
            <div key={i} className="gc-include-card gc-anim-card">
              <div className="gc-include-card__icon">
                <Check size={18} />
              </div>
              <div>
                <h3 className="gc-include-card__title">
                  {typeof item === 'string' ? item : item.title}
                </h3>
                {typeof item === 'object' && item.desc && (
                  <p className="gc-include-card__desc">{item.desc}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 6 — HOW IT WORKS + MID-PAGE CTA */}
      <section className="gc-section">
        <div className="gc-section__header gc-anim-heading">
          <span className="section-eyebrow">How It Works</span>
          <h2 className="gc-section__title">4 Simple Steps</h2>
        </div>
        <div className="gc-steps">
          {d.howItWorks.map((step, i) => (
            <div key={i} className="gc-step gc-anim-card">
              <div className="gc-step__number">{step.step}</div>
              <div className="gc-step__body">
                <h3 className="gc-step__title">{step.title}</h3>
                <p className="gc-step__desc">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="gc-mid-cta gc-anim-cta">
          <Link to={SNEHA_ENROLL_PATH} className="gc-hero__btn-primary">
            Book My Spot — Step 1 of 2 <ArrowRight size={17} />
          </Link>
        </div>
      </section>

      {/* SECTION 7 — REAL CLIENTS, REAL TESTIMONIALS */}
      <section className="gc-section gc-section--warm">
        <div className="gc-section__header gc-anim-heading">
          <span className="section-eyebrow">Client Stories</span>
          <h2 className="gc-section__title">Real Clients. Real Results.</h2>
        </div>

        <div className="testi-videos-wrap" style={{ marginTop: 0, maxWidth: 'var(--max-width)', marginInline: 'auto', padding: 0 }}>
          <div className="testi-carousel-wrap">
            <button
              type="button"
              className={`testi-arrow testi-arrow--left ${videoIndex === 0 ? 'testi-arrow--disabled' : ''}`}
              onClick={() => scrollVideo('prev')}
              aria-label="Previous"
              disabled={videoIndex === 0}
            >
              <ChevronLeft size={22} />
            </button>

            <div
              className="testi-track"
              ref={videoTrackRef}
              onScroll={handleVideoScroll}
            >
              {testimonialVideos.map((item, i) => (
                <div key={i} className="testi-card testi-card--video-player">
                  {item.type === 'fathom' ? (
                    <iframe
                      src={item.src}
                      title={`Client Story ${i + 1}`}
                      scrolling="no"
                      allowFullScreen
                      allow="encrypted-media *; fullscreen *;"
                      style={{
                        width: '100%',
                        height: '100%',
                        border: 'none',
                        display: 'block',
                      }}
                    />
                  ) : (
                    <video
                      src={item.src}
                      controls
                      preload="metadata"
                      playsInline
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        display: 'block',
                      }}
                    >
                      Your browser does not support video.
                    </video>
                  )}
                </div>
              ))}
            </div>

            <button
              type="button"
              className={`testi-arrow testi-arrow--right ${videoIndex >= testimonialVideos.length - 1 ? 'testi-arrow--disabled' : ''}`}
              onClick={() => scrollVideo('next')}
              aria-label="Next"
              disabled={videoIndex >= testimonialVideos.length - 1}
            >
              <ChevronRight size={22} />
            </button>
          </div>

          <div className="testi-dots">
            {testimonialVideos.map((_, i) => (
              <button
                key={i}
                type="button"
                className={`testi-dot ${i === videoIndex ? 'testi-dot--active' : ''}`}
                onClick={() => {
                  setVideoIndex(i);
                  const track = videoTrackRef.current;
                  if (!track) return;
                  const cardWidth = track.firstChild?.offsetWidth + 16 || 300;
                  track.scrollTo({ left: i * cardWidth, behavior: 'smooth' });
                }}
                aria-label={`Video ${i + 1}`}
              />
            ))}
          </div>

          <p className="testi-counter">
            {videoIndex + 1} / {testimonialVideos.length}
          </p>
        </div>
      </section>

      {/* SECTION 8 — FAQ */}
      <FAQ />

      {/* SECTION 9 — BOTTOM CTA */}
      <section className="gc-section gc-section--dark">
        <div className="gc-bottom-cta gc-anim-cta">
          <h2 className="gc-bottom-cta__title">Ready to Join Sneha&apos;s Group?</h2>
          <p className="gc-bottom-cta__sub">
            Limited spots per batch. Book your place today.
          </p>
          <Link to={SNEHA_ENROLL_PATH} className="gc-hero__btn-primary">
            Book My Spot — Step 1 of 2 <ArrowRight size={17} />
          </Link>
        </div>
      </section>

    </div>
  );
};

export default GroupClasses;
