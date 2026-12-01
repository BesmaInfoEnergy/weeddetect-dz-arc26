import { useMemo, useState } from 'react';
import {
  Search,
  Plus,
  Check,
  Scale,
  ArrowUpRight,
  SlidersHorizontal,
} from 'lucide-react';
import {
  ArcInterestOption,
  ArcProject,
  ArcTrack,
  ComplexityLevel,
  SubmissionFormat,
} from '../types/project';
import {
  ARC_EVENT_INFO,
  HERO_IMAGE,
  OFFICIAL_INTEREST_OPTIONS,
  TRACK_IMAGES,
} from '../data/arcProjects';
import { SafeImage } from './SafeImage';

interface ProjectCatalogProps {
  projects: ArcProject[];
  selectedProjectId: string | null;
  shortlistIds: string[];
  onSelectProject: (project: ArcProject) => void;
  onToggleShortlist: (projectId: string) => void;
  onOpenDetail: (project: ArcProject) => void;
  onAddCustomProject: (project: ArcProject) => void;
  onGoToCompare: () => void;
}

const TRACK_FILTERS: ('Tous' | ArcTrack)[] = [
  'Tous',
  'AI in Agriculture',
  'AI in Health',
  'AI security',
  'Exhibit Prototype',
  'Workshop',
];

function inferTrackFromInterest(option: ArcInterestOption): ArcTrack {
  if (option.includes('Agriculture')) return 'AI in Agriculture';
  if (option.includes('Health')) return 'AI in Health';
  if (option.includes('security')) return 'AI security';
  if (option.includes('Exhibit')) return 'Exhibit Prototype';
  return 'Workshop';
}

