import { useEffect, useState } from 'react';
import {
  AppLanguage,
  AppView,
  ArcProject,
  ChecklistItem,
  DecisionWeights,
  DossierDraft,
  MilestoneItem,
  ProjectRatings,
} from './types/project';
import { LANGUAGE_OPTIONS, TRANSLATIONS } from './i18n/translations';
import {
  ARC_EVENT_INFO,
  CURATED_PROJECTS,
  DEFAULT_CHECKLIST,
  DEFAULT_MILESTONES,
  DEFAULT_PROJECT_RATINGS,
} from './data/arcProjects';
import { Header } from './components/Header';
import { WeedDetectPrototype } from './components/WeedDetectPrototype';
import { ProjectCatalog } from './components/ProjectCatalog';
import { ProjectDetailModal } from './components/ProjectDetailModal';
import { ProjectComparator } from './components/ProjectComparator';
import { SubmissionDossier } from './components/SubmissionDossier';
import { TimelinePlanner } from './components/TimelinePlanner';

const STORAGE_KEY = 'arc26_project_studio_v5';

interface PersistedState {
  language: AppLanguage;
  customProjects: ArcProject[];
  selectedProjectId: string | null;
  shortlistIds: string[];
  weights: DecisionWeights;
  ratingsByProject: Record<string, ProjectRatings>;
  draft: DossierDraft;
  checklist: ChecklistItem[];
  milestones: MilestoneItem[];
}

const DEFAULT_PROJECT = CURATED_PROJECTS[0]; // challenge-weeddetect-ai

const INITIAL_DRAFT: DossierDraft = {
  projectId: DEFAULT_PROJECT.id,
  finalTitle: 'WeedDetect-DZ · WEED-002 (Track A, B & Field Assistant)',
  interestOption: DEFAULT_PROJECT.interestOption,
  track: DEFAULT_PROJECT.track,
  participationMode: 'Présentiel · Passage simple (sans prise en charge)',
  submissionFormat: DEFAULT_PROJECT.format,
  leadName: 'BOUCHAREB ELAYECHE',
  leadEmail: 'besmainfoenergy@gmail.com',
  institution: 'BesmaInfoEnergy',
  teamMembers: 'Équipe solo (WeedDetect-DZ · WEED-002)',
  problemStatement: DEFAULT_PROJECT.problemStatement,
  technicalApproach: DEFAULT_PROJECT.technicalApproach,
  expectedResults: DEFAULT_PROJECT.liveDemoPlan,
  demoRequirements: `${DEFAULT_PROJECT.hardwareSummary}. Technologies : MobileNetV3-Small ONNX (< 7 MB), 9 classes RGB 256x256, Assistant multilingue 5 langues.`,
};

const INITIAL_WEIGHTS: DecisionWeights = {
  feasibility: 5,
  skillMatch: 5,
  demoImpact: 5,
  resourceAccess: 5,
};

const DEFAULT_SHORTLIST = [
  'challenge-weeddetect-ai',
  'challenge-ecgdetect-ai',
  'challenge-ai-security',
];

function loadInitialState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<PersistedState>;
      return {
        language: parsed.language || 'fr',
        customProjects: parsed.customProjects || [],
        selectedProjectId: parsed.selectedProjectId ?? DEFAULT_PROJECT.id,
        shortlistIds: parsed.shortlistIds || DEFAULT_SHORTLIST,
        weights: parsed.weights || INITIAL_WEIGHTS,
        ratingsByProject: {
          ...DEFAULT_PROJECT_RATINGS,
          ...(parsed.ratingsByProject || {}),
        },
        draft: parsed.draft || INITIAL_DRAFT,
        checklist: parsed.checklist || DEFAULT_CHECKLIST,
        milestones: parsed.milestones || DEFAULT_MILESTONES,
      };
    }
  } catch {
    // Ignore storage read errors
  }

  return {
    language: 'fr',
    customProjects: [],
    selectedProjectId: DEFAULT_PROJECT.id,
    shortlistIds: DEFAULT_SHORTLIST,
    weights: INITIAL_WEIGHTS,
    ratingsByProject: DEFAULT_PROJECT_RATINGS,
    draft: INITIAL_DRAFT,
    checklist: DEFAULT_CHECKLIST,
    milestones: DEFAULT_MILESTONES,
  };
}

