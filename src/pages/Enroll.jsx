import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  CreditCard,
  Heart,
  Lock,
  Shield,
  ShieldCheck,
  Sparkles,
  Tag,
} from 'lucide-react';
import { groupClassesData } from '../data/siteData';
import '../styles/Enroll.css';

const programOptions = [
  { id: '1-month', name: '1 Month Starter Coaching', price: '₹6,000', amount: 6000 },
  { id: '3-months', name: '3 Months Transformation (Most Popular)', price: '₹15,000', amount: 15000, popular: true },
  { id: '6-months', name: '6 Months Recomposition', price: '₹25,000', amount: 25000 },
  { id: '12-months', name: '12 Months Complete Transformation', price: '₹45,000', amount: 45000 },
  { id: 'group-challenge', name: '5-Day Postpartum Recovery Challenge (Special Offer)', price: '₹497', amount: 497, popular: true, isGroupPlan: true },
  { id: 'group-classes', name: 'Online Group Classes — 1 Month (12 Sessions)', price: '₹4,999', amount: 4999, isGroupPlan: true },
  { id: 'group-3-months', name: 'Online Group Classes — 3 Months (36 Sessions)', price: '₹10,999', amount: 10999, isGroupPlan: true },
  { id: '1on1-training', name: 'Online 1-on-1 Live Training (12 Sessions)', price: '₹24,000', amount: 24000 },
];

const batchOptions = [
  'Morning (7:00 AM – 8:00 AM)',
  'Late Morning (8:30 AM – 9:30 AM)',
  'Evening (4:30 PM – 5:30 PM)',
  'Late Evening (6:00 PM – 7:00 PM)',
  'Flexible / 1-on-1 Personal Schedule',
];

const snehaBatchOptions = [
  '10:00 AM IST (Live Zoom)',
  '4:00 PM IST (Live Zoom)',
  '7:00 PM IST (Live Zoom)',
  ...groupClassesData.slots.map((slot) => `${slot.label} (${slot.time})`),
];

const instantAccessBonuses = [
  { title: 'DR Gap Check & Analysis', value: '₹900' },
  { title: 'Core & Pelvic Floor Safety Check', value: '₹900' },
  { title: 'Posture & Back Pain Fix', value: '₹900' },
  { title: 'Tummy-Flattening Food Guide', value: '₹1,100' },
  { title: 'Personalized Welcome Video', value: '₹1,700' },
  { title: 'Safe Exercise Starter Guide', value: '₹900' },
  { title: '20 Mom Secrets Guide', value: '₹900' },
];

