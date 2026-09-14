import React from 'react';
import { Clock, ArrowUpRight, MessageCircle, Award, CheckCircle2 } from 'lucide-react';
import type { Formation } from '../data/formations';
import Badge from './Badge';
import Button from './Button';
import { createWhatsAppLink } from '../lib/whatsapp';

export interface FormationCardProps {
  formation: Formation;
  className?: string;
  onNavigate?: (path: string) => void;
}

export const FormationCard: React.FC<FormationCardProps> = ({
  formation,
  className = '',
  onNavigate,
}) => {
  const whatsappUrl =
    formation.whatsappLink || createWhatsAppLink(formation.title, formation.format);
  const detailUrl = `/formations/${formation.slug}`;

  const handleDetailClick = (e: React.MouseEvent) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(detailUrl);
    }
  };

  return (
    <article
      id={`formation-card-${formation.slug}`}
      className={`group relative flex flex-col justify-between rounded-xl bg-[#0F1A33] border border-[#C9A961]/15 p-6 md:p-7 transition-all duration-300 hover:border-[#C9A961]/45 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#050B1F]/60 ${className}`}
    >
      {/* Top Meta: Badge & Duration */}
      <div>
        <div className="flex items-center justify-between gap-3 mb-4">
          <Badge format={formation.format} />
          <div className="flex items-center gap-1.5 text-xs text-[#A8A29E] font-medium">
            <Clock className="w-3.5 h-3.5 text-[#C9A961]" />
            <span>{formation.duration}</span>
          </div>
        </div>

        {/* Category tag */}
        <span className="text-[11px] uppercase tracking-wider font-semibold text-[#C9A961]/80 block mb-1">
          {formation.category}
        </span>

        {/* Formation Title */}
        <h3 className="font-heading text-xl md:text-2xl font-semibold text-[#F5F1E8] group-hover:text-[#D4B876] transition-colors leading-snug mb-3">
          <a
            href={detailUrl}
            onClick={handleDetailClick}
            className="focus:outline-none focus:underline"
          >
            {formation.title}
          </a>
        </h3>

        {/* Short outcome summary */}
        <p className="text-sm text-[#A8A29E] line-clamp-3 leading-relaxed mb-5">
          {formation.summary}
        </p>

        {/* Key Outcome Highlights */}
        {formation.outcomes && formation.outcomes.length > 0 && (
          <div className="mb-6 space-y-2 border-t border-white/5 pt-4">
            <div className="text-xs uppercase tracking-wider font-semibold text-[#F5F1E8]/70 flex items-center gap-1.5">
              <Award className="w-3.5 h-3.5 text-[#C9A961]" />
              <span>Objectif clé :</span>
            </div>
            <div className="flex items-start gap-2 text-xs text-[#F5F1E8]/90">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#C9A961] shrink-0 mt-0.5" />
              <span className="line-clamp-2">{formation.outcomes[0]}</span>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Action Area: Pricing & Dual CTA */}
      <div className="border-t border-[#C9A961]/10 pt-5 mt-auto">
        <div className="flex items-baseline justify-between mb-4">
          <div>
            <span className="text-xs text-[#A8A29E] block uppercase tracking-wider">Investissement</span>
            <span className="font-heading text-xl md:text-2xl font-bold text-[#F5F1E8] tracking-tight">
              {formation.priceFormatted}
            </span>
          </div>
          <span className="text-xs text-[#C9A961] bg-[#C9A961]/10 px-2.5 py-1 rounded border border-[#C9A961]/20">
            Attestation Exécutive
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <Button
            id={`btn-details-${formation.slug}`}
            variant="secondary"
            size="sm"
            href={detailUrl}
            onClick={handleDetailClick}
            iconRight={<ArrowUpRight className="w-4 h-4" />}
            className="w-full text-xs sm:text-sm"
          >
            Détails
          </Button>

          <Button
            id={`btn-whatsapp-${formation.slug}`}
            variant="primary"
            size="sm"
            href={whatsappUrl}
            iconLeft={<MessageCircle className="w-4 h-4" />}
            className="w-full text-xs sm:text-sm"
          >
            S'inscrire
          </Button>
        </div>
      </div>
    </article>
  );
};

export default FormationCard;
