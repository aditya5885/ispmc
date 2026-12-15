import React from 'react';
import logoMark from '../../assets/images/logo-mark.png';
import logoWordmark from '../../assets/images/logo-wordmark.png';
import logoFull from '../../assets/images/logo-full.png';

interface LogoProps {
  /** horizontal = mark + wordmark (header); stacked = full official logo (footer) */
  layout?: 'horizontal' | 'stacked';
  /** kept for backwards compatibility; colours come from the official artwork */
  variant?: 'dark' | 'light';
  showDescriptor?: boolean;
  className?: string;
}

/**
 * ISPMC official logo (client-supplied artwork).
 * Source files: src/assets/images/logo-full.png, logo-mark.png, logo-wordmark.png
 */
export const Logo: React.FC<LogoProps> = ({
  layout = 'horizontal',
  showDescriptor = true,
  className = '',
}) => {
  if (layout === 'stacked') {
    return (
      <img
        src={logoFull}
        alt="ISPMC — Integrated Services & Project Management Consultancy"
        className={`h-auto w-[110px] md:w-[130px] select-none ${className}`}
        draggable={false}
      />
    );
  }

  return (
    <div className={`inline-flex items-center select-none ${className}`}>
      <img
        src={logoMark}
        alt=""
        aria-hidden="true"
        className="h-10 w-10 md:h-12 md:w-12 shrink-0"
        draggable={false}
      />
      <img
        src={logoWordmark}
        alt="ISPMC"
        className="ml-2.5 md:ml-3 h-[20px] md:h-[24px] w-auto"
        draggable={false}
      />
      {showDescriptor && (
        <>
          <span className="hidden xl:block mx-4 h-9 w-px bg-[#C8921A]/45" aria-hidden="true" />
          <span className="hidden xl:block text-[9px] font-medium uppercase tracking-[0.18em] leading-[1.6] text-[#14213D]/75 whitespace-nowrap">
            Integrated Services &amp;
            <br />
            Project Management Consultancy
          </span>
        </>
      )}
    </div>
  );
};
