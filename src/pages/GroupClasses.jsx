import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  Award,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Coffee,
  Droplets,
  Dumbbell,
  Flame,
  HeartHandshake,
  Home as HomeIcon,
  Lock,
  MessageCircle,
  Moon,
  ShieldCheck,
  Sparkles,
  Star,
  Sun,
  Sunrise,
  Sunset,
  TrendingUp,
  Users,
  Utensils,
  Video,
  Wind,
  XCircle,
  Zap,
} from 'lucide-react';
import FAQ from '../components/FAQ';
import '../styles/GroupClasses.css';

const SNEHA_IMAGE =
  'https://res.cloudinary.com/db9wu2abk/image/upload/v1790528607/ChatGPT_Image_Sep_27_2026_10_33_12_PM_qqb7g2.png';

const SNEHA_CHALLENGE_PATH = '/enroll?program=group-challenge&coach=sneha';

const groupResultsImages = [
  'https://res.cloudinary.com/db9wu2abk/image/upload/v1792155913/20_tajodo.png',
  'https://res.cloudinary.com/db9wu2abk/image/upload/v1792154871/26_a1qj7y.png',
  'https://res.cloudinary.com/db9wu2abk/image/upload/v1792154870/23_cipiei.png',
  'https://res.cloudinary.com/db9wu2abk/image/upload/v1792154867/13_f9mgkc.png',
  'https://res.cloudinary.com/db9wu2abk/image/upload/v1792154867/24_csv0jc.png',
];

const resultsRowTwo = [
  'https://res.cloudinary.com/db9wu2abk/image/upload/v1792154866/1_1_g73sbf.png',
  'https://res.cloudinary.com/db9wu2abk/image/upload/v1792154866/3_nspcxv.png',
  'https://res.cloudinary.com/db9wu2abk/image/upload/v1797313530/25_lrfbd8.png',
  'https://res.cloudinary.com/db9wu2abk/image/upload/v1797313529/24_ynv15u.png',
  'https://res.cloudinary.com/db9wu2abk/image/upload/v1797313529/36_zip73y.png',
];

const testimonialRowOne = [
  'https://res.cloudinary.com/db9wu2abk/video/upload/v1797313716/AQOc7pK2qlXpgu-gr1eXtXkYj3jwtbrPiJtChIjThMOFTC6N-gW5POLHiUWIG8nuKjlcefmbtka4psGX5ib9883Zd3S798sv_n8eiki.mp4',
  'https://res.cloudinary.com/db9wu2abk/video/upload/v1797313715/AQPLaVglSYSesGGMDzqz1pWW5pZ3EJ_SBEgO2aBBlPIbhAtQlfYIsnt2uKm0cqkbfG_0Y0AWdyeMeWUmf71jf13KSXGomgzB_x6vuls.mp4',
  'https://res.cloudinary.com/db9wu2abk/video/upload/v1797313712/AQO7naOWU1vUoPY-luVJMoYaibtR86lP8SC086YwlRvIt89rBEc6DW4JFIVsv4lpGLz_APePStRJv0tyurYwU3gby7BWE_YJ_uvtsej.mp4',
  'https://res.cloudinary.com/db9wu2abk/video/upload/v1797313712/AQPokEheMKHA0UuVcjdYr10URkicWhLqRZluD7xORlcdtcMkN4slymp9vys9AryLm89k19pB3dT54syNxqb250vWGbVhtx4f_icu7s1.mp4',
];

const testimonialRowTwo = [
  'https://res.cloudinary.com/db9wu2abk/video/upload/v1797313712/AQMf0xQEWWiPMziYVj_PZ3epsvUcaDd2KWT_a1GpdTG2pIUGhUHYQkNwewiOJEbMI_hSKpQVRIYDobFAIAcoufAhUmYkepRD_fzvpay.mp4',
  'https://res.cloudinary.com/db9wu2abk/video/upload/v1776880292/SaveClip.App_AQN_ghmhtUGRA8PRBbaQ8No0k7Xit-mJ6jpHxFE1qab_tC74Jb6PaQMh0XVwPcaBsdrfD_AWKtV8G_hSLdc7HKYE_h1gskz.mp4',
  'https://res.cloudinary.com/db9wu2abk/video/upload/v1776880252/SaveClip.App_AQNrNfdseFa2M_22ViOeyWZqkd0AO7eby6z6tBI0f2Deq0aewFuToFKwNroxYldIp6TU_QV1f0BbUq4WnbKR6HXnQxtWY7fcwXZG0gY_pe4nb4.mp4',
  'https://res.cloudinary.com/db9wu2abk/video/upload/v1776880252/SaveClip.App_AQOySzByWsARja6PkmhAPolkzNtXCa4T_Eq0J97YufecnAeE_Zn24YJwWNXIlhB1moNU-1oiyaT62pGxuGN-bKG3_yxtut8.mp4',
];

const marqueeItems = [
  { icon: Zap, bold: 'Special Offer:', text: '5-Day Postpartum Recovery Challenge for ₹497' },
  { icon: Flame, text: 'Price increases to ', strike: '₹1,660', suffix: ' tomorrow' },
  { icon: ShieldCheck, text: '100% Money-Back Guarantee' },
  { icon: Calendar, text: 'Live · New Batch Weekly · 10 AM, 4 PM & 7 PM IST' },
];

