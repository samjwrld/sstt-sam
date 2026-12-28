import { useEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from '../hooks/useScrollMotion';

interface AnimatedCounterProps {
  value: string;
  duration?: number;
}

export function AnimatedCounter({ value, duration = 1100 }: AnimatedCounterProps) {
  const match = value.match(/^([^\d]*)([\d,]+(?:\.\d+)?)(.*)$/);
  const [display, setDisplay] = useState(value);
  const startedRef = useRef(false);
  const elRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    if (!match || prefersReducedMotion()) {
      setDisplay(value);
      return;
    }

    const prefix = match[1];
    const numStr = match[2];
    const suffix = match[3];
    const hasComma = numStr.includes(',');
    const decimals = numStr.includes('.') ? numStr.split('.')[1].length : 0;
    const target = Number(numStr.replace(/,/g, ''));

    if (!Number.isFinite(target) || target <= 0) {
      setDisplay(value);
      return;
    }

    let rafId = 0;

    const run = () => {
      if (startedRef.current) return;
      startedRef.current = true;
      const startTime = performance.now();

      const formatNumber = (n: number) => {
        const fixed = decimals > 0 ? n.toFixed(decimals) : Math.round(n).toString();
        if (!hasComma) return fixed;
        const [intPart, decPart] = fixed.split('.');
        const formattedInt = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
        return decPart ? `${formattedInt}.${decPart}` : formattedInt;
      };

      const step = (now: number) => {
        const t = Math.min(1, (now - startTime) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        const current = target * eased;
        setDisplay(`${prefix}${formatNumber(current)}${suffix}`);
        if (t < 1) {
          rafId = window.requestAnimationFrame(step);
        } else {
          setDisplay(value);
        }
      };

      rafId = window.requestAnimationFrame(step);
    };

    const node = elRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      run();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          run();
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(node);

    return () => {
      observer.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [value, duration]);

  return <span ref={elRef}>{display}</span>;
}
