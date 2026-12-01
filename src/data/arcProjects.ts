import {
  ArcInterestOption,
  ArcProject,
  ArcTrack,
  ChecklistItem,
  MilestoneItem,
  ProjectRatings,
} from '../types/project';

export const ARC_EVENT_INFO = {
  name: "ARC'26",
  fullTitle: "Symposium & Compétition en IA, Robotique et Cybersécurité",
  host: "Numidia Institute of Technology (NIT)",
  location: "Rahmania, Alger",
  dates: "16–17 décembre 2026",
  startDateIso: "2026-12-16",
  registerUrl: "https://arc.nit-edu.net/register",
  portalUrl: "https://arc.nit-edu.net",
};

export const OFFICIAL_INTEREST_OPTIONS: ArcInterestOption[] = [
  'Big challenge · AI in Health (ECGDetect-AI)',
  'Big challenge · AI in Health (Auditory EEG)',
  'Big challenge · AI in Agriculture (WeedDetect-AI)',
  'Big challenge · AI security',
  'Exhibit a robot, drone or AI prototype',
  'Workshop · AI',
  'Workshop · Robotics',
  'Workshop · Cybersecurity',
];

export const TRACK_IMAGES: Record<ArcTrack, string> = {
  'AI in Health': '/src/assets/images/track_ai_systems_1796023756871.jpg',
  'AI in Agriculture': '/src/assets/images/track_ai_systems_1796023756871.jpg',
  'AI security': '/src/assets/images/track_cybersecurity_network_1796023758245.jpg',
  'Exhibit Prototype': '/src/assets/images/track_robotics_hardware_1796023757402.jpg',
  'Workshop': '/src/assets/images/hero_arc_showcase_1796023756857.jpg',
};

export const HERO_IMAGE = '/src/assets/images/hero_arc_showcase_1796023756857.jpg';

