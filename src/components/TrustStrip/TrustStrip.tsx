import React, { useEffect, useState } from 'react';
import { siteConfig, TrustMetric } from '../../data/siteConfig';
import { useScrollReveal } from '../../hooks/useScrollReveal';

const AnimatedMetricValue: React.FC<{ metric: TrustMetric; active: boolean }> = ({
  metric,
  active,
}) => {
  const [displayCount, setDisplayCount] = useState(0);

  useEffect(() => {
    if (!active || metric.confirmedValue === null) return;
    const target = metric.confirmedValue;
    const duration = 950;
    const startTime = performance.now();

    let rafId = 0;
    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayCount(Math.round(target * eased));
      if (progress < 1) rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [active, metric.confirmedValue]);

  if (metric.confirmedValue !== null) {
    return (
      <span>
        {displayCount}
        {metric.suffix && <span className="text-[#C8921A]">{metric.suffix}</span>}
      </span>
    );
  }

  return <span>{metric.placeholderValue}</span>;
};

export const TrustStrip: React.FC = () => {
  const { ref, isVisible } = useScrollReveal<HTMLElement>(0.15);

  return (
    <section
      ref={ref}
      aria-label="ISPMC Key Performance Figures"
      className="bg-white border-y border-[#C8921A]/20"
    >
      <div className="mx-auto max-w-[1200px] px-5 md:px-8">
        <div className="flex items-center justify-between py-4 border-b border-[#14213D]/8 text-[11px] uppercase tracking-[0.2em] text-[#2B3245]/60">
          <span>Track Record &amp; Operational Readiness</span>
          <span className="hidden sm:inline text-[#9A6A10]">ISPMC · Integrated Delivery</span>
        </div>

        <div
          className={`grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 divide-y sm:divide-y-0 lg:divide-x divide-[#14213D]/8 reveal ${
            isVisible ? 'is-visible' : ''
          }`}
        >
          {siteConfig.trustMetrics.map((metric, idx) => (
            <div
              key={metric.id}
              className={`group relative py-8 md:py-10 ${
                idx === 0 ? 'lg:pr-6' : idx === 4 ? 'lg:pl-6' : 'lg:px-6'
              } ${idx % 2 === 1 ? 'pl-5 sm:pl-0' : 'pr-4 sm:pr-0'} ${
                idx === 4 ? 'col-span-2 sm:col-span-1' : ''
              }`}
            >
              <span
                className="hidden lg:block absolute top-0 left-0 right-0 h-[2px] bg-[#C8921A] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"
                aria-hidden="true"
              />

              <span className="block text-[11px] font-semibold tracking-[0.18em] text-[#9A6A10]/80">
                {metric.index}
              </span>

              <div className="mt-3 font-editorial text-[36px] md:text-[44px] font-semibold text-[#14213D] leading-none tracking-[-0.03em]">
                <AnimatedMetricValue metric={metric} active={isVisible} />
              </div>

              <p className="mt-3 text-[14px] font-semibold text-[#14213D] leading-snug">
                {metric.label}
              </p>

              <p className="mt-1 text-[12.5px] text-[#2B3245]/65 leading-relaxed">
                {metric.sublabel}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