const experienceCards = [
  {
    icon: Video,
    title: 'Live Coach-Led Recovery Sessions',
    desc: 'Every day live on Zoom with Coach Sneha and team. No random workouts, no pre-recorded confusion — just guided, real-time recovery support.',
  },
  {
    icon: HomeIcon,
    title: 'Safe, Home-Based Movements',
    desc: 'No equipment. No gym. Gentle, corrective movements designed specifically for DR, mummy pouch, leaks, and weak core.',
  },
  {
    icon: Wind,
    title: 'Core & Pelvic Floor Reconnection',
    desc: 'Learn how to activate, breathe, and control pressure step-by-step so your belly, hernia risk, and leakage don’t worsen.',
  },
  {
    icon: Activity,
    title: 'Posture & Daily Movement Corrections',
    desc: 'Fix the small daily habits (feeding, lifting, sitting) that increase internal pressure and delay healing.',
  },
  {
    icon: HeartHandshake,
    title: 'Recovery for Real Mom Life',
    desc: 'Feel stronger, more stable, and more energetic with recovery habits that combine corrective movement and simple postpartum nutrition for everyday life.',
  },
  {
    icon: MessageCircle,
    title: 'Live Guidance & Form Corrections',
    desc: 'Clear instructions, real-time feedback, and adjustments so you’re not just moving — you’re healing safely and correctly.',
  },
  {
    icon: Utensils,
    title: 'Postpartum Nutrition That Supports Healing',
    desc: 'Simple, practical nutrition guidance to reduce bloating, support tissue healing, improve energy, and fuel recovery without crash dieting or restrictive meal plans.',
  },
];

const fiveDaySchedule = [
  {
    day: 'Day 1',
    num: 1,
    icon: Wind,
    title: 'Breathing + Legs Activation',
    desc: 'Breathing exercises for DR and mummy tummy + gentle leg workout to improve stability safely.',
  },
  {
    day: 'Day 2',
    num: 2,
    icon: HeartHandshake,
    title: 'Mobility + Core Connection',
    desc: 'Pelvic floor and hip mobility for pain relief + core & pelvic floor connection and light strengthening.',
  },
  {
    day: 'Day 3',
    num: 3,
    icon: Activity,
    title: 'Yoga + Do’s & Don’ts',
    desc: 'Safe yoga flow + what to do and what to avoid if you have DR or umbilical hernia.',
  },
  {
    day: 'Day 4',
    num: 4,
    icon: Droplets,
    title: 'Leak & Pain Relief Day',
    desc: 'Urine leakage exercises + pain management + posture correction and easier walking mechanics.',
  },
  {
    day: 'Day 5',
    num: 5,
    icon: Flame,
    title: 'Fat Loss + Nutrition Reset',
    desc: 'Learn why postpartum fat loss isn’t about eating less. Discover simple nutrition habits that support healing, reduce bloating, improve energy, and help your body recover safely.',
  },
];

const soundLikeYouItems = [
  {
    before: 'You tried workouts but your ',
    strong: 'belly, Diastasis Recti,',
    mid: ' or ',
    strong2: 'leaks',
    after: ' never improved.',
  },
  {
    before: 'Every “free challenge” gave motivation, ',
    strong: 'but no real healing.',
  },
  {
    before: 'You’re ',
    strong: 'scared',
    after: ' to exercise because you don’t want to worsen DR or leakage.',
  },
  {
    before: 'Your mummy pouch doesn’t ',
    strong: 'change',
    after: ' no matter how hard you try.',
  },
  {
    before: 'You’re tired of guessing and want structured guidance that ',
    strong: 'actually makes sense.',
  },
];

const offerCards = [
  {
    icon: Flame,
    title: '5-Day Recovery Challenge',
    value: '₹2,700',
    desc: 'Try the exact daily movements that fix mummy belly and leaks. See how it feels to have a stronger core in just one week.',
  },
  {
    icon: Activity,
    title: 'DR (Diastasis Recti) Gap Check & Analysis',
    value: '₹900',
    desc: 'Learn the proper way to check your belly gap. Understand if your gap is closing or if your workouts are making it wider.',
  },
  {
    icon: ShieldCheck,
    title: 'Core & Pelvic Floor Readiness Check',
    value: '₹900',
    desc: 'Know whether your core is actually ready for exercise — or why starting now could worsen symptoms.',
  },
  {
    icon: Dumbbell,
    title: 'Postural & Alignment Diagnosis',
    value: '₹900',
    desc: 'Assessment of posture, spinal alignment, and daily positions that directly affect healing and pain.',
  },
  {
    icon: Utensils,
    title: 'Personalized Nutrition Review',
    value: '₹1,100',
    desc: 'Identify the food habits slowing your recovery and receive simple postpartum-safe nutrition guidance to support tissue healing, reduce bloating, improve energy, and complement your recovery exercises.',
  },
  {
    icon: Sparkles,
    title: '"How to Start Exercising Postpartum" Safety Guide',
    value: '₹900',
    desc: 'When to start • What to avoid • How to return to exercise without worsening DR, leaks, or pain.',
  },
  {
    icon: Award,
    title: '20 Things Every Postpartum Mom Needs to Know',
    value: '₹900',
    desc: 'Critical do’s and don’ts most mothers are never told — but wish they knew earlier.',
  },
];

const whyItWorksCards = [
  {
    num: '01',
    icon: Wind,
    title: 'Breathing & Pressure Control',
    desc: 'Stops belly push-out, protects DR & pelvic floor.',
  },
  {
    num: '02',
    icon: HeartHandshake,
    title: 'Core + Pelvic Floor Reconnection',
    desc: 'Muscles reconnect before they strengthen.',
  },
  {
    num: '03',
    icon: Activity,
    title: 'Stress & Nervous System Load',
    desc: 'Healing doesn’t happen in survival mode.',
  },
  {
    num: '04',
    icon: Utensils,
    title: 'Postpartum-Supportive Nutrition',
    desc: 'Supports tissue healing, hormone recovery, energy levels, and sustainable fat loss without restrictive dieting.',
  },
  {
    num: '05',
    icon: Sunrise,
    title: 'Daily Movement Mistakes',
    desc: 'Lifting, feeding & sitting corrected first.',
  },
];

const resultsMumsNotice = [
  'Belly feels flatter (without crunches)',
  'Urine leaks reduce or stop',
  'Back pain eases',
  'Less bloating after meals',
  'Digestion feels lighter',
  'Better recovery between sessions',
  'Energy improves',
  'Confidence returns',
];

