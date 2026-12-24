import React, { createContext, useContext, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, X } from 'lucide-react';
import { COUNTRY_CODES, STAGE_OPTIONS, submitLead } from '../lib/submitLead';
import '../styles/LeadForm.css';

const STEPS = [
  { key: 'name', type: 'text', question: 'Full name', placeholder: 'Enter your full name' },
  { key: 'phone', type: 'phone', question: 'WhatsApp number', placeholder: 'Digits only (e.g. 9876543210)' },
  { key: 'email', type: 'email', question: 'Email', placeholder: 'you@example.com' },
  { key: 'city', type: 'text', question: 'City and country', placeholder: 'e.g. Mumbai, India' },
  {
    key: 'stage',
    type: 'choice',
    question: 'How long since your baby was born?',
    options: STAGE_OPTIONS,
  },
  {
    key: 'delivery',
    type: 'choice',
    question: 'Type of delivery:',
    options: ['Normal', 'C-section'],
  },
  {
    key: 'goal',
    type: 'choice',
    question: 'What do you want to change most?',
    options: ['Belly / mummy tummy', 'Weight', 'Back pain', 'Energy', 'Strength', 'Other'],
  },
  {
    key: 'coaching',
    type: 'choice',
    question: 'Which coaching are you interested in?',
    options: [
      'Personalized 12-week online',
      '1:1 online sessions',
      'In-person (home)',
      'Not sure',
    ],
  },
  {
    key: 'invest',
    type: 'choice',
    question: 'Are you ready to invest in a coach in the next 2 weeks?',
    options: ['Yes, ready now', "Yes, if it's the right fit", 'Not right now'],
  },
  {
    key: 'decisionMaker',
    type: 'choice',
    question: 'Will anyone else be part of the decision (e.g. husband)?',
    options: ['No, I decide', 'Yes, my husband/family'],
  },
  {
    key: 'bestTime',
    type: 'choice',
    question: 'Best time to call you:',
    options: ['Morning', 'Afternoon', 'Evening'],
  },
];

const INITIAL_ANSWERS = {
  name: '',
  countryCode: '+91',
  phone: '',
  email: '',
  city: '',
  stage: '',
  delivery: '',
  goal: '',
  coaching: '',
  invest: '',
  decisionMaker: '',
  bestTime: '',
};

const LeadFormContext = createContext({
  openLeadForm: () => {},
  closeLeadForm: () => {},
});

/**
 * Returns { openLeadForm, closeLeadForm } for triggering the 11-step lead modal.
 */
export function useLeadForm() {
  return useContext(LeadFormContext);
}

/**
 * Provides global modal state and renders the 11-step LeadForm overlay.
 */
export function LeadFormProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false);
  const [source, setSource] = useState('Website form');

  const openLeadForm = (nextSource) => {
    setSource(typeof nextSource === 'string' && nextSource.trim() ? nextSource : 'Website form');
    setIsOpen(true);
  };

  const closeLeadForm = () => setIsOpen(false);

  return (
    <LeadFormContext.Provider value={{ openLeadForm, closeLeadForm }}>
      {children}
      {isOpen && <LeadForm source={source} onClose={closeLeadForm} />}
    </LeadFormContext.Provider>
  );
}

function validateStep(step, answers) {
  const val = (answers[step.key] || '').trim();
  if (step.type === 'phone') {
    if (!val) return 'Please enter your WhatsApp number.';
    if (!/^\d{7,15}$/.test(val)) return 'Please enter digits only (7 to 15 digits).';
    return '';
  }
  if (step.type === 'email') {
    if (!val) return 'Please enter your email address.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) return 'Please enter a valid email address.';
    return '';
  }
  if (!val) return 'This field is required.';
  return '';
}