const Enroll = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const defaultProgId = searchParams.get('program') || '3-months';
  const isSnehaFlow = searchParams.get('coach') === 'sneha';

  const visiblePrograms = isSnehaFlow
    ? programOptions.filter((p) => p.isGroupPlan)
    : programOptions.filter((p) => p.id !== 'group-3-months' && p.id !== 'group-challenge');

  const [selectedProgram, setSelectedProgram] = useState(
    visiblePrograms.find((p) => p.id === defaultProgId) || visiblePrograms[0] || programOptions[1]
  );

  // Standard Abhi form state
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    city: '',
    batch: batchOptions[0],
  });

  // Sneha 5-Day Challenge Checkout form state
  const [snForm, setSnForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    city: '',
    phone: '',
    occupation: '',
    batch: snehaBatchOptions[0],
  });
  const [addRecordings, setAddRecordings] = useState(false);
  const [addPrivateCall, setAddPrivateCall] = useState(false);
  const [showCoupon, setShowCoupon] = useState(false);
  const [couponCode, setCouponCode] = useState('');
  const [couponMsg, setCouponMsg] = useState('');
  const [summaryOpen, setSummaryOpen] = useState(false);

  const [errors, setErrors] = useState({});

  useEffect(() => {
    const prog = visiblePrograms.find((p) => p.id === searchParams.get('program'));
    if (prog) {
      setSelectedProgram(prog);
    } else if (isSnehaFlow) {
      setSelectedProgram(visiblePrograms[0]);
    }
  }, [searchParams, isSnehaFlow]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSnChange = (e) => {
    const { name, value } = e.target;
    setSnForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const validateAbhi = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Full Name is required';
    if (!form.phone.trim()) errs.phone = 'Phone Number is required';
    else if (!/^[6-9]\d{9}$/.test(form.phone.trim())) errs.phone = 'Enter a valid 10-digit mobile number';
    if (!form.email.trim()) errs.email = 'Email Address is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) errs.email = 'Enter a valid email address';
    if (!form.city.trim()) errs.city = 'City is required';
    return errs;
  };

  const validateSneha = () => {
    const errs = {};
    if (!snForm.firstName.trim()) errs.firstName = 'First Name is required';
    if (!snForm.lastName.trim()) errs.lastName = 'Last Name is required';
    if (!snForm.email.trim()) errs.email = 'Email Address is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(snForm.email.trim())) errs.email = 'Enter a valid email address';
    if (!snForm.city.trim()) errs.city = 'Town / City is required';
    if (!snForm.phone.trim()) errs.phone = 'Phone Number is required';
    else if (!/^[6-9]\d{9}$/.test(snForm.phone.trim())) errs.phone = 'Enter a valid 10-digit mobile number';
    if (!snForm.occupation) errs.occupation = 'Please select an option';
    return errs;
  };

  const handleSubmitAbhi = (e) => {
    e.preventDefault();
    const errs = validateAbhi();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    const payload = {
      name: form.name.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      city: form.city.trim(),
      programName: selectedProgram.name,
      programId: selectedProgram.id,
      amount: selectedProgram.amount,
      price: selectedProgram.price,
      batch: form.batch,
      coach: 'abhi',
      createdAt: new Date().toISOString(),
    };

    localStorage.setItem('abhiEnrollData', JSON.stringify(payload));
    navigate('/payment');
  };

  const baseAmount = 497;
  const recordingsFee = addRecordings ? 500 : 0;
  const privateCallFee = addPrivateCall ? 1500 : 0;
  const snehaTotal = baseAmount + recordingsFee + privateCallFee;

  const handleSubmitSneha = (e) => {
    e.preventDefault();
    const errs = validateSneha();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    const addOns = [];
    if (addRecordings) addOns.push('5-Day Recordings (+₹500)');
    if (addPrivateCall) addOns.push('Private 1:1 Call with Coach Sneha (+₹1,500)');

    const programLabel =
      addOns.length > 0
        ? `5-Day Postpartum Recovery Challenge + ${addOns.join(' + ')}`
        : '5-Day Postpartum Recovery Challenge';

    const payload = {
      name: `${snForm.firstName.trim()} ${snForm.lastName.trim()}`,
      phone: snForm.phone.trim(),
      email: snForm.email.trim(),
      city: snForm.city.trim(),
      occupation: snForm.occupation,
      programName: programLabel,
      programId: 'group-challenge',
      amount: snehaTotal,
      price: `₹${snehaTotal.toLocaleString('en-IN')}`,
      batch: snForm.batch,
      addOns,
      coach: 'sneha',
      createdAt: new Date().toISOString(),
    };

    localStorage.setItem('abhiEnrollData', JSON.stringify(payload));
    navigate('/payment');
  };

  /* ============================================================
     SNEHA 5-DAY CHALLENGE CHECKOUT VIEW (Matches Reference Screenshot)
     ============================================================ */
  if (isSnehaFlow) {
    return (
      <div className="sn-page">
        {/* Top Brand Bar */}
        <header className="sn-topbar">
          <div className="sn-topbar__inner">
            <Link to="/group-classes" className="sn-brand">
              <span className="sn-brand__mark">
                <Heart size={16} fill="#FFFFFF" color="#FFFFFF" />
              </span>
              <span className="sn-brand__name">FIT MOM · COACH SNEHA</span>
            </Link>

            <Link to="/group-classes" className="sn-back-link">
              <ArrowLeft size={16} /> Back
            </Link>
          </div>
        </header>

        <main className="sn-container">
          {/* Header with Staggered Entrance Reveal */}
          <div className="sn-header">
            <span className="sn-header__pill sn-fade-up" style={{ '--sn-delay': '0ms' }}>
              <Sparkles size={13} color="#FF6835" /> 5-DAY POSTPARTUM RECOVERY CHALLENGE
            </span>
            <h1 className="sn-header__title sn-fade-up" style={{ '--sn-delay': '80ms' }}>
              Add Your Payment Details.
            </h1>
            <p className="sn-header__sub sn-fade-up" style={{ '--sn-delay': '150ms' }}>
              One step away from your live recovery reset.
            </p>
          </div>

          {/* Mobile Sticky Order Bump Bar (< 920px) */}
          <div className="sn-mobile-bumps">
            <div className="sn-mobile-bumps__inner">
              <div className="sn-mobile-bumps__head">
                <span className="sn-mobile-bumps__eyebrow">✨ Add to your order</span>
                <span className="sn-mobile-bumps__total">
                  Total <strong>₹{snehaTotal.toLocaleString('en-IN')}</strong>
                </span>
              </div>

              <div className="sn-mobile-bumps__grid">
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={addRecordings}
                  onClick={() => setAddRecordings((v) => !v)}
                  className={`sn-mobile-bump-btn ${
                    addRecordings ? 'sn-mobile-bump-btn--active' : 'sn-bump-idle'
                  }`}
                >
                  <span className={`sn-checkbox sn-bump-check ${addRecordings ? 'sn-checkbox--checked' : ''}`}>
                    {addRecordings && <Check size={12} color="#FFFFFF" strokeWidth={3} />}
                  </span>
                  <span className="sn-mobile-bump-btn__text">
                    <strong>Recordings, all 5 days</strong>
                    <span>{addRecordings ? 'Added ✓' : 'Tap to add'}</span>
                  </span>
                  <span className="sn-mobile-bump-btn__price">
                    <span className={addRecordings ? '' : 'sn-bump-price'}>+₹500</span>
                  </span>
                </button>

                <button
                  type="button"
                  role="checkbox"
                  aria-checked={addPrivateCall}
                  onClick={() => setAddPrivateCall((v) => !v)}
                  className={`sn-mobile-bump-btn ${
                    addPrivateCall ? 'sn-mobile-bump-btn--active' : 'sn-bump-idle'
                  }`}
                >
                  <span className={`sn-checkbox sn-bump-check ${addPrivateCall ? 'sn-checkbox--checked' : ''}`}>
                    {addPrivateCall && <Check size={12} color="#FFFFFF" strokeWidth={3} />}
                  </span>
                  <span className="sn-mobile-bump-btn__text">
                    <strong>1:1 call with Coach Sneha</strong>
                    <span>{addPrivateCall ? 'Added ✓' : 'Tap to add'}</span>
                  </span>
                  <span className="sn-mobile-bump-btn__price">
                    <span className={addPrivateCall ? '' : 'sn-bump-price'}>+₹1,500</span>
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* 2-Column Checkout Grid */}
          <div className="sn-grid">
            {/* LEFT COLUMN: FORM + ORDER BUMPS */}
            <form
              className="sn-card sn-form-col sn-fade-up"
              style={{ '--sn-delay': '210ms' }}
              onSubmit={handleSubmitSneha}
              noValidate
            >
              <div className="sn-card__head">
                <h2 className="sn-card__title">Your Details</h2>
                <p className="sn-card__sub">
                  We&apos;ll send your Zoom link and welcome guide to this email.
                </p>
              </div>

              {/* First + Last Name */}
              <div className="sn-row-2">
                <div className="sn-field">
                  <label className="sn-label">
                    First Name <span>*</span>
                  </label>
                  <input
                    type="text"
                    name="firstName"
                    value={snForm.firstName}
                    onChange={handleSnChange}
                    placeholder="Priya"
                    className={`sn-input ${errors.firstName ? 'sn-input--error' : ''}`}
                  />
                  {errors.firstName && <span className="sn-error">{errors.firstName}</span>}
                </div>

                <div className="sn-field">
                  <label className="sn-label">
                    Last Name <span>*</span>
                  </label>
                  <input
                    type="text"
                    name="lastName"
                    value={snForm.lastName}
                    onChange={handleSnChange}
                    placeholder="Sharma"
                    className={`sn-input ${errors.lastName ? 'sn-input--error' : ''}`}
                  />
                  {errors.lastName && <span className="sn-error">{errors.lastName}</span>}
                </div>
              </div>

              {/* Email */}
              <div className="sn-field">
                <label className="sn-label">
                  Email Address <span>*</span>
                </label>
                <input
                  type="email"
                  name="email"
                  value={snForm.email}
                  onChange={handleSnChange}
                  placeholder="priya@example.com"
                  className={`sn-input ${errors.email ? 'sn-input--error' : ''}`}
                />
                {errors.email && <span className="sn-error">{errors.email}</span>}
              </div>

              {/* Town / City */}
              <div className="sn-field">
                <label className="sn-label">
                  Town / City <span>*</span>
                </label>
                <input
                  type="text"
                  name="city"
                  value={snForm.city}
                  onChange={handleSnChange}
                  placeholder="Mumbai"
                  className={`sn-input ${errors.city ? 'sn-input--error' : ''}`}
                />
                {errors.city && <span className="sn-error">{errors.city}</span>}
              </div>

              {/* Phone with +91 prefix */}
              <div className="sn-field">
                <label className="sn-label">
                  Phone Number (WhatsApp) <span>*</span>
                </label>
                <div className={`sn-phone-wrap ${errors.phone ? 'sn-phone-wrap--error' : ''}`}>
                  <span className="sn-phone-prefix">🇮🇳 +91</span>
                  <input
                    type="tel"
                    name="phone"
                    maxLength={10}
                    value={snForm.phone}
                    onChange={handleSnChange}
                    placeholder="9876543210"
                    className="sn-phone-input"
                  />
                </div>
                {errors.phone && <span className="sn-error">{errors.phone}</span>}
              </div>

              {/* Working professional or homemaker */}
              <div className="sn-field">
                <label className="sn-label">
                  Are you a working professional or homemaker? <span>*</span>
                </label>
                <select
                  name="occupation"
                  value={snForm.occupation}
                  onChange={handleSnChange}
                  className={`sn-input ${errors.occupation ? 'sn-input--error' : ''}`}
                >
                  <option value="">Select an option</option>
                  <option value="Working Professional">Working Professional</option>
                  <option value="Homemaker">Homemaker</option>
                  <option value="Business Owner / Freelancer">Business Owner / Freelancer</option>
                </select>
                {errors.occupation && <span className="sn-error">{errors.occupation}</span>}
              </div>

              {/* Preferred Batch Timing */}
              <div className="sn-field">
                <label className="sn-label">
                  Preferred Batch Timing <span>*</span>
                </label>
                <select
                  name="batch"
                  value={snForm.batch}
                  onChange={handleSnChange}
                  className="sn-input"
                >
                  {snehaBatchOptions.map((b, i) => (
                    <option key={i} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
              </div>

              {/* Coupon Bar */}
              <div className="sn-coupon-box">
                <button
                  type="button"
                  className="sn-coupon-toggle"
                  onClick={() => setShowCoupon((prev) => !prev)}
                >
                  <Tag size={14} color="#FF6835" />
                  <span>Have a coupon? Click here to enter your code</span>
                </button>
                {showCoupon && (
                  <div className="sn-coupon-row">
                    <input
                      type="text"
                      value={couponCode}
                      onChange={(e) => {
                        setCouponCode(e.target.value);
                        setCouponMsg('');
                      }}
                      placeholder="Enter coupon code"
                      className="sn-input sn-coupon-input"
                    />
                    <button
                      type="button"
                      className="sn-coupon-apply"
                      onClick={() =>
                        setCouponMsg(
                          couponCode.trim()
                            ? 'Special ₹497 (70% OFF) offer price is already applied!'
                            : 'Enter a coupon code first.'
                        )
                      }
                    >
                      Apply
                    </button>
                  </div>
                )}
                {couponMsg && <p className="sn-coupon-msg">{couponMsg}</p>}
              </div>

              {/* ORDER BUMP 1 — Challenge recordings (Animated Marching SVG Border + Shine + Nudge) */}
              <div
                role="checkbox"
                aria-checked={addRecordings}
                tabIndex={0}
                onClick={() => setAddRecordings((v) => !v)}
                onKeyDown={(e) => {
                  if (e.key === ' ' || e.key === 'Enter') {
                    e.preventDefault();
                    setAddRecordings((v) => !v);
                  }
                }}
                className={`sn-bump-card ${
                  addRecordings ? 'sn-bump-card--active' : 'sn-bump-idle'
                }`}
              >
                {!addRecordings && (
                  <svg className="sn-bump-border" aria-hidden="true">
                    <rect
                      x="1"
                      y="1"
                      width="calc(100% - 2px)"
                      height="calc(100% - 2px)"
                      rx="14"
                      ry="14"
                      fill="none"
                      strokeWidth="2"
                      stroke="#F59E0B"
                    />
                  </svg>
                )}

                <div className="sn-bump-card__top">
                  <div className="sn-bump-card__check-col">
                    <span
                      className={`sn-checkbox sn-bump-check ${
                        addRecordings ? 'sn-checkbox--checked' : ''
                      }`}
                    >
                      {addRecordings && <Check size={13} color="#FFFFFF" strokeWidth={3} />}
                    </span>
                    <div>
                      <span className="sn-bump-badge sn-bump-badge--rec">
                        <span className="sn-bump-badge-dot" aria-hidden="true" />
                        Recommended
                      </span>
                      <h3 className="sn-bump-title">Challenge recordings, all 5 days</h3>
                    </div>
                  </div>
                  <span className="sn-bump-price-wrap">
                    <span className={addRecordings ? 'sn-bump-price--static' : 'sn-bump-price'}>
                      + ₹500
                    </span>
                  </span>
                </div>

                <p className="sn-bump-desc">
                  Attend live, then keep all 5 days for good. Rewatch and redo the exercises whenever you need.
                </p>

                <ul className="sn-bump-list">
                  <li>
                    <Check size={14} color="#16A34A" />
                    <span>Full recordings of all 5 live sessions</span>
                  </li>
                  <li>
                    <Check size={14} color="#16A34A" />
                    <span>Lifetime access, no expiry date</span>
                  </li>
                  <li>
                    <Check size={14} color="#16A34A" />
                    <span>Catch up if a feed or nap clashes with a live session</span>
                  </li>
                  <li>
                    <Check size={14} color="#16A34A" />
                    <span>Redo the exercises at your own pace, as many times as you need</span>
                  </li>
                  <li>
                    <Check size={14} color="#16A34A" />
                    <span>Your live seat is still included in the ₹497</span>
                  </li>
                </ul>

                <div className="sn-bump-cta-text">
                  {addRecordings ? (
                    '✓ ADDED FOR ₹500'
                  ) : (
                    <>
                      <span className="sn-bump-nudge" aria-hidden="true">
                        👉
                      </span>{' '}
                      TAP TO ADD FOR ₹500 MORE
                    </>
                  )}
                </div>
              </div>

              {/* ORDER BUMP 2 — Private 1:1 call with Coach Sneha */}
              <div
                role="checkbox"
                aria-checked={addPrivateCall}
                tabIndex={0}
                onClick={() => setAddPrivateCall((v) => !v)}
                onKeyDown={(e) => {
                  if (e.key === ' ' || e.key === 'Enter') {
                    e.preventDefault();
                    setAddPrivateCall((v) => !v);
                  }
                }}
                className={`sn-bump-card ${
                  addPrivateCall ? 'sn-bump-card--active' : 'sn-bump-idle'
                }`}
              >
                {!addPrivateCall && (
                  <svg className="sn-bump-border" aria-hidden="true">
                    <rect
                      x="1"
                      y="1"
                      width="calc(100% - 2px)"
                      height="calc(100% - 2px)"
                      rx="14"
                      ry="14"
                      fill="none"
                      strokeWidth="2"
                      stroke="#F59E0B"
                    />
                  </svg>
                )}

                <div className="sn-bump-card__top">
                  <div className="sn-bump-card__check-col">
                    <span
                      className={`sn-checkbox sn-bump-check ${
                        addPrivateCall ? 'sn-checkbox--checked' : ''
                      }`}
                    >
                      {addPrivateCall && <Check size={13} color="#FFFFFF" strokeWidth={3} />}
                    </span>
                    <div>
                      <span className="sn-bump-badge sn-bump-badge--one">
                        <span className="sn-bump-badge-dot" aria-hidden="true" />
                        One-on-one
                      </span>
                      <h3 className="sn-bump-title">Private 1:1 call with Coach Sneha</h3>
                    </div>
                  </div>
                  <span className="sn-bump-price-wrap">
                    <span className={addPrivateCall ? 'sn-bump-price--static' : 'sn-bump-price'}>
                      + ₹1,500
                    </span>
                  </span>
                </div>

                <p className="sn-bump-desc">
                  Coach Sneha takes your call herself. You do the exercises with her, and she tells you what to do next.
                </p>

                <ul className="sn-bump-list">
                  <li>
                    <Check size={14} color="#16A34A" />
                    <span>A private one-on-one call, not a group session</span>
                  </li>
                  <li>
                    <Check size={14} color="#16A34A" />
                    <span>Do the recovery exercises live with her</span>
                  </li>
                  <li>
                    <Check size={14} color="#16A34A" />
                    <span>Suggestions based on how your core and pelvic floor respond</span>
                  </li>
                  <li>
                    <Check size={14} color="#16A34A" />
                    <span>Ask your questions directly, with no group and no waiting</span>
                  </li>
                  <li>
                    <Check size={14} color="#16A34A" />
                    <span>Slot booked after registration</span>
                  </li>
                </ul>

                <div className="sn-bump-cta-text">
                  {addPrivateCall ? (
                    '✓ ADDED FOR ₹1,500'
                  ) : (
                    <>
                      <span className="sn-bump-nudge" aria-hidden="true">
                        👉
                      </span>{' '}
                      TAP TO ADD FOR ₹1,500 MORE
                    </>
                  )}
                </div>
              </div>

              {/* Submit Button with Shimmer Sweep */}
              <button type="submit" className="sn-submit-btn sn-btn-shimmer">
                Place Your Order · ₹{snehaTotal.toLocaleString('en-IN')}{' '}
                <ArrowRight size={18} className="sn-btn-arrow" />
              </button>

              <p className="sn-sec-line">
                <Lock size={12} /> 100% Secure · UPI / Bank Transfer · Instant Guarantee
              </p>

              <p className="sn-privacy-line">
                Your personal data will be used to process your enrollment, send your Zoom link, and confirm your spot on WhatsApp.
              </p>

              <div className="sn-badges-box">
                <div className="sn-badges-title">100% SECURE &amp; SAFE PAYMENTS</div>
                <div className="sn-badges-row">
                  <span className="sn-pay-pill">VISA</span>
                  <span className="sn-pay-pill">Mastercard</span>
                  <span className="sn-pay-pill">RuPay</span>
                  <span className="sn-pay-pill">UPI</span>
                  <span className="sn-pay-pill">NetBanking</span>
                </div>
              </div>
            </form>

            {/* RIGHT COLUMN: ORDER SUMMARY (Collapsible on Mobile, Sticky on Desktop) */}
            <aside className="sn-summary-wrap sn-fade-up" style={{ '--sn-delay': '170ms' }}>
              <div className="sn-summary-card">
                {/* Mobile Accordion Trigger */}
                <button
                  type="button"
                  aria-expanded={summaryOpen}
                  onClick={() => setSummaryOpen((prev) => !prev)}
                  className="sn-summary-accordion-btn"
                >
                  <div>
                    <span className="sn-summary__eyebrow">ORDER SUMMARY</span>
                    <span className="sn-summary-accordion-hint">Tap to view details</span>
                  </div>
                  <div className="sn-summary-accordion-right">
                    <span className="sn-summary-accordion-price">
                      ₹{snehaTotal.toLocaleString('en-IN')}
                    </span>
                    <span className="sn-summary-accordion-chevron">
                      <ChevronDown
                        size={15}
                        color="#E5521A"
                        style={{
                          transform: summaryOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                          transition: 'transform 0.2s ease',
                        }}
                      />
                    </span>
                  </div>
                </button>

                <div className={`sn-summary-details ${summaryOpen ? 'sn-summary-details--open' : ''}`}>
                  <div className="sn-summary__desktop-head">
                    <span className="sn-summary__eyebrow">ORDER SUMMARY</span>
                  </div>
                  <h2 className="sn-summary__title">5-Day Postpartum Recovery Challenge</h2>

                <div className="sn-summary__time-pill">
                  <Clock size={12} /> 10 AM, 4 PM &amp; 7 PM IST · Live on Zoom
                </div>

                {/* Main Product Row */}
                <div className="sn-summary__product">
                  <div className="sn-summary__product-icon">5-DAY</div>
                  <div className="sn-summary__product-info">
                    <strong>5-Day Recovery Challenge × 1</strong>
                    <span>Live · Coach-led · Zoom</span>
                  </div>
                  <div className="sn-summary__product-price">₹497</div>
                </div>

                {/* Selected Add-ons */}
                {addRecordings && (
                  <div className="sn-summary__addon-row">
                    <span>Challenge recordings, all 5 days</span>
                    <strong>+ ₹500</strong>
                  </div>
                )}
                {addPrivateCall && (
                  <div className="sn-summary__addon-row">
                    <span>Private 1:1 call with Coach Sneha</span>
                    <strong>+ ₹1,500</strong>
                  </div>
                )}

                {/* Plus 7 Instant-Access Bonuses */}
                <div className="sn-summary__bonuses">
                  <div className="sn-summary__bonuses-head">PLUS 7 INSTANT-ACCESS BONUSES</div>
                  <ul>
                    {instantAccessBonuses.map((b, i) => (
                      <li key={i}>
                        <span className="sn-bonus-name">
                          <CheckCircle2 size={14} color="#FF6835" />
                          <span>{b.title}</span>
                        </span>
                        <span className="sn-bonus-val">{b.value}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Totals */}
                <div className="sn-summary__totals">
                  <div className="sn-summary__sub-row">
                    <span>Subtotal</span>
                    <span>₹{snehaTotal.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="sn-summary__sub-row">
                    <span>Total Bonus Value</span>
                    <span className="sn-summary__bonus-strike">₹7,300</span>
                  </div>
                  <div className="sn-summary__total-row">
                    <span>TOTAL</span>
                    <strong>₹{snehaTotal.toLocaleString('en-IN')}.00</strong>
                  </div>
                </div>

                <div className="sn-summary__method-box">
                  <CreditCard size={18} color="#FF6835" />
                  <div>
                    <strong>UPI · QR Code · Bank Transfer</strong>
                    <span>Complete payment cleanly on Step 2.</span>
                  </div>
                </div>

                <div className="sn-summary__guarantee">
                  <ShieldCheck size={14} color="#FF6835" />
                  <span>100% Money-Back Guarantee</span>
                </div>
                </div>
              </div>
            </aside>
          </div>
        </main>
      </div>
    );
  }

  /* ============================================================
     DEFAULT COACH ABHI ENROLLMENT FLOW (Preserved Untouched)
     ============================================================ */
  return (
    <div className="enroll-page">
      <div className="enroll-container">
        <div className="enroll-back">
          <Link to="/" className="enroll-back__link">
            <ArrowLeft size={16} /> Back to Home
          </Link>
        </div>

        <div className="enroll-header">
          <span className="section-eyebrow">STEP 1 OF 2</span>
          <h1 className="enroll-header__title">Student Registration</h1>
          <p className="enroll-header__sub">
            Fill in your details below to reserve your slot with Coach Abhi.
          </p>
        </div>

        <div className="enroll-grid">
          <form className="enroll-card" onSubmit={handleSubmitAbhi} noValidate>
            <h2 className="enroll-card__title">Personal Details</h2>

            <div className="enroll-field">
              <label className="enroll-label">Full Name *</label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Enter your full name"
                className={`enroll-input ${errors.name ? 'enroll-input--error' : ''}`}
              />
              {errors.name && <span className="enroll-error">{errors.name}</span>}
            </div>

            <div className="enroll-grid-2">
              <div className="enroll-field">
                <label className="enroll-label">Phone Number (WhatsApp) *</label>
                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="10-digit mobile number"
                  maxLength={10}
                  className={`enroll-input ${errors.phone ? 'enroll-input--error' : ''}`}
                />
                {errors.phone && <span className="enroll-error">{errors.phone}</span>}
              </div>

              <div className="enroll-field">
                <label className="enroll-label">City *</label>
                <input
                  type="text"
                  name="city"
                  value={form.city}
                  onChange={handleChange}
                  placeholder="Your city (e.g. Mumbai)"
                  className={`enroll-input ${errors.city ? 'enroll-input--error' : ''}`}
                />
                {errors.city && <span className="enroll-error">{errors.city}</span>}
              </div>
            </div>

            <div className="enroll-field">
              <label className="enroll-label">Email Address *</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className={`enroll-input ${errors.email ? 'enroll-input--error' : ''}`}
              />
              {errors.email && <span className="enroll-error">{errors.email}</span>}
            </div>

            <hr className="enroll-divider" />

            <h2 className="enroll-card__title">Program &amp; Batch Selection</h2>

            <div className="enroll-field">
              <label className="enroll-label">Select Program *</label>
              <div className="enroll-program-options">
                {visiblePrograms.map((prog) => (
                  <div
                    key={prog.id}
                    className={`enroll-program-card ${
                      selectedProgram.id === prog.id ? 'enroll-program-card--selected' : ''
                    }`}
                    onClick={() => setSelectedProgram(prog)}
                  >
                    {prog.popular && <span className="enroll-program-badge">Popular</span>}
                    <div className="enroll-program-card__info">
                      <span className="enroll-program-card__name">{prog.name}</span>
                      <span className="enroll-program-card__price">{prog.price}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="enroll-field">
              <label className="enroll-label">Preferred Batch / Time Slot *</label>
              <select
                name="batch"
                value={form.batch}
                onChange={handleChange}
                className="enroll-select"
              >
                {batchOptions.map((b, i) => (
                  <option key={i} value={b}>
                    {b}
                  </option>
                ))}
              </select>
            </div>

            <button type="submit" className="enroll-submit-btn">
              Proceed to Payment <ArrowRight size={18} />
            </button>

            <p className="enroll-note">
              🔒 100% Secure registration. Next step: Payment details &amp; UTR confirmation.
            </p>
          </form>

          <div className="enroll-sidebar">
            <div className="enroll-summary-card">
              <h3 className="enroll-summary__title">Selected Order</h3>

              <div className="enroll-summary__row">
                <span>Program</span>
                <strong>{selectedProgram.name}</strong>
              </div>

              <div className="enroll-summary__row">
                <span>Total Amount</span>
                <strong className="enroll-summary__amount">{selectedProgram.price}</strong>
              </div>

              <ul className="enroll-summary__features">
                <li>
                  <CheckCircle2 size={15} color="#FF6835" /> Personal guidance with Coach Abhi
                </li>
                <li>
                  <CheckCircle2 size={15} color="#FF6835" /> Custom Indian Diet &amp; Home Workouts
                </li>
                <li>
                  <CheckCircle2 size={15} color="#FF6835" /> DR Healing &amp; Core Restoration
                </li>
                <li>
                  <CheckCircle2 size={15} color="#FF6835" /> Daily WhatsApp Support
                </li>
              </ul>

              <div className="enroll-trust-badge">
                <Shield size={16} />
                <span>7-Day Money Back Guarantee</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Enroll;
