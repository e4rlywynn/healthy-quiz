export type AnchoredSide = 'top' | 'bottom' | 'left' | 'right';

export type Size = {
  width: number;
  height: number;
};

export type ViewportSize = {
  width: number;
  height: number;
};

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

function opposite(side: AnchoredSide): AnchoredSide {
  switch (side) {
    case 'top':
      return 'bottom';
    case 'bottom':
      return 'top';
    case 'left':
      return 'right';
    case 'right':
      return 'left';
  }
}

function uniqueSides(sides: AnchoredSide[]) {
  return [...new Set(sides)];
}

export function computeAnchoredTooltipPosition(opts: {
  anchorRect: DOMRect;
  preferredSide: AnchoredSide;
  tooltipSize: Size;
  viewportSize: ViewportSize;
  gap?: number;
  padding?: number;
}): { top: number; left: number } {
  const gap = opts.gap ?? 16;
  const padding = opts.padding ?? 16;

  const viewportWidth = Number.isFinite(opts.viewportSize.width) ? opts.viewportSize.width : 0;
  const viewportHeight = Number.isFinite(opts.viewportSize.height) ? opts.viewportSize.height : 0;
  const tooltipWidth = Number.isFinite(opts.tooltipSize.width) ? opts.tooltipSize.width : 0;
  const tooltipHeight = Number.isFinite(opts.tooltipSize.height) ? opts.tooltipSize.height : 0;

  if (viewportWidth <= 0 || viewportHeight <= 0 || tooltipWidth <= 0 || tooltipHeight <= 0) {
    return { top: padding, left: padding };
  }

  const maxLeft = Math.max(padding, viewportWidth - tooltipWidth - padding);
  const maxTop = Math.max(padding, viewportHeight - tooltipHeight - padding);

  const computeForSide = (side: AnchoredSide) => {
    const r = opts.anchorRect;
    switch (side) {
      case 'bottom':
        return {
          top: r.bottom + gap,
          left: r.left + r.width / 2 - tooltipWidth / 2,
        };
      case 'top':
        return {
          top: r.top - tooltipHeight - gap,
          left: r.left + r.width / 2 - tooltipWidth / 2,
        };
      case 'left':
        return {
          top: r.top + r.height / 2 - tooltipHeight / 2,
          left: r.left - tooltipWidth - gap,
        };
      case 'right':
        return {
          top: r.top + r.height / 2 - tooltipHeight / 2,
          left: r.right + gap,
        };
    }
  };

  const clampPosition = (pos: { top: number; left: number }) => {
    const clamped = {
      left: clamp(pos.left, padding, maxLeft),
      top: clamp(pos.top, padding, maxTop),
    };
    const displacement = Math.abs(clamped.left - pos.left) + Math.abs(clamped.top - pos.top);
    return { ...clamped, displacement };
  };

  const candidates = uniqueSides([
    opts.preferredSide,
    opposite(opts.preferredSide),
    'bottom',
    'top',
    'right',
    'left',
  ]);

  let best: { top: number; left: number; displacement: number } | null = null;

  for (const side of candidates) {
    const raw = computeForSide(side);
    const candidate = clampPosition(raw);
    if (!best || candidate.displacement < best.displacement) {
      best = candidate;
    }
    if (candidate.displacement === 0) {
      // Perfect fit: stop early.
      break;
    }
  }

  return {
    top: best?.top ?? padding,
    left: best?.left ?? padding,
  };
}
