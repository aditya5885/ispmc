import React from 'react';
import { ArrowRight, Compass, Target } from 'lucide-react';
import aboutTeamImg from '../../assets/images/about-team.jpg';
import { siteConfig } from '../../data/siteConfig';
import { SectionDivider } from '../UI/SectionDivider';
import { useScrollReveal } from '../../hooks/useScrollReveal';

export const About: React.FC = () => {
  const { ref, isVisible } = useScrollReveal<HTMLElement>(0.1);
  const { about } = siteConfig;

  return (
    <section id="about" ref={ref} className="bg-[#FAF8F3] py-16 md:py-24">
      <div className="mx-auto max-w-[1200px] px-5 md:px-8">
        {/* Top Asymmetric Editorial Header */}
        <div
          className={`grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end pb-10 border-b border-[#14213D]/12 reveal ${
            isVisible ? 'is-visible' : ''
          }`}
        >
          <div className="lg:col-span-7">
            <p className="eyebrow">{about.eyebrow}</p>
            <h2 className="mt-3 font-editorial text-[30px] sm:text-[36px] md:text-[44px] font-semibold text-[#14213D] leading-[1.1] tracking-[-0.025em]">
              {about.heading}
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-[16px] md:text-[17px] leading-[1.65] text-[#2B3245]">
              {about.lead}
            </p>
            <a
              href="#process"
              className="mt-4 inline-flex items-center gap-2 text-[14px] font-semibold text-[#9A6A10] hover:text-[#14213D] transition-colors"
            >
              <span>See How We Deliver</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Middle Visual + Core Pillars Split */}
        <div
          className={`mt-10 md:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch reveal ${
            isVisible ? 'is-visible' : ''
          }`}
        >
          {/* Left: Wide Architectural Image + Editorial Narrative */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-7">
            <div className="relative overflow-hidden rounded-lg bg-[#F6EBD0] shadow-[0_20px_50px_rgba(20,33,61,0.10)]">
              <img
                src={aboutTeamImg}
                alt="Contemporary commercial architecture managed and maintained to international standards"
                loading="lazy"
                className="w-full h-[280px] sm:h-[360px] object-cover object-center"
              />
              <div className="absolute bottom-4 left-4 right-4 sm:right-auto rounded-lg bg-white/95 backdrop-blur-sm border border-[#C8921A]/25 px-5 py-4 flex items-center gap-5 shadow-md">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-[#9A6A10] font-semibold">
                    Consultancy &amp; Technical Execution
                  </p>
                  <p className="mt-1 text-[14px] font-medium text-[#14213D]">
                    Commercial · Industrial · Residential · Institutional
                  </p>
                </div>
                <div className="border-l border-[#C8921A]/40 pl-5 shrink-0">
                  <p className="font-editorial text-[28px] font-semibold text-[#C8921A] leading-none">
                    {about.experienceBadgeValue}
                  </p>
                  <p className="mt-0.5 text-[10.5px] uppercase tracking-[0.14em] text-[#2B3245]/75">
                    Years
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-4 text-[15.5px] md:text-[16px] leading-[1.75] text-[#2B3245]">
              {about.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>

          {/* Right: Structured Numbered Pillars Panel */}
          <div className="lg:col-span-5 bg-white rounded-xl border border-[#C8921A]/20 p-6 sm:p-8 flex flex-col justify-between shadow-[0_10px_30px_rgba(20,33,61,0.04)]">
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] font-semibold text-[#9A6A10]">
                Our Operating Principles
              </p>
              <SectionDivider className="mt-3 mb-6" />

              <div className="divide-y divide-[#14213D]/10">
                {about.highlights.map((item) => (
                  <div key={item.title} className="py-5 first:pt-0 last:pb-0">
                    <div className="flex items-baseline gap-3">
                      <span className="text-[12px] font-semibold tracking-[0.16em] text-[#C8921A]">
                        {item.index}
                      </span>
                      <h3 className="font-editorial text-[20px] font-semibold text-[#14213D]">
                        {item.title}
                      </h3>
                    </div>
                    <p className="mt-2 pl-7 text-[14.5px] leading-[1.65] text-[#2B3245]/85">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-5 border-t border-[#C8921A]/20 flex items-center justify-between text-[13px] text-[#2B3245]/75">
              <span>Single-contract accountability</span>
              <span className="font-semibold text-[#9A6A10]">Plan · Execute · Report</span>
            </div>
          </div>
        </div>

        {/* Bottom Contrasting Mission & Vision Band */}
        <div
          className={`mt-8 grid grid-cols-1 md:grid-cols-2 gap-6 reveal ${
            isVisible ? 'is-visible' : ''
          }`}
        >
          <div className="rounded-xl bg-white border border-[#C8921A]/25 border-l-4 border-l-[#C8921A] p-7 md:p-8 shadow-xs">
            <div className="flex items-center gap-3">
              <Target className="h-5 w-5 text-[#C8921A]" strokeWidth={1.8} aria-hidden="true" />
              <h3 className="font-editorial text-[22px] font-semibold text-[#14213D]">
                {about.mission.title}
              </h3>
            </div>
            <p className="mt-3.5 text-[15px] leading-[1.7] text-[#2B3245]">
              {about.mission.text}
            </p>
          </div>

          <div className="rounded-xl bg-[#F6EBD0] border border-[#C8921A]/30 p-7 md:p-8">
            <div className="flex items-center gap-3">
              <Compass className="h-5 w-5 text-[#9A6A10]" strokeWidth={1.8} aria-hidden="true" />
              <h3 className="font-editorial text-[22px] font-semibold text-[#14213D]">
                {about.vision.title}
              </h3>
            </div>
            <p className="mt-3.5 text-[15px] leading-[1.7] text-[#2B3245]">
              {about.vision.text}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