export function ProjectCatalog({
  projects,
  selectedProjectId,
  shortlistIds,
  onSelectProject,
  onToggleShortlist,
  onOpenDetail,
  onAddCustomProject,
  onGoToCompare,
}: ProjectCatalogProps) {
  const [trackFilter, setTrackFilter] = useState<'Tous' | ArcTrack>('Tous');
  const [complexityFilter, setComplexityFilter] = useState<'Toutes' | ComplexityLevel>('Toutes');
  const [onlyRecommended, setOnlyRecommended] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showCustomForm, setShowCustomForm] = useState(false);

  // Custom project form state
  const [customTitle, setCustomTitle] = useState('');
  const [customInterest, setCustomInterest] = useState<ArcInterestOption>(
    'Exhibit a robot, drone or AI prototype',
  );
  const [customDays, setCustomDays] = useState(10);
  const [customSummary, setCustomSummary] = useState('');
  const [customProblem, setCustomProblem] = useState('');
  const [customStack, setCustomStack] = useState('Python, FastAPI, React');
  const [customError, setCustomError] = useState('');

  const daysRemaining = useMemo(() => {
    const today = new Date('2026-11-30T00:00:00');
    const eventDate = new Date('2026-12-16T00:00:00');
    const diff = Math.ceil((eventDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    return Math.max(0, diff);
  }, []);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return projects.filter((p) => {
      if (trackFilter !== 'Tous' && p.track !== trackFilter) return false;
      if (complexityFilter !== 'Toutes' && p.complexity !== complexityFilter) return false;
      if (onlyRecommended && !p.recommendedForAlgeria) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.interestOption.toLowerCase().includes(q) ||
        p.subDomain.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.algeriaRelevance.toLowerCase().includes(q) ||
        p.stack.some((s) => s.toLowerCase().includes(q))
      );
    });
  }, [projects, trackFilter, complexityFilter, onlyRecommended, searchQuery]);

  const handleCreateCustom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customTitle.trim() || !customSummary.trim()) {
      setCustomError('Renseignez au minimum un titre et une description courte.');
      return;
    }
    const derivedTrack = inferTrackFromInterest(customInterest);
    const derivedFormat: SubmissionFormat = customInterest.startsWith('Big challenge')
      ? 'Big Challenge (Compétition)'
      : customInterest.startsWith('Workshop')
        ? 'Workshop (Atelier)'
        : 'Exhibit (Prototype / Démo)';

    const newProject: ArcProject = {
      id: `custom-${Date.now()}`,
      title: customTitle.trim(),
      interestOption: customInterest,
      track: derivedTrack,
      subDomain: 'Projet personnel Algérie',
      format: derivedFormat,
      complexity: customDays <= 10 ? 'Rapide (7–10 j)' : 'Standard (12–15 j)',
      estimatedDays: Number(customDays) || 10,
      teamSize: '1 à 3 personnes',
      hardwareRequired: customInterest.includes('Robotics') || customInterest.includes('robot'),
      hardwareSummary: 'Ordinateur portable et environnement logiciel local',
      algeriaRelevance:
        'Projet personnel conçu pour répondre à un besoin concret en Algérie.',
      recommendedForAlgeria: true,
      summary: customSummary.trim(),
      problemStatement:
        customProblem.trim() || 'Problématique définie dans le cadre de votre candidature ARC’26.',
      technicalApproach:
        'Architecture modulaire adaptée au délai disponible avant le 16 décembre 2026.',
      stack: customStack
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      liveDemoPlan: 'Démonstration en direct sur jeu de test ou prototype préparé.',
      deliverables: [
        'Résumé technique structuré',
        'Prototype ou preuve de concept exécutable',
        'Support de présentation (5–7 minutes)',
      ],
      risksAndMitigation:
        'Prévoir une vidéo de démonstration enregistrée en secours le jour J.',
      imageUrl: TRACK_IMAGES[derivedTrack],
      isCustom: true,
    };
    onAddCustomProject(newProject);
    setCustomTitle('');
    setCustomSummary('');
    setCustomProblem('');
    setCustomError('');
    setShowCustomForm(false);
  };

  const scrollToExplorer = () => {
    document.getElementById('catalogue-projets')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="space-y-12 pb-16">
      {/* Hero Architectural Split */}
      <section className="pt-8 sm:pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between bg-white border border-slate-200 rounded-xl p-6 sm:p-10">
            <div className="space-y-5">
              <p className="text-xs font-medium text-slate-500">
                {ARC_EVENT_INFO.host} <span aria-hidden="true">·</span> {ARC_EVENT_INFO.location}{' '}
                <span aria-hidden="true">·</span> {ARC_EVENT_INFO.dates}
              </p>

              <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-bold tracking-tight text-slate-950 leading-[1.12] max-w-2xl">
                Quel projet IA choisir pour l&apos;Algérie à ARC&apos;26 ?
              </h1>

              <p className="text-base text-slate-600 leading-relaxed max-w-xl">
                Parmi les thèmes officiels d&apos;inscription, deux Big Challenges se démarquent par leur impact direct en Algérie et leur faisabilité en moins de 16 jours sans matériel coûteux :{' '}
                <strong className="text-slate-900">WeedDetect-AI (Agriculture)</strong> et{' '}
                <strong className="text-slate-900">ECGDetect-AI (Santé)</strong>, suivis d&apos;<strong className="text-slate-900">AI security</strong>.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-8">
              <button
                type="button"
                onClick={scrollToExplorer}
                className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Comparer les thèmes officiels
              </button>
              <a
                href={ARC_EVENT_INFO.registerUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                Portail arc.nit-edu.net/register
                <ArrowUpRight className="w-4 h-4 text-slate-500" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-xl overflow-hidden border border-slate-200 bg-slate-100 min-h-[260px]">
            <SafeImage
              src={HERO_IMAGE}
              alt="Espace de démonstration robotique et systèmes intelligents ARC'26"
              fallbackTitle="Symposium ARC'26 · NIT Rahmania"
              className="w-full h-full lg:h-full object-cover"
            />
          </div>
        </div>

        {/* Full-width 4-column Event KPI Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 border border-slate-200 bg-white rounded-xl mt-6 divide-y lg:divide-y-0 lg:divide-x divide-slate-200">
          <div className="p-5">
            <p className="text-xs text-slate-500">Top choix Algérie (Agriculture)</p>
            <p className="font-display text-lg font-bold text-slate-950 mt-1">
              WeedDetect-AI
            </p>
          </div>
          <div className="p-5">
            <p className="text-xs text-slate-500">Top choix Algérie (Santé)</p>
            <p className="font-display text-lg font-bold text-slate-950 mt-1">
              ECGDetect-AI
            </p>
          </div>
          <div className="p-5">
            <p className="text-xs text-slate-500">Délai jusqu&apos;au symposium</p>
            <p className="font-display text-lg font-bold text-amber-700 mt-1 tabular-nums">
              {daysRemaining} jours (16–17 déc.)
            </p>
          </div>
          <div className="p-5">
            <p className="text-xs text-slate-500">Options officielles couvertes</p>
            <p className="font-display text-lg font-bold text-slate-950 mt-1 tabular-nums">
              8 / 8 thèmes ARC&apos;26
            </p>
          </div>
        </div>
      </section>

      {/* Explorer Section */}
      <section id="catalogue-projets" className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-5">
          <div>
            <h2 className="font-display text-2xl font-bold text-slate-950">
              01. Thèmes officiels ARC&apos;26 &amp; pistes réalisables
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Chaque fiche correspond exactement aux options proposées sur le formulaire d&apos;inscription d&apos;ARC&apos;26, avec son intérêt concret en Algérie.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            {shortlistIds.length > 0 && (
              <button
                type="button"
                onClick={onGoToCompare}
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-800 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Scale className="w-4 h-4 text-blue-700" />
                Comparer ({shortlistIds.length}/3)
              </button>
            )}
            <button
              type="button"
              onClick={() => setShowCustomForm((prev) => !prev)}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              {showCustomForm ? 'Fermer le formulaire' : 'Proposer mon idée'}
            </button>
          </div>
        </div>

        {/* Inline Custom Idea Form */}
        {showCustomForm && (
          <form
            onSubmit={handleCreateCustom}
            className="bg-white border border-slate-200 rounded-xl p-6 space-y-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg font-semibold text-slate-950">
                Ajouter votre propre idée de projet
              </h3>
              <span className="text-xs text-slate-500">Enregistré localement</span>
            </div>

            {customError && (
              <p className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                {customError}
              </p>
            )}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="md:col-span-2">
                <label
                  htmlFor="custom-title"
                  className="block text-xs font-medium text-slate-700 mb-1"
                >
                  Titre du projet
                </label>
                <input
                  id="custom-title"
                  type="text"
                  value={customTitle}
                  onChange={(e) => setCustomTitle(e.target.value)}
                  placeholder="Ex. WeedDetect-AI adapté aux céréales des Hauts Plateaux"
                  className="w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-blue-700"
                />
              </div>

              <div>
                <label
                  htmlFor="custom-interest"
                  className="block text-xs font-medium text-slate-700 mb-1"
                >
                  Option officielle ARC&apos;26
                </label>
                <select
                  id="custom-interest"
                  value={customInterest}
                  onChange={(e) => setCustomInterest(e.target.value as ArcInterestOption)}
                  className="w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-blue-700"
                >
                  {OFFICIAL_INTEREST_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="custom-days"
                  className="block text-xs font-medium text-slate-700 mb-1"
                >
                  Durée estimée (jours)
                </label>
                <input
                  id="custom-days"
                  type="number"
                  min={2}
                  max={16}
                  value={customDays}
                  onChange={(e) => setCustomDays(Number(e.target.value))}
                  className="w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-lg tabular-nums focus:outline-none focus:border-blue-700"
                />
              </div>

              <div>
                <label
                  htmlFor="custom-stack"
                  className="block text-xs font-medium text-slate-700 mb-1"
                >
                  Technologies envisagées
                </label>
                <input
                  id="custom-stack"
                  type="text"
                  value={customStack}
                  onChange={(e) => setCustomStack(e.target.value)}
                  className="w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-blue-700"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="custom-summary"
                  className="block text-xs font-medium text-slate-700 mb-1"
                >
                  Résumé en 1–2 phrases
                </label>
                <textarea
                  id="custom-summary"
                  rows={2}
                  value={customSummary}
                  onChange={(e) => setCustomSummary(e.target.value)}
                  placeholder="Quel résultat concret voulez-vous démontrer le 16 décembre ?"
                  className="w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-blue-700"
                />
              </div>
              <div>
                <label
                  htmlFor="custom-problem"
                  className="block text-xs font-medium text-slate-700 mb-1"
                >
                  Problématique ciblée
                </label>
                <textarea
                  id="custom-problem"
                  rows={2}
                  value={customProblem}
                  onChange={(e) => setCustomProblem(e.target.value)}
                  placeholder="Quel problème concret en Algérie résout ce projet ?"
                  className="w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-blue-700"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setShowCustomForm(false)}
                className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
              >
                Annuler
              </button>
              <button
                type="submit"
                className="px-5 py-2 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors cursor-pointer"
              >
                Ajouter au catalogue
              </button>
            </div>
          </form>
        )}

        {/* Filter Toolbar */}
        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 bg-white border border-slate-200 rounded-xl p-4">
          {/* Track Segmented Controls */}
          <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg">
            {TRACK_FILTERS.map((track) => {
              const active = trackFilter === track;
              return (
                <button
                  key={track}
                  type="button"
                  onClick={() => setTrackFilter(track)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-white text-slate-950 shadow-xs'
                      : 'text-slate-600 hover:text-slate-950'
                  }`}
                >
                  {track}
                </button>
              );
            })}
          </div>

          {/* Search & Secondary Filters */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative flex-1 sm:flex-initial sm:w-52">
              <Search
                className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Rechercher ECG, Weed, IA..."
                aria-label="Rechercher un projet"
                className="w-full pl-9 pr-3 py-1.5 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:bg-white focus:border-blue-700"
              />
            </div>

            <div className="flex items-center gap-2">
              <SlidersHorizontal
                className="w-4 h-4 text-slate-400 hidden sm:block"
                aria-hidden="true"
              />
              <select
                value={complexityFilter}
                onChange={(e) =>
                  setComplexityFilter(e.target.value as 'Toutes' | ComplexityLevel)
                }
                aria-label="Filtrer par durée"
                className="px-3 py-1.5 text-xs font-medium bg-slate-50 border border-slate-200 rounded-lg text-slate-700 focus:outline-none focus:border-blue-700"
              >
                <option value="Toutes">Toutes durées</option>
                <option value="Rapide (7–10 j)">Rapide (7–10 j)</option>
                <option value="Standard (12–15 j)">Standard (12–15 j)</option>
              </select>

              <button
                type="button"
                onClick={() => setOnlyRecommended((prev) => !prev)}
                aria-pressed={onlyRecommended}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  onlyRecommended
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                Priorité Algérie
              </button>
            </div>
          </div>
        </div>

        {/* Project Grid */}
        {filteredProjects.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-xl p-10 text-center space-y-3">
            <p className="font-display text-lg font-semibold text-slate-900">
              Aucun thème ne correspond à vos filtres
            </p>
            <p className="text-sm text-slate-600">
              Réinitialisez les filtres ou ajoutez votre propre idée de projet.
            </p>
            <button
              type="button"
              onClick={() => {
                setTrackFilter('Tous');
                setComplexityFilter('Toutes');
                setOnlyRecommended(false);
                setSearchQuery('');
              }}
              className="px-4 py-2 text-sm font-medium text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors cursor-pointer"
            >
              Réinitialiser les filtres
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project) => {
              const isSelected = selectedProjectId === project.id;
              const isShortlisted = shortlistIds.includes(project.id);

              return (
                <article
                  key={project.id}
                  className={`flex flex-col bg-white rounded-xl border transition-colors duration-150 overflow-hidden ${
                    isSelected
                      ? 'border-blue-700 ring-1 ring-blue-700'
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="aspect-4/3 bg-slate-100 border-b border-slate-200 overflow-hidden">
                    <SafeImage
                      src={project.imageUrl}
                      alt={project.title}
                      fallbackTitle={project.track}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2.5">
                      {/* Zero-pill clean unboxed metadata */}
                      <p className="text-xs text-slate-500">
                        {project.format} <span aria-hidden="true">·</span>{' '}
                        <span className="tabular-nums">{project.estimatedDays} jours</span>
                        {project.recommendedForAlgeria && (
                          <>
                            {' '}
                            <span aria-hidden="true">·</span>{' '}
                            <span className="font-medium text-emerald-700">
                              Fort impact Algérie
                            </span>
                          </>
                        )}
                      </p>

                      <h3 className="font-display text-lg font-semibold text-slate-950 leading-snug">
                        {project.title}
                      </h3>

                      <p className="text-sm text-slate-600 leading-relaxed line-clamp-3">
                        {project.summary}
                      </p>

                      <p className="text-xs text-slate-500 pt-1">
                        {project.stack.slice(0, 4).join(' · ')}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onOpenDetail(project)}
                          className="px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          Détails
                        </button>
                        <button
                          type="button"
                          onClick={() => onToggleShortlist(project.id)}
                          aria-pressed={isShortlisted}
                          title={
                            isShortlisted
                              ? 'Retirer du comparateur'
                              : 'Ajouter au comparateur (max 3)'
                          }
                          className={`inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                            isShortlisted
                              ? 'bg-slate-900 text-white border-slate-900'
                              : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                          }`}
                        >
                          <Scale className="w-3.5 h-3.5" />
                          {isShortlisted ? 'Comparé' : 'Comparer'}
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className={`inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          isSelected
                            ? 'bg-emerald-700 text-white'
                            : 'bg-blue-700 text-white hover:bg-blue-800'
                        }`}
                      >
                        {isSelected ? (
                          <>
                            <Check className="w-3.5 h-3.5" />
                            Retenu
                          </>
                        ) : (
                          'Choisir'
                        )}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
