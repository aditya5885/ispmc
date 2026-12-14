import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';

const steps = [
  {
    label: 'The Problem',
    text: 'Most building projects slip because nobody owns the whole picture. Contractors work in silos, handoffs break down, and accountability disappears between trades.',
    colors: ['#9CC9E8', '#B9A7E8'],
  },
  {
    label: 'Our Approach',
    text: 'ISPMC brings project management, facilities and specialised technical services under one accountable team, so planning, execution and reporting move in one direction.',
    colors: ['#F6D46A', '#F09A4A'],
  },
  {
    label: 'The Outcome',
    text: 'You deal with one partner instead of ten. Work lands on schedule, sites stay safe, and every handover comes with clear, documented results.',
    colors: ['#F2A7B8', '#E8836B'],
  },
];

/** Animated translucent ribbons drawn as summed sine waves in SVG. */
const Ribbons: React.FC<{ colors: string[]; strands: number }> = ({ colors, strands }) => {
  const [t, setT] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0;
    const start = performance.now();
    const loop = (now: number) => {
      setT((now - start) / 1000);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  const W = 1600;
  const H = 260;
  const paths = Array.from({ length: strands }, (_, i) => {
    const phase = i * 0.9;
    const amp = 38 + i * 9;
    let d = '';
    for (let x = 0; x <= W; x += 20) {
      const y =
        H / 2 +
        Math.sin(x / 260 + t * 0.6 + phase) * amp +
        Math.sin(x / 140 - t * 0.4 + phase * 1.7) * (amp * 0.35);
      d += `${x === 0 ? 'M' : 'L'}${x},${y.toFixed(1)} `;
    }
    return { d, width: 10 + ((i * 13) % 46), opacity: 0.35 + ((i * 7) % 4) * 0.1 };
  });

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="none"
      className="absolute inset-x-0 bottom-0 h-[34%] w-full pointer-events-none"
      style={{ filter: 'blur(3px)' }}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="ribbonGrad" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0%" stopColor={colors[0]} style={{ transition: 'stop-color 800ms' }} />
          <stop offset="100%" stopColor={colors[1]} style={{ transition: 'stop-color 800ms' }} />
        </linearGradient>
      </defs>
      {paths.map((p, i) => (
        <path
          key={i}
          d={p.d}
          fill="none"
          stroke="url(#ribbonGrad)"
          strokeWidth={p.width}
          strokeLinecap="round"
          opacity={p.opacity}
        />
      ))}
    </svg>
  );
};

/**
 * Scroll-pinned three-step story. Words darken one by one as you scroll,
 * then the next step replaces the statement.
 */
export const ValueStory: React.FC = () => {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const el = wrapRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = el.offsetHeight - window.innerHeight;
      const p = Math.min(Math.max(-rect.top / total, 0), 0.9999);
      setProgress(p);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const stepIndex = Math.floor(progress * steps.length);
  const local = progress * steps.length - stepIndex; // 0..1 within step
  const step = steps[stepIndex];
  const words = step.text.split(' ');
  // reveal across first 80% of step, hold for remaining 20%
  const revealed = Math.min(local / 0.8, 1) * words.length;

  return (
    <section aria-label="Why an integrated partner" className="bg-white">
      <div ref={wrapRef} className="relative h-[300vh]">
        <div className="sticky top-0 h-[100svh] overflow-hidden pt-[76px] md:pt-[84px]">
          {/* scroll progress */}
          <div className="absolute left-0 right-0 top-[76px] md:top-[84px] h-[2px] bg-[#14213D]/8">
            <div className="h-full bg-[#14213D]" style={{ width: `${progress * 100}%` }} />
          </div>

          <div className="relative z-10 mx-auto max-w-[1360px] px-5 md:px-10 pt-10 md:pt-14">
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
              <h2 className="font-sans font-medium text-[24px] md:text-[34px] leading-[1.12] tracking-[-0.02em] text-[#1F2433] max-w-[560px]">
                One accountable partner for teams who&rsquo;d rather build than chase contractors.
              </h2>
              <a
                href="#services"
                className="self-start inline-flex items-center gap-2 rounded-md border border-[#14213D]/15 bg-white px-4 py-2.5 text-[14px] font-medium text-[#14213D] hover:border-[#C8921A] hover:text-[#9A6A10] transition-colors"
              >
                Learn more <ArrowRight className="h-4 w-4" />
              </a>
            </div>

            <div className="mt-12 md:mt-20 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10">
              <div className="md:col-span-3">
                <span className="inline-flex items-center rounded border border-[#14213D]/20 px-3.5 py-1.5 font-mono text-[12px] text-[#14213D]">
                  0{stepIndex + 1} <span className="mx-1.5 text-[#14213D]/35">/</span> 0{steps.length}
                </span>
                <p className="mt-6 font-mono text-[12px] uppercase tracking-[0.25em] text-[#2B3245]/55">
                  {step.label}
                </p>
              </div>

              <p
                key={stepIndex}
                className="md:col-span-9 font-sans font-medium text-[28px] sm:text-[38px] lg:text-[56px] leading-[1.1] tracking-[-0.025em]"
              >
                {words.map((w, i) => {
                  const amt = Math.min(Math.max(revealed - i, 0), 1);
                  return (
                    <span
                      key={i}
                      style={{
                        color: amt >= 1 ? '#14213D' : amt > 0 ? '#8A90A0' : '#D3D6DD',
                        transition: 'color 200ms',
                      }}
                    >
                      {w}{' '}
                    </span>
                  );
                })}
              </p>
            </div>
          </div>

          <Ribbons colors={step.colors} strands={stepIndex === 2 ? 4 : 6} />
        </div>
      </div>
    </section>
  );
};