const recapItems = [
  { title: '5-Day Recovery Challenge', value: '₹2,700' },
  { title: 'DR (Diastasis Recti) Gap Check & Analysis', value: '₹900' },
  { title: 'Core & Pelvic Floor Safety Check', value: '₹900' },
  { title: 'Posture & Back Pain Fix', value: '₹900' },
  { title: 'Personalized Postpartum Nutrition Guide', value: '₹1,100' },
  { title: 'Personalized Welcome Video', value: '₹1,700' },
  { title: 'Safe Exercise Starter Guide', value: '₹900' },
  { title: '20 Mom Secrets Guide', value: '₹900' },
];

/**
 * Animates a numeric value from 0 to target once scrolled into view,
 * while immediately displaying target when prefers-reduced-motion is set.
 */
const AnimatedCounter = ({ target, prefix = '', suffix = '', formatLocale = false }) => {
  const [val, setVal] = useState(0);
  const ref = useRef(null);
  const startedRef = useRef(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setVal(target);
      return;
    }

    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !startedRef.current) {
          startedRef.current = true;
          const duration = 900;
          const start = performance.now();
          const tick = (now) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setVal(Math.round(eased * target));
            if (progress < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  const formatted = formatLocale ? val.toLocaleString('en-US') : val;

  return (
    <span ref={ref}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
};

const GroupClasses = () => {
  const heroRef = useRef(null);
  const finalStripRef = useRef(null);
  const timelineRef = useRef(null);
  const [showStickyBar, setShowStickyBar] = useState(false);
  const [timelineProgress, setTimelineProgress] = useState(0);
  const [mp4Paused, setMp4Paused] = useState(false);
  const [fathomPaused, setFathomPaused] = useState(false);

  /* Sticky CTA: shows after Hero scrolls past, HIDES cleanly once reaching the end strip / footer */
  useEffect(() => {
    const updateStickyVisibility = () => {
      const heroEl = heroRef.current;
      const finalEl = finalStripRef.current;
      if (!heroEl) return;

      const heroRect = heroEl.getBoundingClientRect();
      const pastHero = heroRect.bottom <= 0;

      let reachedEnd = false;
      if (finalEl) {
        const finalRect = finalEl.getBoundingClientRect();
        const vh = window.innerHeight || document.documentElement.clientHeight || 800;
        reachedEnd = finalRect.top <= vh - 20;
      }

      setShowStickyBar(pastHero && !reachedEnd);
    };

    window.addEventListener('scroll', updateStickyVisibility, { passive: true });
    window.addEventListener('resize', updateStickyVisibility, { passive: true });
    updateStickyVisibility();
    return () => {
      window.removeEventListener('scroll', updateStickyVisibility);
      window.removeEventListener('resize', updateStickyVisibility);
    };
  }, []);

  /* Scroll-driven vertical timeline rail progress */
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setTimelineProgress(1);
      return;
    }

    const handleTimelineScroll = () => {
      const el = timelineRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const start = vh * 0.72;
      const total = Math.max(rect.height, 1);
      const raw = (start - rect.top) / total;
      setTimelineProgress(Math.min(Math.max(raw, 0), 1));
    };

    window.addEventListener('scroll', handleTimelineScroll, { passive: true });
    handleTimelineScroll();
    return () => window.removeEventListener('scroll', handleTimelineScroll);
  }, []);

  /* Scroll reveal animations matching reference */
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const animElements = document.querySelectorAll('.gc-reveal');
    if (prefersReduced) {
      animElements.forEach((el) => el.classList.add('gc-in'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('gc-in');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -30px 0px',
      }
    );

    animElements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="gc-page">
      {/* SECTION 0 — TOP ANNOUNCEMENT MARQUEE STRIP */}
      <div className="gc-marquee-bar" role="region" aria-label="Special offer and batch notice">
        <div className="gc-marquee-fade gc-marquee-fade--left" aria-hidden="true" />
        <div className="gc-marquee-fade gc-marquee-fade--right" aria-hidden="true" />
        <div className="gc-marquee-track">
          {[0, 1].map((dup) => (
            <div key={dup} className="gc-marquee-group" aria-hidden={dup === 1}>
              {marqueeItems.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <React.Fragment key={idx}>
                    <span className="gc-marquee-item">
                      <Icon size={14} className="gc-marquee-icon" />
                      <span>
                        {item.bold && <strong>{item.bold} </strong>}
                        {item.text}
                        {item.strike && <s style={{ opacity: 0.72 }}>{item.strike}</s>}
                        {item.suffix || ''}
                      </span>
                    </span>
                    <span className="gc-marquee-dot" aria-hidden="true" />
                  </React.Fragment>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      {/* Back Link */}
      <div className="gc-back">
        <Link to="/" className="gc-back__link">
          <ArrowLeft size={16} />
          Back to Home
        </Link>
      </div>

      {/* SECTION 1 — HERO */}
      <section className="gc-hero-wrap" ref={heroRef}>
        <div className="gc-hero-glow gc-hero-glow--1" aria-hidden="true" />
        <div className="gc-hero-glow gc-hero-glow--2" aria-hidden="true" />

        <div className="gc-container gc-hero-grid">
          {/* Hero Left */}
          <div className="gc-hero-left gc-reveal gc-reveal-up">
            <div className="gc-pill-wrap">
              <span className="gc-pill">
                <span className="gc-pill__dot" />
                For Postpartum Moms · 5-Day Reset
              </span>
            </div>

            <h1 className="gc-hero-title">
              Reduce your <span className="gc-accent">“Mummy Belly”</span> &amp; DR{' '}
              <span className="gc-nowrap">
                by <span className="gc-accent">10–20%</span>
              </span>{' '}
              in just <span className="gc-hero-title--accent">5 days.</span>
            </h1>

            <p className="gc-hero-sub">
              A coach-led postpartum recovery challenge that combines corrective movement,
              postpartum-safe nutrition, and expert guidance to reduce mummy belly &amp; DR,
              restore core stability, and help your body heal from the inside out. Live on Zoom
              with Coach Sneha —{' '}
              <strong>10 AM, 4 PM &amp; 7 PM IST</strong>.
            </p>

            <div className="gc-hero-actions">
              <Link to={SNEHA_CHALLENGE_PATH} className="gc-btn-primary gc-btn-shimmer">
                Start Your 5-Day Reset · ₹497 <ArrowRight size={17} className="gc-btn-arrow" />
              </Link>
              <div className="gc-hero-guarantee">
                <ShieldCheck size={16} color="#FF6835" />
                <span>100% Money-Back Guarantee</span>
              </div>
            </div>

            <div className="gc-hero-trust-row">
              <span className="gc-trust-chip">
                <Calendar size={14} color="#FF6835" />
                Starts Weekly · Mon – Sat
              </span>
              <span className="gc-trust-chip">
                <Clock size={14} color="#FF6835" />
                10 AM, 4 PM &amp; 7 PM IST
              </span>
              <span className="gc-trust-chip">
                <Star size={14} color="#FF6835" fill="#FF6835" />
                Rated 4.9 / 5
              </span>
            </div>
          </div>

          {/* Hero Right Offer Card */}
          <div className="gc-hero-right gc-reveal gc-reveal-scale">
            <div className="gc-hero-card-glow" aria-hidden="true" />
            <div className="gc-hero-card">
              <div className="gc-hero-card__discount-badge">
                <div className="gc-hero-card__discount-label">Today Only</div>
                <div className="gc-hero-card__discount-val">70% OFF</div>
              </div>

              <div className="gc-hero-card__media">
                <img
                  src={SNEHA_IMAGE}
                  alt="Coach Sneha — Postpartum Recovery Method"
                  className="gc-hero-card__img"
                />
                <div className="gc-hero-card__live-float">
                  <span className="gc-live-dot" />
                  <div>
                    <strong>Coach Sneha</strong>
                    <span>Online Live · Zoom</span>
                  </div>
                </div>
              </div>

              <div className="gc-hero-card__body">
                <span className="gc-card-eyebrow">
                  <Sparkles size={12} /> Fit Mom Recovery Method™
                </span>
                <h3 className="gc-hero-card__title">5-Day Postpartum Recovery Challenge</h3>
                <p className="gc-hero-card__meta">
                  Live coach-led + nutrition · Zoom · 3 batch timings
                </p>

                <div className="gc-hero-card__price-row">
                  <span className="gc-hero-card__price">₹497</span>
                  <span className="gc-hero-card__strike">₹1,660</span>
                  <span className="gc-hero-card__save">SAVE ₹1,163</span>
                </div>

                <Link to={SNEHA_CHALLENGE_PATH} className="gc-hero-card__cta gc-btn-shimmer">
                  Reserve My Spot <ArrowRight size={16} className="gc-btn-arrow" />
                </Link>

                <p className="gc-hero-card__foot">
                  <Lock size={12} /> 100% Secure · UPI / Card / NetBanking
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2 — STATS STRIP */}
      <section className="gc-stats-strip">
        <div className="gc-container">
          <div className="gc-stats-grid">
            <div className="gc-stat-item gc-reveal gc-reveal-up">
              <span className="gc-stat-icon">
                <Star size={20} color="#FF6835" fill="#FF6835" />
              </span>
              <div>
                <div className="gc-stat-num">4.9 / 5</div>
                <div className="gc-stat-label">Women 28–45</div>
              </div>
            </div>

            <div className="gc-stat-item gc-reveal gc-reveal-up">
              <span className="gc-stat-icon">
                <Users size={20} color="#FF6835" />
              </span>
              <div>
                <div className="gc-stat-num">
                  <AnimatedCounter target={4000} suffix="+" formatLocale />
                </div>
                <div className="gc-stat-label">Moms recovered</div>
              </div>
            </div>

            <div className="gc-stat-item gc-reveal gc-reveal-up">
              <span className="gc-stat-icon">
                <ShieldCheck size={20} color="#FF6835" />
              </span>
              <div>
                <div className="gc-stat-num">
                  <AnimatedCounter target={100} suffix="%" />
                </div>
                <div className="gc-stat-label">Money-back</div>
              </div>
            </div>

            <div className="gc-stat-item gc-reveal gc-reveal-up">
              <span className="gc-stat-icon">
                <Lock size={20} color="#FF6835" />
              </span>
              <div>
                <div className="gc-stat-num">Secure</div>
                <div className="gc-stat-label">UPI · Cards · NB</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3 — THE EXPERIENCE (7 Icon Cards) */}
      <section className="gc-sec gc-sec--light">
        <div className="gc-container">
          <div className="gc-sec-head gc-reveal gc-reveal-up">
            <span className="gc-pill">
              <span className="gc-pill__dot" />
              The Experience
            </span>
            <h2 className="gc-sec-title">
              Here&apos;s what you&apos;ll experience{' '}
              <span className="gc-accent">in 5 days.</span>
            </h2>
            <p className="gc-sec-sub">
              A simple, live postpartum recovery reset — so you can feel the difference before committing long-term.
            </p>
          </div>

          <div className="gc-exp-grid">
            {experienceCards.map((card, idx) => {
              const Icon = card.icon;
              return (
                <article
                  key={idx}
                  className={`gc-exp-card gc-hover-lift gc-reveal gc-reveal-up ${
                    idx === experienceCards.length - 1 ? 'gc-exp-card--last' : ''
                  }`}
                >
                  <span className="gc-exp-card__icon">
                    <Icon size={22} color="#FF6835" />
                  </span>
                  <h3 className="gc-exp-card__title">{card.title}</h3>
                  <p className="gc-exp-card__desc">{card.desc}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 4 & 5 — YOUR 5-DAY SCHEDULE + DAILY LIVE CLASSES BANNER */}
      <section className="gc-sec gc-sec--warm-grad" id="gc-schedule">
        <div className="gc-container">
          <div className="gc-sec-head gc-reveal gc-reveal-up">
            <span className="gc-pill">
              <span className="gc-pill__dot" />
              Your Schedule
            </span>
            <h2 className="gc-sec-title">Your 5-Day Schedule.</h2>
            <p className="gc-sec-sub">
              Each day builds your recovery step-by-step with live coach guidance at{' '}
              <strong style={{ color: 'var(--color-brand-dark)' }}>
                10 AM, 4 PM &amp; 7 PM IST
              </strong>
              .
            </p>
          </div>

          {/* Alternating Vertical Timeline with Animated Progress Line */}
          <div className="gc-timeline" ref={timelineRef}>
            <div className="gc-timeline__rail" aria-hidden="true" />
            <div
              className="gc-timeline__rail-fill"
              style={{ transform: `scaleY(${timelineProgress})` }}
              aria-hidden="true"
            />
            <ol className="gc-timeline__list">
              {fiveDaySchedule.map((step, idx) => {
                const isEven = idx % 2 === 0;
                const StepIcon = step.icon;
                return (
                  <li key={step.num} className="gc-timeline__item">
                    <div
                      className={`gc-timeline__row ${
                        isEven ? 'gc-timeline__row--left' : 'gc-timeline__row--right'
                      }`}
                    >
                      <div
                        className={`gc-timeline__card-wrap gc-reveal ${
                          isEven ? 'gc-reveal-right' : 'gc-reveal-left'
                        }`}
                      >
                        <span className="gc-timeline__node" aria-hidden="true">
                          {step.num}
                        </span>
                        <div className="gc-timeline__card">
                          <div className="gc-timeline__card-top">
                            <span className="gc-timeline__step-pill">
                              <Calendar size={12} /> {step.day}
                            </span>
                            <span className="gc-timeline__icon-box">
                              <StepIcon size={18} color="#FF6835" />
                            </span>
                          </div>
                          <h3 className="gc-timeline__title">{step.title}</h3>
                          <p className="gc-timeline__desc">{step.desc}</p>
                        </div>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>

          {/* Section 5 Reference Banner Card */}
          <div className="gc-schedule-banner gc-reveal gc-reveal-scale">
            <span className="gc-schedule-banner__pill">
              <Clock size={14} /> Daily Live Classes
            </span>
            <h3 className="gc-schedule-banner__title">
              10 AM, 4 PM &amp; 7 PM IST on Zoom.
            </h3>
            <p className="gc-schedule-banner__sub">
              Choose the batch that fits your schedule.
            </p>
            <div className="gc-schedule-banner__actions">
              <Link to={SNEHA_CHALLENGE_PATH} className="gc-schedule-banner__btn gc-btn-shimmer">
                Get Instant Access · ₹497 <ArrowRight size={16} className="gc-btn-arrow" />
              </Link>
              <p className="gc-schedule-banner__note">100% Money-Back Guarantee</p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6 — DOES THIS SOUND LIKE YOU? */}
      <section className="gc-sec gc-sec--white">
        <div className="gc-container gc-narrow">
          <div className="gc-sec-head gc-reveal gc-reveal-up">
            <span className="gc-pill">
              <span className="gc-pill__dot" />
              Read carefully
            </span>
            <h2 className="gc-sec-title">Does this sound like you?</h2>
          </div>

          <ul className="gc-checklist">
            {soundLikeYouItems.map((item, idx) => (
              <li key={idx} className="gc-checklist__item gc-reveal gc-reveal-up">
                <span className="gc-checklist__icon">
                  <XCircle size={17} color="#FF6835" />
                </span>
                <p>
                  {item.before}
                  <strong className="gc-accent">{item.strong}</strong>
                  {item.mid || ''}
                  {item.strong2 ? <strong className="gc-accent">{item.strong2}</strong> : null}
                  {item.after || ''}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* SECTION 7 — TESTIMONIAL VIDEOS (Continuous Infinite Horizontal Marquee Rows) */}
      <section className="gc-sec gc-sec--warm gc-marquee-section">
        <div className="gc-container">
          <div className="gc-sec-head gc-reveal gc-reveal-up">
            <span className="gc-pill">
              <span className="gc-pill__dot" />
              In their words
            </span>
            <h2 className="gc-sec-title">
              What <span className="gc-accent">MOTHERS</span> say about the{' '}
              <span className="gc-accent">Fit Mom Method</span>.
            </h2>
            <p className="gc-sec-sub">Tap any video to hear it in her own words.</p>
          </div>
        </div>

        <div className="gc-marq-rows">
          {/* Row 1: Continuous Infinite Left Scroll */}
          <div
            className="gc-marq-viewport"
            onMouseEnter={() => setMp4Paused(true)}
            onMouseLeave={() => setMp4Paused(false)}
          >
            <div className="gc-edge-fade gc-edge-fade--left gc-edge-fade--warm" aria-hidden="true" />
            <div className="gc-edge-fade gc-edge-fade--right gc-edge-fade--warm" aria-hidden="true" />
            <div
              className={`gc-marq-track gc-marq-left ${mp4Paused ? 'gc-marq-track--paused' : ''}`}
              style={{ '--gc-marq-dur': '55s' }}
            >
              {[0, 1].map((half) => (
                <div key={`trow1-half-${half}`} className="gc-marq-half" aria-hidden={half === 1}>
                  {[0, 1].map((dup) =>
                    testimonialRowOne.map((src, i) => (
                      <div key={`trow1-${half}-${dup}-${i}`} className="gc-marq-video-card gc-hover-scale">
                        <video
                          src={src}
                          controls
                          preload="metadata"
                          playsInline
                          onPlay={() => setMp4Paused(true)}
                          onPause={() => setMp4Paused(false)}
                          className="gc-marq-video-el"
                        >
                          Your browser does not support video.
                        </video>
                      </div>
                    ))
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Row 2: Continuous Infinite Right Scroll */}
          <div
            className="gc-marq-viewport"
            onMouseEnter={() => setFathomPaused(true)}
            onMouseLeave={() => setFathomPaused(false)}
          >
            <div className="gc-edge-fade gc-edge-fade--left gc-edge-fade--warm" aria-hidden="true" />
            <div className="gc-edge-fade gc-edge-fade--right gc-edge-fade--warm" aria-hidden="true" />
            <div
              className={`gc-marq-track gc-marq-right ${fathomPaused ? 'gc-marq-track--paused' : ''}`}
              style={{ '--gc-marq-dur': '60s' }}
            >
              {[0, 1].map((half) => (
                <div key={`trow2-half-${half}`} className="gc-marq-half" aria-hidden={half === 1}>
                  {[0, 1].map((dup) =>
                    testimonialRowTwo.map((src, i) => (
                      <div key={`trow2-${half}-${dup}-${i}`} className="gc-marq-video-card gc-hover-scale">
                        <video
                          src={src}
                          controls
                          preload="metadata"
                          playsInline
                          onPlay={() => setFathomPaused(true)}
                          onPause={() => setFathomPaused(false)}
                          className="gc-marq-video-el"
                        >
                          Your browser does not support video.
                        </video>
                      </div>
                    ))
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8 — REAL RESULTS (Continuous Infinite Horizontal Marquee Rows) */}
      <section className="gc-sec gc-sec--light gc-marquee-section">
        <div className="gc-container">
          <div className="gc-sec-head gc-reveal gc-reveal-up">
            <span className="gc-pill">
              <span className="gc-pill__dot" />
              Real results
            </span>
            <h2 className="gc-sec-title">
              Super <span className="gc-accent">MOMS</span>. Super Postpartum{' '}
              <span className="gc-accent">Transformations.</span>
            </h2>
            <p className="gc-sec-sub">
              Unedited, real moms — names blurred for privacy.
            </p>
          </div>
        </div>

        <div className="gc-marq-rows">
          <div className="gc-marq-viewport">
            <div className="gc-edge-fade gc-edge-fade--left gc-edge-fade--light" aria-hidden="true" />
            <div className="gc-edge-fade gc-edge-fade--right gc-edge-fade--light" aria-hidden="true" />
            <div className="gc-marq-track gc-marq-right" style={{ '--gc-marq-dur': '58s' }}>
              {[0, 1].map((half) => (
                <div key={`res1-half-${half}`} className="gc-marq-half" aria-hidden={half === 1}>
                  {[0, 1].map((dup) =>
                    groupResultsImages.map((src, i) => (
                      <div key={`res1-${half}-${dup}-${i}`} className="gc-marq-result-card">
                        <img
                          src={src}
                          alt={`Postpartum transformation ${i + 1}`}
                          loading="lazy"
                          draggable={false}
                          className="gc-marq-result-img"
                        />
                      </div>
                    ))
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="gc-marq-viewport">
            <div className="gc-edge-fade gc-edge-fade--left gc-edge-fade--light" aria-hidden="true" />
            <div className="gc-edge-fade gc-edge-fade--right gc-edge-fade--light" aria-hidden="true" />
            <div className="gc-marq-track gc-marq-left" style={{ '--gc-marq-dur': '62s' }}>
              {[0, 1].map((half) => (
                <div key={`res2-half-${half}`} className="gc-marq-half" aria-hidden={half === 1}>
                  {[0, 1].map((dup) =>
                    resultsRowTwo.map((src, i) => (
                      <div key={`res2-${half}-${dup}-${i}`} className="gc-marq-result-card">
                        <img
                          src={src}
                          alt={`Postpartum transformation result ${i + 1}`}
                          loading="lazy"
                          draggable={false}
                          className="gc-marq-result-img"
                        />
                      </div>
                    ))
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 9 — OFFER HEADER */}
      <section className="gc-sec-tight gc-sec--light">
        <div className="gc-container gc-narrow text-center gc-reveal gc-reveal-up">
          <p className="gc-offer-intro__eyebrow">Get Instant Access To</p>
          <h2 className="gc-sec-title">
            Your 5-Day Recovery Trial &amp;
            <br />
            <span className="gc-accent">Personalized Healing &amp; Nutrition Roadmap.</span>
          </h2>
          <p className="gc-offer-intro__sub">
            (Powered by the Fit Mom Postpartum Recovery Method™)
          </p>
        </div>
      </section>

      {/* SECTION 10 — 7 OFFER STACK CARDS + TOTAL VALUE ₹10,000 -> ₹497 */}
      <section className="gc-sec gc-sec--warm" id="gc-pricing">
        <div className="gc-container">
          <div className="gc-offer-grid">
            {offerCards.map((item, idx) => {
              const Icon = item.icon;
              return (
                <article
                  key={idx}
                  className={`gc-stack-card gc-hover-lift gc-reveal gc-reveal-up ${
                    idx === offerCards.length - 1 ? 'gc-stack-card--last' : ''
                  }`}
                >
                  <div className="gc-stack-card__visual">
                    <span className="gc-stack-card__visual-circle">
                      <Icon size={32} color="#FF6835" />
                    </span>
                  </div>

                  <div className="gc-stack-card__body">
                    <h3 className="gc-stack-card__title">{item.title}</h3>
                    <p className="gc-stack-card__val">({item.value} Value)</p>
                    <p className="gc-stack-card__desc">{item.desc}</p>

                    <div className="gc-stack-card__included">
                      <span>
                        <CheckCircle2 size={14} color="#FF6835" /> Instant Access
                      </span>
                      <span className="gc-accent">Included</span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Total Real Value ₹10,000 -> All For Just ₹497 Box */}
          <div className="gc-total-box gc-reveal gc-reveal-scale">
            <p className="gc-total-box__label-muted">Total Real Value</p>
            <p className="gc-total-box__strike">₹10,000</p>
            <p className="gc-total-box__label-dark">All For Just</p>
            <p className="gc-total-box__price">₹497</p>
            <p className="gc-total-box__sub">(Introductory price increasing soon)</p>

            <div className="gc-total-box__cta-wrap">
              <Link to={SNEHA_CHALLENGE_PATH} className="gc-btn-primary gc-btn-shimmer">
                Get Instant Access · ₹497 ONLY <ArrowRight size={17} className="gc-btn-arrow" />
              </Link>
              <p className="gc-total-box__guarantee">
                <ShieldCheck size={14} color="#FF6835" />
                100% Money-Back Guarantee
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 11 & 12 — MEET YOUR GUIDE (Sneha Munian) + 3 STAT COUNTERS */}
      <section className="gc-sec gc-sec--white">
        <div className="gc-container">
          <div className="gc-coach-layout">
            <div className="gc-coach-photo-wrap gc-reveal gc-reveal-right">
              <img
                src={SNEHA_IMAGE}
                alt="Sneha Munian — Certified Personal Trainer & Postpartum Coach"
                className="gc-coach-photo"
                loading="lazy"
              />
            </div>

            <div className="gc-coach-info gc-reveal gc-reveal-left">
              <span className="gc-pill">
                <span className="gc-pill__dot" />
                Meet your guide
              </span>
              <h2 className="gc-coach-title">
                Who is <span className="gc-accent">Sneha Munian</span>
                <br />
                and why she doesn&apos;t teach <u>guesswork</u>.
              </h2>

              <p className="gc-coach-bio">
                Sneha Munian is a <strong>certified personal trainer and postpartum fitness coach</strong> who
                understands that postpartum recovery isn&apos;t just about exercise. It&apos;s about helping
                your body heal through the right movement, nutrition, and daily habits.
              </p>

              <p className="gc-coach-bio">
                She saw too many moms doing “random workouts” that actually made their belly gaps and
                leaks worse. She has helped <strong>4,000+ moms</strong> learn one simple truth:
              </p>

              <blockquote className="gc-coach-quote">
                “Healing isn&apos;t about working harder; it&apos;s about doing the right things in the right order.”
              </blockquote>

              <p className="gc-coach-bio">
                That&apos;s why she created this 5-Day Challenge — so you can try the method first and
                see the results for yourself before spending more money.
              </p>
            </div>
          </div>

          {/* 3 Reference Stat Counter Cards */}
          <div className="gc-coach-stats-grid">
            <div className="gc-coach-stat-card gc-hover-lift gc-reveal gc-reveal-up">
              <span className="gc-coach-stat-card__icon">
                <TrendingUp size={22} color="#FF6835" />
              </span>
              <div className="gc-coach-stat-card__val">
                <AnimatedCounter target={98} suffix="%" />
              </div>
              <div className="gc-coach-stat-card__label">Satisfaction Rate</div>
              <p className="gc-coach-stat-card__desc">
                Customised plans and real accountability = results you can actually sustain.
              </p>
            </div>

            <div className="gc-coach-stat-card gc-hover-lift gc-reveal gc-reveal-up">
              <span className="gc-coach-stat-card__icon">
                <Users size={22} color="#FF6835" />
              </span>
              <div className="gc-coach-stat-card__val">
                <AnimatedCounter target={4000} suffix="+" formatLocale />
              </div>
              <div className="gc-coach-stat-card__label">Lives Transformed</div>
              <p className="gc-coach-stat-card__desc">
                Helped 4,000+ postpartum moms achieve their dream transformation.
              </p>
            </div>

            <div className="gc-coach-stat-card gc-hover-lift gc-reveal gc-reveal-up">
              <span className="gc-coach-stat-card__icon">
                <Zap size={22} color="#FF6835" />
              </span>
              <div className="gc-coach-stat-card__val">
                <AnimatedCounter target={9} suffix=" / 10" />
              </div>
              <div className="gc-coach-stat-card__label">Postpartum mothers</div>
              <p className="gc-coach-stat-card__desc">
                Reported improved energy levels as early as one week of starting the program.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 13 — OUR PROMISE TO YOU */}
      <section className="gc-sec gc-sec--warm">
        <div className="gc-container gc-narrow">
          <div className="gc-promise-box gc-reveal gc-reveal-scale">
            <span className="gc-promise-pill">
              <ShieldCheck size={14} color="#FF6835" />
              Our Promise to You
            </span>
            <h2 className="gc-promise-title">
              Understand your diagnosis before you do anything else.
            </h2>
            <p className="gc-promise-body">
              If this diagnosis and roadmap don&apos;t make you feel clearer, safer, and more
              confident about your next step — we&apos;ll <strong>refund your ₹497 instantly</strong>.
              No questions asked. And yes, you still keep the roadmap.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 14 — WHY THIS WORKS (5 Numbered Cards) */}
      <section className="gc-sec gc-sec--light">
        <div className="gc-container">
          <div className="gc-sec-head gc-reveal gc-reveal-up">
            <span className="gc-pill">
              <span className="gc-pill__dot" />
              Read this before you decide
            </span>
            <h2 className="gc-sec-title">
              Why this <span className="gc-accent">works.</span>
            </h2>
            <p className="gc-sec-sub">
              Most postpartum programs push <em>workouts</em> first. That&apos;s why they fail.
              Fit Mom works because it fixes the systems that actually control postpartum healing —{' '}
              <strong>before exercise</strong>.
            </p>
          </div>

          <div className="gc-why-grid">
            {whyItWorksCards.map((card) => {
              const Icon = card.icon;
              return (
                <article key={card.num} className="gc-why-card gc-hover-lift gc-reveal gc-reveal-up">
                  <div className="gc-why-card__top">
                    <span className="gc-why-card__icon">
                      <Icon size={18} color="#FF6835" />
                    </span>
                    <span className="gc-why-card__num">{card.num}</span>
                  </div>
                  <h3 className="gc-why-card__title">{card.title}</h3>
                  <p className="gc-why-card__desc">{card.desc}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 15 — THE RESULTS ("That's why moms notice…") */}
      <section className="gc-sec gc-sec--warm">
        <div className="gc-container gc-mid-narrow">
          <div className="gc-sec-head gc-reveal gc-reveal-up">
            <span className="gc-pill">
              <span className="gc-pill__dot" />
              The results
            </span>
            <h2 className="gc-sec-title">
              That&apos;s why <span className="gc-accent">moms</span> notice…
            </h2>
          </div>

          <div className="gc-chips-grid">
            {resultsMumsNotice.map((label, idx) => (
              <div key={idx} className="gc-tick-chip gc-hover-lift gc-reveal gc-reveal-up">
                <span className="gc-tick-chip__icon">
                  <Check size={16} color="#FF6835" />
                </span>
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 16 — TWO OPTIONS BLOCK */}
      <section className="gc-sec gc-sec--white">
        <div className="gc-container gc-mid-narrow">
          <div className="gc-sec-head gc-reveal gc-reveal-up">
            <h2 className="gc-sec-title">
              Let&apos;s be honest, <span className="gc-accent">this works</span>.
              <br />
              Now you have <span className="gc-accent">two options</span> from here.
            </h2>
          </div>

          <div className="gc-options-grid">
            <div className="gc-option-card gc-option-card--neutral gc-reveal gc-reveal-right">
              <span className="gc-option-pill gc-option-pill--neutral">Option 1</span>
              <p className="gc-option-text">
                Ignore this, go back to guessing and random workouts, and stay in the same
                situation with your mummy belly, DR, leaks, and confusion.
              </p>
            </div>

            <div className="gc-option-card gc-option-card--brand gc-reveal gc-reveal-left">
              <span className="gc-option-pill gc-option-pill--brand">Option 2</span>
              <p className="gc-option-text gc-option-text--white">
                Take action and get a coach-designed postpartum diagnosis + personalized recovery
                and nutrition roadmap, so you know exactly what&apos;s blocking your recovery and
                what to do next safely.
              </p>
              <Link to={SNEHA_CHALLENGE_PATH} className="gc-option-cta gc-btn-shimmer">
                Take Action · ₹497 <ArrowRight size={16} className="gc-btn-arrow" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ (Reusing Shared Site FAQ) */}
      <FAQ />

      {/* SECTION 17 — FINAL RECAP ("Recap of everything you'll get.") */}
      <section className="gc-sec gc-sec--warm">
        <div className="gc-container gc-narrow">
          <div className="gc-sec-head gc-reveal gc-reveal-up">
            <span className="gc-pill">
              <span className="gc-pill__dot" />
              Final recap
            </span>
            <h2 className="gc-sec-title">
              <span className="gc-accent">Recap</span> of everything you&apos;ll get.
            </h2>
          </div>

          <div className="gc-recap-card gc-reveal gc-reveal-scale">
            <ul className="gc-recap-list">
              {recapItems.map((item, idx) => (
                <li key={idx} className="gc-recap-item">
                  <span className="gc-recap-item__left">
                    <CheckCircle2 size={18} color="#FF6835" className="gc-recap-item__icon" />
                    <span>{item.title}</span>
                  </span>
                  <span className="gc-recap-item__badge">{item.value}</span>
                </li>
              ))}
            </ul>

            <div className="gc-recap-footer">
              <p className="gc-recap-footer__label">Total Value</p>
              <p className="gc-recap-footer__strike">₹10,000</p>

              <p className="gc-recap-footer__label gc-recap-footer__label--mt">
                Get Everything Today For
              </p>
              <p className="gc-recap-footer__price">
                ₹497 <span className="gc-recap-footer__unit">(one-time)</span>
              </p>

              <div className="gc-recap-footer__cta-wrap">
                <Link to={SNEHA_CHALLENGE_PATH} className="gc-btn-primary gc-btn-shimmer">
                  Get Instant Access · ₹497 ONLY <ArrowRight size={17} className="gc-btn-arrow" />
                </Link>
                <p className="gc-recap-footer__note">
                  <ShieldCheck size={14} color="#FF6835" />
                  100% Money-Back Guarantee
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 18 — FINAL CTA STRIP (Reference Dark Radial Band — Sticky Bar hides when reached) */}
      <section className="gc-final-band" ref={finalStripRef} data-final-strip="true">
        <div className="gc-final-band__glow" aria-hidden="true" />
        <div className="gc-container gc-final-band__inner gc-reveal gc-reveal-up">
          <div className="gc-final-band__pill">
            <Flame size={14} /> 70% OFF Today Only
          </div>
          <h2 className="gc-final-band__title">
            Join the 5-Day Postpartum
            <br />
            Recovery Challenge — ₹497.
          </h2>
          <Link to={SNEHA_CHALLENGE_PATH} className="gc-final-band__btn gc-btn-shimmer">
            Get Instant Access <ArrowRight size={18} className="gc-btn-arrow" />
          </Link>
          <p className="gc-final-band__note">100% Money-Back Guarantee</p>
        </div>
      </section>

      {/* FOOTER DISCLAIMER */}
      <footer className="gc-disclaimer-footer">
        <div className="gc-container gc-disclaimer-footer__inner">
          <p className="gc-disclaimer-footer__brand">
            Fit Mom · Coach Sneha Postpartum Recovery Method™
          </p>
          <p className="gc-disclaimer-footer__copy">
            All content, programs and coaching services provided by Fit Mom are intended for
            educational and informational purposes only and do not guarantee specific results.
            This is not medical advice. Always consult a qualified healthcare professional —
            including your obstetrician, gynaecologist, or physiotherapist — before making changes
            to your diet, exercise, or lifestyle during your postpartum recovery. Client results
            and testimonials vary based on individual factors such as consistency, medical history,
            lifestyle, time since delivery, mode of delivery, and adherence to the program.
          </p>
          <p className="gc-disclaimer-footer__copyright">
            © 2026 Fit Mom · Coach Sneha. All rights reserved.
          </p>
        </div>
      </footer>

      {/* CONTINUOUS STICKY BOTTOM CTA BAR (Shows after Hero, hides automatically on Final CTA / End) */}
      <div
        className={`gc-sticky-cta ${showStickyBar ? 'gc-sticky-cta--show' : ''}`}
        aria-hidden={!showStickyBar}
      >
        <div className="gc-sticky-cta__bar">
          <div className="gc-sticky-cta__inner">
            <div className="gc-sticky-cta__meta">
              <ShieldCheck size={15} color="#FF6835" />
              <span>100% Money-Back Guarantee · 10 AM, 4 PM &amp; 7 PM IST</span>
            </div>
            <Link to={SNEHA_CHALLENGE_PATH} className="gc-sticky-cta__btn gc-btn-shimmer">
              Get Instant Access · ₹497 <ArrowRight size={16} className="gc-btn-arrow" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GroupClasses;
