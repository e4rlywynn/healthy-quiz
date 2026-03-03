const STORAGE_KEY = 'initial_referrer';

/**
 * Call once on app startup. Persists the first referrer and never overwrites.
 */
export function captureReferrer() {
  if (localStorage.getItem(STORAGE_KEY)) return;
  const ref = document.referrer || window.location.href;
  localStorage.setItem(STORAGE_KEY, ref);
}

export function getStoredReferrer(): string {
  return localStorage.getItem(STORAGE_KEY) || '';
}
