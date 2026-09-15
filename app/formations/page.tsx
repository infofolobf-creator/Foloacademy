import React, { useState, useMemo, useEffect } from 'react';
import { getPublishedFormations, FormationFormat } from '../../data/formations';
import FormationCard from '../../components/FormationCard';
import Badge from '../../components/Badge';
import Button from '../../components/Button';
import { MessageCircle, Search, Sparkles, Filter, Info } from 'lucide-react';
import { createGeneralWhatsAppLink, WHATSAPP_PHONE_DISPLAY } from '../../lib/whatsapp';
import { updatePageSEO } from '../../lib/seo';

export interface FormationsPageProps {
  onNavigate?: (path: string) => void;
}

type TabFilter = 'all' | FormationFormat;

export default function FormationsPage({ onNavigate }: FormationsPageProps) {
  const allPublished = useMemo(() => getPublishedFormations(), []);
  const [activeTab, setActiveTab] = useState<TabFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  useEffect(() => {
    updatePageSEO({
      title: 'Catalogue des Formations Professionnelles | FOLO Academy',
      description:
        'Explorez les programmes de formation de FOLO Academy en Leadership, Management opérationnel, IA générative et Négociation B2B à Bobo-Dioulasso.',
      canonicalPath: '/formations',
    });
  }, []);

  const categories = useMemo(() => {
    const cats = new Set(allPublished.map((f) => f.category));
    return ['all', ...Array.from(cats)];
  }, [allPublished]);

  // Filter pipeline: Only isPublished formations, filtered by active tab, category & search
  const filteredFormations = useMemo(() => {
    return allPublished.filter((item) => {
      // Tab filter
      const matchesTab =
        activeTab === 'all' ? true : item.format === activeTab;

      // Category filter
      const matchesCategory =
        selectedCategory === 'all' ? true : item.category === selectedCategory;

      // Search filter
      const matchesSearch =
        searchQuery.trim() === '' ||
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.category.toLowerCase().includes(searchQuery.toLowerCase());

      return matchesTab && matchesCategory && matchesSearch;
    });
  }, [allPublished, activeTab, selectedCategory, searchQuery]);

  const generalWhatsApp = createGeneralWhatsAppLink(
    'Bonjour Fabrice, je consulte le catalogue de formations FOLO Academy et souhaite être conseillé pour choisir le programme adapté à mon profil.'
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 space-y-12">
      {/* Header Banner */}
      <div className="space-y-4 max-w-3xl">
        <Badge variant="gold" label="Catalogue Officiel des Programmes" icon={true} />
        <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-[#F5F1E8] tracking-tight">
          Nos Formations Professionnelles
        </h1>
        <p className="text-base sm:text-lg text-[#A8A29E] leading-relaxed">
          Découvrez nos programmes intensifs sanctionnés par une attestation de réussite FOLO Academy, avec un questionnaire de validation du besoin en amont de chaque parcours.
        </p>
      </div>

      {/* Filter Bar & Tabs */}
      <div className="space-y-6 bg-[#0F1A33] border border-[#C9A961]/15 rounded-xl p-5 md:p-6 shadow-lg">
        {/* Main Format Tabs: "Toutes", "Présentiel", "Distanciel" */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-5">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
            <button
              id="tab-filter-all"
              type="button"
              onClick={() => setActiveTab('all')}
              className={`px-4 py-2.5 rounded-lg text-sm font-medium transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'all'
                  ? 'bg-[#C9A961] text-[#050B1F] font-semibold shadow-md shadow-[#C9A961]/20'
                  : 'text-[#A8A29E] hover:text-[#F5F1E8] hover:bg-white/5'
              }`}
            >
              Toutes les formations ({allPublished.length})
            </button>

            <button
              id="tab-filter-presentiel"
              type="button"
              onClick={() => setActiveTab('presentiel')}
              className={`px-4 py-2.5 rounded-lg text-sm font-medium transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'presentiel'
                  ? 'bg-[#C9A961] text-[#050B1F] font-semibold shadow-md shadow-[#C9A961]/20'
                  : 'text-[#A8A29E] hover:text-[#F5F1E8] hover:bg-white/5'
              }`}
            >
              Présentiel ({allPublished.filter((f) => f.format === 'presentiel').length})
            </button>

            <button
              id="tab-filter-distanciel"
              type="button"
              onClick={() => setActiveTab('distanciel')}
              className={`px-4 py-2.5 rounded-lg text-sm font-medium transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'distanciel'
                  ? 'bg-[#38BDF8] text-[#050B1F] font-semibold shadow-md shadow-[#38BDF8]/20'
                  : 'text-[#A8A29E] hover:text-[#38BDF8] hover:bg-white/5'
              }`}
            >
              Distanciel (En ligne)
            </button>
          </div>

          <div className="text-xs text-[#A8A29E] flex items-center gap-1.5 self-start sm:self-center">
            <Info className="w-3.5 h-3.5 text-[#C9A961]" />
            <span>Bobo-Dioulasso & Attestation de Réussite</span>
          </div>
        </div>

        {/* Secondary Filters: Search & Category Chips */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-1">
          {/* Search bar */}
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#A8A29E]" />
            <input
              id="search-formations-input"
              type="text"
              placeholder="Rechercher par mot-clé (ex: IA, Leadership, Finance...)"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-[#050B1F] border border-white/10 text-sm text-[#F5F1E8] placeholder:text-[#A8A29E]/60 focus:outline-none focus:border-[#C9A961]"
            />
          </div>

          {/* Category Chips */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs">
            <Filter className="w-3.5 h-3.5 text-[#C9A961] shrink-0 mr-1" />
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-full capitalize transition-colors whitespace-nowrap cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-white/15 text-[#F5F1E8] font-medium border border-white/20'
                    : 'text-[#A8A29E] hover:text-[#F5F1E8] bg-black/20'
                }`}
              >
                {cat === 'all' ? 'Toutes catégories' : cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Grid of Results */}
      {filteredFormations.length > 0 ? (
        <div className="space-y-6">
          <div className="text-xs text-[#A8A29E] uppercase tracking-wider font-semibold">
            Affichage de {filteredFormations.length} programme{filteredFormations.length > 1 ? 's' : ''} disponible{filteredFormations.length > 1 ? 's' : ''}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
            {filteredFormations.map((formation) => (
              <FormationCard
                key={formation.id}
                formation={formation}
                onNavigate={onNavigate}
              />
            ))}
          </div>
        </div>
      ) : (
        /* Empty State */
        <div className="text-center py-16 px-4 bg-[#0F1A33]/50 border border-white/10 rounded-2xl space-y-4 max-w-xl mx-auto">
          <div className="w-12 h-12 rounded-full bg-[#C9A961]/10 text-[#C9A961] flex items-center justify-center mx-auto">
            <Sparkles className="w-6 h-6" />
          </div>
          <h3 className="font-heading text-xl font-bold text-[#F5F1E8]">
            {activeTab === 'distanciel'
              ? 'Nouveaux modules distanciels en préparation'
              : 'Aucune formation trouvée pour ces critères'}
          </h3>
          <p className="text-sm text-[#A8A29E] leading-relaxed">
            {activeTab === 'distanciel'
              ? 'Nos parcours e-learning sont actuellement en phase de finalisation pédagogique. Écrivez-nous sur WhatsApp pour être prévenu en avant-première dès l’ouverture des inscriptions.'
              : 'Essayez d’élargir vos termes de recherche ou sélectionnez une autre catégorie.'}
          </p>
          <div className="pt-2">
            <Button
              variant={activeTab === 'distanciel' ? 'whatsapp' : 'secondary'}
              size="md"
              href={
                activeTab === 'distanciel'
                  ? createGeneralWhatsAppLink("Bonjour Fabrice, je souhaite être tenu informé de l'ouverture des formations en ligne (distanciel).")
                  : undefined
              }
              onClick={
                activeTab === 'distanciel'
                  ? undefined
                  : () => {
                      setActiveTab('all');
                      setSelectedCategory('all');
                      setSearchQuery('');
                    }
              }
            >
              {activeTab === 'distanciel'
                ? 'Être informé des sessions distanciel'
                : 'Réinitialiser les filtres'}
            </Button>
          </div>
        </div>
      )}

      {/* Bottom Reassurance Banner */}
      <div className="bg-gradient-to-r from-[#0F1A33] via-[#0A1224] to-[#0F1A33] border border-[#C9A961]/20 rounded-xl p-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 text-center md:text-left">
          <h3 className="font-heading text-xl font-bold text-[#F5F1E8]">
            Besoin d’un plan de formation intra-entreprise sur-mesure ?
          </h3>
          <p className="text-sm text-[#A8A29E] max-w-xl">
            Nous adaptons l’ensemble de ces modules au contexte et aux objectifs stratégiques spécifiques de votre organisation ou département.
          </p>
        </div>
        <Button
          id="btn-intra-enterprise-whatsapp"
          variant="whatsapp"
          size="md"
          href={createGeneralWhatsAppLink("Bonjour Fabrice, notre entreprise souhaite organiser une formation sur-mesure pour ses équipes.")}
          iconLeft={<MessageCircle className="w-4 h-4" />}
          className="shrink-0"
        >
          Devis Intra-Entreprise ({WHATSAPP_PHONE_DISPLAY})
        </Button>
      </div>
    </div>
  );
}
