const STORAGE_KEY = 'initial_referrer';

const OWN_ORIGINS = [
  'healthy-quiz.lovable.app',
  'id-preview--4377b2eb-cc64-431a-b60d-281545c6eeb9.lovable.app',
];

function isOwnDomain(url: string): boolean {
  try {
    const host = new URL(url).hostname;
    return OWN_ORIGINS.some((o) => host === o || host.endsWith('.' + o));
  } catch {
    return false;
  }
}

/**
 * Captures referrer. Overwrites stored value whenever an external source is detected.
 * Internal navigation (same domain) never overwrites.
 */
export function captureReferrer() {
  const url = new URL(window.location.href);
  const refParam = url.searchParams.get('ref');
  const incoming = refParam || document.referrer;

  // Only store if the source is external (not our own domain)
  if (incoming && !isOwnDomain(incoming)) {
    localStorage.setItem(STORAGE_KEY, incoming);
  }
}

export function getStoredReferrer(): string {
  return localStorage.getItem(STORAGE_KEY) || '';
}
