import { useEffect } from 'react';
import { X, Check, Scale, ArrowRight } from 'lucide-react';
import { ArcProject } from '../types/project';
import { SafeImage } from './SafeImage';

interface ProjectDetailModalProps {
  project: ArcProject | null;
  isSelected: boolean;
  isShortlisted: boolean;
  onClose: () => void;
  onSelectProject: (project: ArcProject) => void;
  onToggleShortlist: (projectId: string) => void;
}

export function ProjectDetailModal({
  project,
  isSelected,
  isShortlisted,
  onClose,
  onSelectProject,
  onToggleShortlist,
}: ProjectDetailModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/50 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
    >
      <div
        className="w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-white border border-slate-200 rounded-xl shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-white border-b border-slate-200">
          <div className="min-w-0">
            <p className="text-xs text-slate-500 truncate">
              {project.interestOption} <span aria-hidden="true">·</span> {project.format}
            </p>
            <h2
              id="project-modal-title"
              className="font-display text-lg sm:text-xl font-bold text-slate-950 truncate"
            >
              {project.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer la fiche projet"
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
            <div className="md:col-span-5 rounded-lg overflow-hidden border border-slate-200">
              <SafeImage
                src={project.imageUrl}
                alt={project.title}
                fallbackTitle={project.track}
                className="w-full h-48 md:h-full object-cover"
              />
            </div>
            <div className="md:col-span-7 flex flex-col justify-between space-y-4">
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                {project.summary}
              </p>

              <dl className="grid grid-cols-2 gap-x-4 gap-y-3 pt-3 border-t border-slate-200 text-sm">
                <div>
                  <dt className="text-xs text-slate-500">Durée estimée</dt>
                  <dd className="font-medium text-slate-900 tabular-nums">
                    {project.estimatedDays} jours
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500">Taille d&apos;équipe</dt>
                  <dd className="font-medium text-slate-900">{project.teamSize}</dd>
                </div>
                <div className="col-span-2">
                  <dt className="text-xs text-slate-500">Prérequis matériel</dt>
                  <dd className="font-medium text-slate-900">{project.hardwareSummary}</dd>
                </div>
              </dl>
            </div>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
            <h3 className="font-display text-sm font-semibold text-slate-950 mb-1">
              Impact &amp; pertinence en Algérie
            </h3>
            <p className="text-sm text-slate-700 leading-relaxed">
              {project.algeriaRelevance}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2 border-t border-slate-200">
            <div>
              <h3 className="font-display text-sm font-semibold text-slate-950 mb-1.5">
                Problématique adressée
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {project.problemStatement}
              </p>
            </div>
            <div>
              <h3 className="font-display text-sm font-semibold text-slate-950 mb-1.5">
                Approche technique
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {project.technicalApproach}
              </p>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200 space-y-4">
            <div>
              <h3 className="font-display text-sm font-semibold text-slate-950 mb-1.5">
                Démonstration prévue devant le jury
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                {project.liveDemoPlan}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-display text-sm font-semibold text-slate-950 mb-2">
                  Livrables concrets
                </h3>
                <ul className="space-y-1.5 text-sm text-slate-600 list-disc pl-4">
                  {project.deliverables.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="font-display text-sm font-semibold text-slate-950 mb-2">
                  Technologies &amp; Pile technique
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {project.stack.join(' · ')}
                </p>
                <h3 className="font-display text-sm font-semibold text-slate-950 mt-4 mb-1">
                  Risques &amp; parades
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {project.risksAndMitigation}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="sticky bottom-0 flex flex-wrap items-center justify-between gap-3 px-6 py-4 bg-slate-50 border-t border-slate-200">
          <button
            type="button"
            onClick={() => onToggleShortlist(project.id)}
            className={`inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              isShortlisted
                ? 'bg-slate-900 text-white border-slate-900'
                : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
            }`}
          >
            <Scale className="w-4 h-4" />
            {isShortlisted ? 'Dans le comparateur' : 'Ajouter au comparateur'}
          </button>

          <button
            type="button"
            onClick={() => {
              onSelectProject(project);
              onClose();
            }}
            className="inline-flex items-center gap-2 px-5 py-2 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {isSelected ? (
              <>
                <Check className="w-4 h-4" />
                Projet actif dans mon dossier
              </>
            ) : (
              <>
                Choisir ce projet et préparer le dossier
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
