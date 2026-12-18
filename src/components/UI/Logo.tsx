import React from 'react';
import logoMark from '../../assets/images/logo-mark.png';
import logoWordmark from '../../assets/images/logo-wordmark.png';

interface LogoProps {
  /** kept for backwards compatibility; colours come from the official artwork */
  variant?: 'dark' | 'light';
  showDescriptor?: boolean;
  className?: string;
}

/**
 * ISPMC official logo — emblem + ISPMC wordmark only.
 */
export const Logo: React.FC<LogoProps> = ({ className = '' }) => {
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
    </div>
  );
};
