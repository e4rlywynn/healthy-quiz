const STORAGE_KEY = 'initial_referrer';

/**
 * Call once on app startup. Persists the first referrer and never overwrites.
 */
export function captureReferrer() {
  if (localStorage.getItem(STORAGE_KEY)) return;

  // 1. Prefer explicit ?ref= query param (survives referrer-policy truncation)
  const url = new URL(window.location.href);
  const refParam = url.searchParams.get('ref');

  // 2. Fallback to document.referrer, then current URL
  const ref = refParam || document.referrer || window.location.href;
  localStorage.setItem(STORAGE_KEY, ref);
}

export function getStoredReferrer(): string {
  return localStorage.getItem(STORAGE_KEY) || '';
}
