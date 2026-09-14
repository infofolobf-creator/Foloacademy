import React from 'react';
import { MessageCircle } from 'lucide-react';
import { getFormationBySlug } from '../data/formations';
import {
  createWhatsAppLink,
  createGeneralWhatsAppLink,
  WHATSAPP_PHONE_DISPLAY,
} from '../lib/whatsapp';

export interface WhatsAppFloatingButtonProps {
  currentPath?: string;
}

export const WhatsAppFloatingButton: React.FC<WhatsAppFloatingButtonProps> = ({
  currentPath = '/',
}) => {
  // Determine contextual WhatsApp link based on route
  let targetUrl = createGeneralWhatsAppLink(
    'Bonjour Fabrice, je souhaite avoir des informations sur les formations de FOLO Academy.'
  );
  let tooltipText = 'Échanger avec Fabrice sur WhatsApp';
  let formationContext: string | null = null;

  if (currentPath.startsWith('/formations/')) {
    const slug = currentPath.replace('/formations/', '').split('?')[0].split('#')[0];
    const formation = getFormationBySlug(slug);
    if (formation) {
      formationContext = formation.title;
      targetUrl = createWhatsAppLink(formation.title);
      tooltipText = `Informations sur : ${formation.title}`;
    }
  } else if (currentPath === '/inscription') {
    targetUrl = createGeneralWhatsAppLink(
      "Bonjour Fabrice, je souhaite m'inscrire à une formation FOLO Academy."
    );
    tooltipText = "Assistance inscription avec Fabrice";
  }

  return (
    <div
      id="floating-whatsapp-container"
      className="fixed bottom-5 right-4 sm:bottom-6 sm:right-6 z-40 flex items-center gap-2 pointer-events-auto"
      role="complementary"
      aria-label="Contact commercial WhatsApp"
    >
      {/* Contextual tooltip visible on tablet/desktop or when hovering */}
      <div className="hidden sm:flex items-center gap-2 bg-[#0F1A33]/95 text-[#F5F1E8] border border-[#C9A961]/30 py-1.5 px-3 rounded-full text-xs shadow-lg backdrop-blur-sm pointer-events-none transition-opacity duration-200">
        <span className="w-2 h-2 rounded-full bg-[#25D366] animate-pulse shrink-0" />
        <span className="truncate max-w-[200px] font-medium">
          {formationContext ? `Conseiller : ${formationContext}` : 'Fabrice • En ligne'}
        </span>
      </div>

      {/* Floating Action Button */}
      <a
        id="btn-floating-whatsapp"
        href={targetUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Contacter Fabrice sur WhatsApp (${WHATSAPP_PHONE_DISPLAY})`}
        title={tooltipText}
        className="group relative flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] text-white shadow-xl shadow-black/50 border-2 border-[#C9A961]/50 hover:border-[#C9A961] hover:scale-105 active:scale-95 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#C9A961] focus:ring-offset-2 focus:ring-offset-[#050B1F]"
      >
        {/* Pulsing indicator ring */}
        <span className="absolute -inset-1 rounded-full bg-[#25D366]/20 animate-ping pointer-events-none" />

        {/* WhatsApp Icon */}
        <MessageCircle className="w-7 h-7 fill-white/20 stroke-white stroke-[2.2] group-hover:scale-110 transition-transform duration-200" />

        {/* Online Status Dot */}
        <span className="absolute top-1 right-1 w-3.5 h-3.5 rounded-full bg-[#C9A961] border-2 border-[#050B1F] flex items-center justify-center">
          <span className="w-1.5 h-1.5 rounded-full bg-white" />
        </span>
      </a>
    </div>
  );
};

export default WhatsAppFloatingButton;
