import React from 'react';
import { ArrowRight, Info } from 'lucide-react';
import { servicesData, ServiceItem } from '../../data/services';
import { SectionDivider } from '../UI/SectionDivider';
import { IconRenderer } from '../UI/IconRenderer';
import { useScrollReveal } from '../../hooks/useScrollReveal';

interface ServicesProps {
  onSelectService: (service: ServiceItem) => void;
  onTalkToTeam: () => void;
}

export const Services: React.FC<ServicesProps> = ({ onSelectService, onTalkToTeam }) => {
  const { ref, isVisible } = useScrollReveal<HTMLElement>(0.08);
  const flagshipServices = servicesData.filter((s) => s.featured);
  const technicalServices = servicesData.filter((s) => !s.featured);

  return (
    <section id="services" ref={ref} className="bg-white py-14 md:py-24 border-t border-[#14213D]/6">
      <div className="mx-auto max-w-[1200px] px-5 md:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="eyebrow">Our Services</p>
            <h2 className="mt-3 font-editorial text-[28px] md:text-[40px] font-semibold text-[#14213D] leading-[1.15]">
              Complete Solutions Under One Roof
            </h2>
            <SectionDivider className="my-5" />
            <p className="text-[16px] md:text-[17px] leading-[1.7] text-[#2B3245]">
              From project planning to specialised technical services, ISPMC covers what your
              building or project needs.
            </p>
          </div>

          <div className="inline-flex items-start gap-2.5 rounded-md bg-[#FAF8F3] border border-[#C8921A]/25 px-4 py-3 text-[12px] text-[#2B3245]/85 max-w-sm">
            <Info className="h-4 w-4 text-[#9A6A10] shrink-0 mt-0.5" aria-hidden="true" />
            <span>
              <strong className="font-semibold text-[#14213D]">Draft Service Scope:</strong> These
              eight services are structured for client confirmation and can be edited in{' '}
              <code className="text-[11px] text-[#9A6A10]">services.ts</code>.
            </span>
          </div>
        </div>

        {/* Tier 1: Flagship Consultancy & Facilities Diptych (Editorial Horizontal Split) */}
        <div
          className={`mt-12 grid grid-cols-1 lg:grid-cols-2 gap-6 reveal ${
            isVisible ? 'is-visible' : ''
          }`}
        >
          {flagshipServices.map((service) => (
            <article
              key={service.id}
              className="ispmc-card group grid grid-cols-1 sm:grid-cols-12 min-h-[290px]"
            >
              <div className="sm:col-span-5 relative overflow-hidden bg-[#F6EBD0]">
                <img
                  src={service.image}
                  alt={service.imageAlt}
                  loading="lazy"
                  className="h-56 sm:h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute top-3.5 left-3.5 font-editorial text-xs font-semibold tracking-[0.2em] bg-white/95 text-[#9A6A10] px-2.5 py-1 rounded-sm shadow-sm">
                  {service.index}
                </span>
              </div>

              <div className="sm:col-span-7 p-6 md:p-7 flex flex-col justify-between bg-[#FAF8F3]/60">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <IconRenderer
                      name={service.icon}
                      className="w-8 h-8 text-[#C8921A]"
                      strokeWidth={1.5}
                    />
                    <span className="text-[11px] uppercase tracking-[0.18em] font-semibold text-[#9A6A10]">
                      Core Pillar
                    </span>
                  </div>

                  <h3 className="mt-4 font-editorial text-[24px] font-semibold text-[#14213D] leading-snug">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-[#2B3245]/90">
                    {service.shortDescription}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#C8921A]/15">
                  <button
                    type="button"
                    onClick={() => onSelectService(service)}
                    className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#9A6A10] hover:text-[#14213D] transition-colors cursor-pointer"
                  >
                    <span>Learn More &amp; Scope</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Tier 2: Specialised Technical Services (3x2 Structured Architectural Grid) */}
        <div
          className={`mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 reveal ${
            isVisible ? 'is-visible' : ''
          }`}
        >
          {technicalServices.map((service) => (
            <article key={service.id} className="ispmc-card group flex flex-col">
              <div className="relative h-48 overflow-hidden bg-[#F6EBD0]">
                <img
                  src={service.image}
                  alt={service.imageAlt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute top-3 left-3 font-editorial text-xs font-semibold tracking-[0.2em] bg-white/95 text-[#9A6A10] px-2.5 py-0.5 rounded-sm shadow-sm">
                  {service.index}
                </span>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3">
                    <IconRenderer
                      name={service.icon}
                      className="w-7 h-7 text-[#C8921A] shrink-0"
                      strokeWidth={1.6}
                    />
                    <h3 className="font-editorial text-[21px] font-semibold text-[#14213D] leading-snug">
                      {service.title}
                    </h3>
                  </div>
                  <p className="mt-3 text-[14.5px] leading-relaxed text-[#2B3245]/90">
                    {service.shortDescription}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#14213D]/8 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => onSelectService(service)}
                    className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-[#9A6A10] hover:text-[#14213D] transition-colors cursor-pointer"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </button>
                  <span className="text-[11px] text-[#2B3245]/55">View details</span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom CTA Strip */}
        <div className="mt-12 rounded-lg bg-[#F6EBD0] border border-[#C8921A]/30 px-6 py-7 md:px-10 md:py-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#9A6A10] font-semibold">
              Bespoke Technical Requirements
            </p>
            <h3 className="mt-1 font-editorial text-[24px] md:text-[28px] font-semibold text-[#14213D]">
              Can&apos;t find what you need? Talk to our team.
            </h3>
          </div>

          <button
            type="button"
            onClick={onTalkToTeam}
            className="btn-gold shrink-0 inline-flex items-center gap-2 cursor-pointer"
          >
            <span>Discuss Your Requirement</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
};

