const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content'];

/**
 * Reads UTM parameters from the current URL and stores any missing ones in sessionStorage.
 */
export function captureUtm() {
  if (typeof window === 'undefined') return;
  try {
    const params = new URLSearchParams(window.location.search);
    UTM_KEYS.forEach((key) => {
      const existing = window.sessionStorage.getItem(key);
      const fromUrl = params.get(key);
      if (!existing && fromUrl && fromUrl.trim()) {
        window.sessionStorage.setItem(key, fromUrl.trim());
      }
    });
  } catch {
    // Ignore storage access errors in restricted browsing modes
  }
}

/**
 * Returns the stored UTM parameters, falling back to "direct" for any missing value.
 */
export function getUtm() {
  const result = {
    utm_source: 'direct',
    utm_medium: 'direct',
    utm_campaign: 'direct',
    utm_content: 'direct',
  };
  if (typeof window === 'undefined') return result;

  captureUtm();
  try {
    UTM_KEYS.forEach((key) => {
      const val = window.sessionStorage.getItem(key);
      if (val && val.trim()) {
        result[key] = val.trim();
      }
    });
  } catch {
    // Keep "direct" defaults when sessionStorage is unavailable
  }
  return result;
}

captureUtm();
