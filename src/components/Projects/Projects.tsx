import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, Info, X } from 'lucide-react';
import {
  projectCategories,
  ProjectCategory,
  ProjectGalleryItem,
  projectsData,
} from '../../data/projects';
import { SectionDivider } from '../UI/SectionDivider';
import { useScrollReveal } from '../../hooks/useScrollReveal';

export const Projects: React.FC = () => {
  const { ref, isVisible } = useScrollReveal<HTMLElement>(0.08);
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredProjects: ProjectGalleryItem[] =
    activeCategory === 'All'
      ? projectsData
      : projectsData.filter((p) => p.category === activeCategory);

  const activeLightboxItem =
    lightboxIndex !== null && filteredProjects[lightboxIndex]
      ? filteredProjects[lightboxIndex]
      : null;

  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredProjects.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredProjects.length) % filteredProjects.length
        );
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [lightboxIndex, filteredProjects.length]);

  const handleCategoryChange = (cat: ProjectCategory) => {
    setActiveCategory(cat);
    setLightboxIndex(null);
  };

  return (
    <section id="projects" ref={ref} className="bg-white py-14 md:py-24">
      <div className="mx-auto max-w-[1200px] px-5 md:px-8">
        {/* Header & Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <p className="eyebrow">Projects &amp; Portfolio</p>
            <h2 className="mt-3 font-editorial text-[28px] md:text-[40px] font-semibold text-[#14213D] leading-[1.15]">
              Our Work in Action
            </h2>
            <SectionDivider className="mt-5" />
          </div>

          {/* Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-2"
          >
            {projectCategories.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleCategoryChange(category)}
                  className={`px-4 py-2 rounded-md text-[13.5px] font-medium transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#C8921A] text-white shadow-xs'
                      : 'bg-[#FAF8F3] text-[#2B3245] border border-[#14213D]/10 hover:border-[#C8921A]/50 hover:text-[#14213D]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Transparent Placeholder Disclosure Banner */}
        <div className="mt-6 rounded-md bg-[#FAF8F3] border border-[#C8921A]/25 px-4 py-3 flex items-start gap-2.5 text-[12.5px] text-[#2B3245]/85">
          <Info className="h-4 w-4 text-[#9A6A10] shrink-0 mt-0.5" aria-hidden="true" />
          <span>
            <strong className="font-semibold text-[#14213D]">Placeholder Visuals:</strong> Images
            shown below are illustrative architectural placeholders awaiting verified ISPMC project
            photographs and approved project titles.
          </span>
        </div>

        {/* 3-Column Editorial Gallery Grid */}
        <div
          className={`mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 reveal ${
            isVisible ? 'is-visible' : ''
          }`}
        >
          {filteredProjects.map((project, idx) => (
            <button
              key={project.id}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              className={`group relative overflow-hidden rounded-lg bg-white border border-[#C8921A]/20 text-left cursor-pointer shadow-sm hover:shadow-xl transition-shadow ${
                idx === 0 && activeCategory === 'All' ? 'md:col-span-2 lg:col-span-2' : ''
              }`}
            >
              <div
                className={`relative overflow-hidden ${
                  idx === 0 && activeCategory === 'All' ? 'h-60 sm:h-72' : 'h-60'
                }`}
              >
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />

                {/* Top Left Placeholder Tag */}
                {project.isPlaceholder && (
                  <span className="absolute top-3.5 left-3.5 rounded-sm bg-white/95 border border-[#C8921A]/30 px-2.5 py-1 text-[10px] uppercase tracking-[0.16em] font-semibold text-[#9A6A10] shadow-sm">
                    Placeholder Visual
                  </span>
                )}

                {/* Top Right Lightbox Cue */}
                <span className="absolute top-3.5 right-3.5 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-[#9A6A10] shadow-sm group-hover:bg-[#C8921A] group-hover:text-white transition-all">
                  <Expand className="h-4 w-4" aria-hidden="true" />
                </span>

                {/* Bottom Caption */}
              </div>
              <div className="p-5">
                  <p className="text-[11px] uppercase tracking-[0.18em] font-semibold text-[#9A6A10]">
                    {project.serviceType}
                  </p>
                  <h3 className="mt-1 font-editorial text-[20px] font-semibold leading-snug text-[#14213D]">
                    {project.title}
                  </h3>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Accessible Image Lightbox */}
      {activeLightboxItem && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-[80] bg-[#FAF8F3]/95 backdrop-blur-sm flex items-center justify-center p-4 md:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={`Project preview: ${activeLightboxItem.title}`}
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative w-full max-w-4xl bg-white rounded-lg overflow-hidden border border-[#C8921A]/30 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close lightbox"
              className="absolute top-4 right-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#14213D] shadow-md hover:bg-[#C8921A] hover:text-white transition-colors cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative bg-[#F6EBD0]">
              <img
                src={activeLightboxItem.image}
                alt={activeLightboxItem.imageAlt}
                className="w-full max-h-[65vh] object-contain mx-auto"
              />

              {filteredProjects.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + filteredProjects.length) %
                          filteredProjects.length
                      )
                    }
                    aria-label="Previous image"
                    className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#14213D] shadow-md hover:bg-[#C8921A] hover:text-white transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex + 1) % filteredProjects.length)
                    }
                    aria-label="Next image"
                    className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#14213D] shadow-md hover:bg-[#C8921A] hover:text-white transition-colors cursor-pointer"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            <div className="p-5 md:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#14213D]/10 text-[#14213D]">
              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#9A6A10] font-semibold">
                  {activeLightboxItem.serviceType} · {activeLightboxItem.category}
                </p>
                <h3 className="mt-1 font-editorial text-[24px] font-semibold">
                  {activeLightboxItem.title}
                </h3>
                <p className="mt-1 text-[13.5px] text-[#2B3245]/75">
                  {activeLightboxItem.scopeSummary}
                </p>
              </div>
              <span className="shrink-0 text-xs font-medium text-[#2B3245]/60">
                {lightboxIndex + 1} / {filteredProjects.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

