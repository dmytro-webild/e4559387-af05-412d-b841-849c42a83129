import type { Language } from "@/utils/languageContext";

export type ServiceIconKey =
  | "shield"
  | "sparkles"
  | "anchor"
  | "smile"
  | "align"
  | "heart"
  | "droplets"
  | "phone";

export type ServiceCategoryKey = "all" | "preventive" | "aesthetic" | "urgent";

export type DentalService = {
  id: string;
  number: string;
  category: Exclude<ServiceCategoryKey, "all">;
  icon: ServiceIconKey;
  title: string;
  shortDescription: string;
  expandedIntro: string;
  benefits: string[];
  whenToConsider: string;
  imageSrc: string;
  imageAlt: string;
  ctaText: string;
  isEmergency?: boolean;
  emergencySymptoms?: string[];
};

export type TechItem = {
  id: string;
  number: string;
  icon: "scan" | "camera" | "waves" | "box";
  title: string;
  summary: string;
  detail: string;
  patientBenefit: string;
  imageSrc: string;
  imageAlt: string;
};

export type FirstVisitStep = {
  number: string;
  icon: "message" | "search" | "check";
  title: string;
  description: string;
  detail: string;
};

export type ClinicInfo = {
  phoneDisplay: string;
  phoneHref: string;
  email: string;
  address: string[];
};

export const CLINIC_INFO: ClinicInfo = {
  phoneDisplay: "+00 000 000 000",
  phoneHref: "tel:+00000000000",
  email: "info@rivaune.ca",
  address: ["1250, boul. René-Lévesque Ouest", "Montréal, QC H3B 4W8"],
};

export const CLINIC_TREATMENT_ROOM_IMAGE =
  "https://storage.googleapis.com/webild/users/user_3NosEXHUths7VHk9ulSCHsGiE5H/uploaded-1798458001016-cptndt29.jpg";

export type SiteContent = {
  nav: {
    brand: string;
    cta: string;
    menuText: string;
    closeText: string;
    items: { name: string; href: string }[];
  };
  hero: {
    title: string;
    subtitle: string;
    script: string;
    labelLeft: string;
    labelRight: string;
    marquee: string[];
    imageSrc: string;
    imageAlt: string;
    cta: string;
    secondaryCta: string;
    scrollHint: string;
  };
  servicesNight: {
    ariaLabel: string;
    cta: string;
    exploreLabel: string;
    overviewImageSrc: string;
    overviewImageAlt: string;
  };
  servicesShowcase: {
    eyebrow: string;
    title: string;
    script: string;
    intro: string;
    filters: { key: ServiceCategoryKey; label: string }[];
    benefitsLabel: string;
    whenLabel: string;
    expandLabel: string;
    collapseLabel: string;
    emergencyBadge: string;
    emergencyCallLabel: string;
    emergencyNote: string;
    items: DentalService[];
  };
  ourClinic: {
    eyebrow: string;
    title: string;
    script: string;
    lead: string;
    body: string;
    highlights: { label: string; text: string }[];
    ctaText: string;
    imageSrc: string;
    imageAlt: string;
    imageCaption: string;
  };
  gallery: {
    word: string;
    quote: string;
    credit: string;
    imageSrc: string;
    imageAlt: string;
    items: { title: string; imageSrc: string; imageAlt: string }[];
  };
  technology: {
    eyebrow: string;
    title: string;
    script: string;
    intro: string;
    benefitLabel: string;
    ctaText: string;
    items: TechItem[];
  };
  firstVisit: {
    eyebrow: string;
    title: string;
    script: string;
    intro: string;
    closingNote: string;
    ctaText: string;
    steps: FirstVisitStep[];
  };
  team: {
    title: string;
    script: string;
    items: { name: string; role: string; imageSrc: string; imageAlt: string }[];
  };
  metrics: {
    title: string;
    items: { value: number; prefix?: string; suffix?: string; label: string }[];
  };
  testimonials: {
    ariaLabel: string;
    items: { quote: string; name: string; role: string }[];
    imageSrc: string;
    imageAlt: string;
  };
  contact: {
    title: string;
    script: string;
    submitText: string;
    options: string[];
    labels: {
      name: string;
      email: string;
      enquiry: string;
      message: string;
      sending: string;
      sent: string;
      error: string;
      thanks: string;
    };
    details: { label: string; value: string }[];
    emergencyCalloutTitle: string;
    emergencyCalloutBody: string;
    emergencyCalloutButton: string;
    imageSrc: string;
    imageAlt: string;
  };
  footer: {
    brand: string;
    legal: string;
    toTopText: string;
    columns: { title: string; links: { text: string; href: string }[] }[];
  };
};

