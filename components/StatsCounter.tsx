'use client';

import React, { useEffect, useRef, useState } from 'react';

export interface Stat {
  value?: number;
  raw?: string;
  prefix?: string;
  suffix?: string;
  label: string;
  duration?: number;
}

interface StatsCounterProps {
  stats: Stat[];
  className?: string;
}

const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

const useCountUp = (target: number, start: boolean, duration = 1800) => {
  const [value, setValue] = useState(0);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    if (!start) return;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = easeOutCubic(progress);
      setValue(Math.round(target * eased));
      if (progress < 1) {
        rafRef.current = requestAnimationFrame(tick);
      }
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [target, start, duration]);

  return value;
};

const StatItem = ({ stat, start }: { stat: Stat; start: boolean }) => {
  const animated = useCountUp(stat.value ?? 0, start && stat.value !== undefined, stat.duration ?? 1800);
  const display = stat.raw ?? `${stat.prefix ?? ''}${animated.toLocaleString('es')}${stat.suffix ?? ''}`;

  return (
    <div>
      <div className="text-3xl md:text-4xl font-extrabold bg-gradient-to-br from-sky-500 to-blue-700 bg-clip-text text-transparent tabular-nums">
        {display}
      </div>
      <div className="mt-1 text-sm text-slate-500 font-medium">{stat.label}</div>
    </div>
  );
};

const StatsCounter = ({ stats, className }: StatsCounterProps) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [start, setStart] = useState(
    () => typeof IntersectionObserver === 'undefined'
  );

  useEffect(() => {
    if (start) return;
    if (!containerRef.current) return;
    const node = containerRef.current;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setStart(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.3 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [start]);

  return (
    <div
      ref={containerRef}
      className={
        className ??
        'mt-16 md:mt-20 pt-10 border-t border-slate-200 grid grid-cols-2 md:grid-cols-4 gap-6 text-center'
      }
    >
      {stats.map((stat) => (
        <StatItem key={stat.label} stat={stat} start={start} />
      ))}
    </div>
  );
};

export default StatsCounter;
