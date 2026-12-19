import React, { useEffect, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { Logo } from '../UI/Logo';
import { navigationLinks } from '../../data/navigation';
import { siteConfig } from '../../data/siteConfig';

interface HeaderProps {
  activeSection: string;
  onRequestQuote: () => void;
}

export const Header: React.FC<HeaderProps> = ({ activeSection, onRequestQuote }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) {
      document.body.style.overflow = '';
      return;
    }
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [mobileMenuOpen]);

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    const id = href.replace('#', '');
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const callHref = siteConfig.contact.phoneHref || '#contact';

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-white/98 backdrop-blur-md shadow-[0_2px_20px_rgba(20,33,61,0.08)] py-1.5 border-b border-[#C8921A]/15'
            : 'bg-[#FAF8F3]/85 backdrop-blur-sm py-2 border-b border-[#14213D]/5'
        }`}
      >
        <div className="mx-auto max-w-[1200px] px-5 md:px-8 flex items-center justify-between gap-4">
          {/* Left: Company Logo */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#home');
            }}
            aria-label="ISPMC — Return to top"
            className="shrink-0"
          >
            <Logo variant="dark" showDescriptor={true} />
          </a>

          {/* Centre: Desktop Navigation */}
          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-7">
            {navigationLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  className={`relative py-1.5 text-[14px] font-medium tracking-[0.01em] transition-colors ${
                    isActive
                      ? 'text-[#9A6A10]'
                      : 'text-[#14213D]/80 hover:text-[#9A6A10]'
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#C8921A] transition-transform duration-200 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Right: Desktop CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <button
              type="button"
              onClick={onRequestQuote}
              className="btn-gold cursor-pointer !py-2.5 !px-5 text-[14px]"
            >
              Request a Quote
            </button>
          </div>

          {/* Mobile Controls: Visible Call CTA + Hamburger */}
          <div className="flex lg:hidden items-center gap-2.5">
            <a
              href={callHref}
              onClick={(e) => {
                if (!siteConfig.contact.phoneHref) {
                  e.preventDefault();
                  handleNavClick('#contact');
                }
              }}
              className="inline-flex items-center gap-1.5 rounded-md border border-[#C8921A]/40 bg-white px-3 py-2 text-xs font-semibold text-[#14213D] shadow-xs hover:border-[#C8921A]"
              aria-label="Call ISPMC"
            >
              <Phone className="h-3.5 w-3.5 text-[#C8921A]" />
              <span>Call</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileMenuOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#14213D]/15 bg-white text-[#14213D] hover:border-[#C8921A]"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Screen Slide-In Navigation Panel */}
      <div
        className={`fixed inset-0 z-[60] lg:hidden transition-opacity duration-300 ${
          mobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        inert={!mobileMenuOpen}
      >
        <div
          className="absolute inset-0 bg-[#14213D]/25 backdrop-blur-xs"
          onClick={() => setMobileMenuOpen(false)}
        />
        <aside
          className={`absolute top-0 right-0 bottom-0 w-full max-w-sm bg-white text-[#14213D] flex flex-col justify-between p-6 shadow-2xl transition-transform duration-300 ease-out ${
            mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
        >
          <div>
            <div className="flex items-center justify-between pb-6 border-b border-[#14213D]/10">
              <Logo variant="dark" showDescriptor={false} />
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#14213D]/15 text-[#14213D] hover:border-[#C8921A] hover:text-[#9A6A10]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="mt-8 flex flex-col gap-1">
              {navigationLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.href);
                    }}
                    className={`flex items-center justify-between py-3.5 px-3 rounded-md text-lg font-editorial tracking-wide transition-colors ${
                      isActive
                        ? 'text-[#9A6A10] bg-[#F6EBD0]'
                        : 'text-[#14213D] hover:text-[#9A6A10] hover:bg-[#FAF8F3]'
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && <span className="h-1.5 w-1.5 rounded-full bg-[#C8921A]" />}
                  </a>
                );
              })}
            </nav>
          </div>

          <div className="pt-6 border-t border-[#14213D]/10 space-y-3">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onRequestQuote();
              }}
              className="btn-gold w-full text-center cursor-pointer"
            >
              Request a Free Consultation
            </button>
            <p className="text-xs text-[#2B3245]/60 text-center">
              {siteConfig.contact.responseCommitment}
            </p>
          </div>
        </aside>
      </div>
    </>
  );
};