export const CURATED_PROJECTS: ArcProject[] = [
  {
    id: 'challenge-weeddetect-ai',
    title: 'WeedDetect-AI : Détection de mauvaises herbes par vision embarquée',
    interestOption: 'Big challenge · AI in Agriculture (WeedDetect-AI)',
    track: 'AI in Agriculture',
    subDomain: 'Vision par ordinateur · Agriculture de précision',
    format: 'Big Challenge (Compétition)',
    complexity: 'Rapide (7–10 j)',
    estimatedDays: 9,
    teamSize: '1 à 2 personnes',
    hardwareRequired: false,
    hardwareSummary: 'PC portable uniquement (caméra USB ou jeu de photos terrain)',
    recommendedForAlgeria: true,
    algeriaRelevance:
      'Priorité stratégique en Algérie (céréaliculture, Mitidja, Hauts Plateaux, périmètres sahariens) : réduit de 30 à 50 % le volume d’herbicides importés tout en augmentant le rendement agricole.',
    summary:
      'Modèle de détection en temps réel distinguant cultures et adventices sur images de champ ou flux vidéo pour guider un pulvérisateur ciblé ou un robot agricole.',
    problemStatement:
      'L’épandage uniforme d’herbicides coûte cher aux exploitants algériens, pollue les nappes phréatiques et nuit au rendement des parcelles céréalières et maraîchères.',
    technicalApproach:
      'Fine-tuning de YOLOv8n / YOLO11n sur des jeux publics (DeepWeeds, CropAndWeed) exporté en ONNX pour inférence rapide sur CPU (> 25 FPS) avec calcul automatique de la surface infestée et carte de traitement.',
    stack: ['Python', 'YOLOv8n', 'ONNX Runtime', 'OpenCV', 'FastAPI / React'],
    liveDemoPlan:
      'Analyse en direct de séquences vidéo de parcelles ou de photos prises au smartphone devant le jury : encadrement des adventices, calcul du taux d’infestation et économie d’herbicide estimée.',
    deliverables: [
      'Modèle ONNX léger (< 12 Mo) prêt à embarquer sur drone ou tracteur',
      'Interface web de diagnostic parcellaire hors ligne',
      'Benchmark mAP@50 et latence d’inférence mesurée',
    ],
    risksAndMitigation:
      'Risque : variation d’éclairage entre prises de vues. Mitigation : augmentation photométrique lors de l’entraînement et jeu de test diversifié préchargé en local.',
    imageUrl: TRACK_IMAGES['AI in Agriculture'],
  },
  {
    id: 'challenge-ecgdetect-ai',
    title: 'ECGDetect-AI : Pré-triage automatique des arythmies cardiaques sur ECG',
    interestOption: 'Big challenge · AI in Health (ECGDetect-AI)',
    track: 'AI in Health',
    subDomain: 'Signaux biomédicaux 1D · Santé numérique',
    format: 'Big Challenge (Compétition)',
    complexity: 'Rapide (7–10 j)',
    estimatedDays: 8,
    teamSize: '1 à 2 personnes',
    hardwareRequired: false,
    hardwareSummary: 'PC portable uniquement (datasets cliniques PTB-XL / MIT-BIH)',
    recommendedForAlgeria: true,
    algeriaRelevance:
      'Très fort impact en Algérie : les maladies cardiovasculaires sont la 1re cause de mortalité et les zones des Hauts Plateaux / Grand Sud manquent de cardiologues pour interpréter rapidement les ECG.',
    summary:
      'Classifieur léger de signaux ECG (1D-CNN / ResNet) détectant arythmies, fibrillation auriculaire et anomalies ST avec explication visuelle des segments suspects.',
    problemStatement:
      'Dans les polycliniques et services d’urgences éloignés des CHU, la lecture immédiate des tracés ECG est retardée faute de spécialiste disponible sur place.',
    technicalApproach:
      'Filtrage passe-bande du signal ECG, entraînement d’un réseau 1D-CNN compact sur PTB-XL / MIT-BIH (PyTorch), calibration des seuils d’alerte et génération d’une carte d’attention (Grad-CAM 1D) montrant les battements anormaux au médecin.',
    stack: ['Python', 'PyTorch', 'WFDB / SciPy', 'Grad-CAM 1D', 'React'],
    liveDemoPlan:
      'Chargement en direct d’enregistrements ECG réels (sain vs fibrillation vs extrasystole) : affichage du tracé, diagnostic probabiliste en < 200 ms et surlignage des pics QRS critiques.',
    deliverables: [
      'Modèle 1D-CNN entraîné et reproductible',
      'Tableau de bord médecin avec tracé interactif et score de confiance',
      'Rapport complet Sensibilité / Spécificité / F1-score par classe',
    ],
    risksAndMitigation:
      'Risque : déséquilibre entre classes pathologiques. Mitigation : perte pondérée (Focal Loss) et validation croisée stricte par patient (sans fuite de données).',
    imageUrl: TRACK_IMAGES['AI in Health'],
  },
  {
    id: 'challenge-ai-security',
    title: 'AI Security : Bouclier contre attaques adversariales et injections IA',
    interestOption: 'Big challenge · AI security',
    track: 'AI security',
    subDomain: 'Sécurité des modèles IA & Systèmes critiques',
    format: 'Big Challenge (Compétition)',
    complexity: 'Rapide (7–10 j)',
    estimatedDays: 10,
    teamSize: '1 à 2 personnes',
    hardwareRequired: false,
    hardwareSummary: 'PC portable uniquement (environnement Docker / FastAPI local)',
    recommendedForAlgeria: true,
    algeriaRelevance:
      'Répond directement aux enjeux de souveraineté numérique et de cybersécurité des institutions et entreprises algériennes qui adoptent l’IA dans la banque, les télécoms et l’énergie.',
    summary:
      'Passerelle de défense analysant en temps réel les entrées soumises à un modèle IA (images adversariales ou prompts malveillants) pour bloquer manipulation et fuite de données.',
    problemStatement:
      'Les systèmes d’IA déployés sans défense dédiée sont vulnérables aux perturbations adversariales (qui trompent la vision par ordinateur) et aux injections de prompts.',
    technicalApproach:
      'Module double couche : détection de perturbations haute fréquence / auto-encodeur de débruitage pour modèles de vision, combiné à un filtre d’anomalies et masquage PII pour pipelines textuels.',
    stack: ['Python', 'PyTorch', 'FastAPI', 'ART / Foolbox', 'React'],
    liveDemoPlan:
      'Démonstration attaque vs défense en direct devant le jury : un modèle standard est trompé par une image ou requête piégée, puis la passerelle AI Security détecte et neutralise l’attaque en < 30 ms.',
    deliverables: [
      'Banc de test attaque/défense reproductible',
      'Proxy API prêt à intégrer devant un modèle existant',
      'Taux de détection et surcoût de latence mesurés',
    ],
    risksAndMitigation:
      'Risque : trop de faux positifs sur des entrées normales. Mitigation : calibration ROC sur jeu sain + attaque et journalisation explicite des règles déclenchées.',
    imageUrl: TRACK_IMAGES['AI security'],
  },
  {
    id: 'challenge-auditory-eeg',
    title: 'Auditory EEG : Décodage de l’attention auditive sur signaux cérébraux',
    interestOption: 'Big challenge · AI in Health (Auditory EEG)',
    track: 'AI in Health',
    subDomain: 'Neurosciences computationnelles · BCI',
    format: 'Big Challenge (Compétition)',
    complexity: 'Standard (12–15 j)',
    estimatedDays: 14,
    teamSize: '2 personnes',
    hardwareRequired: false,
    hardwareSummary: 'PC portable (datasets EEG publics KU / DTU Auditory Attention)',
    algeriaRelevance:
      'Piste de recherche avancée utile pour les prothèses auditives intelligentes et la rééducation neurologique, mais plus exigeante en temps et pré-traitement que ECGDetect-AI.',
    summary:
      'Architecture spatio-temporelle (EEGNet / Transformer léger) identifiant le locuteur écouté par un patient à partir de ses ondes EEG multi-canaux.',
    problemStatement:
      'Les appareils auditifs classiques amplifient tous les bruits ambiants indistinctement ; décoder l’attention cérébrale permettrait d’isoler uniquement la voix ciblée.',
    technicalApproach:
      'Extraction des enveloppes audio et corrélation canonique / EEGNet avec MNE-Python sur fenêtres glissantes de 2 à 5 secondes.',
    stack: ['Python', 'MNE-Python', 'PyTorch (EEGNet)', 'NumPy / SciPy'],
    liveDemoPlan:
      'Rejeu d’un essai EEG multi-canaux avec deux pistes audio concurrentes et prédiction en temps réel de la source suivie par le sujet.',
    deliverables: [
      'Pipeline de pré-traitement EEG automatisé',
      'Comparaison CSP/LDA vs EEGNet',
      'Abstract scientifique structuré',
    ],
    risksAndMitigation:
      'Risque : faible rapport signal/bruit et fort sur-apprentissage inter-sujets. Mitigation : évaluation stricte Leave-One-Subject-Out et fenêtres calibrées.',
    imageUrl: TRACK_IMAGES['AI in Health'],
  },
  {
    id: 'exhibit-solar-ai-prototype',
    title: 'Prototype IA Énergie : Prévision solaire et suivi intelligent (Algérie)',
    interestOption: 'Exhibit a robot, drone or AI prototype',
    track: 'Exhibit Prototype',
    subDomain: 'IA Énergétique & Prototype embarqué',
    format: 'Exhibit (Prototype / Démo)',
    complexity: 'Standard (12–15 j)',
    estimatedDays: 11,
    teamSize: '1 à 2 personnes',
    hardwareRequired: false,
    hardwareSummary: 'PC portable (optionnel : ESP32 + mini panneau solaire + capteur INA219)',
    recommendedForAlgeria: true,
    algeriaRelevance:
      'En parfaite adéquation avec le programme national algérien des énergies renouvelables (solaire photovoltaïque) : combine prédiction IA d’irradiance et détection de baisse de rendement.',
    summary:
      'Démonstrateur couplant prédiction IA de production PV à court terme et détection automatique d’encrassement ou de défaillance d’onduleur.',
    problemStatement:
      'Les centrales et installations solaires en milieu poussiéreux subissent des pertes silencieuses liées à l’encrassement et aux dérives thermiques.',
    technicalApproach:
      'Modèle LightGBM / LSTM entraîné sur données météo et puissance PV, relié à une interface temps réel (et optionnellement un capteur ESP32 sur stand).',
    stack: ['Python', 'Scikit-learn / PyTorch', 'FastAPI', 'React', 'ESP32 (optionnel)'],
    liveDemoPlan:
      'Simulation d’ombrage ou d’encrassement en direct : l’algorithme signale l’écart par rapport à la production attendue et recommande une action de maintenance.',
    deliverables: [
      'Prototype logiciel (et/ou maquette capteur) fonctionnel',
      'Courbe prédit vs réel sur données climatiques algériennes',
      'Fiche d’architecture technique',
    ],
    risksAndMitigation:
      'Risque : aléa matériel sur stand si capteur utilisé. Mitigation : mode simulateur temps réel intégré en secours.',
    imageUrl: TRACK_IMAGES['Exhibit Prototype'],
  },
  {
    id: 'exhibit-autonomous-rover',
    title: 'Rover autonome LiDAR & vision pour inspection en zone contrainte',
    interestOption: 'Exhibit a robot, drone or AI prototype',
    track: 'Exhibit Prototype',
    subDomain: 'Robotique mobile & ROS 2',
    format: 'Exhibit (Prototype / Démo)',
    complexity: 'Standard (12–15 j)',
    estimatedDays: 14,
    teamSize: '2 à 3 personnes',
    hardwareRequired: true,
    hardwareSummary: 'Châssis 4WD, Raspberry Pi / ESP32, LiDAR 2D ou capteurs ultrasons',
    algeriaRelevance:
      'Utile pour l’inspection industrielle (sites énergétiques, canalisations, entrepôts) sans exposer d’opérateur humain.',
    summary:
      'Plateforme mobile cartographiant son environnement en intérieur et évitant les obstacles de façon autonome devant le public.',
    problemStatement:
      'L’inspection d’installations confinées sans couverture GPS exige des robots capables de naviguer localement en toute sécurité.',
    technicalApproach:
      'Odométrie encodeurs + LiDAR 2D sous ROS 2 (ou boucle Python/ESP32) avec visualisation en direct de la carte 2D.',
    stack: ['ROS 2', 'Python', 'ESP32', 'LiDAR 2D', 'RViz2'],
    liveDemoPlan:
      'Navigation autonome sur un parcours balisé devant le stand avec carte générée en temps réel à l’écran.',
    deliverables: [
      'Rover câblé et calibré',
      'Visualisation SLAM temps réel',
      'Vidéo de démonstration de secours',
    ],
    risksAndMitigation:
      'Risque : batterie ou Wi-Fi instable sur place. Mitigation : batterie de rechange + routeur local dédié.',
    imageUrl: TRACK_IMAGES['Exhibit Prototype'],
  },
  {
    id: 'workshop-ai',
    title: 'Participation · Workshop Intelligence Artificielle appliquée',
    interestOption: 'Workshop · AI',
    track: 'Workshop',
    subDomain: 'Formation & Pratique guidée',
    format: 'Workshop (Atelier)',
    complexity: 'Rapide (7–10 j)',
    estimatedDays: 3,
    teamSize: 'Individuel',
    hardwareRequired: false,
    hardwareSummary: 'PC portable avec Python / Jupyter',
    algeriaRelevance:
      'Idéal en complément d’un challenge pour monter en compétence pratique sur les architectures IA modernes et échanger avec les intervenants du NIT.',
    summary:
      'Session pratique encadrée sur la conception, l’entraînement et le déploiement d’un cas d’usage IA de bout en bout.',
    problemStatement:
      'Passer de la théorie académique à un pipeline IA propre, reproductible et évaluable en conditions réelles.',
    technicalApproach:
      'Atelier dirigé (notebook, préparation de données, entraînement et évaluation de métriques).',
    stack: ['Python', 'PyTorch / Scikit-learn', 'Jupyter'],
    liveDemoPlan: 'Exercices pratiques guidés durant le symposium ARC’26.',
    deliverables: ['Notebook complété pendant l’atelier'],
    risksAndMitigation: 'Pré-installer Python et les bibliothèques avant de venir au NIT.',
    imageUrl: TRACK_IMAGES['Workshop'],
  },
  {
    id: 'workshop-robotics',
    title: 'Participation · Workshop Robotique & Systèmes Embarqués',
    interestOption: 'Workshop · Robotics',
    track: 'Workshop',
    subDomain: 'Mécatronique & Contrôle',
    format: 'Workshop (Atelier)',
    complexity: 'Rapide (7–10 j)',
    estimatedDays: 3,
    teamSize: 'Individuel',
    hardwareRequired: false,
    hardwareSummary: 'PC portable (outils embarqués / simulateur)',
    algeriaRelevance:
      'Permet de renforcer ses bases en commande embarquée, capteurs et intégration robotique auprès d’équipes algériennes actives.',
    summary:
      'Atelier pratique dédié à l’interfaçage capteurs, contrôle moteur et bases de la navigation autonome.',
    problemStatement:
      'Maîtriser la chaîne capteur → microcontrôleur → actionneur sans erreurs de câblage ou de latence.',
    technicalApproach:
      'Travaux pratiques sur bus série/I2C, asservissement PID et télémétrie.',
    stack: ['C++ / MicroPython', 'ESP32 / Arduino', 'ROS 2'],
    liveDemoPlan: 'Validation de boucles de contrôle pendant la session.',
    deliverables: ['Firmware de test validé'],
    risksAndMitigation: 'Prévoir câble USB-C / micro-USB de transfert de données.',
    imageUrl: TRACK_IMAGES['Workshop'],
  },
  {
    id: 'workshop-cybersecurity',
    title: 'Participation · Workshop Cybersécurité & Défense',
    interestOption: 'Workshop · Cybersecurity',
    track: 'Workshop',
    subDomain: 'Analyse réseau & Sécurité applicative',
    format: 'Workshop (Atelier)',
    complexity: 'Rapide (7–10 j)',
    estimatedDays: 3,
    teamSize: 'Individuel',
    hardwareRequired: false,
    hardwareSummary: 'PC portable avec machine virtuelle / Docker',
    algeriaRelevance:
      'Développe les réflexes opérationnels de détection, durcissement et réponse à incident adaptés aux contextes locaux.',
    summary:
      'Atelier pratique orienté analyse de traces réseau, vulnérabilités applicatives et sécurisation d’infrastructures.',
    problemStatement:
      'Identifier et corriger rapidement les failles courantes avant mise en production.',
    technicalApproach:
      'Scénarios pratiques d’audit, capture réseau et durcissement.',
    stack: ['Linux', 'Wireshark / Scapy', 'Docker'],
    liveDemoPlan: 'Résolution de défis guidés pendant l’atelier.',
    deliverables: ['Notes techniques et scripts d’audit'],
    risksAndMitigation: 'Préparer une image Docker ou VM Linux à jour avant le symposium.',
    imageUrl: TRACK_IMAGES['Workshop'],
  },
];

