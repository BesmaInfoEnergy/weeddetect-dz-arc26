import { Check, Trash2, ArrowRight, Scale } from 'lucide-react';
import {
  ArcProject,
  DecisionWeights,
  ProjectRatings,
} from '../types/project';

interface ProjectComparatorProps {
  allProjects: ArcProject[];
  shortlistIds: string[];
  selectedProjectId: string | null;
  weights: DecisionWeights;
  ratingsByProject: Record<string, ProjectRatings>;
  onUpdateWeights: (weights: DecisionWeights) => void;
  onUpdateRating: (
    projectId: string,
    field: keyof ProjectRatings,
    value: number,
  ) => void;
  onRemoveFromShortlist: (projectId: string) => void;
  onSelectProject: (project: ArcProject) => void;
  onGoToCatalog: () => void;
}

const CRITERIA_LABELS: {
  key: keyof DecisionWeights;
  label: string;
  helper: string;
}[] = [
  {
    key: 'feasibility',
    label: 'Faisabilité avant le 16 déc.',
    helper: 'Probabilité d’avoir un prototype stable en ~15 jours',
  },
  {
    key: 'skillMatch',
    label: 'Maîtrise technique',
    helper: 'Proximité avec votre pile technique actuelle',
  },
  {
    key: 'demoImpact',
    label: 'Impact démonstratif',
    helper: 'Lisibilité immédiate lors d’une démo de 5 min devant le jury',
  },
  {
    key: 'resourceAccess',
    label: 'Accès matériel & données',
    helper: 'Disponibilité immédiate des capteurs, cartes ou datasets',
  },
];

