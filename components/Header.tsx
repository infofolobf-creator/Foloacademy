import React, { useState, useEffect } from 'react';
import { Menu, X, MessageCircle, Sparkles, GraduationCap } from 'lucide-react';
import Button from './Button';
import { createGeneralWhatsAppLink, WHATSAPP_PHONE_DISPLAY } from '../lib/whatsapp';

export interface HeaderProps {
  currentPath?: string;
  onNavigate?: (path: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentPath = '/',
  onNavigate,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (path: string, e: React.MouseEvent) => {
    setMobileMenuOpen(false);
    if (onNavigate) {
      e.preventDefault();
      onNavigate(path);
    }
  };

  const navLinks = [
    { label: 'Accueil', path: '/' },
    { label: 'Formations', path: '/formations' },
    { label: 'Comment s’inscrire', path: '/inscription' }
  ];

  const generalWhatsApp = createGeneralWhatsAppLink();

  return (
    <header
      id="main-header"
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? 'bg-[#050B1F]/95 backdrop-blur-md border-b border-[#C9A961]/20 shadow-lg shadow-black/40 py-3'
          : 'bg-[#050B1F]/80 backdrop-blur-sm border-b border-[#C9A961]/10 py-4.5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand Identity */}
          <a
            href="/"
            onClick={(e) => handleNavClick('/', e)}
            className="flex items-center gap-3 group focus:outline-none"
            aria-label="FOLO Academy - Accueil"
          >
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#0F1A33] to-[#050B1F] border border-[#C9A961]/40 flex items-center justify-center text-[#C9A961] shadow-inner group-hover:border-[#C9A961] transition-colors">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div className="flex flex-col">
              <span className="font-heading font-bold text-xl tracking-wider text-[#F5F1E8] group-hover:text-[#D4B876] transition-colors">
                FOLO<span className="text-[#C9A961] font-serif font-light ml-1">ACADEMY</span>
              </span>
              <span className="text-[10px] tracking-widest uppercase text-[#A8A29E] font-medium -mt-0.5">
                Excellence & Leadership
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8" aria-label="Navigation principale">
            {navLinks.map((link) => {
              const isActive = currentPath === link.path;
              return (
                <a
                  key={link.path}
                  href={link.path}
                  onClick={(e) => handleNavClick(link.path, e)}
                  className={`text-sm font-medium tracking-wide transition-colors py-1 relative ${
                    isActive
                      ? 'text-[#C9A961] font-semibold'
                      : 'text-[#F5F1E8]/80 hover:text-[#C9A961]'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#C9A961] rounded-full" />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Desktop CTA & WhatsApp quick contact */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href={generalWhatsApp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs text-[#A8A29E] hover:text-[#25D366] transition-colors font-medium"
              title="Assistance directe WhatsApp"
            >
              <MessageCircle className="w-4 h-4 text-[#25D366]" />
              <span className="hidden lg:inline">{WHATSAPP_PHONE_DISPLAY}</span>
            </a>

            <Button
              id="header-cta-inscription"
              variant="primary"
              size="sm"
              href="/inscription"
              onClick={(e) => handleNavClick('/inscription', e)}
              iconRight={<Sparkles className="w-3.5 h-3.5" />}
            >
              Rejoindre une cohorte
            </Button>
          </div>

          {/* Mobile Menu Button (Minimum 48px touch target) */}
          <button
            id="mobile-menu-toggle"
            type="button"
            className="md:hidden w-12 h-12 flex items-center justify-center rounded-lg text-[#F5F1E8] hover:bg-[#0F1A33] border border-white/10 focus:outline-none focus:ring-2 focus:ring-[#C9A961]"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-label="Basculer le menu mobile"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#C9A961]/20 bg-[#050B1F] px-4 pt-4 pb-6 space-y-4 shadow-2xl animate-in fade-in slide-in-from-top-4 duration-200">
          <nav className="flex flex-col space-y-2" aria-label="Navigation mobile">
            {navLinks.map((link) => {
              const isActive = currentPath === link.path;
              return (
                <a
                  key={link.path}
                  href={link.path}
                  onClick={(e) => handleNavClick(link.path, e)}
                  className={`px-4 py-3 rounded-lg text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-[#0F1A33] text-[#C9A961] border border-[#C9A961]/30 font-semibold'
                      : 'text-[#F5F1E8] hover:bg-[#0F1A33]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          <div className="pt-3 border-t border-white/10 space-y-3">
            <Button
              variant="primary"
              fullWidth
              size="md"
              href="/inscription"
              onClick={(e) => handleNavClick('/inscription', e)}
            >
              Rejoindre une cohorte
            </Button>

            <Button
              variant="whatsapp"
              fullWidth
              size="md"
              href={generalWhatsApp}
              iconLeft={<MessageCircle className="w-4 h-4" />}
            >
              Contacter sur WhatsApp
            </Button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