export default function LeadForm({ source = 'Website form', onClose }) {
  const navigate = useNavigate();
  const [stepIdx, setStepIdx] = useState(0);
  const [answers, setAnswers] = useState(INITIAL_ANSWERS);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const currentStep = STEPS[stepIdx];
  const progressPct = Math.round(((stepIdx + 1) / STEPS.length) * 100);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape' && !submitting) onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose, submitting]);

  const finishSubmit = async (finalAnswers) => {
    if (submitting) return;
    setSubmitting(true);
    setError('');
    try {
      const { route } = await submitLead(finalAnswers, { source, formType: 'lead' });
      onClose();
      navigate(route);
    } finally {
      setSubmitting(false);
    }
  };

  const handleNext = (e) => {
    if (e) e.preventDefault();
    const err = validateStep(currentStep, answers);
    if (err) {
      setError(err);
      return;
    }
    setError('');
    if (stepIdx < STEPS.length - 1) {
      setStepIdx((prev) => prev + 1);
    } else {
      finishSubmit(answers);
    }
  };

  const handleSelectChoice = (option) => {
    if (submitting) return;
    const updated = { ...answers, [currentStep.key]: option };
    setAnswers(updated);
    setError('');
    if (stepIdx < STEPS.length - 1) {
      setStepIdx((prev) => prev + 1);
    } else {
      finishSubmit(updated);
    }
  };

  const handleBack = () => {
    if (submitting || stepIdx === 0) return;
    setError('');
    setStepIdx((prev) => prev - 1);
  };

  return (
    <div
      className="lf-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lf-question-heading"
      onClick={(e) => {
        if (e.target === e.currentTarget && !submitting) onClose();
      }}
    >
      <form className="lf-modal" onSubmit={handleNext} noValidate>
        <div className="lf-header">
          <div className="lf-header__top">
            <span className="lf-step-count">
              Step {stepIdx + 1} of {STEPS.length}
            </span>
            <button
              type="button"
              className="lf-close-btn"
              onClick={onClose}
              aria-label="Close form"
              disabled={submitting}
            >
              <X size={20} />
            </button>
          </div>
          <div className="lf-progress-track">
            <div className="lf-progress-fill" style={{ width: `${progressPct}%` }} />
          </div>
        </div>

        <div className="lf-body">
          <h2 id="lf-question-heading" className="lf-question">
            {currentStep.question}
          </h2>

          {currentStep.type === 'text' && (
            <input
              type="text"
              className="lf-input"
              value={answers[currentStep.key]}
              onChange={(e) => {
                setAnswers({ ...answers, [currentStep.key]: e.target.value });
                if (error) setError('');
              }}
              placeholder={currentStep.placeholder}
              autoFocus
            />
          )}

          {currentStep.type === 'email' && (
            <input
              type="email"
              className="lf-input"
              value={answers.email}
              onChange={(e) => {
                setAnswers({ ...answers, email: e.target.value });
                if (error) setError('');
              }}
              placeholder={currentStep.placeholder}
              autoFocus
            />
          )}

          {currentStep.type === 'phone' && (
            <div className="lf-phone-row">
              <select
                className="lf-select"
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
                type="tel"
                inputMode="numeric"
                className="lf-input"
                value={answers.phone}
                onChange={(e) => {
                  setAnswers({ ...answers, phone: e.target.value });
                  if (error) setError('');
                }}
                placeholder={currentStep.placeholder}
                autoFocus
              />
            </div>
          )}

          {currentStep.type === 'choice' && (
            <div className="lf-options">
              {currentStep.options.map((option) => {
                const selected = answers[currentStep.key] === option;
                return (
                  <button
                    key={option}
                    type="button"
                    className={`lf-option-card ${selected ? 'lf-option-card--selected' : ''}`}
                    onClick={() => handleSelectChoice(option)}
                    disabled={submitting}
                  >
                    <span>{option}</span>
                    {selected && <Check size={18} />}
                  </button>
                );
              })}
            </div>
          )}

          {error && (
            <p className="lf-error" role="alert">
              {error}
            </p>
          )}
        </div>

        <div className="lf-footer">
          {stepIdx > 0 && (
            <button
              type="button"
              className="lf-btn lf-btn--back"
              onClick={handleBack}
              disabled={submitting}
            >
              <ArrowLeft size={17} /> Back
            </button>
          )}
          <button type="submit" className="lf-btn lf-btn--next" disabled={submitting}>
            {stepIdx === STEPS.length - 1 ? (submitting ? 'Submitting...' : 'Submit') : 'Next'}{' '}
            {stepIdx < STEPS.length - 1 && <ArrowRight size={17} />}
          </button>
        </div>
      </form>
    </div>
  );
}
