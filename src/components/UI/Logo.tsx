import React from 'react';

interface LogoProps {
  variant?: 'dark' | 'light';
  showDescriptor?: boolean;
  className?: string;
}

/**
 * ISPMC Brand Logo
 * Built from the Brand & Visual System spec:
 * gold gradient circle-and-arrow mark, serif wordmark, spaced sans-serif descriptor.
 * To swap in a client-supplied PNG/SVG file later, replace the markup inside this component.
 */
export const Logo: React.FC<LogoProps> = ({
  variant = 'dark',
  showDescriptor = true,
  className = '',
}) => {
  const wordmarkColor = variant === 'light' ? 'text-white' : 'text-[#14213D]';
  const descriptorColor = variant === 'light' ? 'text-[#E3B23C]/90' : 'text-[#9A6A10]';

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <svg
        width="46"
        height="46"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 h-11 w-11 md:h-12 md:w-12"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`ispmcLogoGrad-${variant}`} x1="6" y1="6" x2="58" y2="58" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#E3B23C" />
            <stop offset="50%" stopColor="#C8921A" />
            <stop offset="100%" stopColor="#9A6A10" />
          </linearGradient>
        </defs>
        <circle
          cx="32"
          cy="32"
          r="26"
          stroke={`url(#ispmcLogoGrad-${variant})`}
          strokeWidth="2.2"
          strokeDasharray="136 28"
          strokeLinecap="round"
        />
        <circle
          cx="32"
          cy="32"
          r="19"
          stroke={`url(#ispmcLogoGrad-${variant})`}
          strokeWidth="1"
          strokeOpacity="0.45"
        />
        <path
          d="M21 43L43 21M43 21H27M43 21V37"
          stroke={`url(#ispmcLogoGrad-${variant})`}
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="19" cy="45" r="2.6" fill="#C8921A" />
      </svg>

      <div className="flex flex-col leading-none min-w-0">
        <span
          className={`font-editorial text-[24px] sm:text-[26px] md:text-[30px] font-bold tracking-[0.14em] leading-none ${wordmarkColor}`}
        >
          ISPMC
        </span>
        {showDescriptor && (
          <span
            className={`hidden sm:block mt-1 text-[8px] md:text-[8.5px] font-semibold uppercase tracking-[0.2em] leading-tight whitespace-nowrap ${descriptorColor}`}
          >
            Integrated Services &amp; Project Management
          </span>
        )}
      </div>
    </div>
  );
};