export const DEFAULT_PROJECT_RATINGS: Record<string, ProjectRatings> = {
  'challenge-weeddetect-ai': {
    feasibility: 5,
    skillMatch: 5,
    demoImpact: 5,
    resourceAccess: 5,
  },
  'challenge-ecgdetect-ai': {
    feasibility: 5,
    skillMatch: 4,
    demoImpact: 5,
    resourceAccess: 5,
  },
  'challenge-ai-security': {
    feasibility: 5,
    skillMatch: 4,
    demoImpact: 4,
    resourceAccess: 5,
  },
  'challenge-auditory-eeg': {
    feasibility: 3,
    skillMatch: 3,
    demoImpact: 3,
    resourceAccess: 4,
  },
  'exhibit-solar-ai-prototype': {
    feasibility: 4,
    skillMatch: 4,
    demoImpact: 5,
    resourceAccess: 4,
  },
  'exhibit-autonomous-rover': {
    feasibility: 3,
    skillMatch: 3,
    demoImpact: 5,
    resourceAccess: 3,
  },
  'workshop-ai': { feasibility: 5, skillMatch: 5, demoImpact: 3, resourceAccess: 5 },
  'workshop-robotics': { feasibility: 5, skillMatch: 4, demoImpact: 3, resourceAccess: 4 },
  'workshop-cybersecurity': { feasibility: 5, skillMatch: 4, demoImpact: 3, resourceAccess: 5 },
};

