import type { Language } from "@/utils/languageContext";
import clinicInfoData from "./clinicInfo.json";

export type ServiceIconKey =
  | "shield"
  | "sparkles"
  | "anchor"
  | "smile"
  | "align"
  | "heart"
  | "droplets"
  | "phone"
  | "layers"
  | "activity"
  | "shieldPlus"
  | "scanSearch";

export type ServiceCategoryKey =
  | "all"
  | "preventive"
  | "cosmetic"
  | "restorative"
  | "urgent";

export type DentalService = {
  id: string;
  number: string;
  category: Exclude<ServiceCategoryKey, "all">;
  icon: ServiceIconKey;
  title: string;
  shortDescription: string;
  expandedIntro: string;
  treatments: string[];
  imageSrc: string;
  imageAlt: string;
  ctaText: string;
  featuredInOverview?: boolean;
  isEmergency?: boolean;
};

export type TechIconKey =
  | "waves"
  | "scan"
  | "camera"
  | "search"
  | "eye"
  | "activity"
  | "zap"
  | "box";

export type TechItem = {
  id: string;
  number: string;
  icon: TechIconKey;
  title: string;
  summary: string;
  detail: string;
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

export type TeamMember = {
  name: string;
  initials: string;
  imageSrc?: string;
  imageAlt?: string;
};

export type ClinicInfo = {
  name: string;
  logoSrc: string;
  phoneDisplay: string;
  phoneHref: string;
  faxDisplay: string;
  faxHref: string;
  metro: string;
  email: string;
  emailHref: string;
  website: string;
  appointmentUrl: string;
  googleMapsEmbedUrl: string;
  googleMapsLinkUrl: string;
  address: {
    en: string[];
    fr: string[];
  };
  addressLine: {
    en: string;
    fr: string;
  };
  landmark: {
    en: string;
    fr: string;
  };
  openingHours: {
    en: { days: string; hours: string }[];
    fr: { days: string; hours: string }[];
  };
};

export const CLINIC_INFO: ClinicInfo = {
  name: clinicInfoData.name,
  logoSrc:
    "https://storage.googleapis.com/webild/users/user_3NosEXHUths7VHk9ulSCHsGiE5H/uploaded-1798465336877-t4ilo2ff.png",
  phoneDisplay: clinicInfoData.contact.phoneDisplay,
  phoneHref: clinicInfoData.contact.phoneHref,
  faxDisplay: clinicInfoData.contact.faxDisplay,
  faxHref: clinicInfoData.contact.faxHref,
  metro: clinicInfoData.contact.metro,
  email: clinicInfoData.contact.email,
  emailHref: clinicInfoData.contact.emailHref,
  website: clinicInfoData.contact.website,
  appointmentUrl: clinicInfoData.contact.appointmentUrl,
  googleMapsEmbedUrl: clinicInfoData.contact.googleMapsEmbedUrl,
  googleMapsLinkUrl: clinicInfoData.contact.googleMapsLinkUrl,
  address: {
    en: [
      clinicInfoData.address.street,
      `${clinicInfoData.address.city}, ${clinicInfoData.address.province}, ${clinicInfoData.address.postalCode}`,
      clinicInfoData.address.landmark,
    ],
    fr: [
      "1500, avenue Atwater, bureau G41",
      "Westmount, QC H3Z 1X5",
      clinicInfoData.address.landmarkFr,
    ],
  },
  addressLine: {
    en: clinicInfoData.address.full,
    fr: clinicInfoData.address.fullFr,
  },
  landmark: {
    en: clinicInfoData.address.landmark,
    fr: clinicInfoData.address.landmarkFr,
  },
  openingHours: clinicInfoData.openingHours,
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
    script: string;
    labelLeft: string;
    labelRight: string;
    marquee: string[];
    imageSrc: string;
    imageAlt: string;
    cta: string;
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
    treatmentsLabel: string;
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
    note: string;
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
    eyebrow: string;
    title: string;
    script: string;
    dentistsLabel: string;
    hygienistsLabel: string;
    dentists: TeamMember[];
    hygienists: TeamMember[];
  };
  metrics: {
    title: string;
    items: { value: number; prefix?: string; suffix?: string; label: string }[];
  };
  mission: {
    ariaLabel: string;
    items: { quote: string; name: string; role: string }[];
    imageSrc: string;
    imageAlt: string;
  };
  contact: {
    title: string;
    script: string;
    submitText: string;
    bookOnlineText: string;
    hoursLabel: string;
    mapTitle: string;
    mapAddressLabel: string;
    mapOpenLabel: string;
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
    details: { label: string; value: string; href?: string }[];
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
    hoursTitle: string;
    appointmentText: string;
    columns: { title: string; links: { text: string; href: string }[] }[];
  };
  emergencyPage: {
    eyebrow: string;
    title: string;
    script: string;
    introBeforePhone: string;
    introAfterPhone: string;
    cardEyebrow: string;
    cardTitle: string;
    cardCallPrefix: string;
    cardImageSrc: string;
    cardImageAlt: string;
    conditions: string[];
    officeTitle: string;
    contactTitle: string;
    telLabel: string;
    faxLabel: string;
    hoursTitle: string;
    callCtaText: string;
    bookCtaText: string;
    backHomeText: string;
  };
};

