export type ArcInterestOption =
  | 'Big challenge · AI in Health (ECGDetect-AI)'
  | 'Big challenge · AI in Health (Auditory EEG)'
  | 'Big challenge · AI in Agriculture (WeedDetect-AI)'
  | 'Big challenge · AI security'
  | 'Workshop · AI'
  | 'Workshop · Robotics'
  | 'Workshop · Cybersecurity'
  | 'Exhibit a robot, drone or AI prototype';

export type AppLanguage = 'fr' | 'ar' | 'dz' | 'ber' | 'en';

export type ArcTrack =
  | 'AI in Health'
  | 'AI in Agriculture'
  | 'AI security'
  | 'Exhibit Prototype'
  | 'Workshop';

export type ParticipationMode =
  | 'Distanciel (Passage à distance · sans prise en charge)'
  | 'Présentiel · Passage simple (sans prise en charge)'
  | 'Présentiel · Formule prise en charge';

export type SubmissionFormat =
  | 'Big Challenge (Compétition)'
  | 'Exhibit (Prototype / Démo)'
  | 'Workshop (Atelier)';

export type ComplexityLevel = 'Rapide (7–10 j)' | 'Standard (12–15 j)';

export interface ArcProject {
  id: string;
  title: string;
  interestOption: ArcInterestOption;
  track: ArcTrack;
  subDomain: string;
  format: SubmissionFormat;
  complexity: ComplexityLevel;
  estimatedDays: number;
  teamSize: string;
  hardwareRequired: boolean;
  hardwareSummary: string;
  algeriaRelevance: string;
  summary: string;
  problemStatement: string;
  technicalApproach: string;
  stack: string[];
  liveDemoPlan: string;
  deliverables: string[];
  risksAndMitigation: string;
  imageUrl: string;
  recommendedForAlgeria?: boolean;
  isCustom?: boolean;
}

export interface DecisionWeights {
  feasibility: number; // 1-5: Faisabilité avant le 16 déc.
  skillMatch: number; // 1-5: Adéquation avec mes compétences
  demoImpact: number; // 1-5: Impact visuel devant le jury
  resourceAccess: number; // 1-5: Disponibilité matériel & données
}

export interface ProjectRatings {
  feasibility: number;
  skillMatch: number;
  demoImpact: number;
  resourceAccess: number;
}

export interface ChecklistItem {
  id: string;
  label: string;
  category: 'Inscription' | 'Technique' | 'Présentation';
  completed: boolean;
}

export interface MilestoneItem {
  id: string;
  dateLabel: string;
  isoDate: string;
  title: string;
  description: string;
  completed: boolean;
}

export interface DossierDraft {
  projectId: string | null;
  finalTitle: string;
  interestOption: ArcInterestOption;
  track: ArcTrack;
  participationMode: ParticipationMode;
  submissionFormat: SubmissionFormat;
  leadName: string;
  leadEmail: string;
  institution: string;
  teamMembers: string;
  problemStatement: string;
  technicalApproach: string;
  expectedResults: string;
  demoRequirements: string;
}

export type AppView = 'prototype' | 'catalog' | 'compare' | 'dossier' | 'timeline';
