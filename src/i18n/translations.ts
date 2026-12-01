import { AppLanguage } from '../types/project';

export interface LanguageOption {
  id: AppLanguage;
  label: string;
  rtl: boolean;
}

export const LANGUAGE_OPTIONS: LanguageOption[] = [
  { id: 'fr', label: 'Français', rtl: false },
  { id: 'ar', label: 'العربية', rtl: true },
  { id: 'dz', label: 'الدارجة الجزائرية', rtl: true },
  { id: 'ber', label: 'ⵜⴰⵎⴰⵣⵉⵖⵜ (Tamazight)', rtl: false },
  { id: 'en', label: 'English', rtl: false },
];

export interface AppTranslations {
  nav: {
    prototype: string;
    dossier: string;
    catalog: string;
    compare: string;
    timeline: string;
    portalCta: string;
  };
  toolbar: {
    languageLabel: string;
    participationBadge: string;
  };
  prototype: {
    kicker: string;
    title: string;
    subtitle: string;
    openDossierBtn: string;
    tabs: {
      demo: string;
      pipeline: string;
      algeria: string;
    };
    metrics: {
      clusters: string;
      zonesUnit: string;
      vegetation: string;
      sprayArea: string;
      herbicideSaved: string;
      latency: string;
    };
    controls: {
      importPhoto: string;
      liveCamera: string;
      stopCamera: string;
      exportPng: string;
      engineTitle: string;
      loaded: string;
      exgBtn: string;
      onnxBtn: string;
      loadOnnxBtn: string;
      replaceOnnxBtn: string;
      loadingOnnx: string;
      confLabel: string;
      onnxHelper: string;
      scenesTitle: string;
      paramsTitle: string;
      reset: string;
      vizMode: string;
      modeBoxes: string;
      modeMask: string;
      modeSpray: string;
      exgSlider: string;
      densitySlider: string;
      exgFooter: string;
      onnxFooter: string;
      weedBoxLabel: string;
      clusterBoxLabel: string;
      liveCameraLabel: string;
      uploadedLabel: string;
    };
    algeria: {
      whyTitle: string;
      whyPoints: string[];
      qaTitle: string;
      qaItems: { q: string; a: string }[];
      roadmapTitle: string;
      roadmapSteps: { phase: string; title: string; desc: string }[];
    };
  };
  dossier: {
    kicker: string;
    title: string;
    exportBtn: string;
    portalBtn: string;
    section1Title: string;
    section2Title: string;
    step4Title: string;
    step4Sub: string;
    abstractTitle: string;
    checklistTitle: string;
    copyBtn: string;
    copiedBtn: string;
  };
  timeline: {
    kicker: string;
    title: string;
    remoteTitle: string;
    remoteBody: string;
    remoteTips: string[];
  };
  footer: {
    note: string;
    officialSite: string;
    registerLink: string;
  };
}

