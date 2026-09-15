import React, { useEffect } from 'react';
import {
  Clock,
  MapPin,
  Calendar,
  Users,
  CheckCircle2,
  AlertCircle,
  MessageCircle,
  ChevronLeft,
  Share2,
  Award,
  BookOpen,
  HelpCircle,
  ShieldCheck,
  Check,
  Bell
} from 'lucide-react';
import { getFormationBySlug, Formation } from '../../../data/formations';
import Badge from '../../../components/Badge';
import Button from '../../../components/Button';
import OrientationQuiz from '../../../components/OrientationQuiz';
import {
  createWhatsAppLink,
  createAvailabilityWhatsAppLink,
  createWaitlistWhatsAppLink,
  WHATSAPP_PHONE_DISPLAY,
} from '../../../lib/whatsapp';
import { updatePageSEO } from '../../../lib/seo';

export interface FormationDetailPageProps {
  slug?: string;
  onNavigate?: (path: string) => void;
}

export default function FormationDetailPage({
  slug,
  onNavigate,
}: FormationDetailPageProps) {
  // Retrieve the requested formation (supports exact slug and prefix/alias)
  const formation: Formation | undefined = slug
    ? getFormationBySlug(slug)
    : undefined;

  // SEO update on formation change
  useEffect(() => {
    if (formation) {
      updatePageSEO({
        title: `${formation.title} | FOLO Academy`,
        description: formation.summary || formation.tagline,
        canonicalPath: `/formations/${formation.slug}`,
        courseData: formation,
      });
    } else {
      updatePageSEO({
        title: 'Formation Introuvable | FOLO Academy',
        description: 'La formation demandée est introuvable ou archivée.',
        canonicalPath: '/formations',
      });
    }
  }, [formation]);

  const handleBack = (e: React.MouseEvent) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate('/formations');
    }
  };

  // If slug is completely invalid
  if (!formation) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-24 text-center space-y-6">
        <div className="w-16 h-16 rounded-full bg-red-500/10 text-red-400 flex items-center justify-center mx-auto">
          <AlertCircle className="w-8 h-8" />
        </div>
        <h1 className="font-heading text-3xl font-bold text-[#F5F1E8]">
          Programme introuvable ou archivé
        </h1>
        <p className="text-[#A8A29E] max-w-md mx-auto text-sm">
          Cette formation n'est pas disponible actuellement ou l'adresse demandée est incorrecte.
        </p>
        <div>
          <Button
            variant="primary"
            size="md"
            href="/formations"
            onClick={handleBack}
            iconLeft={<ChevronLeft className="w-4 h-4" />}
          >
            Retourner au catalogue
          </Button>
        </div>
      </div>
    );
  }

  // Differentiate operational in-person vs distanciel in preparation
  const isDistancielNonDisponible =
    formation.format === 'distanciel' || !formation.isPublished;

  // Primary action WhatsApp URL
  const primaryWhatsAppUrl = isDistancielNonDisponible
    ? createWaitlistWhatsAppLink(formation.title)
    : createAvailabilityWhatsAppLink(formation.title);

  return (
    <div className="pb-20">
      {/* Top Banner / Breadcrumb */}
      <section className="border-b border-[#C9A961]/15 bg-[#0A1224] pt-8 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <a
            href="/formations"
            onClick={handleBack}
            className="inline-flex items-center gap-2 text-xs uppercase tracking-wider text-[#A8A29E] hover:text-[#C9A961] transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Catalogue des Formations</span>
          </a>

          <div className="flex flex-wrap items-center gap-3">
            <Badge format={formation.format} />
            <span className="text-xs uppercase font-semibold text-[#C9A961] tracking-wider">
              {formation.category}
            </span>
            <span className="text-xs text-[#A8A29E]">•</span>
            <span className="text-xs text-[#A8A29E] flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-[#C9A961]" />
              {formation.duration} ({formation.hours}h)
            </span>
            {isDistancielNonDisponible && (
              <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[#38BDF8]/10 text-[#38BDF8] border border-[#38BDF8]/30">
                Parcours en préparation
              </span>
            )}
          </div>

          <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-[#F5F1E8] tracking-tight max-w-4xl leading-tight">
            {formation.title}
          </h1>

          <p className="text-base sm:text-lg text-[#A8A29E] max-w-3xl leading-relaxed">
            {formation.tagline || formation.summary}
          </p>

          {/* Quick highlight bar */}
          <div className="flex flex-wrap items-center gap-y-2 gap-x-6 text-xs text-[#F5F1E8]/80 pt-2 border-t border-white/5">
            <span className="flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-[#C9A961]" />
              {formation.location || (isDistancielNonDisponible ? 'Plateforme en ligne' : 'Bobo-Dioulasso, Burkina Faso')}
            </span>
            <span className="flex items-center gap-1.5">
              <Award className="w-4 h-4 text-[#C9A961]" />
              Attestation de Réussite FOLO Academy
            </span>
            <span className="flex items-center gap-1.5">
              <Users className="w-4 h-4 text-[#C9A961]" />
              {isDistancielNonDisponible ? 'Accès individuel asynchrone' : 'Promotion limitée à 16 participants'}
            </span>
          </div>
        </div>
      </section>

      {/* Main Grid: Details (Left) & Sticky Enrollment Card (Right) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-12 items-start">
          {/* LEFT 2 COLS: Curriculum, Audience, Problem Solved */}
          <div className="lg:col-span-2 space-y-12">
            {/* Notice for non-available digital course */}
            {isDistancielNonDisponible && (
              <div className="bg-[#0A1A2F] border border-[#38BDF8]/30 rounded-xl p-5 sm:p-6 text-sm text-[#F5F1E8] space-y-2">
                <div className="flex items-center gap-2 font-semibold text-[#38BDF8]">
                  <Bell className="w-4 h-4" />
                  <span>Statut : Formation en ligne en cours de finalisation</span>
                </div>
                <p className="text-xs sm:text-sm text-[#A8A29E] leading-relaxed">
                  Ce cursus distanciel n’est pas encore ouvert aux ventes directes ni accessible immédiatement. Inscrivez-vous sur la liste d’attente WhatsApp auprès de Fabrice pour être informé en priorité dès le lancement officiel.
                </p>
              </div>
            )}

            {/* 1. Problem Solved (Executive Callout) */}
            <div className="bg-[#0F1A33] border-l-4 border-[#C9A961] p-6 sm:p-7 rounded-r-xl space-y-2.5 shadow-md">
              <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#C9A961] font-bold">
                <AlertCircle className="w-4 h-4" />
                <span>Le Défi Métier Résolu</span>
              </div>
              <p className="text-sm sm:text-base text-[#F5F1E8] leading-relaxed font-medium">
                {formation.problemSolved}
              </p>
            </div>

            {/* 2. Full Summary / Description */}
            <div className="space-y-4">
              <h2 className="font-heading text-2xl font-bold text-[#F5F1E8] flex items-center gap-2.5">
                <BookOpen className="w-5 h-5 text-[#C9A961]" />
                <span>Présentation du Programme</span>
              </h2>
              <p className="text-sm sm:text-base text-[#A8A29E] leading-relaxed">
                {formation.summary}
              </p>
            </div>

            {/* 3. Outcomes / Compétences Clés Acquises */}
            <div className="space-y-5 bg-[#0F1A33]/50 border border-[#C9A961]/15 rounded-xl p-6 sm:p-8">
              <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#F5F1E8] flex items-center gap-2.5">
                <Award className="w-5 h-5 text-[#C9A961]" />
                <span>Objectifs Pédagogiques & Compétences Clés</span>
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {formation.outcomes.map((outcome, idx) => (
                  <div key={idx} className="flex items-start gap-3 text-sm text-[#F5F1E8]/90">
                    <CheckCircle2 className="w-4 h-4 text-[#C9A961] shrink-0 mt-0.5" />
                    <span>{outcome}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 4. Complete Module Program Outline */}
            <div className="space-y-6">
              <div className="flex items-baseline justify-between border-b border-white/10 pb-4">
                <h2 className="font-heading text-2xl font-bold text-[#F5F1E8] flex items-center gap-2.5">
                  <Calendar className="w-5 h-5 text-[#C9A961]" />
                  <span>Programme Détaillé des Modules</span>
                </h2>
                <span className="text-xs text-[#A8A29E]">
                  {formation.program.length} sessions intensives
                </span>
              </div>

              <div className="space-y-4">
                {formation.program.map((module) => (
                  <div
                    key={module.number}
                    className="bg-[#0F1A33] border border-[#C9A961]/15 rounded-xl p-6 hover:border-[#C9A961]/35 transition-colors space-y-4"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/5 pb-3">
                      <div className="flex items-center gap-3">
                        <span className="w-8 h-8 rounded-lg bg-[#C9A961]/10 text-[#C9A961] font-bold text-sm flex items-center justify-center border border-[#C9A961]/30">
                          {module.number}
                        </span>
                        <h3 className="font-heading text-lg font-semibold text-[#F5F1E8]">
                          {module.title}
                        </h3>
                      </div>
                      <span className="text-xs text-[#A8A29E] font-medium px-2.5 py-1 rounded bg-black/30 w-fit">
                        {module.duration}
                      </span>
                    </div>

                    <ul className="space-y-2.5 text-sm text-[#A8A29E] pl-2">
                      {module.topics.map((topic, tIdx) => (
                        <li key={tIdx} className="flex items-start gap-2.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#C9A961] mt-2 shrink-0" />
                          <span className="leading-relaxed">{topic}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* 5. Target Audience & Prerequisites */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
              {/* Audience */}
              <div className="bg-[#0F1A33] border border-white/10 rounded-xl p-6 space-y-4">
                <h3 className="font-heading text-lg font-semibold text-[#F5F1E8] flex items-center gap-2">
                  <Users className="w-4 h-4 text-[#C9A961]" />
                  <span>Public Cible</span>
                </h3>
                <ul className="space-y-2 text-sm text-[#A8A29E]">
                  {formation.targetAudience.map((target, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-[#C9A961] shrink-0 mt-0.5" />
                      <span>{target}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Prerequisites */}
              <div className="bg-[#0F1A33] border border-white/10 rounded-xl p-6 space-y-4">
                <h3 className="font-heading text-lg font-semibold text-[#F5F1E8] flex items-center gap-2">
                  <HelpCircle className="w-4 h-4 text-[#C9A961]" />
                  <span>Prérequis Conseillés</span>
                </h3>
                <ul className="space-y-2 text-sm text-[#A8A29E]">
                  {formation.prerequisites.map((prereq, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5" />
                      <span>{prereq}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* 6. Diagnostic d'Orientation & Validation du besoin */}
            <div className="pt-6">
              <OrientationQuiz
                onNavigate={onNavigate}
                currentFormation={{ slug: formation.slug, title: formation.title }}
              />
            </div>
          </div>

          {/* RIGHT COL: Sticky Enrollment & Conversion Card */}
          <div className="lg:sticky lg:top-24 space-y-6">
            <div className="bg-[#0F1A33] border border-[#C9A961]/35 rounded-2xl p-6 sm:p-8 shadow-2xl space-y-6">
              {/* Pricing Header */}
              <div className="border-b border-white/10 pb-5">
                <span className="text-xs uppercase font-semibold text-[#A8A29E] tracking-wider block mb-1">
                  {isDistancielNonDisponible ? 'Tarif indicatif prévu au lancement' : 'Frais de formation'}
                </span>
                <div className="font-heading text-3xl sm:text-4xl font-bold text-[#F5F1E8] tracking-tight">
                  {formation.priceFormatted}
                </div>
                <span className="text-xs text-[#C9A961] block mt-1">
                  {isDistancielNonDisponible
                    ? 'Accès e-learning complet & attestation numérique'
                    : 'Inclut support pédagogique, pause-café & attestation'}
                </span>
              </div>

              {/* Format & Logistics Summary */}
              <div className="space-y-3 text-xs text-[#F5F1E8]">
                <div className="flex items-center justify-between py-1.5 border-b border-white/5">
                  <span className="text-[#A8A29E]">Format</span>
                  <Badge format={formation.format} icon={false} />
                </div>
                <div className="flex items-center justify-between py-1.5 border-b border-white/5">
                  <span className="text-[#A8A29E]">Volume horaire</span>
                  <span className="font-medium">{formation.duration} ({formation.hours}h)</span>
                </div>
                <div className="flex items-center justify-between py-1.5 border-b border-white/5">
                  <span className="text-[#A8A29E]">Lieu</span>
                  <span className="font-medium text-right">
                    {isDistancielNonDisponible ? '100% En Ligne' : 'Bobo-Dioulasso, BF'}
                  </span>
                </div>
                <div className="py-2.5 border-b border-white/5 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[#A8A29E]">Disponibilité</span>
                    {isDistancielNonDisponible ? (
                      <span className="text-[#38BDF8] font-medium flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-[#38BDF8]" />
                        En préparation (Non disponible)
                      </span>
                    ) : (
                      <span className="text-[#C9A961] font-medium flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-[#C9A961]" />
                        Sur demande
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-[#F5F1E8]/80 leading-relaxed">
                    {isDistancielNonDisponible
                      ? 'Parcours e-learning en cours de conception pédagogique. Liste d’attente active.'
                      : 'Sessions proposées sur demande — généralement la 2e semaine de chaque mois, en présentiel ou distanciel selon les disponibilités.'}
                  </p>
                </div>
              </div>

              {/* PRIMARY ACTION BUTTON */}
              <div className="space-y-3 pt-2">
                {isDistancielNonDisponible ? (
                  <Button
                    id="btn-waitlist-whatsapp"
                    variant="whatsapp"
                    fullWidth
                    size="lg"
                    href={primaryWhatsAppUrl}
                    iconLeft={<Bell className="w-5 h-5" />}
                    className="text-center font-bold text-sm sm:text-base py-4"
                  >
                    Rejoindre la liste d’attente WhatsApp
                  </Button>
                ) : (
                  <Button
                    id="btn-direct-enroll-whatsapp"
                    variant="whatsapp"
                    fullWidth
                    size="lg"
                    href={primaryWhatsAppUrl}
                    iconLeft={<MessageCircle className="w-5 h-5" />}
                    className="text-center font-bold text-sm sm:text-base py-4"
                  >
                    Exprimer ma disponibilité via WhatsApp
                  </Button>
                )}

                <p className="text-center text-[11px] text-[#A8A29E] leading-normal">
                  {isDistancielNonDisponible
                    ? `Contact direct avec Fabrice (${WHATSAPP_PHONE_DISPLAY}) pour être alerté en avant-première.`
                    : `Contact direct avec Fabrice (${WHATSAPP_PHONE_DISPLAY}) pour convenir des dates et disponibilités.`}
                </p>
              </div>

              {/* Trust assurances */}
              <div className="pt-4 border-t border-white/10 space-y-2.5 text-xs text-[#A8A29E]">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#C9A961] shrink-0" />
                  <span>Questionnaire préalable de validation du besoin</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#C9A961] shrink-0" />
                  <span>Attestation de réussite délivrée par FOLO Academy</span>
                </div>
              </div>
            </div>

            {/* Assistance card */}
            <div className="bg-[#050B1F] border border-white/10 rounded-xl p-5 text-center space-y-2">
              <span className="text-xs font-semibold text-[#F5F1E8] block">
                Une question spécifique sur cette formation ?
              </span>
              <p className="text-xs text-[#A8A29E]">
                Fabrice et notre équipe pédagogique sont joignables directement pour vous renseigner.
              </p>
              <a
                href={primaryWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block text-xs text-[#C9A961] hover:underline font-medium pt-1"
              >
                Échanger avec Fabrice sur WhatsApp →
              </a>
            </div>

            {/* Diagnostic Orientation Callout */}
            <div className="bg-[#050B1F] border border-[#C9A961]/25 rounded-xl p-5 text-center space-y-2">
              <span className="text-xs font-semibold text-[#C9A961] uppercase tracking-wider block">
                Diagnostic d’Orientation
              </span>
              <p className="text-xs text-[#A8A29E]">
                Vérifiez en 3 questions si ce programme est le plus pertinent par rapport à vos objectifs actuels.
              </p>
              <a
                href="#diagnostic-orientation"
                className="inline-block text-xs font-medium text-[#F5F1E8] hover:text-[#C9A961] underline pt-1"
              >
                Valider l’adéquation de ce programme ↓
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

