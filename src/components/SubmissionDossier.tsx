import { useMemo, useState } from 'react';
import {
  Copy,
  Check,
  Download,
  ArrowUpRight,
  Plus,
  Trash2,
  ArrowRight,
  FileText,
} from 'lucide-react';
import {
  ArcInterestOption,
  ArcProject,
  ChecklistItem,
  DossierDraft,
  ParticipationMode,
  SubmissionFormat,
} from '../types/project';
import { ARC_EVENT_INFO, OFFICIAL_INTEREST_OPTIONS } from '../data/arcProjects';

import { AppTranslations } from '../i18n/translations';

interface SubmissionDossierProps {
  selectedProject: ArcProject | null;
  draft: DossierDraft;
  checklist: ChecklistItem[];
  onUpdateDraft: (draft: DossierDraft) => void;
  onToggleChecklist: (id: string) => void;
  onAddChecklistItem: (label: string, category: ChecklistItem['category']) => void;
  onDeleteChecklistItem: (id: string) => void;
  onGoToCatalog: () => void;
  t: AppTranslations;
}

export function SubmissionDossier({
  selectedProject,
  draft,
  checklist,
  onUpdateDraft,
  onToggleChecklist,
  onAddChecklistItem,
  onDeleteChecklistItem,
  onGoToCatalog,
  t,
}: SubmissionDossierProps) {
  const [copiedAbstract, setCopiedAbstract] = useState(false);
  const [copiedMessage, setCopiedMessage] = useState(false);
  const [newTaskLabel, setNewTaskLabel] = useState('');
  const [newTaskCategory, setNewTaskCategory] =
    useState<ChecklistItem['category']>('Technique');

  const organizerMessage = useMemo(() => {
    return `Bonjour l'équipe organisatrice d'ARC'26,\nJe participe en formule sans prise en charge (${draft.participationMode}) dans le cadre de "${draft.interestOption}" avec le projet "${draft.finalTitle || 'WeedDetect-AI'}" (interface multilingue Arabe, Darja, Tamazight, Français et Anglais pour les agriculteurs algériens). Je déposerai l'abstract complet via le portail participant dès validation de mon compte.`;
  }, [draft.participationMode, draft.interestOption, draft.finalTitle]);

  const formattedAbstract = useMemo(() => {
    const parts = [
      draft.problemStatement.trim(),
      draft.technicalApproach.trim(),
      draft.expectedResults.trim(),
    ].filter(Boolean);
    return parts.join('\n\n');
  }, [draft.problemStatement, draft.technicalApproach, draft.expectedResults]);

  const wordCount = useMemo(() => {
    if (!formattedAbstract) return 0;
    return formattedAbstract.split(/\s+/).filter(Boolean).length;
  }, [formattedAbstract]);

  const completedTasks = checklist.filter((c) => c.completed).length;

  const handleCopyAbstract = async () => {
    if (!formattedAbstract) return;
    try {
      await navigator.clipboard.writeText(formattedAbstract);
      setCopiedAbstract(true);
      setTimeout(() => setCopiedAbstract(false), 2000);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  const handleCopyOrganizerMessage = async () => {
    try {
      await navigator.clipboard.writeText(organizerMessage);
      setCopiedMessage(true);
      setTimeout(() => setCopiedMessage(false), 2000);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  const handleDownloadDossier = () => {
    const markdown = [
      `# Dossier de participation — ${ARC_EVENT_INFO.name} (${ARC_EVENT_INFO.host})`,
      ``,
      `- **Option "I'm interested in" :** ${draft.interestOption}`,
      `- **Porteur / Équipe :** ${draft.leadName || 'À compléter'} (${draft.leadEmail || 'Email à compléter'})`,
      `- **Établissement / Organisation :** ${draft.institution || 'À compléter'}`,
      `- **Membres :** ${draft.teamMembers || 'Participation individuelle'}`,
      `- **Mode :** ${draft.participationMode}`,
      `- **Format :** ${draft.submissionFormat}`,
      ``,
      `## Titre du projet`,
      draft.finalTitle || 'À définir',
      ``,
      `## Résumé technique (Abstract — ${wordCount} mots)`,
      formattedAbstract || 'À rédiger',
      ``,
      `## Besoins techniques & scénario de démonstration`,
      draft.demoRequirements || 'À préciser',
      ``,
      `## Checklist de préparation (${completedTasks}/${checklist.length})`,
      ...checklist.map((item) => `- [${item.completed ? 'x' : ' '}] (${item.category}) ${item.label}`),
      ``,
      `Portail d'inscription officiel : ${ARC_EVENT_INFO.registerUrl}`,
    ].join('\n');

    const blob = new Blob([markdown], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `dossier-arc26-${(draft.finalTitle || 'projet')
      .toLowerCase()
      .replace(/[^a-z0-9]+/gi, '-')
      .slice(0, 40)}.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskLabel.trim()) return;
    onAddChecklistItem(newTaskLabel.trim(), newTaskCategory);
    setNewTaskLabel('');
  };

  if (!selectedProject && !draft.finalTitle) {
    return (
      <section className="py-12">
        <div className="bg-white border border-slate-200 rounded-xl p-10 text-center max-w-2xl mx-auto space-y-4">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-slate-100 text-slate-700 mx-auto">
            <FileText className="w-6 h-6" />
          </div>
          <h1 className="font-display text-2xl font-bold text-slate-950">
            Aucun projet encore sélectionné
          </h1>
          <p className="text-sm text-slate-600 leading-relaxed">
            Choisissez d&apos;abord l&apos;un des thèmes officiels ARC&apos;26 (par exemple WeedDetect-AI ou ECGDetect-AI) dans le catalogue pour pré-remplir votre dossier d&apos;inscription.
          </p>
          <button
            type="button"
            onClick={onGoToCatalog}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors cursor-pointer"
          >
            Choisir un projet dans le catalogue
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    );
  }

  return (
    <div className="py-8 sm:py-10 space-y-8 pb-16">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <p className="text-xs text-slate-500">{t.dossier.kicker}</p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-950 mt-1">
            {t.dossier.title}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handleDownloadDossier}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Download className="w-4 h-4" />
            {t.dossier.exportBtn}
          </button>
          <a
            href={ARC_EVENT_INFO.registerUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            {t.dossier.portalBtn}
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left column: Structured Form */}
        <div className="lg:col-span-7 space-y-6">
          <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h2 className="font-display text-lg font-semibold text-slate-950">
                {t.dossier.section1Title}
              </h2>
              <button
                type="button"
                onClick={onGoToCatalog}
                className="text-xs font-medium text-blue-700 hover:underline cursor-pointer"
              >
                Changer de projet
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label
                  htmlFor="dossier-interest"
                  className="block text-xs font-medium text-slate-700 mb-1"
                >
                  Option officielle « I&apos;m interested in » (formulaire ARC&apos;26)
                </label>
                <select
                  id="dossier-interest"
                  value={draft.interestOption}
                  onChange={(e) =>
                    onUpdateDraft({
                      ...draft,
                      interestOption: e.target.value as ArcInterestOption,
                    })
                  }
                  className="w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-blue-700"
                >
                  {OFFICIAL_INTEREST_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="dossier-title"
                  className="block text-xs font-medium text-slate-700 mb-1"
                >
                  Titre final du projet
                </label>
                <input
                  id="dossier-title"
                  type="text"
                  value={draft.finalTitle}
                  onChange={(e) =>
                    onUpdateDraft({ ...draft, finalTitle: e.target.value })
                  }
                  className="w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-blue-700"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="dossier-mode"
                    className="block text-xs font-medium text-slate-700 mb-1"
                  >
                    Mode de participation
                  </label>
                  <select
                    id="dossier-mode"
                    value={draft.participationMode}
                    onChange={(e) =>
                      onUpdateDraft({
                        ...draft,
                        participationMode: e.target.value as ParticipationMode,
                      })
                    }
                    className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-blue-700"
                  >
                    <option value="Distanciel (Passage à distance · sans prise en charge)">
                      Distanciel (Passage à distance · sans prise en charge)
                    </option>
                    <option value="Présentiel · Passage simple (sans prise en charge)">
                      Présentiel · Passage simple (sans prise en charge)
                    </option>
                    <option value="Présentiel · Formule prise en charge">
                      Présentiel · Formule prise en charge
                    </option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="dossier-format"
                    className="block text-xs font-medium text-slate-700 mb-1"
                  >
                    Format de soumission
                  </label>
                  <select
                    id="dossier-format"
                    value={draft.submissionFormat}
                    onChange={(e) =>
                      onUpdateDraft({
                        ...draft,
                        submissionFormat: e.target.value as SubmissionFormat,
                      })
                    }
                    className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-blue-700"
                  >
                    <option value="Big Challenge (Compétition)">
                      Big Challenge (Compétition)
                    </option>
                    <option value="Exhibit (Prototype / Démo)">
                      Exhibit (Prototype / Démo)
                    </option>
                    <option value="Workshop (Atelier)">
                      Workshop (Atelier)
                    </option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="dossier-lead"
                    className="block text-xs font-medium text-slate-700 mb-1"
                  >
                    Nom &amp; Prénom (porteur)
                  </label>
                  <input
                    id="dossier-lead"
                    type="text"
                    value={draft.leadName}
                    onChange={(e) =>
                      onUpdateDraft({ ...draft, leadName: e.target.value })
                    }
                    placeholder="Votre nom complet"
                    className="w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-blue-700"
                  />
                </div>
                <div>
                  <label
                    htmlFor="dossier-email"
                    className="block text-xs font-medium text-slate-700 mb-1"
                  >
                    Email de contact
                  </label>
                  <input
                    id="dossier-email"
                    type="email"
                    value={draft.leadEmail}
                    onChange={(e) =>
                      onUpdateDraft({ ...draft, leadEmail: e.target.value })
                    }
                    placeholder="nom@exemple.com"
                    className="w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-blue-700"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="dossier-inst"
                    className="block text-xs font-medium text-slate-700 mb-1"
                  >
                    Université / École / Entreprise
                  </label>
                  <input
                    id="dossier-inst"
                    type="text"
                    value={draft.institution}
                    onChange={(e) =>
                      onUpdateDraft({ ...draft, institution: e.target.value })
                    }
                    placeholder="Ex. NIT, USTHB, ESI, Indépendant..."
                    className="w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-blue-700"
                  />
                </div>
                <div>
                  <label
                    htmlFor="dossier-team"
                    className="block text-xs font-medium text-slate-700 mb-1"
                  >
                    Coéquipiers (optionnel)
                  </label>
                  <input
                    id="dossier-team"
                    type="text"
                    value={draft.teamMembers}
                    onChange={(e) =>
                      onUpdateDraft({ ...draft, teamMembers: e.target.value })
                    }
                    placeholder="Noms des autres membres"
                    className="w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-blue-700"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Abstract Structure Editor */}
          <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <h2 className="font-display text-lg font-semibold text-slate-950 border-b border-slate-100 pb-3">
              {t.dossier.section2Title}
            </h2>

            <div>
              <label
                htmlFor="abs-problem"
                className="block text-xs font-medium text-slate-700 mb-1"
              >
                1. Contexte en Algérie &amp; problématique
              </label>
              <textarea
                id="abs-problem"
                rows={3}
                value={draft.problemStatement}
                onChange={(e) =>
                  onUpdateDraft({ ...draft, problemStatement: e.target.value })
                }
                className="w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-blue-700 leading-relaxed"
              />
            </div>

            <div>
              <label
                htmlFor="abs-approach"
                className="block text-xs font-medium text-slate-700 mb-1"
              >
                2. Méthodologie &amp; architecture technique
              </label>
              <textarea
                id="abs-approach"
                rows={3}
                value={draft.technicalApproach}
                onChange={(e) =>
                  onUpdateDraft({ ...draft, technicalApproach: e.target.value })
                }
                className="w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-blue-700 leading-relaxed"
              />
            </div>

            <div>
              <label
                htmlFor="abs-results"
                className="block text-xs font-medium text-slate-700 mb-1"
              >
                3. Résultats visés &amp; démonstration
              </label>
              <textarea
                id="abs-results"
                rows={3}
                value={draft.expectedResults}
                onChange={(e) =>
                  onUpdateDraft({ ...draft, expectedResults: e.target.value })
                }
                className="w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-blue-700 leading-relaxed"
              />
            </div>

            <div>
              <label
                htmlFor="abs-demo"
                className="block text-xs font-medium text-slate-700 mb-1"
              >
                Matériel &amp; besoins logistiques sur stand
              </label>
              <input
                id="abs-demo"
                type="text"
                value={draft.demoRequirements}
                onChange={(e) =>
                  onUpdateDraft({ ...draft, demoRequirements: e.target.value })
                }
                className="w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-blue-700"
              />
            </div>
          </section>
        </div>

        {/* Right column: Step 4 Message + Abstract Preview + Checklist */}
        <div className="lg:col-span-5 space-y-6">
          {/* Step 4 Register Helper Card */}
          <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h2 className="font-display text-base font-semibold text-slate-950">
                  {t.dossier.step4Title}
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  {t.dossier.step4Sub}
                </p>
              </div>
              <button
                type="button"
                onClick={handleCopyOrganizerMessage}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copiedMessage ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-700" />
                    {t.dossier.copiedBtn}
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    {t.dossier.copyBtn}
                  </>
                )}
              </button>
            </div>
            <div className="bg-slate-50 border border-slate-200 rounded-lg p-3.5 text-xs text-slate-700 leading-relaxed whitespace-pre-line">
              {organizerMessage}
            </div>
          </section>

          {/* Abstract Ready-to-Paste Card */}
          <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h2 className="font-display text-base font-semibold text-slate-950">
                  {t.dossier.abstractTitle}
                </h2>
                <p className="text-xs text-slate-500 tabular-nums mt-0.5">
                  {wordCount} mots
                </p>
              </div>
              <button
                type="button"
                onClick={handleCopyAbstract}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copiedAbstract ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-700" />
                    {t.dossier.copiedBtn}
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    {t.dossier.copyBtn}
                  </>
                )}
              </button>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 text-sm text-slate-700 leading-relaxed whitespace-pre-line">
              {formattedAbstract ||
                'Complétez les champs de rédaction à gauche pour générer votre résumé prêt à coller sur votre portail participant.'}
            </div>
          </section>

          {/* Checklist */}
          <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-base font-semibold text-slate-950">
                {t.dossier.checklistTitle}
              </h2>
              <span className="font-mono text-xs font-medium text-slate-600 tabular-nums">
                {completedTasks} / {checklist.length} validées
              </span>
            </div>

            <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-blue-700 transition-all duration-200"
                style={{
                  width: `${
                    checklist.length > 0
                      ? Math.round((completedTasks / checklist.length) * 100)
                      : 0
                  }%`,
                }}
              />
            </div>

            <ul className="divide-y divide-slate-100">
              {checklist.map((item) => (
                <li
                  key={item.id}
                  className="py-3 flex items-start justify-between gap-3"
                >
                  <label className="flex items-start gap-3 cursor-pointer flex-1">
                    <input
                      type="checkbox"
                      checked={item.completed}
                      onChange={() => onToggleChecklist(item.id)}
                      className="mt-0.5 w-4 h-4 accent-blue-700 rounded cursor-pointer shrink-0"
                    />
                    <span className="space-y-0.5">
                      <span
                        className={`block text-sm leading-snug ${
                          item.completed
                            ? 'line-through text-slate-400'
                            : 'text-slate-800'
                        }`}
                      >
                        {item.label}
                      </span>
                      <span className="block text-xs text-slate-400">
                        {item.category}
                      </span>
                    </span>
                  </label>
                  <button
                    type="button"
                    onClick={() => onDeleteChecklistItem(item.id)}
                    aria-label="Supprimer cette étape"
                    className="p-1 text-slate-400 hover:text-red-600 rounded transition-colors cursor-pointer shrink-0"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </li>
              ))}
            </ul>

            <form onSubmit={handleAddTask} className="pt-2 flex items-center gap-2">
              <input
                type="text"
                value={newTaskLabel}
                onChange={(e) => setNewTaskLabel(e.target.value)}
                placeholder="Ajouter une tâche..."
                aria-label="Nouvelle tâche de préparation"
                className="flex-1 min-w-0 px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:bg-white focus:border-blue-700"
              />
              <select
                value={newTaskCategory}
                onChange={(e) =>
                  setNewTaskCategory(e.target.value as ChecklistItem['category'])
                }
                aria-label="Catégorie de la tâche"
                className="px-2.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-700"
              >
                <option value="Inscription">Inscription</option>
                <option value="Technique">Technique</option>
                <option value="Présentation">Présentation</option>
              </select>
              <button
                type="submit"
                aria-label="Ajouter la tâche"
                className="inline-flex items-center justify-center w-9 h-9 bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-colors shrink-0 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
              </button>
            </form>
          </section>
        </div>
      </div>
    </div>
  );
}
