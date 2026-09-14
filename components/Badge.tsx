import React from 'react';
import { MapPin, Monitor, Sparkles } from 'lucide-react';
import type { FormationFormat } from '../data/formations';

export interface BadgeProps {
  id?: string;
  format?: FormationFormat;
  variant?: 'presentiel' | 'distanciel' | 'hybride' | 'gold' | 'sky' | 'neutral';
  label?: string;
  className?: string;
  icon?: boolean;
}

export const Badge: React.FC<BadgeProps> = ({
  id,
  format,
  variant,
  label,
  className = '',
  icon = true,
}) => {
  const activeType = variant || format || 'presentiel';

  let displayLabel = label;
  let colorClasses = '';
  let IconComponent: React.ElementType | null = null;

  switch (activeType) {
    case 'presentiel':
      displayLabel = label || 'Présentiel';
      colorClasses = 'bg-[#C9A961]/10 text-[#D4B876] border border-[#C9A961]/30';
      IconComponent = MapPin;
      break;
    case 'distanciel':
      displayLabel = label || 'Distanciel';
      colorClasses = 'bg-[#38BDF8]/10 text-[#38BDF8] border border-[#38BDF8]/30';
      IconComponent = Monitor;
      break;
    case 'hybride':
      displayLabel = label || 'Hybride';
      colorClasses = 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30';
      IconComponent = Sparkles;
      break;
    case 'gold':
      displayLabel = label || 'Excellence';
      colorClasses = 'bg-[#C9A961]/15 text-[#C9A961] border border-[#C9A961]/40';
      IconComponent = Sparkles;
      break;
    case 'sky':
      displayLabel = label || 'Digital';
      colorClasses = 'bg-[#38BDF8]/15 text-[#38BDF8] border border-[#38BDF8]/40';
      IconComponent = Monitor;
      break;
    case 'neutral':
    default:
      displayLabel = label || 'Certifié';
      colorClasses = 'bg-[#0F1A33] text-[#A8A29E] border border-white/10';
      IconComponent = null;
      break;
  }

  return (
    <span
      id={id}
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium tracking-wide uppercase whitespace-nowrap select-none transition-colors ${colorClasses} ${className}`}
    >
      {icon && IconComponent && <IconComponent className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />}
      <span>{displayLabel}</span>
    </span>
  );
};

export default Badge;