export const DEFAULT_CHECKLIST: ChecklistItem[] = [
  {
    id: 'chk-1',
    label: 'Équipe WEED-002 (WeedDetect-DZ) créée sur Track A, Track B et Optional Assistant',
    category: 'Inscription',
    completed: true,
  },
  {
    id: 'chk-2',
    label: 'Track A · Générer track_a_predictions.csv (9 classes, somme = 1.0) + poids du modèle',
    category: 'Technique',
    completed: false,
  },
  {
    id: 'chk-3',
    label: 'Track B · Générer track_b_predictions.csv + modèle compact ≤ 10 MB (.onnx)',
    category: 'Technique',
    completed: false,
  },
  {
    id: 'chk-4',
    label: 'Track B · Produire Efficiency Report PDF (taille MB, pic RAM, latence CPU médiane batch=1)',
    category: 'Technique',
    completed: false,
  },
  {
    id: 'chk-5',
    label: 'Whole team · Publier le code source + instructions (GitHub) et le Technical Description PDF',
    category: 'Technique',
    completed: false,
  },
  {
    id: 'chk-6',
    label: 'Whole team · Rédiger Method summary & declarations et déposer les 7 livrables avant le 10 déc. 23:59',
    category: 'Inscription',
    completed: false,
  },
  {
    id: 'chk-7',
    label: 'Optional · Coller le lien de cette application Field Weed Recognition Assistant (5 langues)',
    category: 'Présentation',
    completed: false,
  },
];

