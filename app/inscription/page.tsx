import React, { useState, useEffect } from 'react';
import {
  MessageCircle,
  FileCheck2,
  CalendarCheck,
  CheckCircle,
  ArrowRight,
  ShieldAlert,
  CreditCard,
  Building2,
  HelpCircle,
  Sparkles,
  PhoneCall
} from 'lucide-react';
import Button from '../../components/Button';
import Badge from '../../components/Badge';
import { getPublishedFormations } from '../../data/formations';
import {
  createEnrollmentWhatsAppLink,
  createGeneralWhatsAppLink,
  WHATSAPP_PHONE_DISPLAY,
} from '../../lib/whatsapp';
import { updatePageSEO } from '../../lib/seo';

export interface InscriptionPageProps {
  onNavigate?: (path: string) => void;
}

export default function InscriptionPage({ onNavigate }: InscriptionPageProps) {
  const publishedFormations = getPublishedFormations();
  const [selectedFormationSlug, setSelectedFormationSlug] = useState<string>(
    publishedFormations[0]?.slug || ''
  );

  useEffect(() => {
    updatePageSEO({
      title: "Modalités d'Inscription & Processus d'Admission | FOLO Academy",
      description:
        "Guide pas à pas pour s'inscrire aux formations certifiantes de FOLO Academy. Validation rapide, convention d'entreprise et contact direct avec Fabrice (+226 04 58 11 98).",
      canonicalPath: '/inscription',
    });
  }, []);

  const selectedFormation = publishedFormations.find(
    (f) => f.slug === selectedFormationSlug
  );

  const handleNavigate = (path: string, e?: React.MouseEvent) => {
    if (e) e.preventDefault();
    if (onNavigate) {
      onNavigate(path);
    }
  };

  const currentWhatsAppLink = selectedFormation
    ? createEnrollmentWhatsAppLink(selectedFormation.title)
    : createGeneralWhatsAppLink(
        "Bonjour Fabrice, je souhaite avoir des informations sur les modalités d'inscription à FOLO Academy."
      );

  const steps = [
    {
      step: '01',
      title: 'Sélection & Contact Direct WhatsApp',
      icon: MessageCircle,
      desc: 'Choisissez votre formation ou exposez votre besoin à notre conseiller. Un message pré-formaté est directement transmis à Fabrice (+226 04 58 11 98).',
    },
    {
      step: '02',
      title: 'Cadrage & Validation du Dossier',
      icon: FileCheck2,
      desc: 'Nous validons vos prérequis opérationnels et vous faisons parvenir la fiche descriptive complète, le calendrier des sessions ainsi que la facture proforma ou convention d’entreprise.'
    },
    {
      step: '03',
      title: 'Confirmation & Accueil en Session',
      icon: CalendarCheck,
      desc: 'Règlement de votre acompte d’inscription (Mobile Money, Virement bancaire ou chèque). Vous recevez votre convocation officielle et intégrez la cohorte au campus de Ouagadougou.'
    }
  ];

  const paymentMethods = [
    { name: 'Orange Money Burkina', detail: 'Paiement instantané sécurisé' },
    { name: 'Moov Money Flooz', detail: 'Validation immédiate de votre place' },
    { name: 'Virement Bancaire UEMOA', detail: 'Idéal pour règlements d’entreprises et institutions' },
    { name: 'Chèque de banque certifié', detail: 'Ordre : FOLO Academy' }
  ];

  const faqs = [
    {
      q: "Quel est le délai de réponse sur WhatsApp ?",
      a: "Notre équipe des admissions répond sous 30 minutes pendant les heures de bureau (8h - 18h GMT du lundi au samedi). Les messages envoyés le soir ou le dimanche sont traités dès la première heure ouvrée suivante."
    },
    {
      q: "Mon entreprise peut-elle prendre en charge ma formation ?",
      a: "Absolument. FOLO Academy émet des conventions de formation professionnelles complètes avec facture proforma officielle et attestation d'assiduité pour vos services RH / Comptabilité."
    },
    {
      q: "Comment réserver ma place si la cohorte est limitée ?",
      a: "Nos promotions sont strictement plafonnées à 16 participants afin de garantir un encadrement individualisé. La place est formellement bloquée dès réception de l'acompte de confirmation (30% à 50% selon le programme)."
    },
    {
      q: "Où se déroulent les formations présentielles ?",
      a: "Les sessions ont lieu au sein de nos salles exécutives équipées et climatisées à Ouagadougou, avec pauses-café et déjeuners de réseautage compris."
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 space-y-16">
      {/* 1. Header Banner */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <Badge variant="gold" label="Processus d'Admission Simplifié" icon={true} />
        <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-[#F5F1E8] tracking-tight">
          Comment s'inscrire à FOLO Academy
        </h1>
        <p className="text-base sm:text-lg text-[#A8A29E] leading-relaxed">
          Un accompagnement direct via WhatsApp pour une prise en charge rapide, fluide et sans formalités administratives superflues.
        </p>
      </div>

      {/* 2. 3-Step Process Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
        {steps.map((item, index) => {
          const Icon = item.icon;
          return (
            <div
              key={item.step}
              className="bg-[#0F1A33] border border-[#C9A961]/20 rounded-xl p-8 relative flex flex-col justify-between hover:border-[#C9A961]/45 transition-all shadow-xl"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="font-heading font-bold text-3xl text-[#C9A961]/40">
                    {item.step}
                  </span>
                  <div className="w-12 h-12 rounded-lg bg-[#C9A961]/10 border border-[#C9A961]/30 flex items-center justify-center text-[#C9A961]">
                    <Icon className="w-6 h-6" />
                  </div>
                </div>
                <h3 className="font-heading text-xl font-semibold text-[#F5F1E8] mb-3">
                  {item.title}
                </h3>
                <p className="text-sm text-[#A8A29E] leading-relaxed">
                  {item.desc}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-white/5 flex items-center gap-2 text-xs text-[#C9A961]">
                <CheckCircle className="w-3.5 h-3.5" />
                <span>Validation sous 24h ouvrées</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* 3. Interactive Quick Enrollment Trigger */}
      <div className="bg-gradient-to-b from-[#0F1A33] to-[#0A1224] border border-[#C9A961]/30 rounded-2xl p-8 sm:p-12 shadow-2xl space-y-8">
        <div className="max-w-2xl">
          <span className="text-xs uppercase font-semibold text-[#C9A961] tracking-wider block mb-1">
            Démarche Immédiate
          </span>
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#F5F1E8]">
            Initiez votre inscription en 1 clic
          </h2>
          <p className="text-sm text-[#A8A29E] mt-2">
            Choisissez la formation souhaitée ci-dessous pour générer automatiquement le message de candidature vers notre service WhatsApp.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center pt-2">
          <div className="lg:col-span-2 space-y-3">
            <label
              htmlFor="select-formation"
              className="text-xs font-semibold text-[#F5F1E8] uppercase tracking-wider block"
            >
              Sélectionnez votre programme de formation :
            </label>
            <select
              id="select-formation"
              value={selectedFormationSlug}
              onChange={(e) => setSelectedFormationSlug(e.target.value)}
              className="w-full bg-[#050B1F] border border-[#C9A961]/40 rounded-lg px-4 py-3.5 text-sm sm:text-base text-[#F5F1E8] focus:outline-none focus:ring-2 focus:ring-[#C9A961] cursor-pointer"
            >
              {publishedFormations.map((f) => (
                <option key={f.slug} value={f.slug} className="bg-[#050B1F] text-[#F5F1E8]">
                  {f.title} — {f.priceFormatted} ({f.duration})
                </option>
              ))}
            </select>

            {selectedFormation && (
              <div className="pt-2 text-xs text-[#A8A29E] flex flex-wrap items-center gap-x-4 gap-y-1">
                <span className="text-[#C9A961] font-semibold">
                  Tarif : {selectedFormation.priceFormatted}
                </span>
                <span>•</span>
                <span>Format : {selectedFormation.format}</span>
                <span>•</span>
                <span>Durée : {selectedFormation.duration}</span>
              </div>
            )}
          </div>

          <div className="space-y-3">
            <Button
              id="interactive-enroll-whatsapp"
              variant="whatsapp"
              fullWidth
              size="lg"
              href={currentWhatsAppLink}
              iconLeft={<MessageCircle className="w-5 h-5" />}
              className="py-4 font-bold text-base"
            >
              Lancer l'inscription WhatsApp
            </Button>
            <span className="text-center block text-[11px] text-[#A8A29E]">
              Numéro direct : {WHATSAPP_PHONE_DISPLAY}
            </span>
          </div>
        </div>
      </div>

      {/* 4. Payment Modes & Corporate Conventions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-[#0F1A33] border border-white/10 rounded-xl p-8 space-y-4">
          <div className="flex items-center gap-3 mb-2">
            <CreditCard className="w-5 h-5 text-[#C9A961]" />
            <h3 className="font-heading text-xl font-semibold text-[#F5F1E8]">
              Modes de Paiement Acceptés
            </h3>
          </div>
          <p className="text-xs text-[#A8A29E]">
            Nous proposons plusieurs options de règlement flexibles pour les particuliers et les entreprises burkinabè et internationales.
          </p>
          <div className="space-y-2.5 pt-2">
            {paymentMethods.map((pm) => (
              <div key={pm.name} className="flex items-start gap-2.5 text-xs">
                <CheckCircle className="w-4 h-4 text-[#C9A961] shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-[#F5F1E8]">{pm.name}</span>
                  <span className="text-[#A8A29E] block">{pm.detail}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-[#0F1A33] border border-white/10 rounded-xl p-8 space-y-4">
          <div className="flex items-center gap-3 mb-2">
            <Building2 className="w-5 h-5 text-[#C9A961]" />
            <h3 className="font-heading text-xl font-semibold text-[#F5F1E8]">
              Inscriptions Entreprises & Groupes
            </h3>
          </div>
          <p className="text-xs text-[#A8A29E] leading-relaxed">
            Vous souhaitez former plusieurs cadres ou organiser une session sur-mesure au sein de votre société ?
          </p>
          <ul className="space-y-2 text-xs text-[#F5F1E8]/90 pt-1">
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C9A961] mt-1.5 shrink-0" />
              <span>Tarifs dégressifs pour les inscriptions groupées à partir de 3 collaborateurs.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C9A961] mt-1.5 shrink-0" />
              <span>Possibilité de délocalisation dans vos locaux à Ouagadougou, Bobo-Dioulasso ou dans la sous-région.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C9A961] mt-1.5 shrink-0" />
              <span>Diagnostic préalable des besoins avec le responsable des formations.</span>
            </li>
          </ul>
          <div className="pt-2">
            <Button
              variant="secondary"
              size="sm"
              href={createGeneralWhatsAppLink("Bonjour FOLO Academy, je représente une entreprise et souhaite inscrire plusieurs collaborateurs.")}
              iconLeft={<MessageCircle className="w-4 h-4" />}
            >
              Demander un devis groupe
            </Button>
          </div>
        </div>
      </div>

      {/* 5. FAQs */}
      <div className="space-y-6 pt-4">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#F5F1E8]">
            Foire Aux Questions
          </h2>
          <p className="text-xs sm:text-sm text-[#A8A29E]">
            Tout ce que vous devez savoir pour aborder sereinement votre session de formation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="bg-[#0F1A33] border border-white/5 rounded-xl p-6 space-y-2.5 hover:border-[#C9A961]/25 transition-colors"
            >
              <h4 className="font-heading text-base font-semibold text-[#F5F1E8]">
                {faq.q}
              </h4>
              <p className="text-xs sm:text-sm text-[#A8A29E] leading-relaxed">
                {faq.a}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
