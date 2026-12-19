import React from 'react';
import logoFull from '../../assets/images/logo-full.png';

interface LogoProps {
  /** kept for backwards compatibility; colours come from the official artwork */
  variant?: 'dark' | 'light';
  showDescriptor?: boolean;
  size?: 'header' | 'footer';
  className?: string;
}

/**
 * ISPMC official logo — uses src/assets/images/logo-full.png across header and footer.
 */
export const Logo: React.FC<LogoProps> = ({
  size = 'header',
  className = '',
}) => {
  const sizeClass =
    size === 'footer'
      ? 'h-24 md:h-28 w-auto'
      : 'h-12 md:h-14 w-auto';

  return (
    <img
      src={logoFull}
      alt="ISPMC — Integrated Services & Project Management Consultancy"
      className={`${sizeClass} object-contain select-none shrink-0 ${className}`}
      draggable={false}
    />
  );
};
