import React, { useEffect, useState } from 'react';
import { useInView } from 'react-intersection-observer';

const parseNumber = (value) => {
  // Remove commas, plus signs, and non-numeric chars (except dot)
  const clean = value.replace(/[^\d.]/g, '');
  return Number(clean);
};

const formatNumber = (value, original) => {
  if (original.includes(',')) {
    return value.toLocaleString();
  }
  return value + (original.endsWith('+') ? '+' : '');
};

const AnimatedCounter = ({ value, duration = 1.5, className = '' }) => {
  const [count, setCount] = useState(0);
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });
  const target = parseNumber(value);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const startTime = performance.now();
    const animate = (now) => {
      const elapsed = (now - startTime) / 1000;
      const progress = Math.min(elapsed / duration, 1);
      const current = Math.round(progress * target);
      setCount(current);
      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setCount(target);
      }
    };
    requestAnimationFrame(animate);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, target, duration]);

  return (
    <span ref={ref} className={className}>
      {formatNumber(count, value)}
    </span>
  );
};

export default AnimatedCounter;