export const SITE_CONTENT: Record<Language, SiteContent> = {
  fr: {
    nav: {
      brand: "Clinique Denticare",
      cta: "Prendre rendez-vous",
      menuText: "Menu",
      closeText: "Fermer",
      items: [
        { name: "Services", href: "#services-details" },
        { name: "Notre mission", href: "#our-clinic" },
        { name: "Technologie", href: "#our-technology" },
        { name: "Équipe", href: "#team-framed-portraits" },
        { name: "Urgence", href: "/emergency" },
        { name: "Contact", href: "#first-visit" },
      ],
    },
    hero: {
      title: "Clinique Denticare",
      script: "",
      labelLeft: "",
      labelRight: "",
      marquee: [],
      imageSrc:
        "https://img.b2bpic.net/free-photo/waiting-room-lobby-with-empty-reception-counter-desk-give-help-support-patients-with-consultation-appointments-professional-treatment-space-with-checkup-visits-clinical-exam_482257-50526.jpg",
      imageAlt:
        "Salle d'attente lumineuse et accueil moderne de Clinique Denticare à Westmount",
      cta: "Prendre RDV",
    },
    servicesNight: {
      ariaLabel: "Aperçu des services dentaires de Clinique Denticare",
      cta: "Prendre RDV",
      exploreLabel: "Voir les 12 services dentaires",
      overviewImageSrc:
        "https://img.b2bpic.net/free-photo/empty-cabinet-private-facility-equipped-with-x-ray-machine-modern-tools_482257-102935.jpg",
      overviewImageAlt:
        "Salle de traitement moderne équipée pour les soins dentaires à Westmount",
    },
    servicesShowcase: {
      eyebrow: "Nos soins dentaires",
      title: "Douze services sous un même toit",
      script: "sur mesure",
      intro:
        "De la prévention aux soins restaurateurs, esthétiques, orthodontiques et d'urgence, Clinique Denticare accompagne les enfants, les adultes et les aînés à Westmount, Montréal.",
      filters: [
        { key: "all", label: "Tous les services (12)" },
        { key: "preventive", label: "Prévention et santé" },
        { key: "cosmetic", label: "Esthétique et orthodontie" },
        { key: "restorative", label: "Restauration et prothèses" },
        { key: "urgent", label: "Urgence" },
      ],
      treatmentsLabel: "Soins offerts",
      expandLabel: "En savoir plus",
      collapseLabel: "Réduire",
      emergencyBadge: "Urgence dentaire",
      emergencyCallLabel: "Appeler la clinique",
      emergencyNote:
        "Pour une assistance en cas d'urgence dentaire, communiquez directement avec la clinique par téléphone au 514-933-6800.",
      items: [
        {
          id: "general-dentistry",
          number: "01",
          category: "preventive",
          icon: "shield",
          title: "Dentisterie générale",
          shortDescription:
            "Examens dentaires, soins préventifs, nettoyages et obturations pour toute la famille.",
          expandedIntro:
            "Nous assurons le suivi préventif des enfants, des adultes et des aînés grâce à des examens attentifs, des nettoyages professionnels et des obturations adaptées à votre situation.",
          treatments: [
            "Examens dentaires complets",
            "Soins préventifs et suivis réguliers",
            "Nettoyages professionnels",
            "Obturations dentaires",
          ],
          imageSrc:
            "https://img.b2bpic.net/free-photo/closeup-african-american-pediatrician-doctor-writing-ill-diagnostic-clipboard-explaining-healthcare-treatment-parent-clinical-appointment-hospital-office-therapist-with-face-mask_482257-28718.jpg",
          imageAlt: "Consultation et examen préventif en dentisterie générale",
          ctaText: "Prendre rendez-vous",
          featuredInOverview: true,
        },
        {
          id: "cosmetic-dentistry",
          number: "02",
          category: "cosmetic",
          icon: "sparkles",
          title: "Dentisterie esthétique",
          shortDescription:
            "Blanchiment des dents, facettes en porcelaine, Lumineers et restaurations CEREC.",
          expandedIntro:
            "Des options esthétiques personnalisées pour harmoniser la teinte et l'apparence de votre sourire en respectant votre physionomie naturelle.",
          treatments: [
            "Blanchiment des dents",
            "Facettes en porcelaine",
            "Facettes Lumineers",
            "Restaurations CEREC",
          ],
          imageSrc:
            "https://img.b2bpic.net/free-photo/young-latin-woman-smiling-confident-standing-street_839833-34758.jpg",
          imageAlt: "Sourire naturel et lumineux après des soins esthétiques",
          ctaText: "Prendre rendez-vous",
          featuredInOverview: true,
        },
        {
          id: "orthodontics",
          number: "03",
          category: "cosmetic",
          icon: "align",
          title: "Orthodontie",
          shortDescription:
            "Aligneurs transparents Invisalign et boîtiers orthodontiques Damon.",
          expandedIntro:
            "Nous offrons des solutions d'alignement dentaire adaptées aux différents besoins grâce aux gouttières transparentes Invisalign et au système Damon.",
          treatments: [
            "Aligneurs transparents Invisalign",
            "Appareils orthodontiques Damon",
          ],
          imageSrc:
            "https://img.b2bpic.net/free-photo/dentist-talking-worried-woman-dental-checkup_329181-20771.jpg",
          imageAlt: "Discussion d'un plan d'orthodontie entre le dentiste et la patiente",
          ctaText: "Prendre rendez-vous",
          featuredInOverview: true,
        },
        {
          id: "dental-implants",
          number: "04",
          category: "restorative",
          icon: "anchor",
          title: "Implants dentaires",
          shortDescription:
            "Implants unitaires, couronnes, ponts et prothèses supportés par implants.",
          expandedIntro:
            "Des solutions de remplacement dentaire planifiées selon votre bouche et vos objectifs, qu'il s'agisse d'une seule dent ou de plusieurs dents manquantes.",
          treatments: [
            "Implants dentaires unitaires",
            "Couronnes sur implants",
            "Ponts sur implants",
            "Prothèses supportées par implants",
          ],
          imageSrc:
            "https://img.b2bpic.net/free-photo/top-view-career-guidance-items-dentists_23-2149443487.jpg",
          imageAlt: "Outils et modèle de planification pour implants dentaires",
          ctaText: "Prendre rendez-vous",
          featuredInOverview: true,
        },
        {
          id: "restorative-dentistry",
          number: "05",
          category: "restorative",
          icon: "layers",
          title: "Dentisterie restauratrice",
          shortDescription:
            "Couronnes, ponts et obturations en composite ou en amalgame.",
          expandedIntro:
            "Des traitements destinés à restaurer la structure et la fonction de vos dents abîmées, cariées ou manquantes à l'aide de matériaux éprouvés.",
          treatments: [
            "Couronnes dentaires",
            "Ponts dentaires",
            "Obturations en composite",
            "Obturations en amalgame",
          ],
          imageSrc:
            "https://img.b2bpic.net/free-photo/dentist-showing-model-teeth-female-patient_107420-65408.jpg",
          imageAlt:
            "Dentist showing model teeth to female patient",
          ctaText: "Prendre rendez-vous",
        },
        {
          id: "gum-treatments",
          number: "06",
          category: "preventive",
          icon: "droplets",
          title: "Traitements des gencives",
          shortDescription:
            "Greffes gingivales, greffes Alloderm, surfaçage radiculaire et Perio Protect.",
          expandedIntro:
            "Des soins ciblés pour soutenir la santé parodontale et traiter les tissus gingivaux selon l'évaluation clinique.",
          treatments: [
            "Greffe gingivale",
            "Greffe Alloderm",
            "Surfaçage radiculaire",
            "Traitement Perio Protect",
          ],
          imageSrc:
            "https://img.b2bpic.net/free-photo/female-doctor-standing-holding-box_107420-73955.jpg",
          imageAlt: "Soins parodontaux et santé des gencives en clinique",
          ctaText: "Prendre rendez-vous",
          featuredInOverview: true,
        },
        {
          id: "root-canal-therapy",
          number: "07",
          category: "restorative",
          icon: "heart",
          title: "Traitement de canal",
          shortDescription:
            "Soins visant à traiter la pulpe dentaire infectée et à préserver les dents naturelles.",
          expandedIntro:
            "Lorsqu'une infection atteint la pulpe à l'intérieur d'une dent, le traitement de canal permet d'intervenir sur la cause afin de préserver la dent naturelle lorsque cela est possible.",
          treatments: [
            "Évaluation de la pulpe dentaire",
            "Traitement de l'infection endodontique",
            "Préservation de la dent naturelle",
          ],
          imageSrc:
            "https://img.b2bpic.net/free-photo/well-organized-empty-medical-cabinet-ready-healthcare-services_482257-124048.jpg",
          imageAlt: "Salle de soin dentaire préparée pour un traitement de canal",
          ctaText: "Prendre rendez-vous",
        },
        {
          id: "dentures",
          number: "08",
          category: "restorative",
          icon: "smile",
          title: "Prothèses dentaires",
          shortDescription:
            "Prothèses dentaires complètes, partielles et immédiates.",
          expandedIntro:
            "Nous concevons et ajustons différents types de prothèses dentaires pour répondre aux besoins fonctionnels et esthétiques de chaque patient.",
          treatments: [
            "Prothèses complètes",
            "Prothèses partielles",
            "Prothèses immédiates",
          ],
          imageSrc:
            "https://img.b2bpic.net/free-photo/dentures-placed-table-laboratory_1150-19651.jpg",
          imageAlt: "Prothèses dentaires présentées sur une surface clinique propre",
          ctaText: "Prendre rendez-vous",
        },
        {
          id: "tmj-treatment",
          number: "09",
          category: "preventive",
          icon: "activity",
          title: "Traitement de l'ATM",
          shortDescription:
            "Évaluations de l'articulation temporo-mandibulaire et prise en charge des maux de tête et douleurs chroniques associés.",
          expandedIntro:
            "Les évaluations de l'ATM, soutenues par les technologies BioJVA et BioTENS, permettent d'examiner la fonction de la mâchoire et d'orienter la prise en charge des symptômes associés.",
          treatments: [
            "Évaluation de l'articulation temporo-mandibulaire",
            "Prise en charge des maux de tête associés",
            "Accompagnement de la douleur chronique liée à la mâchoire",
          ],
          imageSrc:
            "https://img.b2bpic.net/free-photo/woman-dentist_23-2148105060.jpg",
          imageAlt: "Évaluation de l'articulation de la mâchoire en clinique dentaire",
          ctaText: "Prendre rendez-vous",
        },
        {
          id: "dental-protection",
          number: "10",
          category: "preventive",
          icon: "shieldPlus",
          title: "Protection dentaire",
          shortDescription:
            "Plaques occlusales sur mesure et protecteurs buccaux sportifs.",
          expandedIntro:
            "Des protections fabriquées sur mesure pour aider à préserver vos dents la nuit ou lors de la pratique de sports.",
          treatments: [
            "Plaques occlusales de nuit sur mesure",
            "Protecteurs buccaux sportifs sur mesure",
          ],
          imageSrc:
            "https://img.b2bpic.net/free-photo/young-female-holding-toy-teeth_23-2148396151.jpg",
          imageAlt: "Young female holding toy teeth",
          ctaText: "Prendre rendez-vous",
        },
        {
          id: "emergency-dentistry",
          number: "11",
          category: "urgent",
          icon: "phone",
          title: "Urgence dentaire",
          shortDescription:
            "Assistance rapide pour les urgences dentaires à Westmount et Montréal.",
          expandedIntro:
            "Si vous vivez une urgence dentaire, appelez directement notre clinique au 514-933-6800 et nous ferons tout notre possible pour vous accueillir rapidement.",
          treatments: [
            "Mal de dents ou douleur intense",
            "Dent fissurée, cassée ou ébréchée",
            "Obturation cassée ou perdue",
            "Infection, abcès ou couronne descellée",
            "Urgences orthodontiques, extractions et traitements de canal",
          ],
          imageSrc:
            "https://img.b2bpic.net/free-photo/portrait-pretty-medical-nurse-smiling-camera-hospital-office-wearing-blue-uniform-healthcare-practitioner-sitting-desk-using-computer-modern-clinic-looking-monitor-medicine_482257-15886.jpg",
          imageAlt: "Accueil de la clinique prêt à répondre aux appels d'urgence dentaire",
          ctaText: "Page urgence dentaire",
          featuredInOverview: true,
          isEmergency: true,
        },
        {
          id: "oral-cancer-screening",
          number: "12",
          category: "preventive",
          icon: "scanSearch",
          title: "Dépistage du cancer buccal",
          shortDescription:
            "Dépistage buccal à l'aide des technologies VELscope et ViziLite Pro.",
          expandedIntro:
            "Le dépistage régulier permet d'examiner attentivement les tissus buccaux grâce à des outils dédiés tels que VELscope et ViziLite Pro.",
          treatments: [
            "Examen de dépistage VELscope",
            "Examen de dépistage ViziLite Pro",
          ],
          imageSrc:
            "https://img.b2bpic.net/free-photo/attractive-patient-redviolet-dress-laying-dental-chair-while-female-dentist-treating-her-teeth-with-special-instruments_627829-9769.jpg",
          imageAlt: "Attractive patient in redviolet dress laying on the dental chair while female dentist treating her teeth with special in",
          ctaText: "Prendre rendez-vous",
        },
      ],
    },
    ourClinic: {
      eyebrow: "Notre mission",
      title: "Des soins attentifs pour chaque génération",
      script: "bienveillance",
      lead: "Clinique Denticare place le confort, la sécurité et les soins personnalisés au cœur de chaque visite à Westmount.",
      body: "Située au Complexe Place Alexis Nihon, notre équipe bilingue accueille les enfants, les adultes et les aînés dans un environnement respectueux et chaleureux. Nous associons des technologies dentaires modernes à une approche axée sur les relations à long terme avec nos patients.",
      highlights: [
        {
          label: "Confort et sécurité",
          text: "Une approche attentive visant à rendre chaque rendez-vous calme, clair et rassurant.",
        },
        {
          label: "Pour toute la famille",
          text: "Un environnement accueillant pensé pour les enfants, les adultes et les aînés.",
        },
        {
          label: "Relations durables",
          text: "Des soins personnalisés et un suivi bilingue en français et en anglais.",
        },
      ],
      ctaText: "Découvrir nos technologies",
      imageSrc: CLINIC_TREATMENT_ROOM_IMAGE,
      imageAlt:
        "Salle de traitement moderne chez Clinique Denticare avec fauteuil dentaire bleu marine et écran de radiographie numérique",
      imageCaption: "Place Alexis Nihon · Westmount, Montréal",
    },
    gallery: {
      word: "DENTICARE",
      quote:
        "Un environnement accueillant pour les enfants, les adultes et les aînés, guidé par l'écoute et la technologie moderne.",
      credit: "Clinique Denticare · 1500, avenue Atwater, Westmount",
      imageSrc:
        "https://img.b2bpic.net/free-photo/two-leather-yellow-armchairs-coffee-table-restaurant_140725-8902.jpg",
      imageAlt: "Espace d'accueil moderne et lumineux",
      items: [
        {
          title: "Salle de soin moderne",
          imageSrc:
            "https://img.b2bpic.net/free-photo/senior-orthodontist-woman-with-face-mask-explaining-dentistry-radiography-patient-discussing-oral-treatment-prevent-infection-medical-examination-dental-office-stomatology-concept_482257-39544.jpg",
          imageAlt: "Explication d'une radiographie numérique en salle de soin",
        },
        {
          title: "Accueil à Westmount",
          imageSrc:
            "https://img.b2bpic.net/free-photo/nobody-cabinet-with-documents-computer_482257-27156.jpg",
          imageAlt: "Comptoir d'accueil moderne de la clinique",
        },
        {
          title: "Espace de consultation",
          imageSrc:
            "https://img.b2bpic.net/free-photo/professional-medic-woman-patient-medical-consultation_482257-118066.jpg",
          imageAlt: "Consultation personnalisée avec le patient",
        },
        {
          title: "Équipement clinique",
          imageSrc:
            "https://img.b2bpic.net/free-photo/dentist-takes-instruments-doctor-protective-gloves-tool-lies-table_1157-40910.jpg",
          imageAlt: "Instruments dentaires préparés en environnement clinique",
        },
      ],
    },
    technology: {
      eyebrow: "Technologie dentaire",
      title: "Huit technologies documentées à la clinique",
      script: "précision",
      intro:
        "Nous intégrons des équipements de diagnostic et de soin modernes afin d'appuyer nos évaluations cliniques et de favoriser des explications claires lors de chaque rendez-vous.",
      note: "La disponibilité de chaque technologie est confirmée lors de la planification de votre rendez-vous.",
      ctaText: "Prendre rendez-vous",
      items: [
        {
          id: "waterlase-md",
          number: "01",
          icon: "waves",
          title: "Technologie laser Waterlase MD",
          summary: "Technologie laser utilisée en dentisterie moderne.",
          detail:
            "Système laser Waterlase MD documenté à la clinique pour appuyer certains soins dentaires selon l'évaluation du dentiste.",
          imageSrc:
            "https://img.b2bpic.net/free-photo/young-hispanic-man-wearing-scientist-uniform-using-microscope-laboratory_839833-4089.jpg",
          imageAlt: "Équipement optique et laser dentaire de précision",
        },
        {
          id: "digital-radiography",
          number: "02",
          icon: "scan",
          title: "Radiographie numérique",
          summary: "Imagerie radiographique affichée à l'écran.",
          detail:
            "La radiographie numérique permet au dentiste de visualiser les dents et les structures avoisinantes directement sur le moniteur en salle de soin.",
          imageSrc:
            "https://img.b2bpic.net/free-photo/young-male-dentist-examining-x-ray-with-female-patient_107420-74130.jpg",
          imageAlt: "Examen d'une radiographie numérique avec la patiente",
        },
        {
          id: "intraoral-cameras",
          number: "03",
          icon: "camera",
          title: "Caméras intraorales",
          summary: "Visualisation rapprochée des dents sur écran.",
          detail:
            "Les caméras intraorales permettent de présenter clairement l'intérieur de la bouche au patient lors des explications cliniques.",
          imageSrc:
            "https://img.b2bpic.net/free-photo/high-angle-dental-tools-arrangement_23-2149164339.jpg",
          imageAlt: "Caméra intraorale et instruments de consultation dentaire",
        },
        {
          id: "carivu",
          number: "04",
          icon: "search",
          title: "Détection des caries CariVu",
          summary: "Outil d'aide à la détection des caries.",
          detail:
            "Technologie CariVu utilisée en complément de l'examen dentaire pour observer la structure des dents et appuyer le dépistage des caries.",
          imageSrc:
            "https://img.b2bpic.net/free-photo/male-doctor-showing-xray-pictures-teeth-tablet_651396-1391.jpg",
          imageAlt: "Dépistage des caries à l'aide d'un outil d'imagerie dentaire",
        },
        {
          id: "velscope",
          number: "05",
          icon: "eye",
          title: "Dépistage buccal VELscope",
          summary: "Technologie de dépistage du cancer buccal.",
          detail:
            "Le système VELscope est utilisé lors des examens de dépistage buccal afin d'examiner les tissus de la bouche en complément de l'examen visuel.",
          imageSrc:
            "https://img.b2bpic.net/free-photo/dentist-doing-dental-treatment-female-patient_23-2147862072.jpg",
          imageAlt: "Dentist doing dental treatment on female patient",
        },
        {
          id: "biojva",
          number: "06",
          icon: "activity",
          title: "Analyse de l'ATM BioJVA",
          summary: "Évaluation de l'articulation temporo-mandibulaire.",
          detail:
            "BioJVA appuie l'évaluation de l'articulation temporo-mandibulaire dans le cadre du suivi des troubles de la mâchoire.",
          imageSrc:
            "https://img.b2bpic.net/free-photo/close-up-dentist-instruments_23-2151053320.jpg",
          imageAlt: "Analyse diagnostique de l'articulation de la mâchoire",
        },
        {
          id: "biotens",
          number: "07",
          icon: "zap",
          title: "Technologie BioTENS",
          summary: "Technologie utilisée dans l'approche ATM.",
          detail:
            "Outil BioTENS documenté à la clinique en soutien aux évaluations et soins reliés à l'articulation de la mâchoire.",
          imageSrc:
            "https://img.b2bpic.net/free-photo/unoccupied-modern-clinic-workspace-with-nobody-it-having-turned-computer-screen-showing-medical-report-medical-room-having-firstaid-kit-contemporary-hospital-furniture-patients-documents_482257-41197.jpg",
          imageAlt: "Équipement clinique moderne pour l'accompagnement de l'ATM",
        },
        {
          id: "cerec",
          number: "08",
          icon: "box",
          title: "Restaurations CEREC",
          summary: "Technologie de restauration dentaire numérique.",
          detail:
            "Les restaurations CEREC font partie des options technologiques de la clinique pour la dentisterie esthétique et restauratrice.",
          imageSrc:
            "https://img.b2bpic.net/free-photo/dentist-equipment_23-2148105074.jpg",
          imageAlt: "Équipement de restauration dentaire numérique en clinique",
        },
      ],
    },
    firstVisit: {
      eyebrow: "Accès et rendez-vous",
      title: "Comment nous joindre",
      script: "en toute simplicité",
      intro:
        "Notre clinique est située à l'intérieur du Complexe Place Alexis Nihon à Westmount et offre des services en français et en anglais.",
      closingNote:
        "Ouvert du lundi au vendredi de 8 h 00 à 19 h 00, le samedi de 9 h 00 à 17 h 00 et fermé le dimanche.",
      ctaText: "Prendre rendez-vous en ligne",
      steps: [
        {
          number: "01",
          icon: "message",
          title: "Par téléphone ou courriel",
          description: "514-933-6800 · info@cliniquedenticare.com",
          detail: "Appelez-nous ou écrivez-nous pour planifier une visite ou poser vos questions.",
        },
        {
          number: "02",
          icon: "search",
          title: "En personne à Westmount",
          description: "1500, avenue Atwater, bureau G41, Westmount, QC H3Z 1X5",
          detail: "À l'intérieur du Complexe Place Alexis Nihon, facilement accessible à Montréal.",
        },
        {
          number: "03",
          icon: "check",
          title: "Demande en ligne",
          description: "cliniquedenticare.com/make-appointments/",
          detail: "Utilisez la page officielle de demande de rendez-vous en tout temps.",
        },
      ],
    },
    team: {
      eyebrow: "Notre équipe",
      title: "Équipe dentaire",
      script: "à votre écoute",
      dentistsLabel: "Dentistes",
      hygienistsLabel: "Hygiénistes dentaires",
      dentists: [
        {
          name: "Dr Frereidoun Harandian",
          initials: "FH",
          imageSrc:
            "https://storage.googleapis.com/webild/users/user_3NosEXHUths7VHk9ulSCHsGiE5H/uploaded-1798462094424-47h3mvz3.jpg",
          imageAlt:
            "Portrait du Dr Frereidoun Harandian, dentiste à Clinique Denticare",
        },
        {
          name: "Dre Mical Sirois",
          initials: "MS",
          imageSrc:
            "https://storage.googleapis.com/webild/users/user_3NosEXHUths7VHk9ulSCHsGiE5H/uploaded-1798462094424-pz8qxvmo.jpg",
          imageAlt:
            "Portrait de la Dre Mical Sirois, dentiste à Clinique Denticare",
        },
        {
          name: "Dre Naeimeh Parsaei",
          initials: "NP",
          imageSrc:
            "https://storage.googleapis.com/webild/users/user_3NosEXHUths7VHk9ulSCHsGiE5H/uploaded-1798462094425-p3s9b1jc.jpg",
          imageAlt:
            "Portrait de la Dre Naeimeh Parsaei, dentiste à Clinique Denticare",
        },
      ],
      hygienists: [
        {
          name: "Caroline Denault",
          initials: "CD",
          imageSrc:
            "https://storage.googleapis.com/webild/users/user_3NosEXHUths7VHk9ulSCHsGiE5H/uploaded-1798462094422-zehh3st1.jpg",
          imageAlt:
            "Portrait de Caroline Denault, hygiéniste dentaire à Clinique Denticare",
        },
        {
          name: "Emmanuelle Aubin",
          initials: "EA",
          imageSrc:
            "https://storage.googleapis.com/webild/users/user_3NosEXHUths7VHk9ulSCHsGiE5H/uploaded-1798462094424-zfzlcknt.jpg",
          imageAlt:
            "Portrait d'Emmanuelle Aubin, hygiéniste dentaire à Clinique Denticare",
        },
      ],
    },
    metrics: {
      title: "Clinique Denticare en repères",
      items: [
        { value: 12, label: "Services dentaires offerts" },
        { value: 8, label: "Technologies documentées" },
        { value: 2, label: "Langues : français et anglais" },
      ],
    },
    mission: {
      ariaLabel: "Notre mission et nos engagements",
      items: [
        {
          quote:
            "Le confort, la sécurité et les soins personnalisés guident chaque rendez-vous, dans le respect de vos besoins et de votre rythme.",
          name: "Clinique Denticare",
          role: "Confort · Sécurité · Soins personnalisés",
        },
        {
          quote:
            "Un environnement accueillant pour les enfants, les adultes et les aînés, bâti sur des relations durables avec nos patients.",
          name: "Clinique Denticare",
          role: "Place Alexis Nihon · Westmount, Montréal",
        },
      ],
      imageSrc:
        "https://img.b2bpic.net/free-photo/abstract-blur-hospital-clinic-interior_1203-7891.jpg",
      imageAlt: "Intérieur lumineux et apaisant de Clinique Denticare",
    },
    contact: {
      title: "Prendre rendez-vous",
      script: "Denticare",
      submitText: "Envoyer un message",
      bookOnlineText: "Demander un rendez-vous en ligne",
      hoursLabel: "Heures d'ouverture",
      mapTitle: "Carte Google Maps — Clinique Denticare, 1500 avenue Atwater, Westmount",
      mapAddressLabel: "1500, avenue Atwater, bureau G41",
      mapOpenLabel: "Ouvrir dans Google Maps",
      options: [
        "Dentisterie générale",
        "Dentisterie esthétique",
        "Orthodontie",
        "Implants dentaires",
        "Dentisterie restauratrice",
        "Traitements des gencives",
        "Traitement de canal",
        "Prothèses dentaires",
        "Traitement de l'ATM",
        "Protection dentaire",
        "Urgence dentaire",
        "Dépistage du cancer buccal",
        "Autre question",
      ],
      labels: {
        name: "Nom complet",
        email: "Courriel",
        enquiry: "Soin souhaité",
        message: "Message",
        sending: "Envoi en cours...",
        sent: "Message envoyé",
        error: "Non envoyé, veuillez réessayer",
        thanks: "Merci ! Votre message a bien été transmis.",
      },
      details: [
        {
          label: "Téléphone",
          value: CLINIC_INFO.phoneDisplay,
          href: CLINIC_INFO.phoneHref,
        },
        {
          label: "Courriel",
          value: CLINIC_INFO.email,
          href: CLINIC_INFO.emailHref,
        },
        {
          label: "Adresse",
          value: "1500, avenue Atwater, bureau G41, Westmount, QC H3Z 1X5 (Complexe Place Alexis Nihon)",
        },
        { label: "Langues", value: "Français et anglais" },
      ],
      emergencyCalloutTitle: "Urgence dentaire",
      emergencyCalloutBody:
        "Besoin d'une assistance dentaire urgente ? Appelez directement Clinique Denticare ou utilisez la page officielle de rendez-vous.",
      emergencyCalloutButton: "Appeler",
      imageSrc:
        "https://img.b2bpic.net/free-photo/close-up-dentist-pointing-digital-tablet-screen-female-patient_23-2147879190.jpg",
      imageAlt: "Consultation dentaire personnalisée à Clinique Denticare",
    },
    footer: {
      brand: "Clinique Denticare",
      legal: "© 2026 Clinique Denticare. Tous droits réservés.",
      toTopText: "Haut de page",
      hoursTitle: "Heures d'ouverture",
      appointmentText: "Prendre rendez-vous en ligne",
      columns: [
        {
          title: "Services",
          links: [
            { text: "Les 12 services", href: "#services-details" },
            { text: "Urgence dentaire", href: "/emergency" },
            { text: "Technologies", href: "#our-technology" },
          ],
        },
        {
          title: "La clinique",
          links: [
            { text: "Notre mission", href: "#our-clinic" },
            { text: "Équipe dentaire", href: "#team-framed-portraits" },
            { text: "Contact & carte", href: "#contact-plum-form" },
            { text: "Prendre rendez-vous", href: CLINIC_INFO.appointmentUrl },
          ],
        },
        {
          title: "Liens officiels",
          links: [
            { text: "cliniquedenticare.com", href: CLINIC_INFO.website },
            { text: "Rendez-vous en ligne", href: CLINIC_INFO.appointmentUrl },
            { text: "Google Maps", href: CLINIC_INFO.googleMapsLinkUrl },
          ],
        },
      ],
    },
    emergencyPage: {
      eyebrow: "Soins urgents · Westmount",
      title: "Service d'urgence dentaire",
      script: "assistance rapide",
      introBeforePhone:
        "Si vous faites face à l'une des urgences dentaires suivantes, veuillez appeler notre clinique au ",
      introAfterPhone:
        " et nous ferons tout notre possible pour vous recevoir dans les plus brefs délais :",
      cardEyebrow: "Urgence dentaire",
      cardTitle: "Besoin d'un service d'urgence dentaire ?",
      cardCallPrefix: "Appelez le",
      cardImageSrc:
        "photo://caring dentist comforting patient modern bright dental clinic calm blue",
      cardImageAlt:
        "Équipe de Clinique Denticare prête à accueillir les urgences dentaires à Westmount",
      conditions: [
        "Mal de dents ou douleur intense",
        "Dent fissurée, cassée ou ébréchée",
        "Obturation cassée ou perdue",
        "Infection ou abcès",
        "Couronne, pont ou implant cassé ou descellé",
        "Urgences orthodontiques",
        "Extractions",
        "Ajustement de prothèses dentaires",
        "Traitements de canal",
      ],
      officeTitle: "Clinique",
      contactTitle: "Contact",
      telLabel: "Tél.",
      faxLabel: "Téléc.",
      hoursTitle: "Heures d'ouverture",
      callCtaText: "Appeler maintenant",
      bookCtaText: "Prendre rendez-vous en ligne",
      backHomeText: "Retour à l'accueil",
    },
  },
  en: {
    nav: {
      brand: "Clinique Denticare",
      cta: "Book Appointment",
      menuText: "Menu",
      closeText: "Close",
      items: [
        { name: "Services", href: "#services-details" },
        { name: "Our Mission", href: "#our-clinic" },
        { name: "Technology", href: "#our-technology" },
        { name: "Team", href: "#team-framed-portraits" },
        { name: "Emergency", href: "/emergency" },
        { name: "Contact", href: "#first-visit" },
      ],
    },
    hero: {
      title: "Clinique Denticare",
      script: "",
      labelLeft: "",
      labelRight: "",
      marquee: [],
      imageSrc:
        "https://img.b2bpic.net/free-photo/waiting-room-lobby-with-empty-reception-counter-desk-give-help-support-patients-with-consultation-appointments-professional-treatment-space-with-checkup-visits-clinical-exam_482257-50526.jpg",
      imageAlt:
        "Bright, welcoming reception area at Clinique Denticare in Westmount, Montreal",
      cta: "Book Now",
    },
    servicesNight: {
      ariaLabel: "Overview of Clinique Denticare dental services",
      cta: "Book Visit",
      exploreLabel: "Explore all 12 dental services",
      overviewImageSrc:
        "https://img.b2bpic.net/free-photo/happy-young-woman-sitting-dental-chair_23-2147862029.jpg",
      overviewImageAlt: "Patient seated comfortably in a bright dental treatment room",
    },
    servicesShowcase: {
      eyebrow: "Our Dental Services",
      title: "Twelve services under one roof",
      script: "personalized",
      intro:
        "From preventive care and orthodontics to implants, restorative treatments, and emergency assistance, Clinique Denticare welcomes children, adults, and seniors in Westmount, Montreal.",
      filters: [
        { key: "all", label: "All services (12)" },
        { key: "preventive", label: "Preventive & Health" },
        { key: "cosmetic", label: "Cosmetic & Orthodontics" },
        { key: "restorative", label: "Restorative & Implants" },
        { key: "urgent", label: "Emergency" },
      ],
      treatmentsLabel: "Included treatments",
      expandLabel: "Read more",
      collapseLabel: "Show less",
      emergencyBadge: "Emergency Dentistry",
      emergencyCallLabel: "Call the clinic",
      emergencyNote:
        "For dental emergency assistance, please call Clinique Denticare directly at 514-933-6800.",
      items: [
        {
          id: "general-dentistry",
          number: "01",
          category: "preventive",
          icon: "shield",
          title: "General Dentistry",
          shortDescription:
            "Dental examinations, preventive care, cleanings and fillings.",
          expandedIntro:
            "Routine general dentistry supports long-term oral health for children, adults, and seniors through regular exams, preventive care, cleanings, and fillings.",
          treatments: [
            "Dental examinations",
            "Preventive care",
            "Cleanings",
            "Fillings",
          ],
          imageSrc:
            "https://img.b2bpic.net/free-photo/dentist-treats-childs-tooth-using-rubber-dam-closeup-tooth-treatment_169016-67018.jpg",
          imageAlt: "Preventive general dentistry appointment in clinic",
          ctaText: "Book appointment",
          featuredInOverview: true,
        },
        {
          id: "cosmetic-dentistry",
          number: "02",
          category: "cosmetic",
          icon: "sparkles",
          title: "Cosmetic Dentistry",
          shortDescription:
            "Teeth whitening, porcelain veneers, Lumineers and CEREC restorations.",
          expandedIntro:
            "Personalized cosmetic options tailored to your smile goals, including whitening, veneers, Lumineers, and CEREC restorations.",
          treatments: [
            "Teeth whitening",
            "Porcelain veneers",
            "Lumineers",
            "CEREC restorations",
          ],
          imageSrc:
            "https://img.b2bpic.net/free-photo/young-woman-smiling-while-posing_176474-95622.jpg",
          imageAlt: "Natural smiling portrait highlighting cosmetic dentistry care",
          ctaText: "Book appointment",
          featuredInOverview: true,
        },
        {
          id: "orthodontics",
          number: "03",
          category: "cosmetic",
          icon: "align",
          title: "Orthodontics",
          shortDescription: "Invisalign clear aligners and Damon braces.",
          expandedIntro:
            "Orthodontic treatment options using Invisalign clear aligners and Damon braces to address alignment and bite needs.",
          treatments: [
            "Invisalign clear aligners",
            "Damon braces",
          ],
          imageSrc:
            "https://img.b2bpic.net/free-photo/dentist-showing-dental-jaw-female-patient-clinic_23-2147862036.jpg",
          imageAlt: "Dentist discussing orthodontic alignment with a patient",
          ctaText: "Book appointment",
          featuredInOverview: true,
        },
        {
          id: "dental-implants",
          number: "04",
          category: "restorative",
          icon: "anchor",
          title: "Dental Implants",
          shortDescription:
            "Single-tooth implants, implant-supported crowns, bridges and dentures.",
          expandedIntro:
            "Dental implant solutions planned around your individual needs, from replacing a single tooth to supporting crowns, bridges, and dentures.",
          treatments: [
            "Single-tooth implants",
            "Implant-supported crowns",
            "Implant-supported bridges",
            "Implant-supported dentures",
          ],
          imageSrc:
            "https://img.b2bpic.net/free-photo/female-dentist-holding-dental-model-hands-concept-dentistry-dental-treatment_169016-67216.jpg",
          imageAlt: "Dentist reviewing a dental model for implant planning",
          ctaText: "Book appointment",
          featuredInOverview: true,
        },
        {
          id: "restorative-dentistry",
          number: "05",
          category: "restorative",
          icon: "layers",
          title: "Restorative Dentistry",
          shortDescription:
            "Crowns, bridges, composite and amalgam fillings.",
          expandedIntro:
            "Restorative treatments designed to repair damaged teeth and replace missing structure using crowns, bridges, composite fillings, and amalgam fillings.",
          treatments: [
            "Crowns",
            "Bridges",
            "Composite fillings",
            "Amalgam fillings",
          ],
          imageSrc:
            "https://img.b2bpic.net/free-photo/macro-photography-beautiful-female-smile-with-white-healthy-teeth_651396-3429.jpg",
          imageAlt:
            "Macro photography of a beautiful female smile with white healthy teeth",
          ctaText: "Book appointment",
        },
        {
          id: "gum-treatments",
          number: "06",
          category: "preventive",
          icon: "droplets",
          title: "Gum Treatments",
          shortDescription:
            "Gum grafting, Alloderm grafting, root planing and Perio Protect.",
          expandedIntro:
            "Periodontal and gum care services aimed at supporting healthy gum tissue, including grafting, root planing, and Perio Protect.",
          treatments: [
            "Gum grafting",
            "Alloderm grafting",
            "Root planing",
            "Perio Protect",
          ],
          imageSrc:
            "https://img.b2bpic.net/free-photo/dentist-cleaning-child-s-teeth_23-2149195899.jpg",
          imageAlt: "Periodontal gum care and preventive dental treatment",
          ctaText: "Book appointment",
          featuredInOverview: true,
        },
        {
          id: "root-canal-therapy",
          number: "07",
          category: "restorative",
          icon: "heart",
          title: "Root Canal Therapy",
          shortDescription:
            "Treatment to address infected dental pulp and preserve natural teeth.",
          expandedIntro:
            "Root canal therapy addresses infection inside the dental pulp with the goal of helping preserve your natural tooth.",
          treatments: [
            "Assessment of infected dental pulp",
            "Root canal cleaning and sealing",
            "Care aimed at preserving natural teeth",
          ],
          imageSrc:
            "https://img.b2bpic.net/free-photo/dentist-preparing-work-patient_23-2148338154.jpg",
          imageAlt: "Dentist preparing for a calm root canal therapy visit",
          ctaText: "Book appointment",
        },
        {
          id: "dentures",
          number: "08",
          category: "restorative",
          icon: "smile",
          title: "Dentures",
          shortDescription: "Complete, partial and immediate dentures.",
          expandedIntro:
            "Custom-fitted denture options—complete, partial, and immediate—planned to support comfort and everyday function.",
          treatments: [
            "Complete dentures",
            "Partial dentures",
            "Immediate dentures",
          ],
          imageSrc:
            "https://img.b2bpic.net/free-photo/dentures-placed-table-laboratory_1150-19651.jpg",
          imageAlt: "Complete and partial dentures on a clean clinical surface",
          ctaText: "Book appointment",
        },
        {
          id: "tmj-treatment",
          number: "09",
          category: "preventive",
          icon: "activity",
          title: "TMJ Treatment",
          shortDescription:
            "Jaw joint assessments and related headache and chronic pain management.",
          expandedIntro:
            "TMJ evaluations supported by documented clinic technologies such as BioJVA and BioTENS, focused on jaw joint assessments and related headache and chronic pain management.",
          treatments: [
            "Jaw joint assessments",
            "Related headache management",
            "Chronic jaw pain management",
          ],
          imageSrc:
            "https://img.b2bpic.net/free-photo/female-patient-looking-dental-mold-with-orthodontist_23-2148985830.jpg",
          imageAlt: "Female patient looking at dental mold with orthodontist",
          ctaText: "Book appointment",
        },
        {
          id: "dental-protection",
          number: "10",
          category: "preventive",
          icon: "shieldPlus",
          title: "Dental Protection",
          shortDescription: "Custom night guards and sports mouth guards.",
          expandedIntro:
            "Custom-fitted oral appliances created to help protect your teeth during sleep or athletic activity.",
          treatments: [
            "Custom night guards",
            "Custom sports mouth guards",
          ],
          imageSrc:
            "https://img.b2bpic.net/free-photo/close-up-dentist-instruments_23-2151053323.jpg",
          imageAlt: "Close up on dentist instruments",
          ctaText: "Book appointment",
        },
        {
          id: "emergency-dentistry",
          number: "11",
          category: "urgent",
          icon: "phone",
          title: "Emergency Dentistry",
          shortDescription: "Prompt dental emergency assistance in Westmount and Montreal.",
          expandedIntro:
            "If you are experiencing a dental emergency, call our office directly at 514-933-6800 and we will do our best to accommodate you as soon as possible.",
          treatments: [
            "Toothache or extreme pain",
            "Cracked, broken or chipped tooth",
            "Broken or lost filling",
            "Infection, abscess, or loose crown",
            "Orthodontic emergencies, extractions & root canals",
          ],
          imageSrc:
            "photo://welcoming dental clinic reception desk calm lighting healthcare assistance",
          imageAlt: "Welcoming dental clinic desk for emergency assistance",
          ctaText: "Emergency page",
          featuredInOverview: true,
          isEmergency: true,
        },
        {
          id: "oral-cancer-screening",
          number: "12",
          category: "preventive",
          icon: "scanSearch",
          title: "Oral Cancer Screening",
          shortDescription: "VELscope and ViziLite Pro.",
          expandedIntro:
            "Oral cancer screening examinations supported by VELscope and ViziLite Pro technologies alongside clinical evaluation.",
          treatments: [
            "VELscope oral screening",
            "ViziLite Pro oral screening",
          ],
          imageSrc:
            "https://img.b2bpic.net/free-photo/beautiful-girl-dentist_1157-18615.jpg",
          imageAlt: "Beautiful girl in a dentist",
          ctaText: "Book appointment",
        },
      ],
    },
    ourClinic: {
      eyebrow: "Our Mission",
      title: "Thoughtful dental care for every generation",
      script: "welcome",
      lead: "Clinique Denticare is committed to patient comfort, safety, personalized care, and modern dental technology in Westmount, Montreal.",
      body: "Located inside the Alexis Nihon Complex, our bilingual team builds long-term patient relationships in a welcoming environment designed for children, adults, and seniors.",
      highlights: [
        {
          label: "Comfort & safety",
          text: "Patient-centered visits shaped around calm communication and clinical safety.",
        },
        {
          label: "All ages welcome",
          text: "A welcoming dental home for children, adults, and seniors.",
        },
        {
          label: "Long-term care",
          text: "Personalized care and bilingual support in English and French.",
        },
      ],
      ctaText: "Explore our technology",
      imageSrc: CLINIC_TREATMENT_ROOM_IMAGE,
      imageAlt:
        "Modern dental treatment room at Clinique Denticare with navy chair and digital X-ray display",
      imageCaption: "Alexis Nihon Complex · Westmount, Montreal",
    },
    gallery: {
      word: "DENTICARE",
      quote:
        "A welcoming environment for children, adults, and seniors, built on personalized care and modern dental technology.",
      credit: "Clinique Denticare · 1500 Atwater Avenue, Westmount",
      imageSrc:
        "photo://architectural modern dental clinic lounge daylight minimalist glass wood blue accents",
      imageAlt: "Bright architectural interior of a modern dental clinic",
      items: [
        {
          title: "Modern treatment suite",
          imageSrc:
            "photo://bright minimalist private dental treatment suite ergonomic chair clean white architecture",
          imageAlt: "Bright modern private dental treatment suite",
        },
        {
          title: "Westmount reception",
          imageSrc:
            "photo://minimalist luxury dental clinic reception desk white stone soft blue light",
          imageAlt: "Clean welcoming dental clinic reception desk",
        },
        {
          title: "Consultation space",
          imageSrc:
            "photo://dentist discussing digital xray on screen with patient clean modern room",
          imageAlt: "Dentist reviewing images with a patient during a consultation",
        },
        {
          title: "Clinical instruments",
          imageSrc:
            "photo://organized sterile modern dental instruments stainless steel clean clinical surface",
          imageAlt: "Organized clinical dental instruments on a clean surface",
        },
      ],
    },
    technology: {
      eyebrow: "Dental Technology",
      title: "Eight documented clinic technologies",
      script: "modern care",
      intro:
        "Our Westmount clinic showcases modern diagnostic and treatment tools to support clear evaluations and personalized care planning.",
      note: "Please confirm availability of any specific technology or service when booking your visit.",
      ctaText: "Book an appointment",
      items: [
        {
          id: "waterlase-md",
          number: "01",
          icon: "waves",
          title: "Waterlase MD laser technology",
          summary: "Documented dental laser technology.",
          detail:
            "Waterlase MD laser technology is available to support selected dental treatments as recommended by your dentist.",
          imageSrc:
            "photo://modern dental microscope laser medical equipment white blue minimal",
          imageAlt: "Modern dental laser equipment in a clean bright clinic",
        },
        {
          id: "digital-radiography",
          number: "02",
          icon: "scan",
          title: "Digital radiography",
          summary: "Chairside digital dental imaging.",
          detail:
            "Digital radiography displays images directly on screen in the treatment room to support clinical examination and clear communication.",
          imageSrc:
            "photo://dentist reviewing digital dental xray monitor clean blue clinic",
          imageAlt: "Monitor displaying a digital dental radiograph",
        },
        {
          id: "intraoral-cameras",
          number: "03",
          icon: "camera",
          title: "Intraoral cameras",
          summary: "Close-up visual imaging during exams.",
          detail:
            "Intraoral cameras allow patients and dentists to view clear close-up images of teeth and gums together on screen.",
          imageSrc:
            "photo://dental intraoral camera close up modern bright examination room",
          imageAlt: "Compact intraoral camera inside a dental examination room",
        },
        {
          id: "carivu",
          number: "04",
          icon: "search",
          title: "CariVu caries detection",
          summary: "Technology supporting caries detection.",
          detail:
            "CariVu is used alongside clinical examinations to assist in observing tooth structure and detecting caries.",
          imageSrc:
            "https://img.b2bpic.net/free-photo/close-up-dentist-using-instruments_23-2151053276.jpg",
          imageAlt: "Close up on dentist using instruments",
        },
        {
          id: "velscope",
          number: "05",
          icon: "eye",
          title: "VELscope oral screening",
          summary: "Oral cancer screening technology.",
          detail:
            "VELscope supports oral screening examinations by helping clinicians examine oral tissues alongside a routine visual check.",
          imageSrc:
            "https://img.b2bpic.net/free-photo/doctor-examining-patient_1170-2120.jpg",
          imageAlt: "Doctor examining a patient",
        },
        {
          id: "biojva",
          number: "06",
          icon: "activity",
          title: "BioJVA TMJ analysis",
          summary: "Temporomandibular joint analysis.",
          detail:
            "BioJVA supports TMJ assessments by evaluating jaw joint vibration and function during examination.",
          imageSrc:
            "https://img.b2bpic.net/free-photo/dentist-taking-female-patients-tooth-x-ray_107420-73925.jpg",
          imageAlt: "Dentist taking a female patients tooth x-ray",
        },
        {
          id: "biotens",
          number: "07",
          icon: "zap",
          title: "BioTENS technology",
          summary: "Support technology for TMJ care.",
          detail:
            "BioTENS technology is documented at the clinic in connection with TMJ assessments and related care.",
          imageSrc:
            "https://img.b2bpic.net/free-photo/luxury-modern-apartment-boasts-elegant-furniture-design-generated-by-ai_188544-26999.jpg",
          imageAlt: "Luxury modern apartment boasts elegant furniture design generated by AI",
        },
        {
          id: "cerec",
          number: "08",
          icon: "box",
          title: "CEREC restorations",
          summary: "Digital restorative dentistry technology.",
          detail:
            "CEREC restorations are featured among the clinic's cosmetic and restorative dentistry technologies.",
          imageSrc:
            "photo://3d dental cbct scanner modern radiology room clean white interior",
          imageAlt: "Digital dental restoration equipment in a bright room",
        },
      ],
    },
    firstVisit: {
      eyebrow: "Location & Booking",
      title: "Visit Clinique Denticare",
      script: "Westmount",
      intro:
        "Conveniently located in the Alexis Nihon Complex in Westmount, Montreal. Care is provided in English and French.",
      closingNote:
        "Open Monday–Friday 8:00 AM – 7:00 PM, Saturday 9:00 AM – 5:00 PM, and closed Sunday.",
      ctaText: "Book appointment online",
      steps: [
        {
          number: "01",
          icon: "message",
          title: "Call or Email",
          description: "514-933-6800 · info@cliniquedenticare.com",
          detail: "Reach our team directly for appointments, inquiries, or emergency assistance.",
        },
        {
          number: "02",
          icon: "search",
          title: "Visit Our Office",
          description: "1500 Atwater Avenue, Suite G41, Westmount, QC, H3Z 1X5",
          detail: "Inside the Alexis Nihon Complex in Westmount, Montreal, Quebec.",
        },
        {
          number: "03",
          icon: "check",
          title: "Request Online",
          description: "cliniquedenticare.com/make-appointments/",
          detail: "Submit your appointment request directly through the official booking page.",
        },
      ],
    },
    team: {
      eyebrow: "Our Team",
      title: "Dental Team",
      script: "Westmount",
      dentistsLabel: "Dentists",
      hygienistsLabel: "Dental Hygienists",
      dentists: [
        {
          name: "Dr. Frereidoun Harandian",
          initials: "FH",
          imageSrc:
            "https://storage.googleapis.com/webild/users/user_3NosEXHUths7VHk9ulSCHsGiE5H/uploaded-1798462094424-47h3mvz3.jpg",
          imageAlt:
            "Portrait of Dr. Frereidoun Harandian, dentist at Clinique Denticare",
        },
        {
          name: "Dr. Mical Sirois",
          initials: "MS",
          imageSrc:
            "https://storage.googleapis.com/webild/users/user_3NosEXHUths7VHk9ulSCHsGiE5H/uploaded-1798462094424-pz8qxvmo.jpg",
          imageAlt:
            "Portrait of Dr. Mical Sirois, dentist at Clinique Denticare",
        },
        {
          name: "Dr. Naeimeh Parsaei",
          initials: "NP",
          imageSrc:
            "https://storage.googleapis.com/webild/users/user_3NosEXHUths7VHk9ulSCHsGiE5H/uploaded-1798462094425-p3s9b1jc.jpg",
          imageAlt:
            "Portrait of Dr. Naeimeh Parsaei, dentist at Clinique Denticare",
        },
      ],
      hygienists: [
        {
          name: "Caroline Denault",
          initials: "CD",
          imageSrc:
            "https://storage.googleapis.com/webild/users/user_3NosEXHUths7VHk9ulSCHsGiE5H/uploaded-1798462094422-zehh3st1.jpg",
          imageAlt:
            "Portrait of Caroline Denault, dental hygienist at Clinique Denticare",
        },
        {
          name: "Emmanuelle Aubin",
          initials: "EA",
          imageSrc:
            "https://storage.googleapis.com/webild/users/user_3NosEXHUths7VHk9ulSCHsGiE5H/uploaded-1798462094424-zfzlcknt.jpg",
          imageAlt:
            "Portrait of Emmanuelle Aubin, dental hygienist at Clinique Denticare",
        },
      ],
    },
    metrics: {
      title: "Clinique Denticare at a glance",
      items: [
        { value: 12, label: "Dental services offered" },
        { value: 8, label: "Documented clinic technologies" },
        { value: 2, label: "Languages: English & French" },
      ],
    },
    mission: {
      ariaLabel: "Clinic mission and patient commitment",
      items: [
        {
          quote:
            "Committed to patient comfort, safety, personalized care, and modern dental technology at every appointment.",
          name: "Clinique Denticare",
          role: "Comfort · Safety · Personalized Care",
        },
        {
          quote:
            "A welcoming environment for children, adults, and seniors, focused on long-term patient relationships.",
          name: "Clinique Denticare",
          role: "Alexis Nihon Complex · Westmount, Montreal",
        },
      ],
      imageSrc:
        "photo://bright serene modern dental clinic waiting area soft daylight blue navy interior",
      imageAlt: "Bright and welcoming dental clinic waiting area",
    },
    contact: {
      title: "Book Your Visit",
      script: "Denticare",
      submitText: "Send message",
      bookOnlineText: "Request appointment online",
      hoursLabel: "Opening Hours",
      mapTitle: "Google Maps — Clinique Denticare, 1500 Atwater Avenue, Westmount",
      mapAddressLabel: "1500 Atwater, Suite G41",
      mapOpenLabel: "Open in Google Maps",
      options: [
        "General dentistry",
        "Cosmetic dentistry",
        "Orthodontics",
        "Dental implants",
        "Restorative dentistry",
        "Gum treatments",
        "Root canal therapy",
        "Dentures",
        "TMJ treatment",
        "Dental protection",
        "Emergency dentistry",
        "Oral cancer screening",
        "Other inquiry",
      ],
      labels: {
        name: "Full name",
        email: "Email",
        enquiry: "Service inquiry",
        message: "Message",
        sending: "Sending...",
        sent: "Message sent",
        error: "Not sent, please try again",
        thanks: "Thank you — your message has been submitted.",
      },
      details: [
        {
          label: "Telephone",
          value: CLINIC_INFO.phoneDisplay,
          href: CLINIC_INFO.phoneHref,
        },
        {
          label: "Email",
          value: CLINIC_INFO.email,
          href: CLINIC_INFO.emailHref,
        },
        {
          label: "Address",
          value: "1500 Atwater Avenue, Suite G41, Westmount, QC, H3Z 1X5 (Alexis Nihon Complex)",
        },
        { label: "Languages", value: "English and French" },
      ],
      emergencyCalloutTitle: "Emergency Dentistry",
      emergencyCalloutBody:
        "Need dental emergency assistance? Call Clinique Denticare directly or visit our official appointment request page.",
      emergencyCalloutButton: "Call",
      imageSrc:
        "photo://calm modern dental clinic consultation room daylight welcoming architecture minimalist",
      imageAlt: "Calm consultation space at Clinique Denticare in Westmount",
    },
    footer: {
      brand: "Clinique Denticare",
      legal: "© 2026 Clinique Denticare. All rights reserved.",
      toTopText: "Back to top",
      hoursTitle: "Opening Hours",
      appointmentText: "Book appointment online",
      columns: [
        {
          title: "Services",
          links: [
            { text: "All 12 services", href: "#services-details" },
            { text: "Emergency dentistry", href: "/emergency" },
            { text: "Dental technology", href: "#our-technology" },
          ],
        },
        {
          title: "The Clinic",
          links: [
            { text: "Our Mission", href: "#our-clinic" },
            { text: "Dental Team", href: "#team-framed-portraits" },
            { text: "Contact & Map", href: "#contact-plum-form" },
            { text: "Make Appointments", href: CLINIC_INFO.appointmentUrl },
          ],
        },
        {
          title: "Official Links",
          links: [
            { text: "cliniquedenticare.com", href: CLINIC_INFO.website },
            { text: "Book online", href: CLINIC_INFO.appointmentUrl },
            { text: "Google Maps", href: CLINIC_INFO.googleMapsLinkUrl },
          ],
        },
      ],
    },
    emergencyPage: {
      eyebrow: "Urgent Care · Westmount",
      title: "Emergency Dental Service",
      script: "prompt care",
      introBeforePhone:
        "If you are experiencing any of the following dental emergencies, please be sure to call our office at ",
      introAfterPhone:
        " and we will do our best to accommodate you as soon as possible:",
      cardEyebrow: "Emergency Care",
      cardTitle: "Need Emergency Dental Service?",
      cardCallPrefix: "Call",
      cardImageSrc:
        "photo://caring dentist comforting patient modern bright dental clinic calm blue",
      cardImageAlt:
        "Clinique Denticare team ready to assist with dental emergencies in Westmount",
      conditions: [
        "Toothache or Extreme Pain",
        "Cracked, Broken or Chipped Tooth",
        "Broken or Lost Filling",
        "Infection or Abscess",
        "Broken or Loose Crown, Bridge or Implant",
        "Orthodontic Emergencies",
        "Extractions",
        "Adjustment of Dentures",
        "Root Canals",
      ],
      officeTitle: "Office",
      contactTitle: "Contact",
      telLabel: "Tel",
      faxLabel: "Fax",
      hoursTitle: "Open hours",
      callCtaText: "Call now",
      bookCtaText: "Book appointment online",
      backHomeText: "Back to home",
    },
  },
};
