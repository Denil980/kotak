import { useEffect, useState } from 'react';

export default function AnimatedCounter({ value, decimals = 0, suffix = '', active }) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!active) return;
    let rafId;
    const duration = 1500;
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(value * eased);
      if (progress < 1) rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [active, value]);

  const formatted =
    decimals > 0
      ? display.toFixed(decimals)
      : Math.round(display).toLocaleString('en-US');

  return (
    <div className="stat-number">
      {formatted}
      {suffix}
    </div>
  );
}