export function ProjectComparator({
  allProjects,
  shortlistIds,
  selectedProjectId,
  weights,
  ratingsByProject,
  onUpdateWeights,
  onUpdateRating,
  onRemoveFromShortlist,
  onSelectProject,
  onGoToCatalog,
}: ProjectComparatorProps) {
  const shortlisted = shortlistIds
    .map((id) => allProjects.find((p) => p.id === id))
    .filter((p): p is ArcProject => Boolean(p));

  const getRating = (projectId: string): ProjectRatings => {
    return (
      ratingsByProject[projectId] || {
        feasibility: 4,
        skillMatch: 4,
        demoImpact: 4,
        resourceAccess: 4,
      }
    );
  };

  const computeWeightedTotal = (projectId: string): number => {
    const r = getRating(projectId);
    const totalWeight =
      weights.feasibility +
      weights.skillMatch +
      weights.demoImpact +
      weights.resourceAccess;
    if (totalWeight === 0) return 0;
    const sum =
      r.feasibility * weights.feasibility +
      r.skillMatch * weights.skillMatch +
      r.demoImpact * weights.demoImpact +
      r.resourceAccess * weights.resourceAccess;
    return Number(((sum / (totalWeight * 5)) * 20).toFixed(1));
  };

  if (shortlisted.length === 0) {
    return (
      <section className="py-12">
        <div className="bg-white border border-slate-200 rounded-xl p-10 text-center max-w-2xl mx-auto space-y-4">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-slate-100 text-slate-700 mx-auto">
            <Scale className="w-6 h-6" />
          </div>
          <h1 className="font-display text-2xl font-bold text-slate-950">
            Votre comparateur est vide
          </h1>
          <p className="text-sm text-slate-600 leading-relaxed">
            Ajoutez 2 ou 3 projets depuis le catalogue pour les évaluer côte à côte selon votre temps disponible, vos compétences et votre accès au matériel.
          </p>
          <button
            type="button"
            onClick={onGoToCatalog}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors cursor-pointer"
          >
            Parcourir le catalogue
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    );
  }

  const rankedIds = [...shortlisted]
    .sort((a, b) => computeWeightedTotal(b.id) - computeWeightedTotal(a.id))
    .map((p) => p.id);

  return (
    <div className="py-8 sm:py-10 space-y-10 pb-16">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-950">
            Comparateur &amp; matrice de choix
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Réglez l&apos;importance de vos critères personnels puis ajustez vos notes sur 5 pour trancher objectivement entre vos pistes retenues.
          </p>
        </div>
        <button
          type="button"
          onClick={onGoToCatalog}
          className="px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          Modifier la sélection ({shortlisted.length}/3)
        </button>
      </div>

      {/* Personal Constraints Weights */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-lg font-semibold text-slate-950">
            01. Pondération de vos contraintes personnelles
          </h2>
          <span className="text-xs text-slate-500">
            Échelle de priorité : 1 (secondaire) à 5 (critique)
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-2">
          {CRITERIA_LABELS.map((c) => (
            <div key={c.key} className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor={`weight-${c.key}`}
                  className="text-sm font-medium text-slate-900"
                >
                  {c.label}
                </label>
                <span className="font-mono text-sm font-semibold text-blue-700 tabular-nums">
                  {weights[c.key]}/5
                </span>
              </div>
              <input
                id={`weight-${c.key}`}
                type="range"
                min={1}
                max={5}
                value={weights[c.key]}
                onChange={(e) =>
                  onUpdateWeights({
                    ...weights,
                    [c.key]: Number(e.target.value),
                  })
                }
                className="w-full accent-blue-700 cursor-pointer"
              />
              <p className="text-xs text-slate-500 leading-snug">{c.helper}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Side-by-side comparison table */}
      <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[680px]">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/70">
                <th className="p-4 text-xs font-semibold text-slate-500 w-56 align-bottom">
                  Critères &amp; Caractéristiques
                </th>
                {shortlisted.map((project) => {
                  const isTop = rankedIds[0] === project.id && shortlisted.length > 1;
                  const isSelected = selectedProjectId === project.id;
                  return (
                    <th key={project.id} className="p-4 align-top border-l border-slate-200">
                      <div className="flex items-start justify-between gap-2">
                        <div className="space-y-1">
                          <p className="text-xs font-normal text-slate-500">
                            {project.track}
                            {isTop ? ' · Meilleure adéquation' : ''}
                          </p>
                          <p className="font-display text-base font-bold text-slate-950 leading-snug">
                            {project.title}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveFromShortlist(project.id)}
                          aria-label={`Retirer ${project.title} du comparateur`}
                          className="p-1.5 text-slate-400 hover:text-red-600 rounded-md hover:bg-slate-100 transition-colors cursor-pointer shrink-0"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <div className="mt-3">
                        <button
                          type="button"
                          onClick={() => onSelectProject(project)}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                            isSelected
                              ? 'bg-emerald-700 text-white'
                              : 'bg-blue-700 text-white hover:bg-blue-800'
                          }`}
                        >
                          {isSelected ? (
                            <>
                              <Check className="w-3.5 h-3.5" />
                              Projet retenu
                            </>
                          ) : (
                            'Retenir ce projet'
                          )}
                        </button>
                      </div>
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-sm">
              <tr>
                <td className="p-4 font-medium text-slate-700 bg-slate-50/40">
                  Format &amp; Durée estimée
                </td>
                {shortlisted.map((p) => (
                  <td key={p.id} className="p-4 border-l border-slate-200 text-slate-700 tabular-nums">
                    {p.format} · {p.estimatedDays} jours
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-medium text-slate-700 bg-slate-50/40">
                  Pertinence en Algérie
                </td>
                {shortlisted.map((p) => (
                  <td key={p.id} className="p-4 border-l border-slate-200 text-slate-700 leading-relaxed">
                    {p.algeriaRelevance}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-medium text-slate-700 bg-slate-50/40">
                  Matériel requis
                </td>
                {shortlisted.map((p) => (
                  <td key={p.id} className="p-4 border-l border-slate-200 text-slate-600">
                    {p.hardwareSummary}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-medium text-slate-700 bg-slate-50/40">
                  Démonstration prévue
                </td>
                {shortlisted.map((p) => (
                  <td key={p.id} className="p-4 border-l border-slate-200 text-slate-600 leading-relaxed">
                    {p.liveDemoPlan}
                  </td>
                ))}
              </tr>

              {/* Interactive rating rows */}
              {CRITERIA_LABELS.map((c) => (
                <tr key={c.key}>
                  <td className="p-4 font-medium text-slate-900 bg-slate-50/40">
                    {c.label}
                  </td>
                  {shortlisted.map((p) => {
                    const current = getRating(p.id)[c.key];
                    return (
                      <td key={p.id} className="p-4 border-l border-slate-200">
                        <div className="flex items-center gap-1.5">
                          {[1, 2, 3, 4, 5].map((val) => (
                            <button
                              key={val}
                              type="button"
                              onClick={() => onUpdateRating(p.id, c.key, val)}
                              aria-label={`Noter ${c.label} ${val} sur 5 pour ${p.title}`}
                              className={`w-8 h-8 rounded-md text-xs font-mono font-medium transition-colors cursor-pointer tabular-nums ${
                                current === val
                                  ? 'bg-slate-900 text-white'
                                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                              }`}
                            >
                              {val}
                            </button>
                          ))}
                        </div>
                      </td>
                    );
                  })}
                </tr>
              ))}

              {/* Weighted Fit Row */}
              <tr className="bg-slate-50 font-semibold">
                <td className="p-4 text-slate-950">
                  Synthèse pondérée (sur 20)
                </td>
                {shortlisted.map((p) => {
                  const total = computeWeightedTotal(p.id);
                  const isBest = rankedIds[0] === p.id;
                  return (
                    <td
                      key={p.id}
                      className="p-4 border-l border-slate-200 font-mono text-lg tabular-nums"
                    >
                      <span className={isBest ? 'text-blue-700' : 'text-slate-900'}>
                        {total.toFixed(1)} / 20
                      </span>
                    </td>
                  );
                })}
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
