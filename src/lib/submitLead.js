import { LEAD_WEBHOOK_URL } from '../config/leadConfig';
import { getUtm } from './utm';

export const STAGE_OPTIONS = [
  'Under 6 weeks',
  '6 weeks–6 months',
  '6–12 months',
  '1–2 years',
  '2+ years',
];

export const COUNTRY_CODES = [
  '+91',
  '+1',
  '+44',
  '+971',
  '+61',
  '+65',
  '+966',
  '+46',
  '+974',
  '+968',
  '+965',
  '+60',
  '+64',
];

/**
 * Evaluates qualification, sends the lead payload when configured, persists session state,
 * fires the guarded Lead event, and returns the destination route.
 */
export async function submitLead(answers, { source = 'Website form', formType = 'lead', offer } = {}) {
  const stage = answers.stage || '';
  const invest = answers.invest || '';
  const qualified = stage !== 'Under 6 weeks' && invest !== 'Not right now';

  const payload = {
    ...answers,
    ...(offer ? { offer } : {}),
    formType,
    qualified: qualified ? 'Yes' : 'No',
    source,
    utm: getUtm(),
    submittedAt: new Date().toISOString(),
    pageUrl: typeof window !== 'undefined' ? window.location.href : '',
  };

  if (LEAD_WEBHOOK_URL) {
    try {
      await fetch(LEAD_WEBHOOK_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(payload),
      });
    } catch {
      // Never block the user if the webhook fails
    }
  }

  if (typeof window !== 'undefined') {
    try {
      window.sessionStorage.setItem('lead_name', answers.name || '');
      window.sessionStorage.setItem('lead_email', answers.email || '');
      window.sessionStorage.setItem('lead_qualified', qualified ? 'Yes' : 'No');
      window.sessionStorage.setItem('lead_stage', stage);
    } catch {
      // Ignore storage access errors
    }

    if (window.fbq) {
      window.fbq('track', 'Lead');
    }
  }

  let route = '/thank-you-guide';
  if (stage === 'Under 6 weeks') {
    route = '/thank-you-guide?reason=wait';
  } else if (qualified) {
    route = '/thank-you-call';
  }

  return { qualified, route, payload };
}
