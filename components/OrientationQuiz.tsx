'use client';

import React, { useState, useMemo } from 'react';
import {
  Compass,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Sparkles,
  RefreshCw,
  AlertCircle,
  MessageCircle,
  Send,
  Check,
  BookOpen,
  ShieldCheck,
  HelpCircle,
  Users,
  Target,
  Layers
} from 'lucide-react';
import { getPublishedFormations, getFormationBySlug, Formation } from '../data/formations';
import Button from './Button';
import Badge from './Badge';
import { createDiagnosticWhatsAppLink, WHATSAPP_PHONE_DISPLAY } from '../lib/whatsapp';

export interface OrientationQuizProps {
  onNavigate?: (path: string) => void;
  currentFormation?: {
    slug: string;
    title: string;
  };
  id?: string;
  className?: string;
}

interface QuestionOption {
  id: string;
  label: string;
  description: string;
  targetSlug: string;
  altSlug?: string;
}

export default function OrientationQuiz({
  onNavigate,
  currentFormation,
  id = 'diagnostic-orientation',
  className = ''
}: OrientationQuizProps) {
  // Published formations catalog (source of truth)
  const publishedFormations = useMemo(() => getPublishedFormations(), []);

  // Step management:
  // 1: Q1 (Besoin prioritaire)
  // 2: Q2 (Niveau / Situation actuelle)
  // 3: Q3 (Résultat recherché)
  // 4: Contact (Transmission à FOLO)
  // 5: Résultat de l'orientation
  const [step, setStep] = useState<number>(1);

  // User answers
  const [q1Selected, setQ1Selected] = useState<string>('');
  const [q2Selected, setQ2Selected] = useState<string>('');
  const [q3Selected, setQ3Selected] = useState<string>('');

  // Contact fields
  const [contactName, setContactName] = useState<string>('');
  const [contactPhone, setContactPhone] = useState<string>('');
  const [contactEmail, setContactEmail] = useState<string>('');

  // Submission states
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submissionError, setSubmissionError] = useState<string | null>(null);
  const [submissionSuccess, setSubmissionSuccess] = useState<boolean>(false);

  // Question 1: « Qu’aimeriez-vous principalement améliorer aujourd’hui ? »
  const q1Options: QuestionOption[] = [
    {
      id: 'q1-leadership',
      label: 'Leadership Stratégique & Posture Décisionnelle',
      description: 'Affirmer ma vision, asseoir mon autorité managériale et trancher sereinement sous pression.',
      targetSlug: 'leadership-strategique-haute-performance',
      altSlug: 'management-equipe-intelligence-emotionnelle'
    },
    {
      id: 'q1-management',
      label: 'Management d’Équipe & Climat Humain',
      description: 'Fédérer mes collaborateurs, désamorcer les tensions et installer une dynamique de confiance.',
      targetSlug: 'management-equipe-intelligence-emotionnelle',
      altSlug: 'leadership-strategique-haute-performance'
    },
    {
      id: 'q1-ia',
      label: 'Intelligence Artificielle & Productivité Opérationnelle',
      description: 'Exploiter les outils d’IA générative et copilotes pour automatiser mes flux d’affaires et gagner du temps.',
      targetSlug: 'transformation-digitale-intelligence-artificielle',
      altSlug: 'marketing-digital-acquisition-personal-branding'
    },
    {
      id: 'q1-eloquence',
      label: 'Prise de Parole en Public, Pitch & Éloquence',
      description: 'Captiver un auditoire, pitcher avec charisme et vaincre le trac lors de mes réunions clés.',
      targetSlug: 'eloquence-prise-de-parole-pitch',
      altSlug: 'negociation-strategique-vente-b2b-grands-comptes'
    },
    {
      id: 'q1-projets',
      label: 'Gestion Stratégique de Projets & Conduite du Changement',
      description: 'Planifier sans dérive, sécuriser coûts et délais, et lever les résistances au changement.',
      targetSlug: 'gestion-projets-conduite-du-changement',
      altSlug: 'management-equipe-intelligence-emotionnelle'
    },
    {
      id: 'q1-finance',
      label: 'Finance & Pilotage Budgétaire pour Non-Financiers',
      description: 'Décrypter les bilans, arbitrer mes budgets et mesurer la rentabilité financière de mes décisions.',
      targetSlug: 'finance-gestion-budgetaire-non-financiers',
      altSlug: 'gestion-projets-conduite-du-changement'
    },
    {
      id: 'q1-negociation',
      label: 'Négociation Stratégique & Vente B2B Grands Comptes',
      description: 'Signer des contrats majeurs, convaincre les comités d’achat exigeants et préserver mes marges.',
      targetSlug: 'negociation-strategique-vente-b2b-grands-comptes',
      altSlug: 'eloquence-prise-de-parole-pitch'
    },
    {
      id: 'q1-marketing',
      label: 'Marketing Digital, Acquisition & Personal Branding',
      description: 'Bâtir une réputation sectorielle d’expert, attirer des opportunités et maîtriser mon image en ligne.',
      targetSlug: 'marketing-digital-acquisition-personal-branding',
      altSlug: 'transformation-digitale-intelligence-artificielle'
    }
  ];

  // Question 2: « Où en êtes-vous actuellement dans ce domaine ? »
  const q2Options = [
    {
      id: 'q2-debutant',
      label: 'Prise de fonction ou responsabilités récentes',
      description: 'Je débute dans ce rôle et ressens un besoin urgent de méthode structurée et d’outils applicables.'
    },
    {
      id: 'q2-autodidacte',
      label: 'Pratique empirique « sur le tas »',
      description: 'J’agis à l’intuition, mais je constate des limites, des pertes de temps ou des blocages récurrents.'
    },
    {
      id: 'q2-confirme',
      label: 'Pratique confirmée souhaitant franchir un palier',
      description: 'J’ai de l’expérience mais je veux moderniser mes pratiques et acquérir des réflexes de haut niveau.'
    },
    {
      id: 'q2-urgence',
      label: 'Face à une transition ou un défi critique urgent',
      description: 'Mon organisation affronte des tensions ou un tournant stratégique nécessitant une réponse immédiate.'
    }
  ];

  // Question 3: « Quel résultat concret souhaitez-vous obtenir ? »
  const q3Options: QuestionOption[] = [
    {
      id: 'q3-leadership',
      label: 'Prendre des décisions d’arbitrage avec assurance et inspirer mes pairs',
      description: 'Structurer une posture forte de leader respecté capable d’emmener l’organisation.',
      targetSlug: 'leadership-strategique-haute-performance',
      altSlug: 'management-equipe-intelligence-emotionnelle'
    },
    {
      id: 'q3-management',
      label: 'Créer un climat de coopération durable et désamorcer les conflits',
      description: 'Responsabiliser les équipes et transformer l’engagement collectif en levier de performance.',
      targetSlug: 'management-equipe-intelligence-emotionnelle',
      altSlug: 'leadership-strategique-haute-performance'
    },
    {
      id: 'q3-ia',
      label: 'Gagner 5 à 10 heures par semaine grâce à l’automatisation et l’IA',
      description: 'Intégrer des assistants et workflows intelligents pour démultiplier mon efficacité quotidienne.',
      targetSlug: 'transformation-digitale-intelligence-artificielle',
      altSlug: 'marketing-digital-acquisition-personal-branding'
    },
    {
      id: 'q3-eloquence',
      label: 'Convaincre n’importe quel public avec charisme et clarté',
      description: 'Être percutant en réunion, en conférence ou en soutenance d’appels d’offres sans stress.',
      targetSlug: 'eloquence-prise-de-parole-pitch',
      altSlug: 'negociation-strategique-vente-b2b-grands-comptes'
    },
    {
      id: 'q3-projets',
      label: 'Piloter mes projets de bout en bout sans dérive de coût ni de délai',
      description: 'Mettre en place des tableaux de bord fiables et faire adhérer les utilisateurs finaux.',
      targetSlug: 'gestion-projets-conduite-du-changement',
      altSlug: 'management-equipe-intelligence-emotionnelle'
    },
    {
      id: 'q3-finance',
      label: 'Comprendre la rentabilité réelle et dialoguer avec les directeurs financiers',
      description: 'Défendre mes choix budgétaires et maîtriser les indicateurs de santé financière.',
      targetSlug: 'finance-gestion-budgetaire-non-financiers',
      altSlug: 'gestion-projets-conduite-du-changement'
    },
    {
      id: 'q3-negociation',
      label: 'Conclure des contrats stratégiques majeurs tout en défendant ma rentabilité',
      description: 'Verrouiller les négociations complexes face aux acheteurs chevronnés sans brader mes prix.',
      targetSlug: 'negociation-strategique-vente-b2b-grands-comptes',
      altSlug: 'eloquence-prise-de-parole-pitch'
    },
    {
      id: 'q3-marketing',
      label: 'Générer des opportunités qualifiées et faire reconnaître mon autorité d’expert',
      description: 'Positionner mon profil et ma marque comme référence incontournable de mon secteur.',
      targetSlug: 'marketing-digital-acquisition-personal-branding',
      altSlug: 'transformation-digitale-intelligence-artificielle'
    }
  ];

  // Computation of recommended formation and alternative
  const { recommendedFormation, alternativeFormation, isMatchWithCurrent } = useMemo(() => {
    // Dynamic fallback formations extracted directly from the published catalogue
    const defaultPrimaryFormation = publishedFormations[0];
    const defaultAlternativeFormation = publishedFormations[1] || defaultPrimaryFormation;

    const selectedQ1 = q1Options.find((o) => o.id === q1Selected);
    const selectedQ3 = q3Options.find((o) => o.id === q3Selected);

    // Primary target from Q1, or Q3 fallback, or default to first published formation
    const primarySlug = selectedQ1?.targetSlug || selectedQ3?.targetSlug || defaultPrimaryFormation.slug;
    const primary = getFormationBySlug(primarySlug) || defaultPrimaryFormation;

    // Alternative formation:
    // If Q3 targeted another formation than Q1, use Q3's target. Otherwise use selectedQ1's altSlug.
    let altSlug = selectedQ3?.targetSlug && selectedQ3.targetSlug !== primary.slug
      ? selectedQ3.targetSlug
      : selectedQ1?.altSlug;
    if (!altSlug || altSlug === primary.slug) {
      altSlug = selectedQ1?.altSlug || defaultAlternativeFormation.slug;
    }

    let alt = altSlug ? getFormationBySlug(altSlug) : undefined;
    if (!alt || alt.slug === primary.slug) {
      alt = publishedFormations.find((f) => f.slug !== primary.slug) || defaultAlternativeFormation;
    }

    const isMatch = currentFormation ? currentFormation.slug === primary.slug : false;

    return {
      recommendedFormation: primary,
      alternativeFormation: alt,
      isMatchWithCurrent: isMatch
    };
  }, [q1Selected, q3Selected, publishedFormations, currentFormation]);

  // Labels for transmission
  const q1Label = q1Options.find((o) => o.id === q1Selected)?.label || '';
  const q2Label = q2Options.find((o) => o.id === q2Selected)?.label || '';
  const q3Label = q3Options.find((o) => o.id === q3Selected)?.label || '';

  // Handle submit to Web3Forms
  const handleSubmitDiagnostic = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!contactName.trim() || !contactPhone.trim() || !contactEmail.trim()) {
      setSubmissionError('Veuillez renseigner vos coordonnées complètes (Nom, WhatsApp/Téléphone et Email).');
      return;
    }

    setIsSubmitting(true);
    setSubmissionError(null);

    const payload = {
      access_key: '80108ba3-968f-4a4f-a69e-de8c4baa96ba',
      subject: `[Diagnostic FOLO Academy] Orientation pour ${contactName.trim()}`,
      from_name: 'FOLO Academy - Diagnostic d’Orientation',
      nom: contactName.trim(),
      telephone_whatsapp: contactPhone.trim(),
      email: contactEmail.trim(),
      formation_consultee: currentFormation ? currentFormation.title : 'Page d’accueil',
      reponse_q1_besoin: q1Label,
      reponse_q2_niveau: q2Label,
      reponse_q3_resultat: q3Label,
      formation_recommandee: recommendedFormation.title,
      formation_recommandee_slug: recommendedFormation.slug,
      formation_alternative: alternativeFormation ? alternativeFormation.title : 'Aucune',
      date_heure: new Date().toLocaleString('fr-FR', {
        timeZone: 'Africa/Ouagadougou',
        dateStyle: 'full',
        timeStyle: 'short'
      })
    };

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify(payload)
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setSubmissionSuccess(true);
        setStep(5);
      } else {
        // Handle API issue gracefully without dropping user input
        setSubmissionError(
          data.message || 'Une difficulté de transmission est survenue. Vos réponses ont été conservées.'
        );
      }
    } catch (err) {
      setSubmissionError(
        'Connexion réseau momentanément indisponible. Vous pouvez réessayer l’envoi ou consulter directement votre recommandation.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleNavigate = (path: string, e?: React.MouseEvent) => {
    if (e) e.preventDefault();
    if (onNavigate) {
      onNavigate(path);
    } else {
      window.location.href = path;
    }
  };

  const handleReset = () => {
    setStep(1);
    setQ1Selected('');
    setQ2Selected('');
    setQ3Selected('');
    setSubmissionError(null);
    setSubmissionSuccess(false);
  };

  return (
    <div
      id={id}
      className={`bg-[#0A1224] border border-[#C9A961]/25 rounded-2xl p-6 sm:p-10 lg:p-12 shadow-2xl shadow-black/40 relative overflow-hidden ${className}`}
    >
      {/* Decorative subtle background aura */}
      <div className="absolute -top-20 -right-20 w-80 h-80 bg-[#C9A961]/10 blur-3xl pointer-events-none rounded-full" />
      <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-[#38BDF8]/5 blur-3xl pointer-events-none rounded-full" />

      {/* HEADER BAR */}
      <div className="relative z-10 text-center max-w-2xl mx-auto space-y-3 mb-8">
        <div className="inline-flex items-center gap-2">
          <Badge variant="gold" label="Diagnostic d’Orientation FOLO" icon={true} />
          {currentFormation && (
            <span className="hidden sm:inline-block text-xs text-[#38BDF8] border border-[#38BDF8]/30 px-2.5 py-0.5 rounded-full bg-[#38BDF8]/10 font-medium">
              Fiche consultée : {currentFormation.title}
            </span>
          )}
        </div>

        <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-[#F5F1E8] tracking-tight">
          Vous ne savez pas par où commencer ? Préparez votre formation.
        </h2>

        <p className="text-xs sm:text-sm text-[#A8A29E] leading-relaxed">
          « Vos réponses nous permettent de mieux préparer votre formation et de l’adapter à votre besoin. »
        </p>

        {/* Progression Indicator */}
        {step <= 4 && (
          <div className="pt-4 flex items-center justify-center gap-2">
            {[1, 2, 3, 4].map((s) => (
              <div
                key={s}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  s === step
                    ? 'w-10 bg-[#C9A961]'
                    : s < step
                    ? 'w-6 bg-[#C9A961]/60'
                    : 'w-6 bg-white/10'
                }`}
              />
            ))}
            <span className="text-[11px] text-[#A8A29E] ml-2">
              {step <= 3 ? `Question ${step}/3` : 'Coordonnées'}
            </span>
          </div>
        )}
      </div>

      {/* STEP 1: QUESTION 1 */}
      {step === 1 && (
        <div className="relative z-10 space-y-6 max-w-3xl mx-auto">
          <div className="border-b border-white/10 pb-3">
            <span className="text-xs font-semibold text-[#C9A961] uppercase tracking-wider block mb-1">
              Question 1 sur 3
            </span>
            <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#F5F1E8]">
              Qu’aimeriez-vous principalement améliorer aujourd’hui ?
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {q1Options.map((opt) => {
              const isSelected = q1Selected === opt.id;
              return (
                <button
                  type="button"
                  key={opt.id}
                  onClick={() => setQ1Selected(opt.id)}
                  className={`text-left p-4 rounded-xl border transition-all duration-200 cursor-pointer flex flex-col justify-between ${
                    isSelected
                      ? 'bg-[#C9A961]/15 border-[#C9A961] shadow-lg shadow-[#C9A961]/10'
                      : 'bg-[#0F1A33] border-white/10 hover:border-[#C9A961]/40 hover:bg-[#0F1A33]/80'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-sm font-semibold text-[#F5F1E8]">{opt.label}</span>
                    <span
                      className={`w-4 h-4 rounded-full border mt-0.5 shrink-0 flex items-center justify-center ${
                        isSelected ? 'border-[#C9A961] bg-[#C9A961]' : 'border-white/30'
                      }`}
                    >
                      {isSelected && <Check className="w-2.5 h-2.5 text-[#050B1F] stroke-[3]" />}
                    </span>
                  </div>
                  <p className="text-xs text-[#A8A29E] mt-2 leading-relaxed">{opt.description}</p>
                </button>
              );
            })}
          </div>

          <div className="flex justify-end pt-4">
            <Button
              id="quiz-btn-step1-next"
              variant="primary"
              size="md"
              disabled={!q1Selected}
              onClick={() => setStep(2)}
              iconRight={<ArrowRight className="w-4 h-4" />}
            >
              Étape suivante
            </Button>
          </div>
        </div>
      )}

      {/* STEP 2: QUESTION 2 */}
      {step === 2 && (
        <div className="relative z-10 space-y-6 max-w-3xl mx-auto">
          <div className="border-b border-white/10 pb-3">
            <span className="text-xs font-semibold text-[#C9A961] uppercase tracking-wider block mb-1">
              Question 2 sur 3
            </span>
            <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#F5F1E8]">
              Où en êtes-vous actuellement dans ce domaine ?
            </h3>
          </div>

          <div className="space-y-3">
            {q2Options.map((opt) => {
              const isSelected = q2Selected === opt.id;
              return (
                <button
                  type="button"
                  key={opt.id}
                  onClick={() => setQ2Selected(opt.id)}
                  className={`w-full text-left p-4 sm:p-5 rounded-xl border transition-all duration-200 cursor-pointer flex items-start justify-between gap-4 ${
                    isSelected
                      ? 'bg-[#C9A961]/15 border-[#C9A961] shadow-lg shadow-[#C9A961]/10'
                      : 'bg-[#0F1A33] border-white/10 hover:border-[#C9A961]/40'
                  }`}
                >
                  <div className="space-y-1">
                    <span className="text-sm sm:text-base font-semibold text-[#F5F1E8] block">
                      {opt.label}
                    </span>
                    <p className="text-xs sm:text-sm text-[#A8A29E] leading-relaxed">{opt.description}</p>
                  </div>
                  <span
                    className={`w-5 h-5 rounded-full border mt-0.5 shrink-0 flex items-center justify-center ${
                      isSelected ? 'border-[#C9A961] bg-[#C9A961]' : 'border-white/30'
                    }`}
                  >
                    {isSelected && <Check className="w-3 h-3 text-[#050B1F] stroke-[3]" />}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between pt-4">
            <Button
              id="quiz-btn-step2-back"
              variant="ghost"
              size="md"
              onClick={() => setStep(1)}
              iconLeft={<ArrowLeft className="w-4 h-4" />}
            >
              Précédent
            </Button>
            <Button
              id="quiz-btn-step2-next"
              variant="primary"
              size="md"
              disabled={!q2Selected}
              onClick={() => setStep(3)}
              iconRight={<ArrowRight className="w-4 h-4" />}
            >
              Étape suivante
            </Button>
          </div>
        </div>
      )}

      {/* STEP 3: QUESTION 3 */}
      {step === 3 && (
        <div className="relative z-10 space-y-6 max-w-3xl mx-auto">
          <div className="border-b border-white/10 pb-3">
            <span className="text-xs font-semibold text-[#C9A961] uppercase tracking-wider block mb-1">
              Question 3 sur 3
            </span>
            <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#F5F1E8]">
              Quel résultat concret souhaitez-vous obtenir ?
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {q3Options.map((opt) => {
              const isSelected = q3Selected === opt.id;
              return (
                <button
                  type="button"
                  key={opt.id}
                  onClick={() => setQ3Selected(opt.id)}
                  className={`text-left p-4 rounded-xl border transition-all duration-200 cursor-pointer flex flex-col justify-between ${
                    isSelected
                      ? 'bg-[#C9A961]/15 border-[#C9A961] shadow-lg shadow-[#C9A961]/10'
                      : 'bg-[#0F1A33] border-white/10 hover:border-[#C9A961]/40 hover:bg-[#0F1A33]/80'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-sm font-semibold text-[#F5F1E8]">{opt.label}</span>
                    <span
                      className={`w-4 h-4 rounded-full border mt-0.5 shrink-0 flex items-center justify-center ${
                        isSelected ? 'border-[#C9A961] bg-[#C9A961]' : 'border-white/30'
                      }`}
                    >
                      {isSelected && <Check className="w-2.5 h-2.5 text-[#050B1F] stroke-[3]" />}
                    </span>
                  </div>
                  <p className="text-xs text-[#A8A29E] mt-2 leading-relaxed">{opt.description}</p>
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between pt-4">
            <Button
              id="quiz-btn-step3-back"
              variant="ghost"
              size="md"
              onClick={() => setStep(2)}
              iconLeft={<ArrowLeft className="w-4 h-4" />}
            >
              Précédent
            </Button>
            <Button
              id="quiz-btn-step3-next"
              variant="primary"
              size="md"
              disabled={!q3Selected}
              onClick={() => setStep(4)}
              iconRight={<ArrowRight className="w-4 h-4" />}
            >
              Finaliser mon diagnostic
            </Button>
          </div>
        </div>
      )}

      {/* STEP 4: CONTACT TRANSMISSION (WEB3FORMS) */}
      {step === 4 && (
        <div className="relative z-10 space-y-6 max-w-xl mx-auto">
          <div className="text-center space-y-2 border-b border-white/10 pb-4">
            <div className="w-12 h-12 rounded-full bg-[#C9A961]/10 border border-[#C9A961]/30 flex items-center justify-center text-[#C9A961] mx-auto mb-2">
              <Send className="w-5 h-5" />
            </div>
            <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#F5F1E8]">
              Où devons-nous vous transmettre votre diagnostic ?
            </h3>
            <p className="text-xs text-[#A8A29E]">
              « Vos réponses nous permettent de mieux préparer votre formation et de l’adapter à votre besoin. »
            </p>
          </div>

          <form onSubmit={handleSubmitDiagnostic} className="space-y-4">
            <div>
              <label htmlFor="diagnostic-name" className="block text-xs font-semibold text-[#F5F1E8] mb-1.5">
                Nom complet <span className="text-[#C9A961]">*</span>
              </label>
              <input
                id="diagnostic-name"
                type="text"
                required
                value={contactName}
                onChange={(e) => setContactName(e.target.value)}
                placeholder="Ex: Amadou Traoré"
                className="w-full bg-[#0F1A33] border border-white/15 rounded-lg px-4 py-3 text-sm text-[#F5F1E8] placeholder-[#A8A29E]/50 focus:outline-none focus:border-[#C9A961] transition-colors"
              />
            </div>

            <div>
              <label htmlFor="diagnostic-phone" className="block text-xs font-semibold text-[#F5F1E8] mb-1.5">
                Numéro WhatsApp / Téléphone <span className="text-[#C9A961]">*</span>
              </label>
              <input
                id="diagnostic-phone"
                type="tel"
                required
                value={contactPhone}
                onChange={(e) => setContactPhone(e.target.value)}
                placeholder="Ex: +226 70 00 00 00"
                className="w-full bg-[#0F1A33] border border-white/15 rounded-lg px-4 py-3 text-sm text-[#F5F1E8] placeholder-[#A8A29E]/50 focus:outline-none focus:border-[#C9A961] transition-colors"
              />
            </div>

            <div>
              <label htmlFor="diagnostic-email" className="block text-xs font-semibold text-[#F5F1E8] mb-1.5">
                Adresse Email professionnelle ou personnelle <span className="text-[#C9A961]">*</span>
              </label>
              <input
                id="diagnostic-email"
                type="email"
                required
                value={contactEmail}
                onChange={(e) => setContactEmail(e.target.value)}
                placeholder="Ex: amadou.traore@entreprise.bf"
                className="w-full bg-[#0F1A33] border border-white/15 rounded-lg px-4 py-3 text-sm text-[#F5F1E8] placeholder-[#A8A29E]/50 focus:outline-none focus:border-[#C9A961] transition-colors"
              />
            </div>

            {submissionError && (
              <div className="p-3.5 rounded-lg bg-red-500/10 border border-red-500/30 text-red-300 text-xs flex items-start gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-400" />
                <div className="space-y-1">
                  <span>{submissionError}</span>
                  <button
                    type="button"
                    onClick={() => setStep(5)}
                    className="underline text-xs text-white block mt-1 hover:text-[#C9A961]"
                  >
                    Accéder directement à votre recommandation pédagogique
                  </button>
                </div>
              </div>
            )}

            <div className="pt-3 flex flex-col sm:flex-row items-center justify-between gap-3">
              <Button
                id="quiz-btn-step4-back"
                variant="ghost"
                size="md"
                onClick={() => setStep(3)}
                iconLeft={<ArrowLeft className="w-4 h-4" />}
                className="w-full sm:w-auto"
              >
                Précédent
              </Button>

              <Button
                id="quiz-btn-submit"
                type="submit"
                variant="primary"
                size="md"
                disabled={isSubmitting}
                iconRight={
                  isSubmitting ? (
                    <RefreshCw className="w-4 h-4 animate-spin" />
                  ) : (
                    <Sparkles className="w-4 h-4" />
                  )
                }
                className="w-full sm:w-auto"
              >
                {isSubmitting ? 'Analyse de vos réponses...' : 'Découvrir ma formation adaptée'}
              </Button>
            </div>
          </form>
        </div>
      )}

      {/* STEP 5: ORIENTATION RESULT */}
      {step === 5 && (
        <div className="relative z-10 space-y-8 max-w-3xl mx-auto">
          {/* Header result notification */}
          <div className="text-center space-y-3">
            <div className="w-14 h-14 rounded-full bg-[#25D366]/10 border border-[#25D366]/30 text-[#25D366] flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-7 h-7" />
            </div>

            <span className="text-xs uppercase font-semibold tracking-wider text-[#C9A961] block">
              Diagnostic Validé
            </span>

            <h3 className="font-heading text-2xl sm:text-3xl font-bold text-[#F5F1E8]">
              Votre demande correspond particulièrement à cette formation.
            </h3>

            <p className="text-xs sm:text-sm text-[#A8A29E] max-w-xl mx-auto leading-relaxed">
              « Vos réponses nous permettent de mieux préparer votre formation et de l’adapter à votre besoin. »
            </p>

            {/* Contextual warning / validation if launched from a formation page */}
            {currentFormation && (
              <div
                className={`mt-4 p-4 rounded-xl border text-xs sm:text-sm leading-relaxed text-left max-w-2xl mx-auto flex items-start gap-3 ${
                  isMatchWithCurrent
                    ? 'bg-[#25D366]/10 border-[#25D366]/30 text-[#F5F1E8]'
                    : 'bg-[#38BDF8]/10 border-[#38BDF8]/30 text-[#F5F1E8]'
                }`}
              >
                <Sparkles className="w-5 h-5 text-[#C9A961] shrink-0 mt-0.5" />
                <div>
                  {isMatchWithCurrent ? (
                    <span>
                      <strong>Confirmation de votre choix :</strong> Vos réponses confirment avec précision que{' '}
                      <strong>« {currentFormation.title} »</strong> est le programme le plus adapté à vos enjeux.
                    </span>
                  ) : (
                    <span>
                      <strong>Recommandation personnalisée :</strong> Vous consultiez initialement «{' '}
                      {currentFormation.title} ». Cependant, au regard de vos réponses, le programme{' '}
                      <strong>« {recommendedFormation.title} »</strong> répond plus directement et immédiatement à
                      votre priorité déclarée.
                    </span>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* PRIMARY RECOMMENDED FORMATION CARD */}
          <div className="bg-[#0F1A33] border-2 border-[#C9A961] rounded-2xl p-6 sm:p-8 space-y-6 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-[#C9A961] text-[#050B1F] text-[11px] font-bold px-3.5 py-1 rounded-bl-xl uppercase tracking-wider">
              Recommandation Principale
            </div>

            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <Badge format={recommendedFormation.format} />
                <span className="text-xs text-[#A8A29E]">•</span>
                <span className="text-xs text-[#C9A961] font-semibold uppercase tracking-wider">
                  {recommendedFormation.category}
                </span>
                <span className="text-xs text-[#A8A29E]">•</span>
                <span className="text-xs text-[#A8A29E]">{recommendedFormation.duration} ({recommendedFormation.hours}h)</span>
              </div>

              <h4 className="font-heading text-xl sm:text-2xl font-bold text-[#F5F1E8] leading-snug">
                {recommendedFormation.title}
              </h4>

              <p className="text-sm text-[#A8A29E] leading-relaxed">
                {recommendedFormation.tagline || recommendedFormation.summary}
              </p>
            </div>

            {/* BÉNÉFICES & RÉSULTATS VISÉS */}
            <div className="space-y-3 border-t border-white/10 pt-5">
              <span className="text-xs uppercase font-semibold text-[#C9A961] tracking-wider block">
                Bénéfices clés pour votre profil :
              </span>
              <div className="p-4 rounded-xl bg-[#050B1F]/60 border border-white/5 space-y-2">
                <div className="flex items-start gap-2 text-xs sm:text-sm text-[#F5F1E8]">
                  <CheckCircle2 className="w-4 h-4 text-[#25D366] shrink-0 mt-0.5" />
                  <span>
                    <strong>Problème résolu :</strong> {recommendedFormation.problemSolved}
                  </span>
                </div>
                {recommendedFormation.outcomes && recommendedFormation.outcomes.slice(0, 2).map((outcome, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-[#A8A29E]">
                    <Check className="w-4 h-4 text-[#C9A961] shrink-0 mt-0.5" />
                    <span>{outcome}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* ACTION BUTTONS */}
            <div className="pt-2 flex flex-col sm:flex-row items-center gap-4">
              <Button
                id="quiz-cta-whatsapp"
                variant="whatsapp"
                size="lg"
                href={createDiagnosticWhatsAppLink(recommendedFormation.title)}
                target="_blank"
                rel="noopener noreferrer"
                iconLeft={<MessageCircle className="w-5 h-5" />}
                className="w-full sm:flex-1 text-center font-bold"
              >
                Échanger sur WhatsApp ({WHATSAPP_PHONE_DISPLAY})
              </Button>

              <Button
                id="quiz-cta-detail"
                variant="secondary"
                size="lg"
                href={`/formations/${recommendedFormation.slug}`}
                onClick={(e) => handleNavigate(`/formations/${recommendedFormation.slug}`, e)}
                iconRight={<BookOpen className="w-4 h-4" />}
                className="w-full sm:w-auto"
              >
                Consulter la fiche détaillée
              </Button>
            </div>

            <div className="flex items-center justify-between text-[11px] text-[#A8A29E] pt-2">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-[#C9A961]" />
                Lieu : {recommendedFormation.location || 'Bobo-Dioulasso, Burkina Faso'}
              </span>
              <span className="font-semibold text-[#F5F1E8]">{recommendedFormation.priceFormatted}</span>
            </div>
          </div>

          {/* ALTERNATIVE FORMATION (IF DIFFERENT) */}
          {alternativeFormation && alternativeFormation.slug !== recommendedFormation.slug && (
            <div className="bg-[#0F1A33]/80 border border-white/10 rounded-xl p-5 sm:p-6 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-wider font-semibold text-[#38BDF8] flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5" />
                  Formation alternative complémentaire suggérée
                </span>
                <Badge format={alternativeFormation.format} icon={false} />
              </div>

              <div>
                <h5 className="font-heading text-lg font-semibold text-[#F5F1E8]">
                  {alternativeFormation.title}
                </h5>
                <p className="text-xs sm:text-sm text-[#A8A29E] mt-1 line-clamp-2">
                  {alternativeFormation.tagline || alternativeFormation.summary}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2 border-t border-white/5">
                <span className="text-xs text-[#A8A29E]">
                  {alternativeFormation.duration} • {alternativeFormation.priceFormatted}
                </span>
                <Button
                  id="quiz-btn-alt-view"
                  variant="ghost"
                  size="sm"
                  href={`/formations/${alternativeFormation.slug}`}
                  onClick={(e) => handleNavigate(`/formations/${alternativeFormation.slug}`, e)}
                  iconRight={<ArrowRight className="w-3.5 h-3.5" />}
                  className="text-xs text-[#38BDF8] hover:text-[#C9A961]"
                >
                  Découvrir cette alternative
                </Button>
              </div>
            </div>
          )}

          {/* RESET / RESTART */}
          <div className="text-center pt-2">
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 text-xs text-[#A8A29E] hover:text-[#C9A961] transition-colors cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Refaire un diagnostic d’orientation</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
