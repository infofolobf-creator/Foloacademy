import React from 'react';
import { MessageCircle, Mail, MapPin, Phone, GraduationCap, ShieldCheck, CheckCircle } from 'lucide-react';
import { WHATSAPP_PHONE_DISPLAY, createGeneralWhatsAppLink } from '../lib/whatsapp';

export interface FooterProps {
  onNavigate?: (path: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const generalWhatsApp = createGeneralWhatsAppLink();

  const handleNavClick = (path: string, e: React.MouseEvent) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(path);
    }
  };

  return (
    <footer id="main-footer" className="bg-[#030712] border-t border-[#C9A961]/15 text-[#A8A29E] pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 mb-12">
          {/* Col 1: Brand & Mission */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#0F1A33] border border-[#C9A961]/40 flex items-center justify-center text-[#C9A961]">
                <GraduationCap className="w-5 h-5" />
              </div>
              <span className="font-heading font-bold text-xl tracking-wider text-[#F5F1E8]">
                FOLO<span className="text-[#C9A961] font-serif font-light ml-1">ACADEMY</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed text-[#A8A29E]">
              Académie d’élite dédiée au renforcement des compétences stratégiques : Leadership d'impact, Management opérationnel, Intelligence Artificielle et Éloquence exécutive.
            </p>
            <div className="flex items-center gap-2 text-xs text-[#C9A961]">
              <ShieldCheck className="w-4 h-4" />
              <span>Attestation de réussite FOLO Academy & cadrage préalable des besoins</span>
            </div>
          </div>

          {/* Col 2: Navigation rapide */}
          <div>
            <h4 className="font-heading text-base font-semibold text-[#F5F1E8] mb-4 tracking-wide">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href="/"
                  onClick={(e) => handleNavClick('/', e)}
                  className="hover:text-[#C9A961] transition-colors inline-block py-0.5"
                >
                  Accueil
                </a>
              </li>
              <li>
                <a
                  href="/formations"
                  onClick={(e) => handleNavClick('/formations', e)}
                  className="hover:text-[#C9A961] transition-colors inline-block py-0.5"
                >
                  Catalogue des Formations
                </a>
              </li>
              <li>
                <a
                  href="/inscription"
                  onClick={(e) => handleNavClick('/inscription', e)}
                  className="hover:text-[#C9A961] transition-colors inline-block py-0.5"
                >
                  Guide d'Inscription Directe
                </a>
              </li>
              <li>
                <a
                  href={generalWhatsApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#25D366] transition-colors inline-flex items-center gap-1.5 py-0.5"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" />
                  <span>Support Direct WhatsApp</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Piliers Pédagogiques */}
          <div>
            <h4 className="font-heading text-base font-semibold text-[#F5F1E8] mb-4 tracking-wide">
              Piliers d'Excellence
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li className="flex items-center gap-2">
                <CheckCircle className="w-3.5 h-3.5 text-[#C9A961] shrink-0" />
                <span>Leadership & Prise de décision</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-3.5 h-3.5 text-[#C9A961] shrink-0" />
                <span>Transformation Digitale & IA</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-3.5 h-3.5 text-[#C9A961] shrink-0" />
                <span>Management & Intelligence émotionnelle</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-3.5 h-3.5 text-[#C9A961] shrink-0" />
                <span>Éloquence & Négociation B2B</span>
              </li>
            </ul>
          </div>

          {/* Col 4: Contact & Localisation */}
          <div className="space-y-3.5">
            <h4 className="font-heading text-base font-semibold text-[#F5F1E8] mb-4 tracking-wide">
              Contact & Siège
            </h4>
            <div className="flex items-start gap-3 text-sm">
              <MapPin className="w-4 h-4 text-[#C9A961] shrink-0 mt-1" />
              <span>Bobo-Dioulasso, Burkina Faso</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <Phone className="w-4 h-4 text-[#C9A961] shrink-0" />
              <a href={`tel:${WHATSAPP_PHONE_DISPLAY.replace(/\s+/g, '')}`} className="hover:text-[#F5F1E8]">
                {WHATSAPP_PHONE_DISPLAY}
              </a>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <MessageCircle className="w-4 h-4 text-[#25D366] shrink-0" />
              <a
                href={generalWhatsApp}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#25D366] hover:underline"
              >
                Canal WhatsApp Officiel
              </a>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <Mail className="w-4 h-4 text-[#C9A961] shrink-0" />
              <a href="mailto:infofolo.bf@gmail.com" className="hover:text-[#F5F1E8]">
                infofolo.bf@gmail.com
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Terms */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#A8A29E]">
          <p>© {new Date().getFullYear()} FOLO Academy. Tous droits réservés. Pôle d'Excellence Professionnelle.</p>
          <div className="flex items-center gap-6">
            <span>Présentiel & Distanciel</span>
            <span className="w-1 h-1 rounded-full bg-[#C9A961]" />
            <span>Burkina Faso & Afrique de l’Ouest</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