export const DEFAULT_MILESTONES: MilestoneItem[] = [
  {
    id: 'ms-1',
    dateLabel: '1er déc. (Fait)',
    isoDate: '2026-12-01',
    title: 'Équipe WEED-002 enregistrée (WeedDetect-DZ)',
    description:
      'Inscription validée sur Track A, Track B et Optional (Field Weed Recognition Assistant) pour BesmaInfoEnergy.',
    completed: true,
  },
  {
    id: 'ms-2',
    dateLabel: '2 – 5 déc.',
    isoDate: '2026-12-05',
    title: 'Entraînement Colab 9 classes (RGB 256²) & Robustesse Track B',
    description:
      'Entraîner un modèle léger (MobileNetV3 / EfficientNet-B0 < 10 Mo en ONNX) sur les 9 classes DeepWeeds avec augmentations soleil/bruit/flou.',
    completed: false,
  },
  {
    id: 'ms-3',
    dateLabel: '6 – 8 déc.',
    isoDate: '2026-12-08',
    title: 'Génération des CSV (Track A & B) + Mesures Efficiency Report',
    description:
      'Exporter track_a_predictions.csv et track_b_predictions.csv (probabilités sommant à 1) et mesurer poids MB, pic mémoire et latence CPU (batch=1).',
    completed: false,
  },
  {
    id: 'ms-4',
    dateLabel: '9 – 10 déc. (23:59)',
    isoDate: '2026-12-10',
    title: 'Dépôt officiel des 7 livrables (Deadline Alger)',
    description:
      'Uploader CSVs, modèle ONNX (< 10 Mo), 2 PDFs (Efficiency + Technical Description), lien GitHub et lien vidéo/live de cette app avant 23:59.',
    completed: false,
  },
  {
    id: 'ms-5',
    dateLabel: '16 – 17 déc.',
    isoDate: '2026-12-17',
    title: "Jour J · ARC'26 au NIT (Rahmania, Alger)",
    description:
      'Présentation en personne avec votre modèle .onnx chargé dans cette interface multilingue (5 langues algériennes).',
    completed: false,
  },
];