export const TRANSLATIONS: Record<AppLanguage, AppTranslations> = {
  fr: {
    nav: {
      prototype: 'WeedDetect-AI',
      dossier: 'Mon Dossier',
      catalog: 'Catalogue',
      compare: 'Comparateur',
      timeline: 'Calendrier',
      portalCta: "Portail ARC'26",
    },
    toolbar: {
      languageLabel: 'Langue de terrain :',
      participationBadge: 'Inscription : Passage sans prise en charge (Distanciel / Libre)',
    },
    prototype: {
      kicker: "Projet n°1 pour l'Algérie · Big challenge · AI in Agriculture (WeedDetect-AI)",
      title: 'WeedDetect-AI : Démonstrateur & Atelier technique',
      subtitle:
        "Interface multilingue (Français, Arabe, Darja, Tamazight, Anglais) pour rendre l'agriculture de précision accessible à tous les exploitants algériens, avec exécution locale du modèle best.onnx.",
      openDossierBtn: "Ouvrir le dossier d'inscription",
      tabs: {
        demo: '01. Démo Vision Live',
        pipeline: '02. Code Python YOLOv8n & ONNX',
        algeria: '03. Argumentaire Algérie & Production',
      },
      metrics: {
        clusters: 'Foyers détectés',
        zonesUnit: 'zones',
        vegetation: 'Couverture végétale',
        sprayArea: 'Surface à traiter',
        herbicideSaved: "Économie d'herbicide",
        latency: "Latence d'analyse",
      },
      controls: {
        importPhoto: 'Importer photo',
        liveCamera: 'Caméra live',
        stopCamera: 'Arrêter caméra',
        exportPng: 'Exporter PNG',
        engineTitle: "Moteur IA dans l'application",
        loaded: 'Chargé',
        exgBtn: 'Analyseur ExG',
        onnxBtn: 'Modèle best.onnx',
        loadOnnxBtn: 'Charger mon fichier best.onnx',
        replaceOnnxBtn: 'Remplacer',
        loadingOnnx: 'Chargement du modèle...',
        confLabel: 'Seuil de confiance YOLO',
        onnxHelper:
          'Chargez votre fichier best.onnx entraîné sur Colab pour exécuter votre réseau YOLO directement ici sans serveur.',
        scenesTitle: 'Parcelles de démonstration',
        paramsTitle: 'Paramètres de détection',
        reset: 'Réinitialiser',
        vizMode: 'Mode de visualisation',
        modeBoxes: 'Boîtes',
        modeMask: 'Masque ExG',
        modeSpray: 'Pulvérisation',
        exgSlider: 'Seuil végétation (ExG)',
        densitySlider: 'Densité minimale foyer (%)',
        exgFooter:
          'Algorithme exécuté en local sur votre navigateur : indice Excess Green (ExG = 2G − R − B) et calcul de la surface à pulvériser.',
        onnxFooter:
          'Inférence neuronale locale exécutée directement dans votre navigateur via WebAssembly, sans serveur ni connexion Internet.',
        weedBoxLabel: 'Adventice',
        clusterBoxLabel: 'Foyer',
        liveCameraLabel: 'Flux caméra en direct',
        uploadedLabel: 'Image importée localement',
      },
      algeria: {
        whyTitle: 'Pourquoi WeedDetect-AI convainc un jury algérien',
        whyPoints: [
          "Enjeu économique immédiat : la céréaliculture (Sétif, Tiaret) et le maraîchage (Mitidja, Biskra) réduisent de 30 à 60 % la facture d'herbicides importés grâce à la pulvérisation ciblée.",
          'Accessibilité multilingue terrain : interface disponible en Arabe, Darja algérienne, Tamazight, Français et Anglais pour chaque agriculteur sur le territoire.',
          'Sobriété matérielle : modèle ONNX < 12 Mo fonctionnant 100 % hors ligne sur PC, Raspberry Pi ou smartphone sans connexion Internet.',
        ],
        qaTitle: 'Questions probables du jury & réponses préparées',
        qaItems: [
          {
            q: '« Comment distinguez-vous une jeune pousse de blé d’une mauvaise herbe proche ? »',
            a: 'Combinaison d’un masque géométrique inter-rangs et d’un détecteur YOLO11n/YOLOv8n entraîné sur les formes foliaires.',
          },
          {
            q: '« Votre modèle résiste-t-il au fort soleil et à la poussière en Algérie ? »',
            a: 'Oui, grâce à l’augmentation photométrique « Climat Algérie » (soleil dur, ombres, teinte sol ocre) et aux indices normalisés ExG.',
          },
          {
            q: '« Quel coût matériel pour passer sur un tracteur réel ? »',
            a: 'Moins de 35 000 DZD par unité en kit rétrofit (caméra IP65 + mini-PC/Pi + relais ESP32 sur électrovannes 12V existantes).',
          },
        ],
        roadmapTitle: "Feuille de route complète : du prototype ARC'26 jusqu'à la production",
        roadmapSteps: [
          {
            phase: "Phase 1 · ARC'26",
            title: 'Prototype logiciel & ONNX',
            desc: "Modèle léger entraîné et exécuté 100 % hors ligne dans le navigateur avec calcul temps réel d'économie d'herbicide.",
          },
          {
            phase: 'Phase 2 · T1 2027',
            title: 'Dataset local algérien',
            desc: "Collecte de 2 000+ clichés sur fermes pilotes (Mitidja, Sétif, Biskra) avec l'ITGC sur les espèces locales.",
          },
          {
            phase: 'Phase 3 · T2 2027',
            title: 'Boîtier Edge & Électrovannes',
            desc: 'Boîtier étanche IP65 + ESP32 pilotant les buses 12V par tronçons de 50 cm sur rampe agricole.',
          },
          {
            phase: 'Phase 4 · T3–T4 2027',
            title: 'Production & Coopératives',
            desc: 'Kit rétrofit universel déployé auprès des CCLS et coopératives agricoles sans racheter de tracteur neuf.',
          },
        ],
      },
    },
    dossier: {
      kicker: 'Préparation à la soumission officielle · 16–17 décembre 2026',
      title: "Mon Dossier d'inscription ARC'26",
      exportBtn: 'Exporter (.md)',
      portalBtn: 'Finaliser sur arc.nit-edu.net',
      section1Title: '01. Informations de candidature',
      section2Title: '02. Rédaction guidée du résumé (Abstract)',
      step4Title: 'Étape 4 · Message to the organisers',
      step4Sub: "À coller dans la dernière étape d'inscription avant le mot de passe",
      abstractTitle: 'Abstract (portail participant)',
      checklistTitle: 'Checklist de préparation',
      copyBtn: 'Copier',
      copiedBtn: 'Copié',
    },
    timeline: {
      kicker: 'Rétroplanning du 30 novembre au 17 décembre 2026',
      title: "Calendrier & feuille de route vers ARC'26",
      remoteTitle: 'Passage sans prise en charge (À distance ou Passage simple)',
      remoteBody:
        'Votre inscription hors formule prise en charge allège la logistique : concentrez 100 % de votre temps sur la fiabilité de la démo et la clarté de votre présentation.',
      remoteTips: [
        'Si vous passez à distance (visioconférence) : partagez l’onglet de cette application avec votre best.onnx déjà préchargé et gardez votre vidéo MP4 de secours ouverte.',
        'Si vous venez sur place en passage simple : arrivez 45 min avant votre créneau avec PC chargé à 100 %, adaptateur HDMI et clé USB de secours.',
        'Votre badge et le dépôt de votre abstract se gèrent directement depuis votre portail participant après création du mot de passe.',
      ],
    },
    footer: {
      note: "ARC'26 Studio · Préparation de candidature pour Numidia Institute of Technology (Rahmania, Alger)",
      officialSite: "Site officiel ARC'26",
      registerLink: 'Inscription en ligne',
    },
  },
  ar: {
    nav: {
      prototype: 'كاشف الأعشاب AI',
      dossier: 'ملفي',
      catalog: 'المشاريع',
      compare: 'المقارنة',
      timeline: 'الرزنامة',
      portalCta: "بوابة ARC'26",
    },
    toolbar: {
      languageLabel: 'لغة الواجهة :',
      participationBadge: 'التسجيل : مشاركة بدون صيغة التكفل (عن بُعد / حضور بسيط)',
    },
    prototype: {
      kicker: "المشروع الأول للجزائر · التحدي الكبير · الذكاء الاصطناعي في الفلاحة (WeedDetect-AI)",
      title: 'WeedDetect-AI : العرض التفاعلي والمنصة التقنية',
      subtitle:
        'واجهة متعددة اللغات (العربية، الدارجة الجزائرية، الأمازيغية، الفرنسية والإنجليزية) لتقريب الزراعة الذكية من كل الفلاحين في الجزائر، مع تشغيل نموذج best.onnx محلياً بدون إنترنت.',
      openDossierBtn: 'فتح ملف التسجيل',
      tabs: {
        demo: '01. تجربة الرؤية الحية',
        pipeline: '02. كود بايثون YOLOv8n و ONNX',
        algeria: '03. الأهمية للجزائر وخطة الإنتاج',
      },
      metrics: {
        clusters: 'البؤر المكتشفة',
        zonesUnit: 'مناطق',
        vegetation: 'الغطاء النباتي',
        sprayArea: 'المساحة المعنية بالرش',
        herbicideSaved: 'توفير المبيدات',
        latency: 'زمن التحليل',
      },
      controls: {
        importPhoto: 'استيراد صورة',
        liveCamera: 'كاميرا مباشرة',
        stopCamera: 'إيقاف الكاميرا',
        exportPng: 'حفظ الصورة PNG',
        engineTitle: 'محرك الذكاء الاصطناعي داخل التطبيق',
        loaded: 'جاهز',
        exgBtn: 'محلل ExG',
        onnxBtn: 'نموذج best.onnx',
        loadOnnxBtn: 'تحميل ملف best.onnx الخاص بي',
        replaceOnnxBtn: 'استبدال',
        loadingOnnx: 'جاري تحميل النموذج...',
        confLabel: 'عتبة الثقة YOLO',
        onnxHelper:
          'قم بتحميل ملف best.onnx المدرب على Colab لتشغيل شبكتك العصبية مباشرة هنا دون خادم خارجي.',
        scenesTitle: 'حقول تجريبية جزائرية',
        paramsTitle: 'إعدادات الكشف',
        reset: 'إعادة ضبط',
        vizMode: 'طريقة العرض',
        modeBoxes: 'مربعات',
        modeMask: 'قناع ExG',
        modeSpray: 'خريطة الرش',
        exgSlider: 'عتبة الغطاء الأخضر (ExG)',
        densitySlider: 'الحد الأدنى لكثافة البؤرة (%)',
        exgFooter:
          'خوارزمية تعمل محلياً في المتصفح لحساب مؤشر الخضرة وتقدير المساحة الواجب رشها فقط.',
        onnxFooter:
          'استدلال شبكي محلي يعمل مباشرة داخل المتصفح عبر WebAssembly دون الحاجة إلى إنترنت.',
        weedBoxLabel: 'عشب ضار',
        clusterBoxLabel: 'بؤرة',
        liveCameraLabel: 'بث الكاميرا المباشر',
        uploadedLabel: 'صورة مستوردة محلياً',
      },
      algeria: {
        whyTitle: 'لماذا يقنع مشروع WeedDetect-AI لجنة التحكيم في الجزائر',
        whyPoints: [
          'أثر اقتصادي مباشر: تقليص فاتورة استيراد المبيدات بنسبة 30 إلى 60 % في حقول الحبوب (سطيف، تيارت) والخضروات (متيجة، بسكرة) بفضل الرش الموضعي.',
          'سهولة الاستعمال بمختلف اللغات الوطنية: دعم العربية، الدارجة الجزائرية، الأمازيغية، الفرنسية والإنجليزية ليكون في متناول كل فلاح.',
          'بساطة العتاد: نموذج ONNX خفيف (< 12 ميغابايت) يعمل 100% دون إنترنت على حاسوب عادي أو Raspberry Pi.',
        ],
        qaTitle: 'أسئلة لجنة التحكيم المتوقعة والأجوبة الجاهزة',
        qaItems: [
          {
            q: '« كيف تفرقون بين نبتة القمح الفتية والأعشاب الضارة القريبة منها؟ »',
            a: 'عبر الجمع بين تحليل صفوف الزرع ونموذج YOLO11n/YOLOv8n المدرب على أشكال الأوراق.',
          },
          {
            q: '« هل يصمد النموذج أمام شمس الجزائر القوية والغبار؟ »',
            a: 'نعم، بفضل مضاعفة البيانات الخاصة بالمناخ الجزائري (تباين الإضاءة، الظلال، لون التربة) ومؤشرات الألوان المعيارية.',
          },
          {
            q: '« ما هي تكلفة تجهيز جرار حقيقي بهذه التقنية؟ »',
            a: 'أقل من 35,000 دج للوحدة عبر طقم تركيب (كاميرا + وحدة معالجة صغيرة + متحكم ESP32 متصل بصمامات الرش 12V).',
          },
        ],
        roadmapTitle: "خارطة الطريق الكاملة: من نموذج ARC'26 إلى الإنتاج الميداني",
        roadmapSteps: [
          {
            phase: "المرحلة 1 · ARC'26",
            title: 'النموذج البرمجي و ONNX',
            desc: 'نموذج ذكاء اصطناعي مدرب ويعمل دون إنترنت داخل التطبيق مع حساب فوري لنسبة توفير المبيد.',
          },
          {
            phase: 'المرحلة 2 · الثلاثي 1 - 2027',
            title: 'قاعدة بيانات جزائرية محلية',
            desc: 'جمع أكثر من 2000 صورة ميدانية في مزارع نموذجية (متيجة، سطيف، بسكرة) بالتعاون مع المعهد التقني للمحاصيل.',
          },
          {
            phase: 'المرحلة 3 · الثلاثي 2 - 2027',
            title: 'علبة ذكية وصمامات الرش',
            desc: 'تثبيت علبة مقاومة للغبار IP65 مع متحكم ESP32 للتحكم في فوهات الرش كل 50 سم.',
          },
          {
            phase: 'المرحلة 4 · الثلاثي 3–4 - 2027',
            title: 'الإنتاج والتوزيع التعاوني',
            desc: 'تسويق طقم تركيب يركب على المرشات الموجودة لدى الفلاحين دون شراء آلات جديدة.',
          },
        ],
      },
    },
    dossier: {
      kicker: 'التحضير للتقديم الرسمي · 16–17 ديسمبر 2026',
      title: "ملف الترشح لمؤتمر ARC'26",
      exportBtn: 'تصدير (.md)',
      portalBtn: 'إتمام على arc.nit-edu.net',
      section1Title: '01. معلومات الترشح',
      section2Title: '02. تحرير الملخص التقني (Abstract)',
      step4Title: 'المرحلة 4 · رسالة للمنظمين',
      step4Sub: 'تُلصق في آخر خطوة للتسجيل قبل إنشاء كلمة المرور',
      abstractTitle: 'الملخص (بوابة المشارك)',
      checklistTitle: 'قائمة التحقق للجاهزية',
      copyBtn: 'نسخ',
      copiedBtn: 'تم النسخ',
    },
    timeline: {
      kicker: 'الجدول الزمني من 30 نوفمبر إلى 17 ديسمبر 2026',
      title: "الرزنامة وخطة العمل نحو ARC'26",
      remoteTitle: 'المشاركة بدون صيغة التكفل (عن بُعد أو عرض مباشر فقط)',
      remoteBody:
        'تسجيلك بدون صيغة الإقامة والتكفل يركز جهدك بالكامل على جودة العرض التقني وسلاسة التجربة أمام اللجنة.',
      remoteTips: [
        'في حال العرض عن بُعد (فيديو): افتح هذه الصفحة مع نموذج best.onnx محملاً مسبقاً واحتفظ بفيديو MP4 احتياطي.',
        'في حال الحضور الشخصي للعرض فقط: احضر قبل موعدك بـ 45 دقيقة مع شاحن الحاسوب ومحول HDMI.',
        'يتم إيداع الملخص وتحميل شارة المشارك مباشرة من بوابة المشارك بعد إنشاء كلمة المرور.',
      ],
    },
    footer: {
      note: "ARC'26 Studio · تحضير الترشح لمعهد نوميديا للتكنولوجيا (الرحمانية، الجزائر)",
      officialSite: "الموقع الرسمي ARC'26",
      registerLink: 'التسجيل الإلكتروني',
    },
  },
  dz: {
    nav: {
      prototype: 'كاشف الربيع AI',
      dossier: 'الدوسي تاعي',
      catalog: 'المشاريع',
      compare: 'المقارنة',
      timeline: 'البروغرام',
      portalCta: "بوابة ARC'26",
    },
    toolbar: {
      languageLabel: 'خير اللغة :',
      participationBadge: 'التسجيل : باساج برك (عن بُعد ولا حضور بلا تكفل)',
    },
    prototype: {
      kicker: "أحسن بروجي للجزائر · التحدي الكبير · الذكاء الاصطناعي في الفلاحة (WeedDetect-AI)",
      title: 'WeedDetect-AI : التجربة الحية والخدمة التقنية',
      subtitle:
        'تطبيق يفهمو كل الفلاحين في الجزائر (بالعربية، الدارجة، القبائلية/الأمازيغية، الفرنسية والإنجليزية) يوري وين كاين الربيع الضار ويحسب شحال تقتاصد في الدوا بلا أنترنت.',
      openDossierBtn: 'افتح الدوسي تاع التسجيل',
      tabs: {
        demo: '01. جرب الكاميرا والتصاور',
        pipeline: '02. الكود بايثون YOLOv8n',
        algeria: '03. علاش ينجح في الجزائر',
      },
      metrics: {
        clusters: 'بلايص الربيع الضار',
        zonesUnit: 'بلاصة',
        vegetation: 'نسبة الخضورة',
        sprayArea: 'البلاصة لي تترش',
        herbicideSaved: 'الاقتصاد في الدوا',
        latency: 'السرعة',
      },
      controls: {
        importPhoto: 'دخل تصويرة',
        liveCamera: 'شعل الكاميرا',
        stopCamera: 'طفي الكاميرا',
        exportPng: 'سجل التصويرة',
        engineTitle: 'المحرك تاع الذكاء الاصطناعي',
        loaded: 'واجد',
        exgBtn: 'حساب ExG',
        onnxBtn: 'موديل best.onnx',
        loadOnnxBtn: 'طلع الموديل best.onnx تاعك',
        replaceOnnxBtn: 'بدل الموديل',
        loadingOnnx: 'راه يطلع...',
        confLabel: 'درجة التأكد YOLO',
        onnxHelper:
          'حط هنا ملف best.onnx لي خرجتو من Colab باه يخدم ديريكت في المتصفح بلا بايثون وبلا أنترنت.',
        scenesTitle: 'تصاور حقول جزائرية للتجربة',
        paramsTitle: 'إعدادات الكشف',
        reset: 'رجع كيما كان',
        vizMode: 'كيفاش يبان',
        modeBoxes: 'مربعات',
        modeMask: 'لون الخضورة',
        modeSpray: 'خريطة الرش',
        exgSlider: 'حساسية اللون الأخضر',
        densitySlider: 'كثافة الربيع (%)',
        exgFooter:
          'الحساب راه يمشي ديريكت في المتصفح تاعك ويقولك شحال تقتاصد في المبيد.',
        onnxFooter:
          'الموديل تاعك راه يخدم ديريكت في المتصفح بلا أنترنت وبلا سيرفر.',
        weedBoxLabel: 'ربيع ضار',
        clusterBoxLabel: 'بلاصة',
        liveCameraLabel: 'الكاميرا مباشرة',
        uploadedLabel: 'تصويرة دخلتها نتا',
      },
      algeria: {
        whyTitle: 'علاش WeedDetect-AI يقنع لجنة التحكيم في الجزائر',
        whyPoints: [
          'ينقص المصاريف بزاف: الفلاح في سطيف، تيارت ولا متيجة ما يرشش الأرض كامل بالدوا الغالي — يرش برك وين كاين الربيع الضار ويقتاصد 30 حتى 60%.',
          'يهدر بلغة الفلاح: فيه الدارجة، العربية، الأمازيغية، الفرنسية والإنجليزية باه أي واحد يقدر يستعملو في الميدان.',
          'ساهل ورخيص: يمشي بلا أنترنت على بيسي عادي ولا كارط صغيرة.',
        ],
        qaTitle: 'أسئلة اللجنة وكيفاش تجاوبهم بالثقة',
        qaItems: [
          {
            q: '« كيفاش تفرق بين القمح الصغير والربيع الضار؟ »',
            a: 'نشوفو الخطوط تاع الزرع ونزيدو موديل YOLO لي تعلم يفرق شكل الورقة تاع الربيع الضار.',
          },
          {
            q: '« كي تكون الشمس قاوية والغبرة في الصيف يخدم؟ »',
            a: 'إيه، ديجا دربنا التصاور على الشمس القاوية والظل ولون التربة الجزائرية.',
          },
          {
            q: '« شحال يتكلف باش يركب في تراكتور صح؟ »',
            a: 'أقل من 3 ملاين ونص سنتيم (كاميرا + كارط صغيرة + ESP32 تتحكم في الفوهات تاع الرشاش).',
          },
        ],
        roadmapTitle: 'من الديمو تاع نهار 16 ديسمبر حتى للتصنيع والبيع في الجزائر',
        roadmapSteps: [
          {
            phase: "المرحلة 1 · ARC'26",
            title: 'الديمو والموديل best.onnx',
            desc: 'البرنامج واجد يخدم بلا أنترنت ويعطي شحال تقتاصد في الدوا.',
          },
          {
            phase: 'المرحلة 2 · بداية 2027',
            title: 'تصاور من مزارع الجزائر',
            desc: 'نلمو تصاور حقيقية من متيجة وسطيف وبسكرة على أنواع الربيع المحلي.',
          },
          {
            phase: 'المرحلة 3 · نص 2027',
            title: 'بواطية تركب في الرشاش',
            desc: 'كاميرا محمية من الغبرة والماء مع ESP32 تحل وتغلق الرشاش أوتوماتيكياً.',
          },
          {
            phase: 'المرحلة 4 · آخر 2027',
            title: 'البيع للتعاونيات',
            desc: 'كيت ساهل يركب في التراكتورات لي عند الفلاحين بلا ما يشريو ماتريال جديد.',
          },
        ],
      },
    },
    dossier: {
      kicker: 'التحضير للتسجيل الرسمي · 16–17 ديسمبر 2026',
      title: "الدوسي تاعي لمسابقة ARC'26",
      exportBtn: 'تيليشارجي (.md)',
      portalBtn: 'كمل في arc.nit-edu.net',
      section1Title: '01. المعلومات تاعك',
      section2Title: '02. الملخص (Abstract)',
      step4Title: 'المرحلة 4 · ميساج للمنظمين',
      step4Sub: 'كوليه في آخر صفحة قبل ما دير المودباس',
      abstractTitle: 'الملخص الواجد (للبوابة)',
      checklistTitle: 'واش مازال لازم نوجد',
      copyBtn: 'كوبي',
      copiedBtn: 'تكوبا',
    },
    timeline: {
      kicker: 'من اليوم 30 نوفمبر حتى نهار العرض 16–17 ديسمبر 2026',
      title: "البروغرام حتى نهار ARC'26",
      remoteTitle: 'مشاركة بالباساج برك (بلا تكفل / عن بُعد)',
      remoteBody:
        'مادام سجلت غير للباساج بلا تكفل، ركز كامل وقتك باش تكون الديمو تاعك سريعة وواضحة نهار العرض.',
      remoteTips: [
        'إذا راح تدوز أونلاين (عن بُعد): وجد هاد التطبيق محلول مع الموديل best.onnx تاعك واجد وزيد فيديو احتياط.',
        'إذا راح تحضر في رحمانية بالجزائر للباساج برك: أرواح 45 دقيقة بكري بالبيسي مشارجي والكابل HDMI.',
        'الباج والملخص تبعثهم من البوابة تاع المشارك بعد ما دير المودباس.',
      ],
    },
    footer: {
      note: "ARC'26 Studio · التحضير لمعهد نوميديا للتكنولوجيا (الرحمانية، الجزائر)",
      officialSite: 'الموقع الرسمي',
      registerLink: 'التسجيل',
    },
  },
  ber: {
    nav: {
      prototype: 'WeedDetect-AI',
      dossier: 'Akaram-iw',
      catalog: 'Isenfaren',
      compare: 'Asnemhel',
      timeline: 'Awitay',
      portalCta: "Tabburt ARC'26",
    },
    toolbar: {
      languageLabel: 'Tutlayt n unnar :',
      participationBadge: 'Ajerred : Asɛeddi kan (mebla lḥemla n tnezduɣt)',
    },
    prototype: {
      kicker: 'Asenfar amezwaru i Ldzayer · Big challenge · AI in Agriculture (WeedDetect-AI)',
      title: 'WeedDetect-AI · Askan srid d tmacint n tfellaḥt',
      subtitle:
        'Asnas s 5 n tutlayin (Tamaziɣt ⵜⴰⵎⴰⵣⵉⵖⵜ, Taɛrabt, Darja, Tafransist, Taglizit) iwakken ad yessishel tafellaḥt tatrart i yal afellaḥ di Ldzayer s uselkem n best.onnx mebla Internet.',
      openDossierBtn: 'Ldi akaram n ujerred',
      tabs: {
        demo: '01. Askan srid (Vision)',
        pipeline: '02. Tangalt Python YOLOv8n',
        algeria: '03. Azal i Ldzayer d ufares',
      },
      metrics: {
        clusters: 'Imukan n tuga taberranit',
        zonesUnit: 'imukan',
        vegetation: 'Taduli tazegzawt',
        sprayArea: 'Tajumma i uruccu',
        herbicideSaved: 'Asfar n ddwa',
        latency: 'Akud n tesleḍt',
      },
      controls: {
        importPhoto: 'Kcem tawlaft',
        liveCamera: 'Takamira srid',
        stopCamera: 'Ḥbes takamira',
        exportPng: 'Sekles PNG',
        engineTitle: 'Amuttur AI deg usnas',
        loaded: 'Yewjed',
        exgBtn: 'Tasleḍt ExG',
        onnxBtn: 'Amudil best.onnx',
        loadOnnxBtn: 'Sali afaylu best.onnx',
        replaceOnnxBtn: 'Beddel',
        loadingOnnx: 'Asali n umudil...',
        confLabel: 'Aswir n teflest YOLO',
        onnxHelper:
          'Sali afaylu-inek best.onnx i d-yettwaheggen deg Colab iwakken ad yeddu dagi srid mebla aqeddac.',
        scenesTitle: 'Igren n umedya di Ldzayer',
        paramsTitle: 'Iɣewwaren n tifin',
        reset: 'Ales awennez',
        vizMode: 'Tarrayt n uskan',
        modeBoxes: 'Tibwaḍin',
        modeMask: 'Tazegzawt ExG',
        modeSpray: 'Aruccu',
        exgSlider: 'Aswir n tzegzewt (ExG)',
        densitySlider: 'Taẓẓayt taddayt (%)',
        exgFooter:
          'Tasleḍt tettili deg yiminig-inek srid (ExG = 2G − R − B) iwakken ad d-yefk acḥal n ddwa ara d-yeqqimen.',
        onnxFooter:
          'Aselkem n umudil best.onnx srid deg yiminig s WebAssembly mebla Internet.',
        weedBoxLabel: 'Tuga taberranit',
        clusterBoxLabel: 'Amkan',
        liveCameraLabel: 'Takamira srid',
        uploadedLabel: 'Tawlaft i d-ikecmen',
      },
      algeria: {
        whyTitle: 'Acimi WeedDetect-AI ad yesseɛjeb i ugraw n ARC’26 di Ldzayer',
        whyPoints: [
          'Asfar ameqqran : imekrazen n Sṭif, Tyaret d Mitidja zemren ad sneqsen seg 30 ar 60 % seg ddwa n tuga s uruccu kan anda tella.',
          'Tutlayin n tmurt : asnas s Tmaziɣt (ⵜⴰⵎⴰⵣⵉⵖⵜ), Taɛrabt, Darja, Tafransist d Taglizit i yal afellaḥ.',
          'Drus n ttawil : amudil ONNX (< 12 Mo) yetteddu mebla Internet ɣef uselkim neɣ Raspberry Pi.',
        ],
        qaTitle: 'Isteqsiyen n ugraw d tiririyin',
        qaItems: [
          {
            q: '« Amek ara tferzem gar yirden ilemẓiyen d tuga taberranit ? »',
            a: 'S tarrayt n sin yiswiren : askan n yizirigen n tkerza d umudil YOLO11n/YOLOv8n.',
          },
          {
            q: '« Yezmer ad iqubel iṭij iǧehden d uɣebbar n Ldzayer ? »',
            a: 'Ih, acku nessedda tugniwin s tafat iǧehden d yiniten n wakal n Ldzayer deg usileɣ.',
          },
          {
            q: '« Acḥal ara yesqem iwakken ad yerkeb ɣef uṭrakṭur ? »',
            a: 'Ddaw n 35 000 DZD s ukkit retrofit (takamira IP65 + Pi/mini-PC + ESP32 i yipumpan 12V).',
          },
        ],
        roadmapTitle: "Seg umedya n ARC'26 alamma d afares di Ldzayer",
        roadmapSteps: [
          {
            phase: "Aḥric 1 · ARC'26",
            title: 'Amudil & ONNX',
            desc: 'Asnas yemmden yetteddu mebla Internet s leḥsab n usfar n ddwa.',
          },
          {
            phase: 'Aḥric 2 · 2027 T1',
            title: 'Tugniwin n Ldzayer',
            desc: 'Alqaḍ n 2000+ n tugniwin seg yigren n Mitidja, Sṭif d Biskra.',
          },
          {
            phase: 'Aḥric 3 · 2027 T2',
            title: 'Tanaka Edge & ESP32',
            desc: 'Tanaka IP65 ara yesselḥun tibuzin n uruccu 12V yal 50 cm.',
          },
          {
            phase: 'Aḥric 4 · 2027 T3–T4',
            title: 'Afares i tfellaḥt',
            desc: 'Azenzi n ukkit retrofit i tdukkliwin n tfellaḥt di Ldzayer.',
          },
        ],
      },
    },
    dossier: {
      kicker: 'Aheggi n ujerred unṣib · 16–17 dujember 2026',
      title: "Akaram-iw n uttekki di ARC'26",
      exportBtn: 'Sifeḍ (.md)',
      portalBtn: 'Kemmel di arc.nit-edu.net',
      section1Title: '01. Talɣut n uttekki',
      section2Title: '02. Aglam n usenfar (Abstract)',
      step4Title: 'Aḥric 4 · Izen i yimsuddsen',
      step4Sub: 'Sers-it deg uselkim uqbel ad texdem awal uffir',
      abstractTitle: 'Agzul yewjeden i tebburt',
      checklistTitle: 'Tabdart n uheggi',
      copyBtn: 'Nɣel',
      copiedBtn: 'Yettwanɣel',
    },
    timeline: {
      kicker: 'Seg 30 wamber ar 17 dujember 2026',
      title: "Awitay n uheggi ar ARC'26",
      remoteTitle: 'Asɛeddi kan (mebla lḥemla n tnezduɣt / s lbeɛd)',
      remoteBody:
        'Ajerred-inek s usɛeddi kan ad k-yeǧǧ ad terr-eḍ akk tazmert-ik ɣef uskan yelhan n WeedDetect-AI.',
      remoteTips: [
        'Ma s lbeɛd (Visio) : ldi asnas-a s umudil best.onnx yewjeden, rnu-as tavidyut n lemḥadra.',
        'Ma s uḥader srid : awweḍ 45 ddqayeq uqbel s uselkim yeččuren, HDMI d USB.',
        'Agzul d tkarḍa n uttekki ad ten-tafeḍ deg tebburt-inek mi ara tesnulfuḍ awal uffir.',
      ],
    },
    footer: {
      note: "ARC'26 Studio · Aheggi i Numidia Institute of Technology (Raḥmaniya, Ldzayer)",
      officialSite: 'Asmel unṣib',
      registerLink: 'Ajerred srid',
    },
  },
  en: {
    nav: {
      prototype: 'WeedDetect-AI',
      dossier: 'My Dossier',
      catalog: 'Catalog',
      compare: 'Compare',
      timeline: 'Timeline',
      portalCta: "ARC'26 Portal",
    },
    toolbar: {
      languageLabel: 'Field language:',
      participationBadge: 'Pass type: Presentation pass only (Remote / Self-funded)',
    },
    prototype: {
      kicker: "Top pick for Algeria · Big challenge · AI in Agriculture (WeedDetect-AI)",
      title: 'WeedDetect-AI: Live Demonstrator & Engineering Workbench',
      subtitle:
        'Multilingual interface (Arabic, Algerian Darja, Tamazight, French, English) built for farmers across Algeria, running your trained best.onnx model directly in-browser offline.',
      openDossierBtn: 'Open registration dossier',
      tabs: {
        demo: '01. Live Vision Demo',
        pipeline: '02. Python YOLOv8n & ONNX',
        algeria: '03. Algeria Impact & Production',
      },
      metrics: {
        clusters: 'Detected weed patches',
        zonesUnit: 'zones',
        vegetation: 'Vegetation cover',
        sprayArea: 'Spray target area',
        herbicideSaved: 'Herbicide saved',
        latency: 'Inference latency',
      },
      controls: {
        importPhoto: 'Upload photo',
        liveCamera: 'Live camera',
        stopCamera: 'Stop camera',
        exportPng: 'Export PNG',
        engineTitle: 'In-App AI Engine',
        loaded: 'Loaded',
        exgBtn: 'ExG Analyzer',
        onnxBtn: 'best.onnx Model',
        loadOnnxBtn: 'Load my best.onnx file',
        replaceOnnxBtn: 'Replace',
        loadingOnnx: 'Loading model...',
        confLabel: 'YOLO confidence threshold',
        onnxHelper:
          'Load the best.onnx file trained on Colab to run your neural detector right here with no server.',
        scenesTitle: 'Algerian test field scenes',
        paramsTitle: 'Detection parameters',
        reset: 'Reset',
        vizMode: 'Visualization mode',
        modeBoxes: 'Boxes',
        modeMask: 'ExG Mask',
        modeSpray: 'Spray Grid',
        exgSlider: 'Vegetation threshold (ExG)',
        densitySlider: 'Minimum patch density (%)',
        exgFooter:
          'Runs locally in your browser using Excess Green index (ExG = 2G − R − B) to estimate spray reduction.',
        onnxFooter:
          'Local neural inference running in-browser via WebAssembly with zero internet dependency.',
        weedBoxLabel: 'Weed',
        clusterBoxLabel: 'Patch',
        liveCameraLabel: 'Live camera stream',
        uploadedLabel: 'Locally uploaded image',
      },
      algeria: {
        whyTitle: 'Why WeedDetect-AI stands out for Algeria',
        whyPoints: [
          'Direct economic impact: cuts imported herbicide usage by 30–60% across cereal plains (Sétif, Tiaret) and vegetable farms (Mitidja, Biskra).',
          'Inclusive field languages: full Arabic, Algerian Darja, Tamazight, French, and English support for farmers nationwide.',
          'Offline edge efficiency: ONNX model (< 12 MB) runs on standard laptops or Raspberry Pi with zero cloud or 4G dependency.',
        ],
        qaTitle: 'Likely jury questions & prepared answers',
        qaItems: [
          {
            q: '“How do you distinguish young wheat seedlings from nearby weeds?”',
            a: 'By combining inter-row spatial masking with a lightweight YOLO11n/YOLOv8n detector trained on leaf morphology.',
          },
          {
            q: '“Does it hold up under harsh Algerian sunlight and dust?”',
            a: 'Yes, through photometric data augmentation (harsh sunlight, shadows, ochre soil tones) and normalized ExG indices.',
          },
          {
            q: '“What is the hardware cost to retrofit a real sprayer?”',
            a: 'Under 35,000 DZD per unit (IP65 camera + Raspberry Pi/mini-PC + ESP32 relay board wired to existing 12V sprayer valves).',
          },
        ],
        roadmapTitle: "Full roadmap: from ARC'26 prototype to field production",
        roadmapSteps: [
          {
            phase: "Phase 1 · ARC'26",
            title: 'Software & ONNX Prototype',
            desc: 'Trained YOLO/ONNX model running offline in-browser with live herbicide savings metrics.',
          },
          {
            phase: 'Phase 2 · Q1 2027',
            title: 'Local Algerian Dataset',
            desc: 'Collect 2,000+ field images across Mitidja, Sétif, and Biskra pilot farms with ITGC.',
          },
          {
            phase: 'Phase 3 · Q2 2027',
            title: 'Edge Box & Solenoid Valves',
            desc: 'IP65 rugged enclosure + ESP32 switching 12V boom sections every 50 cm.',
          },
          {
            phase: 'Phase 4 · Q3–Q4 2027',
            title: 'Production & Cooperatives',
            desc: 'Affordable retrofit kit for existing sprayers distributed via CCLS and agricultural cooperatives.',
          },
        ],
      },
    },
    dossier: {
      kicker: 'Official submission preparation · Dec 16–17, 2026',
      title: "My ARC'26 Registration Dossier",
      exportBtn: 'Export (.md)',
      portalBtn: 'Finish on arc.nit-edu.net',
      section1Title: '01. Registration details',
      section2Title: '02. Guided Abstract Editor',
      step4Title: 'Step 4 · Message to the organisers',
      step4Sub: 'Paste into the final registration step before setting your password',
      abstractTitle: 'Abstract (participant portal)',
      checklistTitle: 'Preparation checklist',
      copyBtn: 'Copy',
      copiedBtn: 'Copied',
    },
    timeline: {
      kicker: 'Roadmap from Nov 30 to Dec 17, 2026',
      title: "Schedule & milestones to ARC'26",
      remoteTitle: 'Presentation-only registration (Remote or Pass-only)',
      remoteBody:
        'Since you registered without the accommodation/catering package, focus 100% on a crisp live demo and strong timing.',
      remoteTips: [
        'If presenting remotely: keep this app open with best.onnx preloaded and have an MP4 backup video ready.',
        'If presenting in person: arrive 45 min early with 100% laptop charge, HDMI adapter, and backup USB drive.',
        'Submit your abstract and download your badge directly inside the participant portal after creating your password.',
      ],
    },
    footer: {
      note: "ARC'26 Studio · Candidate prep for Numidia Institute of Technology (Rahmania, Algiers)",
      officialSite: "ARC'26 Official Site",
      registerLink: 'Online Registration',
    },
  },
};
