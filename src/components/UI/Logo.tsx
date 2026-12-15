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
        className={`h-auto w-[180px] md:w-[210px] select-none ${className}`}
        draggable={false}
      />
    );
  }

  return (
    <div className={`inline-flex items-center gap-2.5 md:gap-3 select-none ${className}`}>
      <img
        src={logoMark}
        alt=""
        aria-hidden="true"
        className="h-11 w-11 md:h-[52px] md:w-[52px] shrink-0"
        draggable={false}
      />
      <div className="flex flex-col justify-center min-w-0">
        <img
          src={logoWordmark}
          alt="ISPMC"
          className="h-[22px] md:h-[26px] w-auto"
          draggable={false}
        />
        {showDescriptor && (
          <span className="hidden sm:block mt-1 text-[7.5px] md:text-[8px] font-medium uppercase tracking-[0.2em] leading-[1.35] text-[#14213D] whitespace-nowrap">
            Integrated Services &amp; Project
            <br />
            Management Consultancy
          </span>
        )}
      </div>
    </div>
  );
};