export default function App() {
  const [state, setState] = useState<PersistedState>(() => loadInitialState());
  const [activeView, setActiveView] = useState<AppView>('prototype');
  const [detailProject, setDetailProject] = useState<ArcProject | null>(null);

  const currentLang =
    LANGUAGE_OPTIONS.find((l) => l.id === state.language) || LANGUAGE_OPTIONS[0];
  const t = TRANSLATIONS[state.language];

  useEffect(() => {
    document.documentElement.dir = currentLang.rtl ? 'rtl' : 'ltr';
    document.documentElement.lang =
      state.language === 'dz' ? 'ar-DZ' : state.language === 'ber' ? 'tzm' : state.language;
  }, [currentLang.rtl, state.language]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  const allProjects = [...state.customProjects, ...CURATED_PROJECTS];
  const selectedProject =
    allProjects.find((p) => p.id === state.selectedProjectId) || null;

  const handleSelectProject = (project: ArcProject) => {
    setState((prev) => ({
      ...prev,
      selectedProjectId: project.id,
      draft: {
        ...prev.draft,
        projectId: project.id,
        finalTitle: project.title,
        interestOption: project.interestOption,
        track: project.track,
        submissionFormat: project.format,
        problemStatement: project.problemStatement,
        technicalApproach: project.technicalApproach,
        expectedResults: project.liveDemoPlan,
        demoRequirements: `${project.hardwareSummary}. Technologies : ${project.stack.join(', ')}.`,
      },
    }));
    setActiveView('dossier');
  };

  const handleToggleShortlist = (projectId: string) => {
    setState((prev) => {
      const exists = prev.shortlistIds.includes(projectId);
      if (exists) {
        return {
          ...prev,
          shortlistIds: prev.shortlistIds.filter((id) => id !== projectId),
        };
      }
      const nextIds =
        prev.shortlistIds.length >= 3
          ? [...prev.shortlistIds.slice(1), projectId]
          : [...prev.shortlistIds, projectId];
      return {
        ...prev,
        shortlistIds: nextIds,
      };
    });
  };

  const handleAddCustomProject = (project: ArcProject) => {
    setState((prev) => ({
      ...prev,
      customProjects: [project, ...prev.customProjects],
      ratingsByProject: {
        ...prev.ratingsByProject,
        [project.id]: {
          feasibility: 4,
          skillMatch: 5,
          demoImpact: 4,
          resourceAccess: 4,
        },
      },
    }));
  };

  const handleUpdateRating = (
    projectId: string,
    field: keyof ProjectRatings,
    value: number,
  ) => {
    setState((prev) => ({
      ...prev,
      ratingsByProject: {
        ...prev.ratingsByProject,
        [projectId]: {
          ...(prev.ratingsByProject[projectId] || {
            feasibility: 4,
            skillMatch: 4,
            demoImpact: 4,
            resourceAccess: 4,
          }),
          [field]: value,
        },
      },
    }));
  };

  const handleToggleChecklist = (id: string) => {
    setState((prev) => ({
      ...prev,
      checklist: prev.checklist.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item,
      ),
    }));
  };

  const handleAddChecklistItem = (
    label: string,
    category: ChecklistItem['category'],
  ) => {
    setState((prev) => ({
      ...prev,
      checklist: [
        ...prev.checklist,
        {
          id: `chk-${Date.now()}`,
          label,
          category,
          completed: false,
        },
      ],
    }));
  };

  const handleDeleteChecklistItem = (id: string) => {
    setState((prev) => ({
      ...prev,
      checklist: prev.checklist.filter((item) => item.id !== id),
    }));
  };

  const handleToggleMilestone = (id: string) => {
    setState((prev) => ({
      ...prev,
      milestones: prev.milestones.map((m) =>
        m.id === id ? { ...m, completed: !m.completed } : m,
      ),
    }));
  };

  return (
    <div
      dir={currentLang.rtl ? 'rtl' : 'ltr'}
      lang={
        state.language === 'dz' ? 'ar-DZ' : state.language === 'ber' ? 'tzm' : state.language
      }
      className="min-h-screen flex flex-col bg-slate-50 text-slate-900"
    >
      <Header
        activeView={activeView}
        onNavigate={setActiveView}
        shortlistCount={state.shortlistIds.length}
        t={t}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8">
        {/* Workspace Language & Participation Status Toolbar */}
        <div className="pt-5 flex flex-col lg:flex-row lg:items-center justify-between gap-3 border-b border-slate-200/80 pb-4">
          <p className="text-xs font-medium text-slate-600">
            {t.toolbar.participationBadge}
          </p>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-slate-500">{t.toolbar.languageLabel}</span>
            <div
              role="group"
              aria-label="Sélecteur de langue"
              className="flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-lg"
            >
              {LANGUAGE_OPTIONS.map((langOpt) => {
                const isActive = state.language === langOpt.id;
                return (
                  <button
                    key={langOpt.id}
                    type="button"
                    onClick={() =>
                      setState((prev) => ({ ...prev, language: langOpt.id }))
                    }
                    className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-white text-slate-950 shadow-xs'
                        : 'text-slate-600 hover:text-slate-950'
                    }`}
                  >
                    {langOpt.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {activeView === 'prototype' && (
          <WeedDetectPrototype
            onGoToDossier={() => setActiveView('dossier')}
            t={t}
            language={state.language}
          />
        )}

        {activeView === 'catalog' && (
          <ProjectCatalog
            projects={allProjects}
            selectedProjectId={state.selectedProjectId}
            shortlistIds={state.shortlistIds}
            onSelectProject={handleSelectProject}
            onToggleShortlist={handleToggleShortlist}
            onOpenDetail={setDetailProject}
            onAddCustomProject={handleAddCustomProject}
            onGoToCompare={() => setActiveView('compare')}
          />
        )}

        {activeView === 'compare' && (
          <ProjectComparator
            allProjects={allProjects}
            shortlistIds={state.shortlistIds}
            selectedProjectId={state.selectedProjectId}
            weights={state.weights}
            ratingsByProject={state.ratingsByProject}
            onUpdateWeights={(weights) => setState((prev) => ({ ...prev, weights }))}
            onUpdateRating={handleUpdateRating}
            onRemoveFromShortlist={handleToggleShortlist}
            onSelectProject={handleSelectProject}
            onGoToCatalog={() => setActiveView('catalog')}
          />
        )}

        {activeView === 'dossier' && (
          <SubmissionDossier
            selectedProject={selectedProject}
            draft={state.draft}
            checklist={state.checklist}
            onUpdateDraft={(draft) => setState((prev) => ({ ...prev, draft }))}
            onToggleChecklist={handleToggleChecklist}
            onAddChecklistItem={handleAddChecklistItem}
            onDeleteChecklistItem={handleDeleteChecklistItem}
            onGoToCatalog={() => setActiveView('catalog')}
            t={t}
          />
        )}

        {activeView === 'timeline' && (
          <TimelinePlanner
            milestones={state.milestones}
            onToggleMilestone={handleToggleMilestone}
            t={t}
          />
        )}
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>{t.footer.note}</p>
          <div className="flex items-center gap-6">
            <a
              href={ARC_EVENT_INFO.portalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-900 transition-colors"
            >
              {t.footer.officialSite}
            </a>
            <a
              href={ARC_EVENT_INFO.registerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-900 transition-colors"
            >
              {t.footer.registerLink}
            </a>
          </div>
        </div>
      </footer>

      <ProjectDetailModal
        project={detailProject}
        isSelected={
          Boolean(detailProject) && state.selectedProjectId === detailProject?.id
        }
        isShortlisted={
          Boolean(detailProject) && state.shortlistIds.includes(detailProject?.id || '')
        }
        onClose={() => setDetailProject(null)}
        onSelectProject={handleSelectProject}
        onToggleShortlist={handleToggleShortlist}
      />
    </div>
  );
}
