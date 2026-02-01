export type ViewportMetrics = {
  width: number;
  height: number;
  offsetTop: number;
  offsetLeft: number;
};

/**
 * Returns the *visible* viewport metrics when available (mobile browsers).
 * Falls back to window.innerWidth/innerHeight.
 */
export function getViewportMetrics(): ViewportMetrics {
  if (typeof window === 'undefined') {
    return { width: 0, height: 0, offsetTop: 0, offsetLeft: 0 };
  }

  const vv = window.visualViewport;
  const safeNumber = (value: unknown, fallback: number) => {
    const n = typeof value === 'number' ? value : Number(value);
    return Number.isFinite(n) && n > 0 ? n : fallback;
  };
  const safeOffset = (value: unknown) => {
    const n = typeof value === 'number' ? value : Number(value);
    return Number.isFinite(n) ? n : 0;
  };

  return {
    width: safeNumber(vv?.width, window.innerWidth),
    height: safeNumber(vv?.height, window.innerHeight),
    offsetTop: safeOffset(vv?.offsetTop),
    offsetLeft: safeOffset(vv?.offsetLeft),
  };
}
