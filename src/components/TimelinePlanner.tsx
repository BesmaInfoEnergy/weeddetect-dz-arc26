import { ArrowUpRight, Check } from 'lucide-react';
import { MilestoneItem } from '../types/project';
import { ARC_EVENT_INFO } from '../data/arcProjects';
import { AppTranslations } from '../i18n/translations';

interface TimelinePlannerProps {
  milestones: MilestoneItem[];
  onToggleMilestone: (id: string) => void;
  t: AppTranslations;
}

export function TimelinePlanner({
  milestones,
  onToggleMilestone,
  t,
}: TimelinePlannerProps) {
  const completedCount = milestones.filter((m) => m.completed).length;

  return (
    <div className="py-8 sm:py-10 space-y-10 pb-16">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <p className="text-xs text-slate-500">{t.timeline.kicker}</p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-950 mt-1">
            {t.timeline.title}
          </h1>
        </div>
        <div className="text-sm text-slate-600 tabular-nums">
          Étapes validées :{' '}
          <span className="font-semibold text-slate-950">
            {completedCount} / {milestones.length}
          </span>
        </div>
      </div>

      {/* Special Card for Non-Hosted / Remote or Pass-Only Registration */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
        <h2 className="font-display text-lg font-semibold text-slate-950">
          {t.timeline.remoteTitle}
        </h2>
        <p className="text-sm text-slate-600 leading-relaxed">{t.timeline.remoteBody}</p>
        <ul className="text-sm text-slate-700 space-y-1.5 list-disc ps-5 pt-1">
          {t.timeline.remoteTips.map((tip, i) => (
            <li key={i}>{tip}</li>
          ))}
        </ul>
      </section>

      {/* Milestones List */}
      <section className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200">
        {milestones.map((ms, idx) => (
          <div
            key={ms.id}
            className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div className="flex items-start gap-4">
              <button
                type="button"
                onClick={() => onToggleMilestone(ms.id)}
                aria-pressed={ms.completed}
                aria-label={`Marquer l'étape ${ms.title} comme ${
                  ms.completed ? 'à faire' : 'terminée'
                }`}
                className={`mt-0.5 w-7 h-7 rounded-md border flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
                  ms.completed
                    ? 'bg-emerald-700 border-emerald-700 text-white'
                    : 'bg-white border-slate-300 text-transparent hover:border-blue-700'
                }`}
              >
                <Check className="w-4 h-4" />
              </button>

              <div className="space-y-1">
                <p className="text-xs font-mono text-slate-500 tabular-nums">
                  Étape 0{idx + 1} <span aria-hidden="true">·</span> {ms.dateLabel}
                </p>
                <h2
                  className={`font-display text-lg font-semibold ${
                    ms.completed ? 'line-through text-slate-400' : 'text-slate-950'
                  }`}
                >
                  {ms.title}
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed max-w-2xl">
                  {ms.description}
                </p>
              </div>
            </div>

            <span
              className={`text-xs font-medium whitespace-nowrap shrink-0 ${
                ms.completed ? 'text-emerald-700' : 'text-slate-500'
              }`}
            >
              {ms.completed ? 'Terminée' : 'À planifier'}
            </span>
          </div>
        ))}
      </section>

      {/* Pitch & Logistics Guide */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
          <h2 className="font-display text-lg font-semibold text-slate-950">
            Structure de présentation en 5 minutes
          </h2>
          <ol className="space-y-3 text-sm text-slate-700">
            <li className="flex gap-3">
              <span className="font-mono text-xs text-slate-500 tabular-nums pt-0.5 shrink-0">
                0:00–0:45
              </span>
              <span>
                <strong>Problème en Algérie :</strong> coût des herbicides importés et gaspillage de l&apos;épandage uniforme.
              </span>
            </li>
            <li className="flex gap-3">
              <span className="font-mono text-xs text-slate-500 tabular-nums pt-0.5 shrink-0">
                0:45–2:00
              </span>
              <span>
                <strong>Architecture choisie :</strong> ExG + YOLO11n/YOLOv8n exporté en ONNX (&lt; 12 Mo) + interface en 5 langues (AR, Darja, Tamazight, FR, EN).
              </span>
            </li>
            <li className="flex gap-3">
              <span className="font-mono text-xs text-slate-500 tabular-nums pt-0.5 shrink-0">
                2:00–3:45
              </span>
              <span>
                <strong>Démonstration en direct :</strong> exécution de best.onnx dans cette application web (photos + % d&apos;herbicide économisé).
              </span>
            </li>
            <li className="flex gap-3">
              <span className="font-mono text-xs text-slate-500 tabular-nums pt-0.5 shrink-0">
                3:45–5:00
              </span>
              <span>
                <strong>Vers la production :</strong> kit rétrofit &lt; 35 000 DZD (ESP32 + électrovannes 12V) pour coopératives algériennes.
              </span>
            </li>
          </ol>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <h2 className="font-display text-lg font-semibold text-slate-950">
              Logistique · {ARC_EVENT_INFO.host}
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Le symposium se tient les <strong>{ARC_EVENT_INFO.dates}</strong> à{' '}
              <strong>{ARC_EVENT_INFO.location}</strong> (avec passage à distance ou passage simple sans prise en charge).
            </p>
            <ul className="text-sm text-slate-700 space-y-1.5 list-disc ps-4">
              <li>Gardez cette application ouverte avec votre modèle best.onnx prêt.</li>
              <li>Vérifiez votre connexion micro/partage d&apos;écran si passage à distance.</li>
              <li>Conservez une copie PDF de vos slides et une vidéo MP4 de secours.</li>
            </ul>
          </div>

          <div className="pt-2">
            <a
              href={ARC_EVENT_INFO.registerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors"
            >
              {t.nav.portalCta}
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
