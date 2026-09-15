import React, { useEffect } from 'react';
import {
  ArrowRight,
  MessageCircle,
  Award,
  Users,
  Briefcase,
  Sparkles,
  CheckCircle2,
  BrainCircuit,
  Compass,
  Mic2,
  ChevronRight
} from 'lucide-react';
import { getFeaturedFormations } from '../data/formations';
import FormationCard from '../components/FormationCard';
import Button from '../components/Button';
import Badge from '../components/Badge';
import OrientationQuiz from '../components/OrientationQuiz';
import { createGeneralWhatsAppLink, WHATSAPP_PHONE_DISPLAY } from '../lib/whatsapp';
import { updatePageSEO } from '../lib/seo';

export interface PageProps {
  onNavigate?: (path: string) => void;
}

export default function HomePage({ onNavigate }: PageProps) {
  const featuredFormations = getFeaturedFormations();
  const generalWhatsAppUrl = createGeneralWhatsAppLink(
    "Bonjour Fabrice, j'ai découvert la plateforme FOLO Academy et je souhaite échanger sur une inscription pour la prochaine session."
  );

  useEffect(() => {
    updatePageSEO({
      title: "FOLO Academy | L'Excellence en Leadership, Management & Digital",
      description:
        "Formations exécutives de haut niveau à Bobo-Dioulasso. Leadership stratégique, Management, IA et Éloquence avec attestation de réussite FOLO Academy.",
      canonicalPath: '/',
    });
  }, []);

  const handleNavigate = (path: string, e?: React.MouseEvent) => {
    if (e) e.preventDefault();
    if (onNavigate) {
      onNavigate(path);
    }
  };

  const metrics = [
    { value: '98%', label: 'Taux de satisfaction', detail: 'Évalué par nos participants' },
    { value: '+500', label: 'Cadres & Dirigeants', detail: 'Formés en Afrique de l’Ouest' },
    { value: '8', label: 'Programmes de Formation', detail: 'En présentiel à Bobo-Dioulasso' },
    { value: '100%', label: 'Applicabilité Immédiate', detail: 'Cas réels & outils clés en main' }
  ];

  const pillars = [
    {
      icon: Compass,
      title: 'Leadership & Décision Stratégique',
      desc: 'Affirmez une autorité inspirante, pilotez les comités de direction et tranchez sereinement les arbitrages à fort enjeu dans les environnements volatils.'
    },
    {
      icon: BrainCircuit,
      title: 'Transformation Digitale & IA',
      desc: 'Adoptez les copilotes d’affaires, automatisez les flux opérationnels et propulsez l’efficacité de votre organisation grâce à l’intelligence artificielle générative.'
    },
    {
      icon: Mic2,
      title: 'Éloquence & Soft Skills Exécutives',
      desc: 'Domptez le trac, captivez lors de vos prises de parole publiques et menez des négociations B2B complexes avec un impact oratoire indiscutable.'
    }
  ];

  return (
    <div className="space-y-24 md:space-y-32 pb-20">
      {/* 1. HERO SECTION */}
      <section className="relative pt-12 md:pt-20 lg:pt-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        {/* Subtle decorative radial glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[350px] bg-[#C9A961]/8 blur-[120px] pointer-events-none rounded-full" />

        <div className="text-center max-w-4xl mx-auto relative z-10 space-y-7">
          <div className="inline-flex items-center gap-2">
            <Badge
              variant="gold"
              label="Académie d'Élite des Cadres & Dirigeants"
              icon={true}
            />
            <span className="hidden sm:inline-block text-xs text-[#A8A29E] tracking-wider uppercase">
              • Bobo-Dioulasso, Burkina Faso
            </span>
          </div>

          <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-[#F5F1E8] leading-[1.12]">
            L'Excellence en <span className="text-[#C9A961] italic font-serif">Leadership</span>, Management et Transformation Digitale
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-[#A8A29E] max-w-2xl mx-auto leading-relaxed">
            FOLO Academy prépare les cadres et dirigeants aux défis de demain grâce à des formations immersives sanctionnées par une attestation de réussite et précédées d'un questionnaire de validation du besoin.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Button
              id="hero-cta-catalogue"
              variant="primary"
              size="lg"
              href="/formations"
              onClick={(e) => handleNavigate('/formations', e)}
              iconRight={<ArrowRight className="w-5 h-5" />}
              className="w-full sm:w-auto"
            >
              Découvrir les formations
            </Button>

            <Button
              id="hero-cta-whatsapp"
              variant="whatsapp"
              size="lg"
              href={generalWhatsAppUrl}
              iconLeft={<MessageCircle className="w-5 h-5" />}
              className="w-full sm:w-auto"
            >
              Échanger sur WhatsApp
            </Button>
          </div>

          {/* Quick trust reassurance */}
          <div className="pt-6 flex flex-wrap items-center justify-center gap-y-2 gap-x-6 text-xs text-[#A8A29E]">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#C9A961]" />
              Sessions en présentiel à Bobo-Dioulasso
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#C9A961]" />
              Attestation de réussite délivrée par FOLO Academy
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#C9A961]" />
              Questionnaire de cadrage du besoin en amont
            </span>
          </div>
        </div>
      </section>

      {/* 2. KEY METRICS BANNER */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="bg-[#0F1A33] border border-[#C9A961]/20 rounded-2xl p-8 sm:p-10 shadow-xl shadow-black/30">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-6 divide-y lg:divide-y-0 lg:divide-x divide-white/10">
            {metrics.map((m, idx) => (
              <div
                key={m.label}
                className={`flex flex-col items-center text-center ${
                  idx > 0 && idx % 2 === 0 ? 'pt-6 lg:pt-0' : ''
                } ${idx % 2 !== 0 && idx > 1 ? 'pt-6 lg:pt-0' : ''}`}
              >
                <span className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-[#C9A961] tracking-tight mb-1">
                  {m.value}
                </span>
                <span className="text-sm font-semibold text-[#F5F1E8] mb-0.5">
                  {m.label}
                </span>
                <span className="text-xs text-[#A8A29E]">{m.detail}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. FEATURED FORMATIONS GRID */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <Badge variant="gold" label="Sélection d'Excellence" icon={true} className="mb-3" />
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#F5F1E8] tracking-tight">
              Nos Formations Phares
            </h2>
            <p className="text-sm sm:text-base text-[#A8A29E] mt-2 max-w-xl">
              Des cursus intensifs en présentiel conçus pour transformer immédiatement vos pratiques managériales et techniques.
            </p>
          </div>

          <Button
            id="view-all-formations-link"
            variant="secondary"
            size="md"
            href="/formations"
            onClick={(e) => handleNavigate('/formations', e)}
            iconRight={<ChevronRight className="w-4 h-4" />}
          >
            Voir tout le catalogue (8 formations)
          </Button>
        </div>

        {/* 4 Featured Formations */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {featuredFormations.map((formation) => (
            <FormationCard
              key={formation.id}
              formation={formation}
              onNavigate={onNavigate}
            />
          ))}
        </div>
      </section>

      {/* 4. DIAGNOSTIC D’ORIENTATION */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <OrientationQuiz onNavigate={onNavigate} />
      </section>

      {/* 5. INSTITUTIONAL VALUE PROPOSITION (Soft Skills, Leadership, IA & Digital) */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="border border-[#C9A961]/15 bg-[#0A1224] rounded-2xl p-8 sm:p-12 lg:p-16">
          <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
            <span className="text-xs uppercase font-semibold tracking-widest text-[#C9A961]">
              Piliers Stratégiques
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-[#F5F1E8]">
              Une Méthode Pédagogique Axée sur la Valeur Directe
            </h2>
            <p className="text-[#A8A29E] text-sm sm:text-base leading-relaxed">
              Nous refusons les cours magistraux passifs. Chaque module FOLO Academy est construit autour de cas vécus, d’ateliers d’ancrage et d’outils prêts à l’emploi le lendemain.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="bg-[#0F1A33] border border-[#C9A961]/15 rounded-xl p-7 flex flex-col justify-between hover:border-[#C9A961]/40 transition-all duration-300"
                >
                  <div>
                    <div className="w-12 h-12 rounded-lg bg-[#C9A961]/10 border border-[#C9A961]/30 flex items-center justify-center text-[#C9A961] mb-6">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="font-heading text-xl font-semibold text-[#F5F1E8] mb-3">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-[#A8A29E] leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-white/5 flex items-center gap-2 text-xs text-[#C9A961] font-medium">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>80% Pratique & Mises en situation</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Additional Institutional Strengths */}
          <div className="mt-12 pt-10 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-6 text-center sm:text-left">
            <div className="space-y-1">
              <span className="text-xs uppercase tracking-wider text-[#C9A961] font-semibold">
                Cohortes Restreintes
              </span>
              <p className="text-sm text-[#F5F1E8]">12 à 18 participants maximum par promotion pour un suivi sur-mesure.</p>
            </div>
            <div className="space-y-1">
              <span className="text-xs uppercase tracking-wider text-[#C9A961] font-semibold">
                Cadrage & Quiz Préalable
              </span>
              <p className="text-sm text-[#F5F1E8]">Questionnaire de validation du besoin en amont pour adapter le programme à vos défis réels.</p>
            </div>
            <div className="space-y-1">
              <span className="text-xs uppercase tracking-wider text-[#C9A961] font-semibold">
                Attestation de Réussite
              </span>
              <p className="text-sm text-[#F5F1E8]">Délivrée par FOLO Academy à l'issue de chaque formation après évaluation pratique.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. FINAL CONVERSION CTA (WhatsApp Tunnel) */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-b from-[#0F1A33] to-[#080E20] border border-[#C9A961]/35 p-8 sm:p-12 lg:p-16 text-center">
          {/* Subtle gold glow accent */}
          <div className="absolute top-0 right-1/4 w-80 h-80 bg-[#C9A961]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-3xl mx-auto space-y-6">
            <Badge variant="gold" label="Inscriptions Ouvertes" icon={true} />

            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-[#F5F1E8]">
              Prêt à accélérer votre trajectoire professionnelle ?
            </h2>

            <p className="text-base sm:text-lg text-[#A8A29E] leading-relaxed">
              Consultez notre conseiller pédagogique directement via WhatsApp. Obtenez en moins de 30 minutes le calendrier des cohortes, les dossiers de prise en charge entreprise et les détails logistiques.
            </p>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button
                id="final-cta-whatsapp"
                variant="whatsapp"
                size="lg"
                href={generalWhatsAppUrl}
                iconLeft={<MessageCircle className="w-5 h-5" />}
                className="w-full sm:w-auto"
              >
                Contacter le conseiller ({WHATSAPP_PHONE_DISPLAY})
              </Button>

              <Button
                id="final-cta-catalog"
                variant="secondary"
                size="lg"
                href="/formations"
                onClick={(e) => handleNavigate('/formations', e)}
                iconRight={<ArrowRight className="w-5 h-5" />}
                className="w-full sm:w-auto"
              >
                Parcourir toutes les formations
              </Button>
            </div>

            <div className="pt-4 text-xs text-[#A8A29E] flex items-center justify-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#25D366] animate-pulse" />
              <span>Service des admissions ouvert du lundi au samedi</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
