import { useEffect, useCallback } from 'react';
import confetti from 'canvas-confetti';

interface CelebrationEffectProps {
  trigger: boolean;
  onComplete?: () => void;
  type?: 'confetti' | 'fireworks' | 'casino';
}

export function CelebrationEffect({ trigger, onComplete, type = 'confetti' }: CelebrationEffectProps) {
  const fireConfetti = useCallback(() => {
    const count = 200;
    const defaults = {
      origin: { y: 0.7 },
      zIndex: 9999,
    };

    function fire(particleRatio: number, opts: confetti.Options) {
      confetti({
        ...defaults,
        ...opts,
        particleCount: Math.floor(count * particleRatio),
      });
    }

    fire(0.25, {
      spread: 26,
      startVelocity: 55,
    });
    fire(0.2, {
      spread: 60,
    });
    fire(0.35, {
      spread: 100,
      decay: 0.91,
      scalar: 0.8,
    });
    fire(0.1, {
      spread: 120,
      startVelocity: 25,
      decay: 0.92,
      scalar: 1.2,
    });
    fire(0.1, {
      spread: 120,
      startVelocity: 45,
    });
  }, []);

  const fireFireworks = useCallback(() => {
    const duration = 3000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 9999 };

    const randomInRange = (min: number, max: number) => {
      return Math.random() * (max - min) + min;
    };

    const interval = setInterval(() => {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        clearInterval(interval);
        return;
      }

      const particleCount = 50 * (timeLeft / duration);

      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
        colors: ['#ff0000', '#ffa500', '#ffff00', '#00ff00', '#0000ff', '#4b0082', '#ee82ee'],
      });
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
        colors: ['#ff0000', '#ffa500', '#ffff00', '#00ff00', '#0000ff', '#4b0082', '#ee82ee'],
      });
    }, 250);

    return () => clearInterval(interval);
  }, []);

  const fireCasino = useCallback(() => {
    // First burst - gold coins effect
    const goldColors = ['#FFD700', '#FFA500', '#FFDF00', '#F4C430', '#FFB347'];
    
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6, x: 0.5 },
      colors: goldColors,
      shapes: ['circle'],
      scalar: 1.5,
      zIndex: 9999,
    });

    // Side bursts
    setTimeout(() => {
      confetti({
        particleCount: 50,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: goldColors,
        zIndex: 9999,
      });
      confetti({
        particleCount: 50,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: goldColors,
        zIndex: 9999,
      });
    }, 150);

    // Stars burst
    setTimeout(() => {
      confetti({
        particleCount: 80,
        spread: 100,
        origin: { y: 0.5 },
        colors: ['#FFD700', '#FFFFFF', '#FF69B4', '#00CED1'],
        shapes: ['star'],
        scalar: 1.2,
        zIndex: 9999,
      });
    }, 300);

    // Final shower
    setTimeout(() => {
      const end = Date.now() + 1000;
      const colors = ['#FFD700', '#FFA500', '#FF69B4', '#00CED1', '#FFFFFF'];

      (function frame() {
        confetti({
          particleCount: 3,
          angle: 60,
          spread: 55,
          origin: { x: 0 },
          colors: colors,
          zIndex: 9999,
        });
        confetti({
          particleCount: 3,
          angle: 120,
          spread: 55,
          origin: { x: 1 },
          colors: colors,
          zIndex: 9999,
        });

        if (Date.now() < end) {
          requestAnimationFrame(frame);
        }
      })();
    }, 500);
  }, []);

  useEffect(() => {
    if (trigger) {
      switch (type) {
        case 'fireworks':
          fireFireworks();
          break;
        case 'casino':
          fireCasino();
          break;
        case 'confetti':
        default:
          fireConfetti();
          break;
      }

      // Call onComplete after animation
      const timer = setTimeout(() => {
        onComplete?.();
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [trigger, type, fireConfetti, fireFireworks, fireCasino, onComplete]);

  return null;
}

// Hook for easy usage
export function useCelebration() {
  const celebrate = useCallback((type: 'confetti' | 'fireworks' | 'casino' = 'casino') => {
    switch (type) {
      case 'fireworks': {
        const duration = 3000;
        const animationEnd = Date.now() + duration;
        const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 9999 };

        const interval = setInterval(() => {
          const timeLeft = animationEnd - Date.now();
          if (timeLeft <= 0) {
            clearInterval(interval);
            return;
          }
          const particleCount = 50 * (timeLeft / duration);
          confetti({
            ...defaults,
            particleCount,
            origin: { x: Math.random() * 0.4 + 0.1, y: Math.random() - 0.2 },
            colors: ['#ff0000', '#ffa500', '#ffff00', '#00ff00', '#0000ff', '#4b0082', '#ee82ee'],
          });
          confetti({
            ...defaults,
            particleCount,
            origin: { x: Math.random() * 0.4 + 0.5, y: Math.random() - 0.2 },
            colors: ['#ff0000', '#ffa500', '#ffff00', '#00ff00', '#0000ff', '#4b0082', '#ee82ee'],
          });
        }, 250);
        break;
      }
      case 'casino': {
        const goldColors = ['#FFD700', '#FFA500', '#FFDF00', '#F4C430', '#FFB347'];
        
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6, x: 0.5 },
          colors: goldColors,
          shapes: ['circle'],
          scalar: 1.5,
          zIndex: 9999,
        });

        setTimeout(() => {
          confetti({
            particleCount: 50,
            angle: 60,
            spread: 55,
            origin: { x: 0 },
            colors: goldColors,
            zIndex: 9999,
          });
          confetti({
            particleCount: 50,
            angle: 120,
            spread: 55,
            origin: { x: 1 },
            colors: goldColors,
            zIndex: 9999,
          });
        }, 150);

        setTimeout(() => {
          confetti({
            particleCount: 80,
            spread: 100,
            origin: { y: 0.5 },
            colors: ['#FFD700', '#FFFFFF', '#FF69B4', '#00CED1'],
            shapes: ['star'],
            scalar: 1.2,
            zIndex: 9999,
          });
        }, 300);

        setTimeout(() => {
          const end = Date.now() + 1000;
          const colors = ['#FFD700', '#FFA500', '#FF69B4', '#00CED1', '#FFFFFF'];

          (function frame() {
            confetti({
              particleCount: 3,
              angle: 60,
              spread: 55,
              origin: { x: 0 },
              colors: colors,
              zIndex: 9999,
            });
            confetti({
              particleCount: 3,
              angle: 120,
              spread: 55,
              origin: { x: 1 },
              colors: colors,
              zIndex: 9999,
            });

            if (Date.now() < end) {
              requestAnimationFrame(frame);
            }
          })();
        }, 500);
        break;
      }
      case 'confetti':
      default: {
        const count = 200;
        const defaults = { origin: { y: 0.7 }, zIndex: 9999 };

        confetti({ ...defaults, particleCount: Math.floor(count * 0.25), spread: 26, startVelocity: 55 });
        confetti({ ...defaults, particleCount: Math.floor(count * 0.2), spread: 60 });
        confetti({ ...defaults, particleCount: Math.floor(count * 0.35), spread: 100, decay: 0.91, scalar: 0.8 });
        confetti({ ...defaults, particleCount: Math.floor(count * 0.1), spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2 });
        confetti({ ...defaults, particleCount: Math.floor(count * 0.1), spread: 120, startVelocity: 45 });
        break;
      }
    }
  }, []);

  return { celebrate };
}