export const SITE_CONTENT: Record<Language, SiteContent> = {
  fr: {
    nav: {
      brand: "Rivaune",
      cta: "Prendre rendez-vous",
      menuText: "Menu",
      closeText: "Fermer",
      items: [
        { name: "Services", href: "#services-details" },
        { name: "Notre clinique", href: "#our-clinic" },
        { name: "Technologie", href: "#our-technology" },
        { name: "Première visite", href: "#first-visit" },
        { name: "Équipe", href: "#team-framed-portraits" },
        { name: "Contact", href: "#contact-plum-form" },
      ],
    },
    hero: {
      title: "Un sourire en santé commence ici.",
      subtitle:
        "Des soins dentaires d'exception, une technologie de pointe et une approche personnelle au cœur de Montréal.",
      script: "Rivaune",
      labelLeft: "Rivaune — Clinique dentaire",
      labelRight: "Montréal",
      marquee: ["Soins doux", "Précision numérique", "Approche humaine"],
      imageSrc:
        "photo://bright minimalist luxury dental clinic reception white marble glass natural daylight ice blue",
      imageAlt:
        "Réception lumineuse et moderne de la clinique dentaire Rivaune avec marbre blanc, verre et lumière naturelle",
      cta: "Prendre rendez-vous",
      secondaryCta: "Découvrir nos soins",
      scrollHint: "Défiler",
    },
    servicesNight: {
      ariaLabel: "Aperçu de nos huit soins dentaires",
      cta: "Prendre RDV",
      exploreLabel: "Voir les détails des soins",
      overviewImageSrc:
        "https://img.b2bpic.net/free-photo/empty-cabinet-private-facility-equipped-with-x-ray-machine-modern-tools_482257-102935.jpg",
      overviewImageAlt:
        "Empty cabinet in a private facility equipped with x ray machine and modern tools",
    },
    servicesShowcase: {
      eyebrow: "Nos soins dentaires",
      title: "Huit services pensés pour vous",
      script: "sur mesure",
      intro:
        "Des soins préventifs du quotidien aux traitements plus spécialisés, chaque rendez-vous est expliqué clairement et adapté à vos besoins, à votre rythme.",
      filters: [
        { key: "all", label: "Tous les soins (8)" },
        { key: "preventive", label: "Prévention et santé" },
        { key: "aesthetic", label: "Esthétique et alignement" },
        { key: "urgent", label: "Urgence" },
      ],
      benefitsLabel: "Les avantages",
      whenLabel: "Quand consulter",
      expandLabel: "En savoir plus",
      collapseLabel: "Réduire",
      emergencyBadge: "Priorité urgence",
      emergencyCallLabel: "Appeler la clinique",
      emergencyNote:
        "En cas de douleur intense, d'enflure ou de dent cassée, téléphonez-nous directement pour qu'on puisse vous conseiller et vous offrir un rendez-vous dès que possible.",
      items: [
        {
          id: "general-dentistry",
          number: "01",
          category: "preventive",
          icon: "shield",
          title: "Dentisterie générale",
          shortDescription:
            "Examens dentaires réguliers, nettoyages professionnels et obturations pour les adultes et les familles.",
          expandedIntro:
            "La dentisterie générale est la base d'une bouche en santé tout au long de la vie. Nous prenons le temps de vérifier l'état de vos dents et de vos gencives, de retirer le tartre accumulé et d'intervenir tôt afin de prévenir les problèmes plus importants.",
          benefits: [
            "Examens complets et suivis adaptés à chaque étape de la vie",
            "Nettoyages professionnels doux pour protéger l'émail et les gencives",
            "Obturations discrètes pour réparer une dent cariée ou abîmée",
            "Conseils simples et réalistes pour votre hygiène à la maison",
          ],
          whenToConsider:
            "Pour votre examen périodique, un nettoyage de routine, une sensibilité nouvelle ou le suivi de toute la famille.",
          imageSrc:
            "https://img.b2bpic.net/free-photo/closeup-african-american-pediatrician-doctor-writing-ill-diagnostic-clipboard-explaining-healthcare-treatment-parent-clinical-appointment-hospital-office-therapist-with-face-mask_482257-28718.jpg",
          imageAlt: "Closeup of african american pediatrician doctor writing ill diagnostic on clipboard explaining healthcare treatment to p",
          ctaText: "Réserver un examen",
        },
        {
          id: "cosmetic-dentistry",
          number: "02",
          category: "aesthetic",
          icon: "sparkles",
          title: "Dentisterie esthétique",
          shortDescription:
            "Blanchiment des dents, facettes et améliorations esthétiques de la forme et de la couleur de vos dents.",
          expandedIntro:
            "Chaque sourire est unique. Nous proposons des options esthétiques personnalisées — du blanchiment encadré jusqu'aux facettes fines — pensées pour s'harmoniser avec votre visage et rehausser naturellement votre confiance.",
          benefits: [
            "Blanchiment professionnel encadré en fonction de la sensibilité de vos dents",
            "Facettes et corrections de forme pour un sourire plus équilibré",
            "Approche mesurée qui respecte l'apparence naturelle de vos dents",
            "Plan esthétique établi ensemble selon vos objectifs et votre budget",
          ],
          whenToConsider:
            "Si vous souhaitez raviver la teinte de vos dents, adoucir des irrégularités ou discuter de la forme de votre sourire.",
          imageSrc:
            "https://img.b2bpic.net/free-photo/young-latin-woman-smiling-confident-standing-street_839833-34758.jpg",
          imageAlt: "Young latin woman smiling confident standing at street",
          ctaText: "Discuter de mon sourire",
        },
        {
          id: "dental-implants",
          number: "03",
          category: "preventive",
          icon: "anchor",
          title: "Implants dentaires",
          shortDescription:
            "Solutions fixes de remplacement pour les patients à qui il manque une ou plusieurs dents.",
          expandedIntro:
            "Un implant dentaire agit comme une racine artificielle sur laquelle on fixe une couronne ou un pont. Avant toute chose, nous évaluons attentivement votre bouche et votre structure osseuse afin d'établir un plan de traitement personnalisé.",
          benefits: [
            "Remplacement fixe conçu pour s'intégrer naturellement à votre mastication",
            "Aide à préserver l'équilibre entre les dents voisines",
            "Planification individualisée soutenue par l'imagerie 3D au besoin",
            "Suivi clair à chaque étape, de la première évaluation à la restauration finale",
          ],
          whenToConsider:
            "Si vous avez une ou plusieurs dents manquantes et recherchez une solution fixe pour retrouver confort et fonction.",
          imageSrc:
            "https://img.b2bpic.net/free-photo/top-view-career-guidance-items-dentists_23-2149443487.jpg",
          imageAlt: "Modèle de planification d'implant dentaire dans une salle de consultation moderne",
          ctaText: "Planifier une évaluation",
        },
        {
          id: "clear-aligners",
          number: "04",
          category: "aesthetic",
          icon: "smile",
          title: "Aligneurs transparents",
          shortDescription:
            "Gouttières amovibles et presque invisibles conçues pour aligner progressivement les dents.",
          expandedIntro:
            "Les aligneurs transparents offrent une façon discrète de redresser graduellement vos dents sans broches métalliques. Vous les retirez pour manger et brosser vos dents, ce qui s'intègre facilement au quotidien.",
          benefits: [
            "Apparence très discrète pour les études, le travail et les sorties",
            "Gouttières amovibles pour faciliter les repas et le brossage habituel",
            "Série de plateaux sur mesure qui guident les dents étape par étape",
            "Suivis réguliers pour observer l'évolution et ajuster au besoin",
          ],
          whenToConsider:
            "Si vous remarquez un léger chevauchement ou des espaces entre vos dents et préférez une approche discrète.",
          imageSrc:
            "https://img.b2bpic.net/free-photo/dentures-placed-table-laboratory_1150-19651.jpg",
          imageAlt: "Gouttière d'alignement dentaire transparente présentée sur un fond clair",
          ctaText: "Vérifier mon admissibilité",
        },
        {
          id: "orthodontics",
          number: "05",
          category: "aesthetic",
          icon: "align",
          title: "Orthodontie",
          shortDescription:
            "Appareils orthodontiques et correction de l'occlusion pour les enfants, les adolescents et les adultes.",
          expandedIntro:
            "Bien au-delà de l'esthétique, l'orthodontie vise un bon alignement des dents et une occlusion équilibrée. Nous élaborons un plan de traitement réfléchi pour favoriser une mastication confortable et un entretien plus simple.",
          benefits: [
            "Options adaptées aux enfants, aux adolescents et aux adultes",
            "Correction de l'alignement dentaire et de la façon dont les mâchoires s'emboîtent",
            "Plan de traitement clair et progressif présenté avant de commencer",
            "Facilite l'hygiène quotidienne sur le long terme",
          ],
          whenToConsider:
            "Pour un suivi orthodontique chez l'enfant, des dents qui se chevauchent ou une gêne liée à l'occlusion.",
          imageSrc:
            "https://img.b2bpic.net/free-photo/dentist-talking-worried-woman-dental-checkup_329181-20771.jpg",
          imageAlt: "Dentist talking to worried woman during dental checkup",
          ctaText: "Demander une consultation",
        },
        {
          id: "root-canal-treatment",
          number: "06",
          category: "preventive",
          icon: "heart",
          title: "Traitement de canal",
          shortDescription:
            "Traitement d'une infection à l'intérieur d'une dent afin de contribuer à préserver votre dent naturelle.",
          expandedIntro:
            "Lorsqu'une carie profonde ou une fissure atteint l'intérieur de la dent, une infection peut s'installer. Le traitement de canal consiste simplement à nettoyer doucement l'intérieur de la dent, à la désinfecter et à la refermer pour vous aider à la conserver.",
          benefits: [
            "Vise à sauver votre dent naturelle plutôt que de la retirer",
            "Permet de soulager la sensibilité ou la douleur liée à l'infection",
            "Procédure réalisée sous anesthésie locale dans un climat calme",
            "Explications simples à chaque étape pour savoir exactement à quoi vous attendre",
          ],
          whenToConsider:
            "En cas de douleur persistante au chaud ou au froid, de sensibilité à la mastication ou sur recommandation après examen.",
          imageSrc:
            "https://img.b2bpic.net/free-photo/well-organized-empty-medical-cabinet-ready-healthcare-services_482257-124048.jpg",
          imageAlt: "Well organized empty medical cabinet ready for healthcare services",
          ctaText: "Prendre rendez-vous",
        },
        {
          id: "gum-treatment",
          number: "07",
          category: "preventive",
          icon: "droplets",
          title: "Soins des gencives",
          shortDescription:
            "Nettoyage en profondeur et soins parodontaux pour les gencives sensibles, douloureuses ou qui saignent.",
          expandedIntro:
            "Des gencives en santé soutiennent toute votre dentition. Si vos gencives sont rouges, sensibles ou saignent au brossage, un nettoyage en profondeur ciblé et un suivi régulier aident à calmer l'inflammation et à prévenir sa progression.",
          benefits: [
            "Nettoyage attentif sous la ligne des gencives pour retirer plaque et tartre",
            "Aide à réduire la sensibilité et les saignements au brossage",
            "Accompagnement préventif pour maintenir la santé des tissus qui soutiennent vos dents",
            "Rythme de suivi adapté à l'évolution de vos gencives",
          ],
          whenToConsider:
            "Si vous remarquez des saignements au brossage ou à la soie dentaire, de l'inconfort ou une sensibilité des gencives.",
          imageSrc:
            "https://img.b2bpic.net/free-photo/female-doctor-standing-holding-box_107420-73955.jpg",
          imageAlt: "Female doctor standing and holding a box",
          ctaText: "Consulter pour mes gencives",
        },
        {
          id: "emergency-dentistry",
          number: "08",
          category: "urgent",
          icon: "phone",
          title: "Urgence dentaire",
          shortDescription:
            "Assistance dentaire pour une douleur sévère, de l'enflure ou une dent cassée, avec un contact rapide et facile à trouver.",
          expandedIntro:
            "Une urgence dentaire ne choisit jamais le bon moment. Nous faisons notre possible pour évaluer rapidement les situations urgentes, vous guider sur les gestes à adopter en attendant et soulager votre inconfort en toute sécurité.",
          benefits: [
            "Évaluation rapide en cas de douleur aiguë, d'enflure ou de traumatisme dentaire",
            "Conseils clairs au téléphone dès votre premier appel",
            "Stabilisation et soins ciblés pour protéger vos dents et votre confort",
            "Numéro de contact bien visible pour ne pas perdre de temps",
          ],
          whenToConsider:
            "Douleur dentaire intense, enflure du visage ou des gencives, dent fracturée, couronne ou plombage délogé.",
          emergencySymptoms: [
            "Douleur dentaire intense",
            "Enflure de la gencive ou de la joue",
            "Dent cassée ou fêlée",
            "Plombage ou couronne tombé",
          ],
          imageSrc:
            "https://img.b2bpic.net/free-photo/portrait-pretty-medical-nurse-smiling-camera-hospital-office-wearing-blue-uniform-healthcare-practitioner-sitting-desk-using-computer-modern-clinic-looking-monitor-medicine_482257-15886.jpg",
          imageAlt: "Accueil de la clinique dentaire prêt à répondre aux demandes d'urgence",
          ctaText: "Demander une visite urgente",
          isEmergency: true,
        },
      ],
    },
    ourClinic: {
      eyebrow: "Notre clinique",
      title: "Un lieu lumineux, pensé pour vous mettre à l'aise",
      script: "bienveillance",
      lead: "Dès votre arrivée, nous souhaitons que votre visite soit calme, claire et respectueuse de votre rythme.",
      body: "Rivaune réunit des installations modernes, des salles de soin épurées et une équipe attentive qui privilégie l'écoute. Que ce soit pour une visite de routine ou un plan de soin plus complet, tout est pensé pour rendre votre expérience aussi confortable que rassurante.",
      highlights: [
        {
          label: "Environnement apaisant",
          text: "Espaces lumineux, design épuré et ambiance sereine pour diminuer le stress d'un rendez-vous.",
        },
        {
          label: "Salles modernes",
          text: "Équipement récent et confort du fauteuil pensés pour le bien-être de chaque patient.",
        },
        {
          label: "Écoute avant tout",
          text: "Nous prenons le temps de répondre à toutes vos questions sans vous presser.",
        },
      ],
      ctaText: "Découvrir notre technologie",
      imageSrc: CLINIC_TREATMENT_ROOM_IMAGE,
      imageAlt:
        "Salle de traitement lumineuse chez Rivaune avec fauteuil dentaire bleu marine et écran de radiographie numérique",
      imageCaption: "Salle de soin · Rivaune Montréal",
    },
    gallery: {
      word: "RIVAUNE",
      quote: "Un environnement moderne et accueillant, conçu pour des soins dentaires attentifs et sans précipitation.",
      credit: "Rivaune — Clinique dentaire, Montréal",
      imageSrc:
        "https://img.b2bpic.net/free-photo/two-leather-yellow-armchairs-coffee-table-restaurant_140725-8902.jpg",
      imageAlt: "Espace lounge et couloir lumineux d'une clinique dentaire moderne",
      items: [
        {
          title: "Salle de soin lumineuse",
          imageSrc:
            "https://img.b2bpic.net/free-photo/senior-orthodontist-woman-with-face-mask-explaining-dentistry-radiography-patient-discussing-oral-treatment-prevent-infection-medical-examination-dental-office-stomatology-concept_482257-39544.jpg",
          imageAlt: "Senior orthodontist woman with face mask explaining dentistry radiography to patient discussing oral treatment to preven",
        },
        {
          title: "Accueil chaleureux",
          imageSrc:
            "https://img.b2bpic.net/free-photo/nobody-cabinet-with-documents-computer_482257-27156.jpg",
          imageAlt: "Comptoir d'accueil moderne et épuré de la clinique",
        },
        {
          title: "Espace consultation",
          imageSrc:
            "https://img.b2bpic.net/free-photo/professional-medic-woman-patient-medical-consultation_482257-118066.jpg",
          imageAlt: "Consultation personnalisée avec visualisation des images à l'écran",
        },
        {
          title: "Stérilisation et rigueur",
          imageSrc:
            "https://img.b2bpic.net/free-photo/dentist-takes-instruments-doctor-protective-gloves-tool-lies-table_1157-40910.jpg",
          imageAlt: "Dentist takes the instruments. Doctor in protective gloves.Tool lies on the table",
        },
      ],
    },
    technology: {
      eyebrow: "Notre technologie",
      title: "Des outils modernes au service de votre confort",
      script: "précision",
      intro:
        "Nous nous appuyons sur des technologies dentaires actuelles pour vous montrer clairement ce qui se passe, appuyer nos observations et proposer des options adaptées à votre situation.",
      benefitLabel: "Ce que ça change pour vous",
      ctaText: "Prendre rendez-vous",
      items: [
        {
          id: "digital-xrays",
          number: "01",
          icon: "scan",
          title: "Radiographies numériques",
          summary: "Des images affichées à l'écran en quelques secondes.",
          detail:
            "Les radiographies numériques permettent de visualiser rapidement vos dents et les structures environnantes directement sur l'écran de la salle de soin, sans attente inutile.",
          patientBenefit: "Un examen plus fluide et des explications illustrées sur-le-champ.",
          imageSrc:
            "https://img.b2bpic.net/free-photo/young-male-dentist-examining-x-ray-with-female-patient_107420-74130.jpg",
          imageAlt: "Young male dentist examining X-ray with the female patient",
        },
        {
          id: "intraoral-cameras",
          number: "02",
          icon: "camera",
          title: "Caméras intraorales",
          summary: "Vous voyez exactement ce que votre dentiste voit.",
          detail:
            "Cette petite caméra montre en gros plan l'intérieur de votre bouche sur l'écran. C'est beaucoup plus simple de comprendre une petite fissure, une usure ou un besoin de soin quand on peut l'observer soi-même.",
          patientBenefit: "Des décisions éclairées en toute transparence, sans termes compliqués.",
          imageSrc:
            "https://img.b2bpic.net/free-photo/high-angle-dental-tools-arrangement_23-2149164339.jpg",
          imageAlt: "Caméra intraorale moderne utilisée lors d'une consultation dentaire",
        },
        {
          id: "laser-dentistry",
          number: "03",
          icon: "waves",
          title: "Dentisterie au laser",
          summary: "Une option douce pour certains traitements ciblés.",
          detail:
            "Pour des interventions choisies — notamment certains soins des gencives ou petites retouches — le laser dentaire peut offrir une approche plus délicate que les instruments traditionnels.",
          patientBenefit: "Une option confortable et précise lorsque votre situation s'y prête.",
          imageSrc:
            "https://img.b2bpic.net/free-photo/young-hispanic-man-wearing-scientist-uniform-using-microscope-laboratory_839833-4089.jpg",
          imageAlt: "Young hispanic man wearing scientist uniform using microscope at laboratory",
        },
        {
          id: "3d-imaging",
          number: "04",
          icon: "box",
          title: "Imagerie 3D",
          summary: "Une vue plus complète pour la planification des implants.",
          detail:
            "L'imagerie 3D offre une perspective en volume de vos mâchoires et de vos dents. Elle est particulièrement utile pour évaluer avec soin l'emplacement et les étapes d'un projet d'implant dentaire.",
          patientBenefit: "Une planification plus complète et rassurante avant d'entreprendre un soin.",
          imageSrc:
            "https://img.b2bpic.net/free-photo/dentist-equipment_23-2148105074.jpg",
          imageAlt: "Système d'imagerie dentaire 3D dans une clinique contemporaine",
        },
      ],
    },
    firstVisit: {
      eyebrow: "Votre première visite",
      title: "Trois étapes simples, sans surprise",
      script: "en toute clarté",
      intro:
        "Que vous n'ayez pas vu de dentiste depuis quelques mois ou plusieurs années, vous êtes les bienvenus sans jugement. Voici comment se déroule votre premier rendez-vous.",
      closingNote: "Aucun traitement n'est commencé sans votre accord clair et vos questions répondues.",
      ctaText: "Réserver ma première visite",
      steps: [
        {
          number: "01",
          icon: "message",
          title: "On discute d'abord",
          description:
            "Nous prenons le temps d'écouter vos questions, vos inquiétudes et vos objectifs pour votre sourire.",
          detail: "Vos antécédents, votre niveau de confort et vos priorités guident toute la rencontre.",
        },
        {
          number: "02",
          icon: "search",
          title: "On examine avec soin",
          description:
            "Nous effectuons un examen complet de votre bouche et prenons des radiographies seulement lorsque c'est nécessaire.",
          detail: "Avec nos écrans et nos images claires, nous vous expliquons nos observations en mots simples.",
        },
        {
          number: "03",
          icon: "check",
          title: "Vous décidez",
          description:
            "Nous vous présentons un plan de traitement clair avec les options possibles et les coûts estimés avant tout soin.",
          detail: "Vous repartez avec toutes les informations en main pour avancer à votre rythme.",
        },
      ],
    },
    team: {
      title: "Notre équipe",
      script: "à votre écoute",
      items: [
        {
          name: "Dr Julien Garnier",
          role: "Implantologie et soins généraux",
          imageSrc:
            "https://img.b2bpic.net/free-photo/close-up-happy-male-dentist-looking-camera_23-2147862093.jpg",
          imageAlt: "Portrait du Dr Julien Garnier, dentiste",
        },
        {
          name: "Dre Manon Fournier",
          role: "Orthodontie et aligneurs",
          imageSrc:
            "https://img.b2bpic.net/free-photo/beautiful-girl-sitting-dentist-s-office_1157-23501.jpg",
          imageAlt: "Portrait de la Dre Manon Fournier",
        },
        {
          name: "Dr Thomas Martin",
          role: "Dentisterie esthétique",
          imageSrc:
            "https://img.b2bpic.net/free-photo/mid-adult-man-receiving-dental-treatment-from-female-dentist-clinic_662251-2555.jpg",
          imageAlt: "Dentiste réalisant un soin attentif en clinique",
        },
        {
          name: "Dre Claire Moreau",
          role: "Endodontie et soins doux",
          imageSrc:
            "https://img.b2bpic.net/free-photo/woman-with-doctor-cosmetology-studio_1157-33844.jpg",
          imageAlt: "Dre Claire Moreau en consultation",
        },
        {
          name: "Dr Maxime Bernard",
          role: "Soins des gencives",
          imageSrc:
            "https://img.b2bpic.net/free-photo/doctor-interacting-with-patient-medical-office-hospital_1170-2093.jpg",
          imageAlt: "Dentiste échangeant avec un patient",
        },
        {
          name: "Dre Léa Mercier",
          role: "Prévention et hygiène",
          imageSrc:
            "https://img.b2bpic.net/free-photo/portrait-smiling-male-dentist-with-dental-tools_23-2147862088.jpg",
          imageAlt: "Membre de l'équipe clinique Rivaune",
        },
      ],
    },
    metrics: {
      title: "Rivaune en quelques repères",
      items: [
        { value: 8, label: "Soins dentaires sous un même toit" },
        { value: 4, label: "Technologies de diagnostic et de soin" },
        { value: 3, label: "Étapes simples pour votre première visite" },
      ],
    },
    testimonials: {
      ariaLabel: "Témoignages de patients",
      items: [
        {
          quote:
            "On a pris le temps de tout m'expliquer à l'écran avant de commencer quoi que ce soit. Je me suis senti en confiance du début à la fin.",
          name: "Marc-Antoine L.",
          role: "Patient · Montréal",
        },
        {
          quote:
            "L'ambiance est calme et lumineuse, loin de l'idée qu'on se fait d'une clinique dentaire habituelle. L'équipe est vraiment attentive.",
          name: "Sarah M.",
          role: "Patiente · Montréal",
        },
        {
          quote:
            "J'avais repoussé mon suivi depuis des années. On m'a accueillie sans jugement avec un plan clair et facile à suivre.",
          name: "Émilie T.",
          role: "Patiente · Montréal",
        },
      ],
      imageSrc:
        "https://img.b2bpic.net/free-photo/abstract-blur-hospital-clinic-interior_1203-7891.jpg",
      imageAlt: "Espace d'accueil lumineux et apaisant de la clinique dentaire",
    },
    contact: {
      title: "Prendre rendez-vous",
      script: "Rivaune",
      submitText: "Envoyer ma demande",
      options: [
        "Dentisterie générale",
        "Dentisterie esthétique",
        "Implants dentaires",
        "Aligneurs transparents",
        "Orthodontie",
        "Traitement de canal",
        "Soins des gencives",
        "Urgence dentaire",
        "Autre question",
      ],
      labels: {
        name: "Nom complet",
        email: "Courriel",
        enquiry: "Soin souhaité",
        message: "Parlez-nous de vos besoins",
        sending: "Envoi en cours...",
        sent: "Demande envoyée",
        error: "Non envoyé, veuillez réessayer",
        thanks: "Merci ! Notre équipe vous contactera rapidement.",
      },
      details: [
        { label: "Téléphone", value: CLINIC_INFO.phoneDisplay },
        { label: "Courriel", value: CLINIC_INFO.email },
        { label: "Adresse", value: "1250, boul. René-Lévesque Ouest, Montréal, QC H3B 4W8" },
        { label: "Langues", value: "Français et anglais" },
      ],
      emergencyCalloutTitle: "Besoin d'une urgence dentaire ?",
      emergencyCalloutBody:
        "Douleur sévère, enflure ou dent cassée : appelez-nous directement pour un accompagnement rapide.",
      emergencyCalloutButton: "Appeler maintenant",
      imageSrc:
        "https://img.b2bpic.net/free-photo/close-up-dentist-pointing-digital-tablet-screen-female-patient_23-2147879190.jpg",
      imageAlt: "Close-up of a dentist pointing on digital tablet screen to female patient",
    },
    footer: {
      brand: "Rivaune — Clinique dentaire",
      legal: "© 2026 Rivaune — Clinique dentaire. Tous droits réservés.",
      toTopText: "Haut de page",
      columns: [
        {
          title: "Soins",
          links: [
            { text: "Les 8 services", href: "#services-details" },
            { text: "Urgence dentaire", href: "#emergency-dentistry" },
            { text: "Notre technologie", href: "#our-technology" },
          ],
        },
        {
          title: "La clinique",
          links: [
            { text: "Notre clinique", href: "#our-clinic" },
            { text: "Votre première visite", href: "#first-visit" },
            { text: "Notre équipe", href: "#team-framed-portraits" },
            { text: "Prendre rendez-vous", href: "#contact-plum-form" },
          ],
        },
        {
          title: "Informations",
          links: [
            { text: "Témoignages", href: "#testimonial" },
            { text: "Confidentialité", href: "#" },
            { text: "Conditions", href: "#" },
          ],
        },
      ],
    },
  },
  en: {
    nav: {
      brand: "Rivaune",
      cta: "Book Appointment",
      menuText: "Menu",
      closeText: "Close",
      items: [
        { name: "Services", href: "#services-details" },
        { name: "Our Clinic", href: "#our-clinic" },
        { name: "Technology", href: "#our-technology" },
        { name: "First Visit", href: "#first-visit" },
        { name: "Team", href: "#team-framed-portraits" },
        { name: "Contact", href: "#contact-plum-form" },
      ],
    },
    hero: {
      title: "A Healthier Smile Starts Here.",
      subtitle:
        "Exceptional dental care, advanced technology and a personal approach in the heart of Montreal.",
      script: "Rivaune",
      labelLeft: "Rivaune Dental Clinic",
      labelRight: "Montreal",
      marquee: ["Gentle care", "Digital precision", "Personal approach"],
      imageSrc:
        "photo://bright minimalist luxury dental clinic reception white marble glass natural daylight ice blue",
      imageAlt:
        "Bright modern luxury dental clinic reception with white marble desk, glass panels, and soft natural daylight",
      cta: "Book an Appointment",
      secondaryCta: "Explore Services",
      scrollHint: "Scroll",
    },
    servicesNight: {
      ariaLabel: "Overview of our eight dental services",
      cta: "Book Visit",
      exploreLabel: "Explore full service details",
      overviewImageSrc:
        "https://img.b2bpic.net/free-photo/happy-young-woman-sitting-dental-chair_23-2147862029.jpg",
      overviewImageAlt:
        "Happy young woman sitting on dental chair",
    },
    servicesShowcase: {
      eyebrow: "Our Dental Services",
      title: "Eight services centered on you",
      script: "personalized",
      intro:
        "From everyday preventive visits to restorative and aesthetic care, every appointment is explained clearly and tailored to your comfort and goals.",
      filters: [
        { key: "all", label: "All services (8)" },
        { key: "preventive", label: "Preventive & Health" },
        { key: "aesthetic", label: "Aesthetic & Alignment" },
        { key: "urgent", label: "Emergency" },
      ],
      benefitsLabel: "Key benefits",
      whenLabel: "When to consider it",
      expandLabel: "Read more",
      collapseLabel: "Show less",
      emergencyBadge: "Urgent care",
      emergencyCallLabel: "Call the clinic",
      emergencyNote:
        "If you are experiencing severe tooth pain, swelling, or a broken tooth, call us directly so our team can guide you and arrange prompt assistance.",
      items: [
        {
          id: "general-dentistry",
          number: "01",
          category: "preventive",
          icon: "shield",
          title: "General Dentistry",
          shortDescription:
            "Routine dental examinations, professional cleanings, and fillings for individuals and families.",
          expandedIntro:
            "General dentistry forms the foundation of long-term oral health. We focus on preventive care—checking your teeth and gums closely, removing plaque and tartar buildup, and catching small concerns early so your teeth stay healthy.",
          benefits: [
            "Routine examinations tailored to every stage of life",
            "Gentle professional cleanings to support healthy teeth and gums",
            "Natural-looking fillings to repair cavities or minor wear",
            "Practical, easy-to-follow tips for everyday oral care at home",
          ],
          whenToConsider:
            "For regular checkups, cleanings, mild sensitivity, or ongoing preventive care for the whole family.",
          imageSrc:
            "https://img.b2bpic.net/free-photo/dentist-treats-childs-tooth-using-rubber-dam-closeup-tooth-treatment_169016-67018.jpg",
          imageAlt: "The dentist treats the childs tooth using a rubber dam closeup of tooth treatment",
          ctaText: "Book a checkup",
        },
        {
          id: "cosmetic-dentistry",
          number: "02",
          category: "aesthetic",
          icon: "sparkles",
          title: "Cosmetic Dentistry",
          shortDescription:
            "Teeth whitening, veneers, and aesthetic improvements to tooth shape and colour.",
          expandedIntro:
            "Your smile should still look like you. We offer personalized cosmetic treatment options—from supervised teeth whitening to subtle veneers—designed to support smile confidence while respecting natural proportions.",
          benefits: [
            "Supervised teeth whitening matched to your tooth sensitivity",
            "Veneers and shape refinements for a more balanced look",
            "Subtle, individualized aesthetic planning tailored to your features",
            "Clear discussion of options, timelines, and costs before you decide",
          ],
          whenToConsider:
            "When you would like to refresh tooth colour, smooth minor uneven edges, or explore personalized aesthetic options.",
          imageSrc:
            "https://img.b2bpic.net/free-photo/young-woman-smiling-while-posing_176474-95622.jpg",
          imageAlt: "Young woman smiling while posing",
          ctaText: "Explore smile options",
        },
        {
          id: "dental-implants",
          number: "03",
          category: "preventive",
          icon: "anchor",
          title: "Dental Implants",
          shortDescription:
            "Fixed tooth replacement solutions for patients missing one or more teeth.",
          expandedIntro:
            "A dental implant serves as a small replacement root that supports a custom crown or bridge. Because every mouth is different, careful, individualized treatment planning helps ensure the restoration fits your bite, bone support, and goals.",
          benefits: [
            "Fixed replacement option designed for stable everyday chewing",
            "Helps maintain spacing and balance alongside neighbouring teeth",
            "Individualized planning supported by 3D imaging when appropriate",
            "Clear step-by-step guidance from assessment to final restoration",
          ],
          whenToConsider:
            "If you are missing one or more teeth and want a fixed, long-term replacement solution to discuss with your dentist.",
          imageSrc:
            "https://img.b2bpic.net/free-photo/female-dentist-holding-dental-model-hands-concept-dentistry-dental-treatment_169016-67216.jpg",
          imageAlt: "Female dentist holding dental model in hands concept of dentistry and dental treatment",
          ctaText: "Plan a consultation",
        },
        {
          id: "clear-aligners",
          number: "04",
          category: "aesthetic",
          icon: "smile",
          title: "Clear Aligners",
          shortDescription:
            "Removable, nearly invisible trays designed to gradually straighten teeth.",
          expandedIntro:
            "Clear aligners offer a discreet, convenient way to move teeth gradually without metal brackets. Because the trays are removable, eating and keeping up with your normal brushing and flossing routine stay simple.",
          benefits: [
            "Nearly invisible appearance suited to daily life, work, and social events",
            "Removable trays make meals and oral hygiene straightforward",
            "Custom series of trays planned to shift teeth step by step",
            "Regular check-ins to monitor progress and answer questions",
          ],
          whenToConsider:
            "If you have mild crowding or spacing and prefer a discreet, flexible alignment option.",
          imageSrc:
            "https://img.b2bpic.net/free-photo/close-up-dentist-instruments_23-2151053313.jpg",
          imageAlt: "Close up on dentist instruments",
          ctaText: "Ask about aligners",
        },
        {
          id: "orthodontics",
          number: "05",
          category: "aesthetic",
          icon: "align",
          title: "Orthodontics",
          shortDescription:
            "Braces and bite correction for children and adults focused on alignment and function.",
          expandedIntro:
            "Orthodontic care looks beyond appearance to how your teeth meet and function together. We provide thoughtful treatment planning for both children and adults to improve alignment, bite comfort, and ease of cleaning.",
          benefits: [
            "Braces and bite-correction options for children, teens, and adults",
            "Supports healthier bite function and more even tooth alignment",
            "Structured treatment plan reviewed carefully before getting started",
            "Makes long-term brushing and flossing easier to maintain",
          ],
          whenToConsider:
            "For a child's early orthodontic evaluation, crowded teeth, or concerns with how your upper and lower teeth meet.",
          imageSrc:
            "https://img.b2bpic.net/free-photo/dentist-showing-dental-jaw-female-patient-clinic_23-2147862036.jpg",
          imageAlt: "Dentist showing dental jaw to female patient in clinic",
          ctaText: "Book an assessment",
        },
        {
          id: "root-canal-treatment",
          number: "06",
          category: "preventive",
          icon: "heart",
          title: "Root Canal Treatment",
          shortDescription:
            "Treatment for infection inside a tooth to help preserve your natural tooth.",
          expandedIntro:
            "When deep decay or a crack reaches the soft tissue inside a tooth, an infection can develop. A root canal gently clears away the infected tissue, cleans the inside of the tooth, and seals it—giving your natural tooth the best chance to stay in place.",
          benefits: [
            "Designed to help preserve your natural tooth whenever possible",
            "Addresses the source of infection and related tooth discomfort",
            "Performed with local freezing in a calm, unhurried setting",
            "Explained in plain, reassuring language at every step",
          ],
          whenToConsider:
            "If you experience lingering sensitivity to hot or cold, tenderness when biting, or after an exam identifies deep decay.",
          imageSrc:
            "https://img.b2bpic.net/free-photo/dentist-preparing-work-patient_23-2148338154.jpg",
          imageAlt: "Dentist preparing to work on a patient",
          ctaText: "Request an appointment",
        },
        {
          id: "gum-treatment",
          number: "07",
          category: "preventive",
          icon: "droplets",
          title: "Gum Treatment",
          shortDescription:
            "Deep cleaning and periodontal care for sensitive, sore, or bleeding gums.",
          expandedIntro:
            "Healthy gums provide essential support for your teeth. If your gums feel tender, swollen, or bleed during brushing, targeted deep cleaning and preventive periodontal care help manage irritation and protect long-term gum health.",
          benefits: [
            "Thorough cleaning beneath the gumline to clear away plaque and tartar",
            "Helps soothe sensitive, sore, or bleeding gums over time",
            "Emphasizes prevention to protect the tissues supporting your teeth",
            "Customized maintenance schedule based on your gum health",
          ],
          whenToConsider:
            "If you notice bleeding when brushing or flossing, gum soreness, or lingering sensitivity along the gumline.",
          imageSrc:
            "https://img.b2bpic.net/free-photo/dentist-cleaning-child-s-teeth_23-2149195899.jpg",
          imageAlt: "Dentist cleaning childs teeth",
          ctaText: "Schedule gum care",
        },
        {
          id: "emergency-dentistry",
          number: "08",
          category: "urgent",
          icon: "phone",
          title: "Emergency Dentistry",
          shortDescription:
            "Prompt dental assistance for severe tooth pain, swelling, and broken teeth.",
          expandedIntro:
            "Dental emergencies are stressful and rarely happen at a convenient time. Our contact details stay easy to find so you can reach us right away, receive calm guidance on what to do next, and be seen as promptly as possible.",
          benefits: [
            "Responsive dental assistance for sudden pain, swelling, or broken teeth",
            "Practical guidance over the phone as soon as you call",
            "Focused care to address urgent discomfort and protect your tooth",
            "Direct emergency phone access clearly placed across the site",
          ],
          whenToConsider:
            "Severe toothache, facial or gum swelling, a cracked or knocked tooth, or a loose filling or crown.",
          emergencySymptoms: [
            "Severe tooth pain",
            "Gum or facial swelling",
            "Broken or chipped tooth",
            "Loose filling or crown",
          ],
          imageSrc:
            "photo://welcoming dental clinic reception desk calm lighting healthcare assistance",
          imageAlt: "Welcoming dental clinic desk ready to help patients with urgent concerns",
          ctaText: "Request urgent visit",
          isEmergency: true,
        },
      ],
    },
    ourClinic: {
      eyebrow: "Our Clinic",
      title: "A welcoming, modern space built around comfort",
      script: "calm care",
      lead: "From the moment you walk in, every detail is shaped to make your visit feel calm, clear, and unhurried.",
      body: "Rivaune combines modern facilities, bright private treatment rooms, and a patient-focused team that listens first. Whether you are visiting for routine preventive care or discussing a broader treatment plan, you can expect thoughtful guidance in a reassuring environment.",
      highlights: [
        {
          label: "Welcoming atmosphere",
          text: "Light-filled spaces and quiet, uncluttered rooms help ease the tension of a dental visit.",
        },
        {
          label: "Modern facilities",
          text: "Up-to-date equipment and ergonomic chairs support a smoother, more comfortable appointment.",
        },
        {
          label: "Patient-focused care",
          text: "Clear explanations and time for every question—never rushed, never pressured.",
        },
      ],
      ctaText: "Explore our technology",
      imageSrc: CLINIC_TREATMENT_ROOM_IMAGE,
      imageAlt:
        "Modern dental treatment room at Rivaune with navy chair and digital X-ray display",
      imageCaption: "Treatment room · Rivaune Montreal",
    },
    gallery: {
      word: "RIVAUNE",
      quote: "A calm, contemporary environment designed for thoughtful, patient-focused dental care.",
      credit: "Rivaune — Dental Clinic, Montreal",
      imageSrc:
        "photo://architectural modern dental clinic lounge daylight minimalist glass wood blue accents",
      imageAlt: "Bright architectural lounge and corridor of a modern dental clinic",
      items: [
        {
          title: "Private treatment suite",
          imageSrc:
            "photo://bright minimalist private dental treatment suite ergonomic chair clean white architecture",
          imageAlt: "Bright, minimalist private dental treatment suite",
        },
        {
          title: "Calm reception area",
          imageSrc:
            "photo://minimalist luxury dental clinic reception desk white stone soft blue light",
          imageAlt: "Clean minimalist dental clinic reception area",
        },
        {
          title: "Consultation space",
          imageSrc:
            "photo://dentist discussing digital xray on screen with patient clean modern room",
          imageAlt: "Dentist reviewing images with a patient during a consultation",
        },
        {
          title: "Clean clinical standards",
          imageSrc:
            "photo://organized sterile modern dental instruments stainless steel clean clinical surface",
          imageAlt: "Neatly prepared dental instruments in a clean clinical setting",
        },
      ],
    },
    technology: {
      eyebrow: "Our Technology",
      title: "Clearer tools for more informed care",
      script: "precision",
      intro:
        "Modern dental equipment helps us look more closely, explain what we find in plain language, and plan treatments thoughtfully alongside you.",
      benefitLabel: "How this helps you",
      ctaText: "Book an appointment",
      items: [
        {
          id: "digital-xrays",
          number: "01",
          icon: "scan",
          title: "Digital X-rays",
          summary: "Images displayed on screen within seconds.",
          detail:
            "Digital X-rays appear almost instantly on the chairside screen, allowing your dentist to review your teeth clearly without unnecessary waiting.",
          patientBenefit: "Smoother appointments and clear visual explanations on the spot.",
          imageSrc:
            "photo://dentist reviewing digital dental xray monitor clean blue clinic",
          imageAlt: "Monitor displaying a digital dental X-ray inside a bright clinic",
        },
        {
          id: "intraoral-cameras",
          number: "02",
          icon: "camera",
          title: "Intraoral cameras",
          summary: "Allow patients to see what their dentist sees.",
          detail:
            "A compact camera displays crisp close-up views of your teeth on screen, making it much easier to understand small cracks, wear, or areas that need attention.",
          patientBenefit: "Transparent conversations where you can see the full picture yourself.",
          imageSrc:
            "photo://dental intraoral camera close up modern bright examination room",
          imageAlt: "Compact intraoral camera used during a patient dental visit",
        },
        {
          id: "laser-dentistry",
          number: "03",
          icon: "waves",
          title: "Laser dentistry",
          summary: "A gentle option for selected treatments.",
          detail:
            "When appropriate for specific gum or soft-tissue treatments, dental laser technology offers a gentle alternative that complements our everyday instruments.",
          patientBenefit: "A calm, targeted option for selected procedures when suitable.",
          imageSrc:
            "photo://modern dental microscope laser medical equipment white blue minimal",
          imageAlt: "Precision dental laser and optical equipment in a modern clinic",
        },
        {
          id: "3d-imaging",
          number: "04",
          icon: "box",
          title: "3D imaging",
          summary: "Provides a more complete view for implant planning.",
          detail:
            "Three-dimensional imaging creates a detailed view of your teeth and jaw structure, helping support individualized planning for dental implants and complex cases.",
          patientBenefit: "More complete planning and clarity before beginning treatment.",
          imageSrc:
            "photo://3d dental cbct scanner modern radiology room clean white interior",
          imageAlt: "Modern 3D dental imaging unit inside a bright radiology room",
        },
      ],
    },
    firstVisit: {
      eyebrow: "Your First Visit",
      title: "Three simple steps, no surprises",
      script: "welcome",
      intro:
        "Whether you come regularly or it has been a few years since your last visit, you are welcome without judgment. Here is what to expect.",
      closingNote: "No treatment begins until your questions are answered and you feel ready to proceed.",
      ctaText: "Book my first visit",
      steps: [
        {
          number: "01",
          icon: "message",
          title: "We talk first",
          description: "Understand your questions, concerns, and goals before anything else.",
          detail: "Your comfort level, health history, and priorities shape the entire appointment.",
        },
        {
          number: "02",
          icon: "search",
          title: "We take a look",
          description: "Perform a careful examination and take X-rays only when necessary.",
          detail: "Using clear chairside visuals, we walk you through what we see in plain language.",
        },
        {
          number: "03",
          icon: "check",
          title: "You decide",
          description: "Present a clear treatment plan with options and costs before treatment.",
          detail: "Take the time you need with clear information before choosing your next step.",
        },
      ],
    },
    team: {
      title: "Our Team",
      script: "here for you",
      items: [
        {
          name: "Dr. Julien Garnier",
          role: "Implant & General Care",
          imageSrc:
            "https://img.b2bpic.net/free-photo/close-up-happy-male-dentist-looking-camera_23-2147862093.jpg",
          imageAlt: "Portrait of Dr. Julien Garnier, dentist",
        },
        {
          name: "Dr. Manon Fournier",
          role: "Orthodontics & Aligners",
          imageSrc:
            "https://img.b2bpic.net/free-photo/beautiful-girl-sitting-dentist-s-office_1157-23501.jpg",
          imageAlt: "Portrait of Dr. Manon Fournier",
        },
        {
          name: "Dr. Thomas Martin",
          role: "Cosmetic Dentistry",
          imageSrc:
            "https://img.b2bpic.net/free-photo/mid-adult-man-receiving-dental-treatment-from-female-dentist-clinic_662251-2555.jpg",
          imageAlt: "Dentist providing patient care in the clinic",
        },
        {
          name: "Dr. Claire Moreau",
          role: "Root Canal & Gentle Care",
          imageSrc:
            "https://img.b2bpic.net/free-photo/woman-with-doctor-cosmetology-studio_1157-33844.jpg",
          imageAlt: "Dr. Claire Moreau during a consultation",
        },
        {
          name: "Dr. Maxime Bernard",
          role: "Gum Health",
          imageSrc:
            "https://img.b2bpic.net/free-photo/doctor-interacting-with-patient-medical-office-hospital_1170-2093.jpg",
          imageAlt: "Dentist talking comfortably with a patient",
        },
        {
          name: "Dr. Léa Mercier",
          role: "Prevention & Hygiene",
          imageSrc:
            "https://img.b2bpic.net/free-photo/portrait-smiling-male-dentist-with-dental-tools_23-2147862088.jpg",
          imageAlt: "Rivaune clinical team member",
        },
      ],
    },
    metrics: {
      title: "Rivaune at a glance",
      items: [
        { value: 8, label: "Dental services under one roof" },
        { value: 4, label: "Modern diagnostic & care tools" },
        { value: 3, label: "Simple steps on your first visit" },
      ],
    },
    testimonials: {
      ariaLabel: "Patient stories",
      items: [
        {
          quote:
            "They took the time to show me everything on screen before starting. I felt informed and completely at ease throughout my visit.",
          name: "Marc-Antoine L.",
          role: "Patient · Montreal",
        },
        {
          quote:
            "The space feels calm and bright—nothing like a typical dental office. Everyone was warm, patient, and genuinely attentive.",
          name: "Sarah M.",
          role: "Patient · Montreal",
        },
        {
          quote:
            "I had put off going back for years. The team welcomed me without judgment and laid out a clear, manageable plan.",
          name: "Émilie T.",
          role: "Patient · Montreal",
        },
      ],
      imageSrc:
        "photo://bright serene modern dental clinic waiting area soft daylight blue navy interior",
      imageAlt: "Calm and bright dental clinic waiting area",
    },
    contact: {
      title: "Book Your Visit",
      script: "Rivaune",
      submitText: "Send request",
      options: [
        "General Dentistry",
        "Cosmetic Dentistry",
        "Dental Implants",
        "Clear Aligners",
        "Orthodontics",
        "Root Canal Treatment",
        "Gum Treatment",
        "Emergency Dentistry",
        "Other question",
      ],
      labels: {
        name: "Full name",
        email: "Email",
        enquiry: "Service needed",
        message: "How can we help?",
        sending: "Sending...",
        sent: "Request sent",
        error: "Not sent, please try again",
        thanks: "Thank you — our team will follow up shortly.",
      },
      details: [
        { label: "Phone", value: CLINIC_INFO.phoneDisplay },
        { label: "Email", value: CLINIC_INFO.email },
        { label: "Address", value: "1250 René-Lévesque Blvd West, Montreal, QC H3B 4W8" },
        { label: "Languages", value: "French & English" },
      ],
      emergencyCalloutTitle: "Dealing with a dental emergency?",
      emergencyCalloutBody:
        "Severe pain, swelling, or a broken tooth: call us directly for prompt guidance and assistance.",
      emergencyCalloutButton: "Call now",
      imageSrc:
        "photo://calm modern dental clinic consultation room daylight welcoming architecture minimalist",
      imageAlt: "Calm, welcoming consultation space at Rivaune Dental Clinic in Montreal",
    },
    footer: {
      brand: "Rivaune — Dental Clinic",
      legal: "© 2026 Rivaune — Dental Clinic. All rights reserved.",
      toTopText: "Back to top",
      columns: [
        {
          title: "Services",
          links: [
            { text: "All 8 services", href: "#services-details" },
            { text: "Emergency Dentistry", href: "#emergency-dentistry" },
            { text: "Our Technology", href: "#our-technology" },
          ],
        },
        {
          title: "The Clinic",
          links: [
            { text: "Our Clinic", href: "#our-clinic" },
            { text: "Your First Visit", href: "#first-visit" },
            { text: "Our Team", href: "#team-framed-portraits" },
            { text: "Book Appointment", href: "#contact-plum-form" },
          ],
        },
        {
          title: "Info",
          links: [
            { text: "Testimonials", href: "#testimonial" },
            { text: "Privacy", href: "#" },
            { text: "Terms", href: "#" },
          ],
        },
      ],
    },
  },
};
