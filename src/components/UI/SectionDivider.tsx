import React from 'react';

interface SectionDividerProps {
  align?: 'left' | 'center';
  light?: boolean;
  className?: string;
}

/**
 * Brand Section Divider: Thin gold line with a centre dot, taken from the ISPMC logo.
 */
export const SectionDivider: React.FC<SectionDividerProps> = ({
  align = 'left',
  light = false,
  className = '',
}) => {
  const lineColor = light ? 'bg-[#E3B23C]/50' : 'bg-[#C8921A]/45';
  const dotColor = light ? 'bg-[#E3B23C]' : 'bg-[#C8921A]';

  if (align === 'center') {
    return (
      <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
        <span className={`h-px w-12 md:w-16 ${lineColor}`} />
        <span className={`h-1.5 w-1.5 rounded-full ${dotColor}`} />
        <span className={`h-px w-12 md:w-16 ${lineColor}`} />
      </div>
    );
  }

  return (
    <div className={`flex items-center gap-2.5 ${className}`} aria-hidden="true">
      <span className={`h-1.5 w-1.5 rounded-full ${dotColor}`} />
      <span className={`h-px w-16 md:w-20 ${lineColor}`} />
    </div>
  );
};

