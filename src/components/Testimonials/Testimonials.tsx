import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { siteConfig } from '../../data/siteConfig';
import { SectionDivider } from '../UI/SectionDivider';
import { useScrollReveal } from '../../hooks/useScrollReveal';

export const Testimonials: React.FC = () => {
  const { ref, isVisible } = useScrollReveal<HTMLElement>(0.12);
  const items = siteConfig.testimonials;
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  // Auto-advance every 6 seconds, pausing on hover
  useEffect(() => {
    if (paused) return;
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % items.length);
    }, 6000);

    return () => window.clearInterval(timer);
  }, [paused, items.length]);

  const current = items[activeIndex];

  return (
    <section
      id="testimonials"
      ref={ref}
      aria-label="Client Testimonials"
      className="bg-[#FAF8F3] py-14 md:py-24 border-t border-[#14213D]/6"
    >
      <div className="mx-auto max-w-[1200px] px-5 md:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <p className="eyebrow">Client Perspectives</p>
          <h2 className="mt-3 font-editorial text-[28px] md:text-[40px] font-semibold text-[#14213D] leading-[1.15]">
            Trusted by Property Owners &amp; Facility Leaders
          </h2>
          <SectionDivider align="center" className="my-5" />
          <p className="text-[12px] uppercase tracking-[0.16em] text-[#2B3245]/50">
            Demo testimonials &middot; for preview only
          </p>
        </div>

        {/* Featured Carousel Stage */}
        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          className={`mt-10 max-w-4xl mx-auto reveal ${isVisible ? 'is-visible' : ''}`}
        >
          <div className="relative rounded-xl bg-white border border-[#C8921A]/25 shadow-[0_12px_40px_rgba(20,33,61,0.06)] p-7 sm:p-10 md:p-12">
            <div className="flex items-center justify-between gap-4 mb-6">
              <Quote className="h-9 w-9 text-[#C8921A]/50" strokeWidth={1.4} aria-hidden="true" />
              <span className="text-[11px] uppercase tracking-[0.18em] font-semibold text-[#9A6A10] bg-[#F6EBD0] px-3 py-1 rounded-sm">
                {current.sector}
              </span>
            </div>

            <blockquote className="font-editorial text-[22px] sm:text-[26px] md:text-[28px] font-medium text-[#14213D] leading-[1.45] min-h-[110px]">
              &ldquo;{current.quote}&rdquo;
            </blockquote>

            <div className="mt-8 pt-6 border-t border-[#14213D]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="font-sans text-[15px] font-semibold text-[#14213D]">
                  {current.authorPlaceholder}
                </p>
                <p className="text-[13.5px] text-[#2B3245]/75">
                  {current.rolePlaceholder} · {current.companyPlaceholder}
                </p>
              </div>

              {/* Carousel Controls */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((prev) => (prev - 1 + items.length) % items.length)
                  }
                  aria-label="Previous testimonial"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#14213D]/15 text-[#14213D] hover:border-[#C8921A] hover:text-[#9A6A10] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveIndex((prev) => (prev + 1) % items.length)}
                  aria-label="Next testimonial"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#14213D]/15 text-[#14213D] hover:border-[#C8921A] hover:text-[#9A6A10] transition-colors cursor-pointer"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Slide Indicators */}
          <div className="mt-6 flex items-center justify-center gap-2.5">
            {items.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Show testimonial ${idx + 1}`}
                aria-current={idx === activeIndex ? 'true' : undefined}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  idx === activeIndex
                    ? 'w-8 bg-[#C8921A]'
                    : 'w-2 bg-[#14213D]/20 hover:bg-[#C8921A]/50'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

