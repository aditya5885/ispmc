import React from 'react';
import { ArrowRight } from 'lucide-react';
import { siteConfig } from '../../data/siteConfig';

interface HeroProps {
  onRequestQuote: () => void;
  onExploreServices: () => void;
}

/**
 * Hero — full-viewport inset card with a slow, animated warm mesh gradient
 * (pure CSS blurred blobs, no WebGL dependency). Content pinned to corners.
 */
export const Hero: React.FC<HeroProps> = ({ onRequestQuote, onExploreServices }) => {
  return (
    <section id="home" className="bg-white px-2.5 md:px-3 pt-[94px] sm:pt-[102px] md:pt-[116px] pb-2.5 md:pb-3">
      <div className="hero-card relative isolate overflow-hidden rounded-[20px] md:rounded-[26px] min-h-[calc(100svh-104px)] md:min-h-[calc(100svh-128px)] flex flex-col justify-between px-6 md:px-12 pt-12 md:pt-16 pb-24 sm:pb-12 text-white">
        {/* Animated mesh gradient */}
        <div className="absolute inset-0 -z-10 bg-[#F2B866]" aria-hidden="true">
          <span className="hero-blob hero-blob-1" />
          <span className="hero-blob hero-blob-2" />
          <span className="hero-blob hero-blob-3" />
          <span className="hero-blob hero-blob-4" />
          <span className="hero-blob hero-blob-5" />
          <span className="hero-blob hero-blob-6" />
          <div className="hero-grain absolute inset-0" />
        </div>

        {/* Top-left headline */}
        <div>
          <p className="text-[11px] md:text-[12px] font-semibold uppercase tracking-[0.22em] text-white/90">
            {siteConfig.brand.fullName}
          </p>
          <h1 className="mt-5 md:mt-6 font-sans font-medium text-[44px] sm:text-[64px] lg:text-[96px] xl:text-[112px] leading-[0.95] tracking-[-0.04em] max-w-[11ch] lg:max-w-[13ch] [text-shadow:0_2px_30px_rgba(120,60,0,0.18)]">
            One partner for every stage of your project.
          </h1>
        </div>

        {/* Bottom row: sub-text left, CTA right */}
        <div className="mt-12 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <p className="max-w-[560px] text-[17px] md:text-[21px] leading-[1.45] text-white/95 [text-shadow:0_1px_16px_rgba(120,60,0,0.2)]">
            {siteConfig.brand.subheadline}
          </p>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3 lg:pr-16">
            <button
              type="button"
              onClick={onExploreServices}
              className="text-[12px] md:text-[13px] font-semibold uppercase tracking-[0.12em] text-white underline-offset-4 hover:underline px-2 py-3 text-left cursor-pointer"
            >
              Explore our services
            </button>

            <button
              type="button"
              onClick={onRequestQuote}
              className="group inline-flex items-stretch gap-1 cursor-pointer"
            >
              <span className="flex items-center rounded-[4px] bg-white px-5 md:px-6 py-3.5 text-[12px] md:text-[13px] font-semibold uppercase tracking-[0.12em] text-[#14213D] transition-transform group-hover:-translate-x-0.5">
                Request a free consultation
              </span>
              <span className="relative flex w-12 items-center justify-center overflow-hidden rounded-[4px] bg-[#14213D] text-white">
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-8" />
                <ArrowRight className="absolute h-4 w-4 -translate-x-8 transition-transform duration-300 group-hover:translate-x-0" />
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
