export type Language = 'en' | 'fr';

export type ServiceId =
  | 'transport'
  | 'mining'
  | 'borewell'
  | 'rentals'
  | 'maintenance'
  | 'unloading';

export interface BilingualText {
  en: string;
  fr: string;
}

export interface ServiceItem {
  id: ServiceId;
  number: string;
  tabLabel: BilingualText;
  title: BilingualText;
  shortDesc: BilingualText;
  fullDesc: BilingualText;
  highlightMetric: string;
  highlightLabel: BilingualText;
  keyFacts: BilingualText[];
  primaryClient?: BilingualText;
  image: string;
  imageAlt: BilingualText;
  corridorId: string;
  spanWide?: boolean;
}

export interface CorridorNode {
  id: string;
  kind: 'corridor' | 'site';
  title: BilingualText;
  subtitle: BilingualText;
  countryLabel: string;
  serviceId: ServiceId;
  statusLabel: BilingualText;
  description: BilingualText;
  details: BilingualText[];
  image: string;
  imageAlt: BilingualText;
  coordinates: {
    x: number;
    y: number;
  };
  routePath?: string;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  originalSrc: string;
  category: 'mining' | 'borewell' | 'machinery' | 'port';
  categoryLabel: BilingualText;
  title: BilingualText;
  location: BilingualText;
  caption: BilingualText;
  objectPosition?: string;
}

export interface TimelineMilestone {
  year: string;
  title: BilingualText;
  location: BilingualText;
  description: BilingualText;
}

export interface ProjectRecord {
  id: string;
  number: string;
  organization: string;
  status: BilingualText;
  division: BilingualText;
  location: BilingualText;
  metric: string;
  summary: BilingualText;
}

export const COMPANY_INFO = {
  legalName: 'Sree Sai Transport Togo SARL U',
  shortName: 'Sree Sai Transport',
  foundedYear: 2007,
  founder: 'Mr. P.S.R Sankar',
  founderStartYear: 1996,
  founderPriorOrg: 'WACEM',
  addressLine1: '70, Avenue de Calais',
  addressLine2: '09 BP. 9047 Lomé – TOGO',
  phones: ['(228) 99 69 69 69', '(228) 91 69 69 69'],
  email: 'psr.sstt@gmail.com',
  banks: [
    { name: 'ECOBANK', account: '7030121405947301' },
    { name: 'BATG', account: '42001890002' },
  ],
  rcNumber: 'TG-LOM 2015 M 318',
  coeNumber: '1000176031',
  logoSrc: '/assets/aistudio/ssttwhite_52ec69eb.png',
  profilePdfUrl: '/assets/aistudio/SSTT_PROFILE_FINAL_94d228e7.pdf',
};

export const UI_COPY = {
  nav: {
    home: { en: 'Home', fr: 'Accueil' },
    services: { en: 'Services', fr: 'Services' },
    corridors: { en: 'Corridors', fr: 'Corridors' },
    fleet: { en: 'Fleet', fr: 'Flotte' },
    about: { en: 'About', fr: 'À propos' },
    projects: { en: 'Projects', fr: 'Projets' },
    gallery: { en: 'Gallery', fr: 'Galerie' },
    contact: { en: 'Contact', fr: 'Contact' },
    cta: { en: 'Contact', fr: 'Contact' },
  },
  hero: {
    kicker: {
      en: 'Lomé, Togo · Established 2007',
      fr: 'Lomé, Togo · Établie en 2007',
    },
    headline: {
      en: 'Moving heavy cargo, earth, and water across West Africa.',
      fr: 'Transport lourd, terrassement et forage à travers l’Afrique de l’Ouest.',
    },
    subhead: {
      en: 'Sree Sai Transport Togo SARL U delivers cross-border bulk haulage, mining overburden removal, turnkey bore well drilling up to 450 meters, heavy machinery support, and port ship unloading.',
      fr: 'Sree Sai Transport Togo SARL U assure le transport transfrontalier en vrac, le décapage minier, le forage jusqu’à 450 mètres, la location et maintenance d’engins et le déchargement de navires.',
    },
    motto: {
      en: '“Even a big leap starts with one step.”',
      fr: '« Même un grand bond commence par un seul pas. »',
    },
    primaryCta: { en: 'Explore Operations', fr: 'Voir nos activités' },
    secondaryCta: { en: 'Request a Quote', fr: 'Demander un devis' },
    stats: [
      {
        value: '2007',
        label: {
          en: 'Established in Togo',
          fr: 'Année de création au Togo',
        },
        note: {
          en: 'Founder active since 1996',
          fr: 'Fondateur actif depuis 1996',
        },
      },
      {
        value: '130,000 CBM',
        label: {
          en: 'Monthly overburden average',
          fr: 'Volume mensuel décapé',
        },
        note: {
          en: 'WACEM Tabligbo operations',
          fr: 'Site minier WACEM Tabligbo',
        },
      },
      {
        value: '450 m',
        label: {
          en: 'Maximum bore well depth',
          fr: 'Profondeur maximale de forage',
        },
        note: {
          en: 'Pumps, solar & overhead tanks',
          fr: 'Pompes, solaire et châteaux d’eau',
        },
      },
      {
        value: '3 Corridors',
        label: {
          en: 'Cross-border bulk routes',
          fr: 'Corridors transfrontaliers',
        },
        note: {
          en: 'Burkina Faso · Ghana · Mali',
          fr: 'Burkina Faso · Ghana · Mali',
        },
      },
    ],
  },
  servicesSection: {
    eyebrow: { en: 'Six Core Divisions', fr: 'Six pôles opérationnels' },
    heading: {
      en: 'Integrated industrial & logistics operations',
      fr: 'Opérations industrielles et logistiques intégrées',
    },
    intro: {
      en: 'From port hopper unloading to inland mining pits and rural water infrastructure, every division is monitored directly by our leadership team.',
      fr: 'Du déchargement au port aux carrières minières et infrastructures hydrauliques rurales, chaque pôle est suivi de près par notre direction.',
    },
    quoteButtonPrefix: {
      en: 'Request quote for',
      fr: 'Demander un devis pour',
    },
    inspectPhoto: { en: 'View full photo', fr: 'Agrandir la photo' },
    viewOnMap: { en: 'View on map', fr: 'Voir sur la carte' },
  },
  corridorsSection: {
    eyebrow: { en: 'Regional Footprint', fr: 'Implantation régionale' },
    heading: {
      en: 'West Africa trade corridors & active project sites',
      fr: 'Corridors commerciaux et chantiers actifs en Afrique de l’Ouest',
    },
    intro: {
      en: 'Select any cross-border haulage corridor or active project site in Togo to inspect scope, cargo, and contracting partners.',
      fr: 'Sélectionnez un corridor de transport ou un chantier au Togo pour consulter le périmètre, les matériaux et les partenaires.',
    },
    corridorsGroup: { en: 'Bulk Haulage Corridors', fr: 'Corridors de transport' },
    sitesGroup: { en: 'Active & Completed Sites', fr: 'Sites actifs et achevés' },
    inquireBtn: { en: 'Inquire about this route', fr: 'Se renseigner sur cet axe' },
  },
  rigSection: {
    eyebrow: { en: 'Turnkey Bore Well Engineering', fr: 'Forage clé en main' },
    heading: {
      en: 'Explore borehole scope from 50 m to 450 m',
      fr: 'Simuler la portée d’un forage de 50 m à 450 m',
    },
    intro: {
      en: 'We drill all types of bore wells up to 450 meters with complete installation of pumps, optional solar panel systems, and overhead tanks—plus equipment assembled right here in Togo.',
      fr: 'Nous réalisons tous types de forages jusqu’à 450 mètres avec installation complète de pompes, panneaux solaires en option et châteaux d’eau, ainsi que du matériel assemblé au Togo.',
    },
    depthLabel: { en: 'Target drilling depth', fr: 'Profondeur cible de forage' },
    quickStops: { en: 'Quick presets', fr: 'Repères rapides' },
    includedTitle: {
      en: 'Recommended turnkey scope at this depth',
      fr: 'Prestations recommandées à cette profondeur',
    },
    cta: { en: 'Request bore well quote', fr: 'Demander un devis forage' },
  },
  projectsSection: {
    eyebrow: { en: 'Proven Execution', fr: 'Références confirmées' },
    heading: {
      en: 'Industrial clients & public infrastructure mandates',
      fr: 'Clients industriels et marchés publics',
    },
    intro: {
      en: 'Our work spans long-standing cement and mining partnerships alongside government and NGO rural water development programs across Togo.',
      fr: 'Nos activités associent des partenariats industriels durables et des programmes publics et humanitaires d’hydraulique et d’aménagement agricole au Togo.',
    },
  },
  gallerySection: {
    eyebrow: { en: 'Field Archive', fr: 'Archives de terrain' },
    heading: {
      en: 'Equipment & operations on site',
      fr: 'Engins et opérations sur le terrain',
    },
    intro: {
      en: 'Authentic field photography from Sree Sai Transport Togo’s mining, bore well drilling, machinery yard, and port unloading crews.',
      fr: 'Photographies réelles des équipes d’exploitation minière, de forage, du parc d’engins et du déchargement portuaire de Sree Sai Transport Togo.',
    },
    filters: {
      all: { en: 'All Photos', fr: 'Toutes' },
      mining: { en: 'Mining', fr: 'Mines' },
      borewell: { en: 'Bore Well', fr: 'Forage' },
      machinery: { en: 'Machinery', fr: 'Engins' },
      port: { en: 'Port & Transport', fr: 'Port et transport' },
    },
  },
  aboutSection: {
    eyebrow: { en: 'Heritage & Strengths', fr: 'Histoire et atouts' },
    heading: {
      en: 'Built on hands-on experience in Togo since 1996',
      fr: 'Une expertise de terrain au Togo depuis 1996',
    },
    storyTitle: { en: 'Company Story', fr: 'Notre histoire' },
    storyBody1: {
      en: 'Sree Sai Transport Togo was established in 2007 by our director, Mr. P.S.R Sankar. He moved to Togo in 1996 as an employee of WACEM, where he spent 10 years observing and understanding the Togolese industrial and logistics market before founding his own company.',
      fr: 'Sree Sai Transport Togo a été fondée en 2007 par son directeur, M. P.S.R Sankar. Arrivé au Togo en 1996 comme employé de WACEM, il y a travaillé pendant 10 ans afin de maîtriser le marché industriel et logistique togolais avant de créer son entreprise.',
    },
    storyBody2: {
      en: 'Across every division, our team remains committed to taking on new tasks with a realistic, hands-on approach focused on lasting customer satisfaction.',
      fr: 'Dans chacune de nos divisions, notre équipe s’engage à relever chaque nouveau défi avec une approche réaliste et opérationnelle orientée vers la satisfaction durable des clients.',
    },
    missionLabel: { en: 'Mission', fr: 'Mission' },
    missionStatement: {
      en: '“Our mission at Sree Sai Transport Togo is very simple: we always keep things simple and work effectively to uphold our customers’ trust.”',
      fr: '« Notre mission chez Sree Sai Transport Togo est très simple : garder les choses simples et travailler efficacement pour préserver la confiance de nos clients. »',
    },
    strengthsTitle: { en: 'Four Core Strengths', fr: 'Nos quatre forces majeures' },
  },
  contactSection: {
    eyebrow: { en: 'Contact', fr: 'Contact' },
    heading: {
      en: 'Start a project inquiry',
      fr: 'Initier une demande de projet',
    },
    intro: {
      en: 'Share your transport route, mining volume, bore well depth, or machinery rental requirement and our team will respond directly.',
      fr: 'Précisez votre itinéraire, volume minier, profondeur de forage ou besoin en location et notre équipe vous répondra directement.',
    },
    formTitle: { en: 'Request a Quote or Site Consultation', fr: 'Demande de devis ou d’intervention' },
    submitLabel: { en: 'Submit Inquiry', fr: 'Envoyer la demande' },
    savedHeading: { en: 'Recent saved inquiries', fr: 'Demandes enregistrées récemment' },
  },
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'transport',
    number: '01',
    tabLabel: { en: '01. Transport', fr: '01. Transport' },
    title: {
      en: 'Cross-Border Bulk Transport',
      fr: 'Transport transfrontalier en vrac',
    },
    shortDesc: {
      en: 'Clinker, gypsum, and industrial bulk materials hauled between Togo, Burkina Faso, Ghana, and Mali.',
      fr: 'Acheminement de clinker, gypse et matériaux industriels entre le Togo, le Burkina Faso, le Ghana et le Mali.',
    },
    fullDesc: {
      en: 'We operate reliable long-haul bulk transport services for clinker, gypsum, and related industrial materials. Our active corridors connect Togo directly with Burkina Faso, Ghana, and Mali—backed by close route monitoring and responsive decision-making.',
      fr: 'Nous assurons le transport routier de clinker, gypse et autres matériaux industriels. Nos liaisons actives relient le Togo au Burkina Faso, au Ghana et au Mali, avec un suivi rigoureux et une grande réactivité opérationnelle.',
    },
    highlightMetric: '3 Corridors',
    highlightLabel: {
      en: 'Burkina Faso · Ghana · Mali',
      fr: 'Burkina Faso · Ghana · Mali',
    },
    keyFacts: [
      { en: 'Cargo: Clinker, gypsum, and bulk materials', fr: 'Marchandises : clinker, gypse et vrac' },
      { en: 'Routes: Togo–Burkina Faso, Togo–Ghana, Togo–Mali', fr: 'Axes : Togo–Burkina Faso, Togo–Ghana, Togo–Mali' },
      { en: 'Ready to operate in demanding site conditions', fr: 'Capacité d’intervention en toutes circonstances' },
    ],
    image: '/src/assets/images/render_ship_unloading_1798286962251.jpg',
    imageAlt: {
      en: 'Bulk clinker haulage trucks loading beneath port hoppers in Lomé',
      fr: 'Camions bennes en chargement de clinker sous trémies au port de Lomé',
    },
    corridorId: 'burkina',
    spanWide: true,
  },
  {
    id: 'mining',
    number: '02',
    tabLabel: { en: '02. Mining', fr: '02. Mines' },
    title: {
      en: 'Mining Overburden Removal',
      fr: 'Décapage minier et terrassement',
    },
    shortDesc: {
      en: 'High-volume overburden excavation and haulage for WACEM Tabligbo averaging 130,000 CBM per month.',
      fr: 'Extraction et évacuation de morts-terrains à WACEM Tabligbo avec une moyenne de 130 000 m³/mois.',
    },
    fullDesc: {
      en: 'Our mining division is actively engaged at WACEM Tabligbo for large-scale overburden removal. Using dedicated hydraulic excavators, loaders, and heavy yellow mining dump trucks, our team maintains a monthly average volume removed of around 130,000 CBM.',
      fr: 'Notre pôle minier intervient activement à WACEM Tabligbo pour l’enlèvement des morts-terrains. Grâce à nos pelles hydrauliques, chargeuses et camions bennes miniers, nous atteignons une moyenne mensuelle d’environ 130 000 m³.',
    },
    highlightMetric: '130,000 CBM',
    highlightLabel: {
      en: 'Average monthly volume removed',
      fr: 'Volume mensuel moyen décapé',
    },
    keyFacts: [
      { en: 'Active site: WACEM Tabligbo, Togo', fr: 'Site actif : WACEM Tabligbo, Togo' },
      { en: 'Dedicated fleet of excavators & heavy dump trucks', fr: 'Flotte dédiée de pelles et camions bennes miniers' },
      { en: 'Consistent ~130,000 CBM monthly removal rate', fr: 'Cadence moyenne de ~130 000 m³ par mois' },
    ],
    primaryClient: { en: 'WACEM Tabligbo', fr: 'WACEM Tabligbo' },
    image: '/src/assets/images/render_dump_truck_fleet_1798286961753.jpg',
    imageAlt: {
      en: 'Row of yellow heavy mining dump trucks lined up with operator on site',
      fr: 'Flotte de camions bennes miniers jaunes alignés sur le chantier',
    },
    corridorId: 'tabligbo',
    spanWide: true,
  },
  {
    id: 'borewell',
    number: '03',
    tabLabel: { en: '03. Bore Well', fr: '03. Forage' },
    title: {
      en: 'Bore Well Drilling & Assembly',
      fr: 'Forage et assemblage d’équipements',
    },
    shortDesc: {
      en: 'All types of bore wells up to 450m including pumps, solar panels, overhead tanks, and local equipment sales.',
      fr: 'Forages jusqu’à 450 m avec pompes, panneaux solaires, châteaux d’eau et vente d’équipements assemblés au Togo.',
    },
    fullDesc: {
      en: 'We drill all types of bore wells ranging up to 450 meters, providing end-to-end installation of pumps, solar panels where required, and overhead storage tanks. We also sell bore well equipment assembled directly by our team in Togo.',
      fr: 'Nous réalisons tous types de forages jusqu’à 450 mètres, incluant l’installation complète de pompes, panneaux solaires si requis et châteaux d’eau. Nous vendons également des équipements de forage assemblés par nos équipes au Togo.',
    },
    highlightMetric: '450 m',
    highlightLabel: {
      en: 'Maximum drilling depth',
      fr: 'Profondeur maximale de forage',
    },
    keyFacts: [
      { en: 'Completed: Plan International Togo (Région des Plateaux)', fr: 'Achevé : Plan International Togo (Région des Plateaux)' },
      { en: 'Ongoing: Ministry of Agriculture (Plaine de l’Oti)', fr: 'En cours : Ministère de l’Agriculture (Plaine de l’Oti)' },
      { en: 'Local sales: Bore well equipment assembled in Togo', fr: 'Vente : équipements assemblés localement au Togo' },
    ],
    primaryClient: {
      en: 'Plan International Togo · Ministry of Agriculture',
      fr: 'Plan International Togo · Ministère de l’Agriculture',
    },
    image: '/src/assets/images/render_borewell_rigs_pair_1798286961943.jpg',
    imageAlt: {
      en: 'Two truck-mounted white and yellow bore well drilling rigs parked side by side',
      fr: 'Deux foreuses montées sur camion blanches et jaunes côte à côte',
    },
    corridorId: 'plateaux',
  },
  {
    id: 'rentals',
    number: '04',
    tabLabel: { en: '04. Rentals', fr: '04. Location' },
    title: {
      en: 'Heavy Machinery Rentals',
      fr: 'Location d’engins de chantier',
    },
    shortDesc: {
      en: 'Wide range of earth-moving equipment available for rental: excavators, wheel loaders, bulldozers, and more.',
      fr: 'Large gamme d’engins de terrassement en location : pelles hydrauliques, chargeuses, bulldozers et plus.',
    },
    fullDesc: {
      en: 'We supply a wide range of earth-moving machinery on a rental basis to support mining, civil works, agricultural land development, and industrial loading projects—including excavators, wheel loaders, and bulldozers.',
      fr: 'Nous mettons en location une large gamme d’engins de terrassement pour les travaux miniers, le génie civil, l’aménagement agricole et le chargement industriel : pelles, chargeuses sur pneus et bulldozers.',
    },
    highlightMetric: 'On-Demand',
    highlightLabel: {
      en: 'Excavators · Loaders · Bulldozers',
      fr: 'Pelles · Chargeuses · Bulldozers',
    },
    keyFacts: [
      { en: 'Excavators for deep digging and quarry benches', fr: 'Pelles hydrauliques pour terrassement et carrières' },
      { en: 'Wheel loaders for bulk stockpiles and site clearance', fr: 'Chargeuses sur pneus pour reprise et chargement' },
      { en: 'Bulldozers and heavy earth-moving support equipment', fr: 'Bulldozers et matériels lourds de chantier' },
    ],
    image: '/src/assets/images/render_mining_excavators_1798286961243.jpg',
    imageAlt: {
      en: 'CAT hydraulic excavators and wheel loader staged with mining dump trucks',
      fr: 'Pelles hydrauliques CAT et chargeuse sur pneus avec camions bennes',
    },
    corridorId: 'tabligbo',
  },
  {
    id: 'maintenance',
    number: '05',
    tabLabel: { en: '05. Maintenance', fr: '05. Maintenance' },
    title: {
      en: 'Machinery Maintenance & Operations',
      fr: 'Maintenance et exploitation d’engins',
    },
    shortDesc: {
      en: 'Full maintenance and operational contracts including skilled manpower for Diamond Cement Group.',
      fr: 'Contrats de maintenance et d’exploitation avec main-d’œuvre qualifiée pour Diamond Cement Group.',
    },
    fullDesc: {
      en: 'We provide structured maintenance and operational contracts—including qualified manpower—to maximize fleet uptime and keep plant feeding schedules uninterrupted. We are currently engaged with Diamond Cement Group for these services.',
      fr: 'Nous assurons des contrats complets de maintenance et d’exploitation incluant la main-d’œuvre qualifiée afin de garantir la disponibilité des équipements. Nous travaillons actuellement avec Diamond Cement Group.',
    },
    highlightMetric: 'Full Crew',
    highlightLabel: {
      en: 'Maintenance + manpower contracts',
      fr: 'Maintenance + main-d’œuvre',
    },
    keyFacts: [
      { en: 'Active partner: Diamond Cement Group', fr: 'Client actif : Diamond Cement Group' },
      { en: 'Dedicated operators and maintenance technicians', fr: 'Opérateurs et techniciens de maintenance dédiés' },
      { en: 'Close project monitoring and rapid fault resolution', fr: 'Suivi rapproché et résolution rapide des pannes' },
    ],
    primaryClient: { en: 'Diamond Cement Group', fr: 'Diamond Cement Group' },
    image: '/src/assets/images/render_machinery_yard_1798286965471.jpg',
    imageAlt: {
      en: 'Fleet yard with Komatsu and Volvo wheel loaders and service vehicles in Togo',
      fr: 'Parc matériel avec chargeuses Komatsu et Volvo et véhicules de service au Togo',
    },
    corridorId: 'tabligbo',
  },
  {
    id: 'unloading',
    number: '06',
    tabLabel: { en: '06. Ship Unloading', fr: '06. Déchargement' },
    title: {
      en: 'Port Ship Unloading',
      fr: 'Déchargement de navires au port',
    },
    shortDesc: {
      en: 'Trucks and heavy machinery supplied for rapid bulk vessel unloading operations, currently serving WACEM.',
      fr: 'Fourniture de camions et d’engins pour le déchargement rapide de vraquiers, actuellement pour WACEM.',
    },
    fullDesc: {
      en: 'We supply trucks and support machinery specifically required for bulk ship unloading beneath port hoppers, coordinating rapid turnaround between vessels and inland stockpiles. We are currently unloading ships for WACEM.',
      fr: 'Nous fournissons les camions et engins nécessaires au déchargement de navires vraquiers sous trémies portuaires, assurant une rotation fluide vers les zones de stockage. Nous déchargeons actuellement des navires pour WACEM.',
    },
    highlightMetric: 'Port Ops',
    highlightLabel: {
      en: 'Currently unloading for WACEM',
      fr: 'Déchargement actif pour WACEM',
    },
    keyFacts: [
      { en: 'Active mandate: Bulk ship unloading for WACEM', fr: 'Contrat actif : déchargement de navires pour WACEM' },
      { en: 'Hopper-to-yard heavy tipper truck coordination', fr: 'Rotation de camions bennes entre trémies et dépôts' },
      { en: 'Coordinated machinery & crew deployment on quay', fr: 'Déploiement coordonné d’engins et d’équipes à quai' },
    ],
    primaryClient: { en: 'WACEM', fr: 'WACEM' },
    image: '/src/assets/images/render_ship_unloading_1798286962251.jpg',
    imageAlt: {
      en: 'Red bulk cargo vessel unloading through twin port hoppers into dump trucks',
      fr: 'Navire vraquier déchargé par deux trémies portuaires dans des camions bennes',
    },
    corridorId: 'lome-port',
  },
];

export const CORRIDOR_NODES: CorridorNode[] = [
  {
    id: 'burkina',
    kind: 'corridor',
    title: { en: 'Togo → Burkina Faso', fr: 'Togo → Burkina Faso' },
    subtitle: { en: 'Bulk Clinker & Gypsum Corridor', fr: 'Corridor clinker et gypse' },
    countryLabel: 'Ouagadougou',
    serviceId: 'transport',
    statusLabel: { en: 'Active corridor', fr: 'Corridor actif' },
    description: {
      en: 'Direct north-bound cross-border transport of clinker, gypsum, and industrial bulk materials from Togo into Burkina Faso.',
      fr: 'Transport routier transfrontalier direct de clinker, gypse et matériaux industriels du Togo vers le Burkina Faso.',
    },
    details: [
      { en: 'Origin: Togo industrial & port hubs', fr: 'Origine : pôles industriels et port de Lomé' },
      { en: 'Cargo: Clinker, gypsum, and related materials', fr: 'Chargement : clinker, gypse et autres matériaux' },
      { en: 'Oversight: Direct monitoring & rapid issue resolution', fr: 'Suivi : contrôle direct et réactivité rapide' },
    ],
    image: '/src/assets/images/render_ship_unloading_1798286962251.jpg',
    imageAlt: {
      en: 'Trucks loading bulk cargo beneath port hoppers for inland transport',
      fr: 'Camions en chargement sous trémies pour le transport vers l’intérieur',
    },
    coordinates: { x: 292, y: 125 },
    routePath: 'M 332 372 C 330 315, 326 240, 314 176 L 292 125',
  },
  {
    id: 'ghana',
    kind: 'corridor',
    title: { en: 'Togo → Ghana', fr: 'Togo → Ghana' },
    subtitle: { en: 'Coastal West-Bound Corridor', fr: 'Corridor côtier vers l’Ouest' },
    countryLabel: 'Accra / Ghana',
    serviceId: 'transport',
    statusLabel: { en: 'Active corridor', fr: 'Corridor actif' },
    description: {
      en: 'Cross-border freight haulage connecting Togolese cement and bulk supply points with industrial destinations across Ghana.',
      fr: 'Liaison fret transfrontalière reliant les sites d’approvisionnement togolais aux destinations industrielles au Ghana.',
    },
    details: [
      { en: 'Primary route: Lomé coast westward into Ghana', fr: 'Itinéraire principal : littoral de Lomé vers le Ghana' },
      { en: 'Cargo: Clinker, gypsum, and industrial materials', fr: 'Chargement : clinker, gypse et matériaux industriels' },
      { en: 'Flexible dispatch in demanding border conditions', fr: 'Déploiement flexible et adaptation aux conditions terrain' },
    ],
    image: '/src/assets/images/render_dump_truck_fleet_1798286961753.jpg',
    imageAlt: {
      en: 'Heavy yellow haulage fleet prepared for industrial freight transport',
      fr: 'Flotte de camions bennes lourds prête pour le transport industriel',
    },
    coordinates: { x: 242, y: 382 },
    routePath: 'M 332 372 Q 290 385, 242 382',
  },
  {
    id: 'mali',
    kind: 'corridor',
    title: { en: 'Togo → Mali', fr: 'Togo → Mali' },
    subtitle: { en: 'Long-Haul Sahel Corridor', fr: 'Corridor longue distance sahélien' },
    countryLabel: 'Bamako / Mali',
    serviceId: 'transport',
    statusLabel: { en: 'Active corridor', fr: 'Corridor actif' },
    description: {
      en: 'Extended cross-border haulage connecting Togo’s maritime gateway through inland corridors to destinations in Mali.',
      fr: 'Transport longue distance reliant la façade maritime togolaise aux corridors intérieurs jusqu’au Mali.',
    },
    details: [
      { en: 'Cargo: Clinker, gypsum, and bulk industrial freight', fr: 'Chargement : clinker, gypse et vrac industriel' },
      { en: 'Managed under close leadership supervision', fr: 'Piloté sous la supervision directe de la direction' },
      { en: 'Proven resilience across multi-country routes', fr: 'Fiabilité éprouvée sur les itinéraires régionaux' },
    ],
    image: '/src/assets/images/render_ship_unloading_1798286962251.jpg',
    imageAlt: {
      en: 'Port bulk loading connecting ocean vessels to long-haul road corridors',
      fr: 'Chargement portuaire reliant les navires aux corridors routiers longue distance',
    },
    coordinates: { x: 122, y: 112 },
    routePath: 'M 332 372 C 330 295, 310 212, 265 154 C 228 110, 175 104, 122 112',
  },
  {
    id: 'lome-port',
    kind: 'site',
    title: { en: 'Lomé HQ & Port Operations', fr: 'Siège Lomé et opérations portuaires' },
    subtitle: { en: 'Head Office & Ship Unloading', fr: 'Siège social et déchargement de navires' },
    countryLabel: 'Lomé',
    serviceId: 'unloading',
    statusLabel: { en: 'Active hub', fr: 'Base active' },
    description: {
      en: 'Corporate headquarters at 70, Avenue de Calais plus active ship unloading operations supplying trucks and machinery for WACEM.',
      fr: 'Siège social au 70, Avenue de Calais et opérations actives de déchargement portuaire pour WACEM.',
    },
    details: [
      { en: 'Address: 70, Avenue de Calais, 09 BP. 9047 Lomé', fr: 'Adresse : 70, Avenue de Calais, 09 BP. 9047 Lomé' },
      { en: 'Port client: Bulk ship unloading for WACEM', fr: 'Client portuaire : déchargement de navires pour WACEM' },
      { en: 'Equipment yard & locally assembled bore well supplies', fr: 'Parc matériel et assemblage local d’équipements de forage' },
    ],
    image: '/src/assets/images/render_ship_unloading_1798286962251.jpg',
    imageAlt: {
      en: 'Cargo ship unloading operations at the Port of Lomé',
      fr: 'Opérations de déchargement de navire au port de Lomé',
    },
    coordinates: { x: 332, y: 372 },
  },
  {
    id: 'tabligbo',
    kind: 'site',
    title: { en: 'WACEM Tabligbo & Diamond Cement', fr: 'WACEM Tabligbo et Diamond Cement' },
    subtitle: { en: 'Mining & Maintenance Hub', fr: 'Pôle minier et maintenance' },
    countryLabel: 'Tabligbo',
    serviceId: 'mining',
    statusLabel: { en: 'Active contract', fr: 'Contrat actif' },
    description: {
      en: 'Large-scale overburden removal at WACEM Tabligbo (~130,000 CBM/month) alongside machinery maintenance and operations contracts with Diamond Cement Group.',
      fr: 'Décapage de morts-terrains à WACEM Tabligbo (~130 000 m³/mois) et contrats de maintenance et d’exploitation avec Diamond Cement Group.',
    },
    details: [
      { en: 'Volume: ~130,000 CBM monthly overburden removed', fr: 'Volume : ~130 000 m³ de morts-terrains par mois' },
      { en: 'Fleet: Excavators, loaders, bulldozers & dump trucks', fr: 'Parc : pelles, chargeuses, bulldozers et bennes' },
      { en: 'Contract: Maintenance + manpower for Diamond Cement Group', fr: 'Contrat : maintenance et main-d’œuvre pour Diamond Cement Group' },
    ],
    image: '/src/assets/images/render_mining_excavators_1798286961243.jpg',
    imageAlt: {
      en: 'Excavators and heavy mining fleet staged on site in Togo',
      fr: 'Pelles hydrauliques et flotte minière en position sur chantier au Togo',
    },
    coordinates: { x: 344, y: 342 },
  },
  {
    id: 'plateaux',
    kind: 'site',
    title: { en: 'Région des Plateaux', fr: 'Région des Plateaux' },
    subtitle: { en: 'Plan International Togo Bore Well Project', fr: 'Projet forage Plan International Togo' },
    countryLabel: 'L’Ogou · Haho · Moyen Mono',
    serviceId: 'borewell',
    statusLabel: { en: 'Completed project', fr: 'Projet achevé' },
    description: {
      en: 'Completed government bore well project under Plan International Togo at Homagan Kpetchicoe and Tsavé across the prefectures of L’Ogou, du Haho, and du Moyen Mono.',
      fr: 'Projet gouvernemental de forages achevé sous Plan International Togo à Homagan Kpetchicoe et Tsavé dans les préfectures de l’Ogou, du Haho et du Moyen Mono.',
    },
    details: [
      { en: 'Partner: Plan International Togo', fr: 'Partenaire : Plan International Togo' },
      { en: 'Sites: Homagan Kpetchicoe & Tsavé', fr: 'Localités : Homagan Kpetchicoe et Tsavé' },
      { en: 'Prefectures: L’Ogou, du Haho, du Moyen Mono', fr: 'Préfectures : l’Ogou, du Haho, du Moyen Mono' },
    ],
    image: '/src/assets/images/render_borewell_rigs_pair_1798286961943.jpg',
    imageAlt: {
      en: 'Twin bore well drilling rigs operated by Sree Sai Transport Togo',
      fr: 'Deux foreuses de Sree Sai Transport Togo',
    },
    coordinates: { x: 326, y: 298 },
  },
  {
    id: 'oti',
    kind: 'site',
    title: { en: 'Plaine de l’Oti', fr: 'Plaine de l’Oti' },
    subtitle: { en: 'Ministry of Agriculture Project', fr: 'Projet du Ministère de l’Agriculture' },
    countryLabel: 'Savanes / Oti',
    serviceId: 'borewell',
    statusLabel: { en: 'Ongoing project', fr: 'Projet en cours' },
    description: {
      en: 'Ongoing project for the Ministère de l’Agriculture, de l’Élevage et du Développement Rural: Projet d’Aménagement des Terres Agricoles de la Plaine de l’Oti.',
      fr: 'Projet en cours pour le Ministère de l’Agriculture, de l’Élevage et du Développement Rural : Projet d’Aménagement des Terres Agricoles de la Plaine de l’Oti.',
    },
    details: [
      { en: 'Agency: Ministère de l’Agriculture, de l’Élevage et du Développement Rural', fr: 'Maître d’ouvrage : Ministère de l’Agriculture, de l’Élevage et du Développement Rural' },
      { en: 'Program: Aménagement des Terres Agricoles de la Plaine de l’Oti', fr: 'Programme : Aménagement des Terres Agricoles de la Plaine de l’Oti' },
      { en: 'Capabilities: Bore well drilling up to 450m & solar-ready pumps', fr: 'Capacités : forages jusqu’à 450 m et pompage solaire' },
    ],
    image: '/src/assets/images/render_borewell_rig_profile_1798286962333.jpg',
    imageAlt: {
      en: 'Side view of ELGi-powered truck-mounted bore well drilling rig',
      fr: 'Profil de la foreuse montée sur camion équipée d’un compresseur ELGi',
    },
    coordinates: { x: 322, y: 215 },
  },
];

export const PROJECTS: ProjectRecord[] = [
  {
    id: 'wacem',
    number: '01',
    organization: 'WACEM (Tabligbo & Port of Lomé)',
    status: { en: 'Active Mandate', fr: 'Contrat actif' },
    division: { en: 'Mining & Ship Unloading', fr: 'Mines et déchargement portuaire' },
    location: { en: 'Tabligbo & Lomé, Togo', fr: 'Tabligbo et Lomé, Togo' },
    metric: '130,000 CBM / mo',
    summary: {
      en: 'Dual operational engagement covering overburden removal at the Tabligbo quarry (~130,000 CBM monthly average) and bulk ship unloading truck and machinery supply at port.',
      fr: 'Double engagement couvrant le décapage minier à Tabligbo (moyenne de ~130 000 m³/mois) et la fourniture de camions et d’engins pour le déchargement de navires au port.',
    },
  },
  {
    id: 'diamond-cement',
    number: '02',
    organization: 'Diamond Cement Group',
    status: { en: 'Active Contract', fr: 'Contrat actif' },
    division: { en: 'Machinery Maintenance & Operations', fr: 'Maintenance et exploitation' },
    location: { en: 'Togo', fr: 'Togo' },
    metric: 'Ops + Manpower',
    summary: {
      en: 'Full machinery maintenance and operational contract including dedicated manpower to support continuous cement production requirements.',
      fr: 'Contrat complet de maintenance et d’exploitation d’engins incluant la main-d’œuvre dédiée pour soutenir la continuité de la production cimentière.',
    },
  },
  {
    id: 'plan-international',
    number: '03',
    organization: 'Plan International Togo',
    status: { en: 'Completed', fr: 'Achevé' },
    division: { en: 'Government Bore Well Project', fr: 'Projet public de forages' },
    location: {
      en: 'Homagan Kpetchicoe & Tsavé — L’Ogou, du Haho, du Moyen Mono',
      fr: 'Homagan Kpetchicoe et Tsavé — L’Ogou, du Haho, du Moyen Mono',
    },
    metric: 'Région des Plateaux',
    summary: {
      en: 'Successfully completed government bore well installation program under Plan International Togo across three prefectures in the Plateaux region.',
      fr: 'Réalisation complète d’un programme gouvernemental de forages sous l’égide de Plan International Togo dans trois préfectures de la région des Plateaux.',
    },
  },
  {
    id: 'agriculture-ministry',
    number: '04',
    organization: 'Ministère de l’Agriculture, de l’Élevage et du Développement Rural',
    status: { en: 'Ongoing', fr: 'En cours' },
    division: { en: 'Agricultural Land & Bore Well Works', fr: 'Aménagement agricole et forage' },
    location: { en: 'Plaine de l’Oti, Togo', fr: 'Plaine de l’Oti, Togo' },
    metric: 'Plaine de l’Oti',
    summary: {
      en: 'Currently executing works for the Projet d’Aménagement des Terres Agricoles de la Plaine de l’Oti.',
      fr: 'Exécution en cours dans le cadre du Projet d’Aménagement des Terres Agricoles de la Plaine de l’Oti.',
    },
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'mining-excavators',
    src: '/src/assets/images/render_mining_excavators_1798286961243.jpg',
    originalSrc: '/images/mining-excavators.jpg',
    category: 'mining',
    categoryLabel: { en: 'Mining', fr: 'Mines' },
    title: {
      en: 'Excavators, wheel loader & tipper line',
      fr: 'Pelles hydrauliques, chargeuse et bennes',
    },
    location: { en: 'Tabligbo Mining Site, Togo', fr: 'Site minier de Tabligbo, Togo' },
    caption: {
      en: 'CAT hydraulic excavators staged alongside a heavy wheel loader and raised-bed mining dump trucks supporting overburden removal.',
      fr: 'Pelles hydrauliques CAT positionnées avec une chargeuse sur pneus et des camions bennes miniers pour le décapage des morts-terrains.',
    },
    objectPosition: 'center',
  },
  {
    id: 'dump-truck-fleet',
    src: '/src/assets/images/render_dump_truck_fleet_1798286961753.jpg',
    originalSrc: '/images/dump-truck-fleet.jpg',
    category: 'mining',
    categoryLabel: { en: 'Mining', fr: 'Mines' },
    title: {
      en: 'Heavy mining dump truck fleet',
      fr: 'Flotte de camions bennes miniers',
    },
    location: { en: 'WACEM Overburden Operations', fr: 'Exploitation WACEM' },
    caption: {
      en: 'Lineup of yellow heavy-duty mining dump trucks (including unit C6) inspected by our field team before shift dispatch.',
      fr: 'Alignement de camions bennes miniers jaunes (incluant l’unité C6) inspectés par notre équipe avant le départ en poste.',
    },
    objectPosition: 'center 35%',
  },
  {
    id: 'borewell-rigs-pair',
    src: '/src/assets/images/render_borewell_rigs_pair_1798286961943.jpg',
    originalSrc: '/images/borewell-rigs-pair.jpg',
    category: 'borewell',
    categoryLabel: { en: 'Bore Well', fr: 'Forage' },
    title: {
      en: 'Twin bore well drilling rigs',
      fr: 'Deux foreuses de puits montées sur camion',
    },
    location: { en: 'Lomé Staging Yard, Togo', fr: 'Base logistique de Lomé, Togo' },
    caption: {
      en: 'Two modern truck-mounted drilling rigs configured for water bore wells up to 450 meters with pump, solar, and overhead tank packages.',
      fr: 'Deux foreuses modernes montées sur camion configurées pour des forages jusqu’à 450 mètres avec pompes, solaire et châteaux d’eau.',
    },
    objectPosition: 'center',
  },
  {
    id: 'borewell-rig-profile',
    src: '/src/assets/images/render_borewell_rig_profile_1798286962333.jpg',
    originalSrc: '/images/borewell-rig-profile.jpg',
    category: 'borewell',
    categoryLabel: { en: 'Bore Well', fr: 'Forage' },
    title: {
      en: 'ELGi-equipped drilling rig profile',
      fr: 'Profil de la foreuse équipée ELGi',
    },
    location: { en: 'Togo Assembly & Operations Facility', fr: 'Atelier d’assemblage au Togo' },
    caption: {
      en: 'Side profile of our heavy drilling unit equipped with an ELGi PG 1100S-300 compressor unit and hydraulic mast assembly.',
      fr: 'Vue de profil de notre foreuse lourde dotée d’un compresseur ELGi PG 1100S-300 et d’un mât hydraulique.',
    },
    objectPosition: 'center',
  },
  {
    id: 'machinery-yard',
    src: '/src/assets/images/render_machinery_yard_1798286965471.jpg',
    originalSrc: '/images/machinery-yard.jpg',
    category: 'machinery',
    categoryLabel: { en: 'Machinery', fr: 'Engins' },
    title: {
      en: 'Wheel loaders & maintenance support yard',
      fr: 'Chargeuses sur pneus et parc de maintenance',
    },
    location: { en: 'Lomé Yard, Togo', fr: 'Parc de Lomé, Togo' },
    caption: {
      en: 'Komatsu and Volvo wheel loaders alongside service support vehicles ready for rental dispatch and maintenance contracts.',
      fr: 'Chargeuses Komatsu et Volvo avec véhicules de support prêtes pour la location et les contrats de maintenance.',
    },
    objectPosition: 'center',
  },
  {
    id: 'ship-unloading',
    src: '/src/assets/images/render_ship_unloading_1798286962251.jpg',
    originalSrc: '/images/ship-unloading.jpg',
    category: 'port',
    categoryLabel: { en: 'Port & Transport', fr: 'Port et transport' },
    title: {
      en: 'Bulk cargo ship unloading at port',
      fr: 'Déchargement de vraquier au port',
    },
    location: { en: 'Port of Lomé — WACEM Operations', fr: 'Port de Lomé — Opérations WACEM' },
    caption: {
      en: 'Trucks positioned under dual port hoppers during active bulk cargo discharge for WACEM.',
      fr: 'Camions positionnés sous deux trémies portuaires lors du déchargement actif de vrac pour WACEM.',
    },
    objectPosition: 'center',
  },
];

export const TIMELINE_MILESTONES: TimelineMilestone[] = [
  {
    year: '1996',
    title: {
      en: 'Arrival in Togo with WACEM',
      fr: 'Arrivée au Togo avec WACEM',
    },
    location: { en: 'Lomé & Tabligbo, Togo', fr: 'Lomé et Tabligbo, Togo' },
    description: {
      en: 'Founder Mr. P.S.R Sankar joined WACEM in Togo, spending ten years studying the country’s industrial, cement, and logistics operations firsthand.',
      fr: 'Le fondateur M. P.S.R Sankar intègre WACEM au Togo et consacre dix années à maîtriser le marché industriel, cimentier et logistique local.',
    },
  },
  {
    year: '2007',
    title: {
      en: 'Founding of Sree Sai Transport Togo',
      fr: 'Création de Sree Sai Transport Togo',
    },
    location: { en: '70, Avenue de Calais, Lomé', fr: '70, Avenue de Calais, Lomé' },
    description: {
      en: 'Established Sree Sai Transport Togo SARL U with a focused commitment to reliable bulk haulage, hands-on oversight, and lasting client trust.',
      fr: 'Création de Sree Sai Transport Togo SARL U autour d’une promesse simple : fiabilité opérationnelle, suivi direct et confiance client durable.',
    },
  },
  {
    year: '2015',
    title: {
      en: 'Corporate Registry Milestone',
      fr: 'Immatriculation officielle',
    },
    location: { en: 'Lomé Commercial Registry', fr: 'Registre du Commerce de Lomé' },
    description: {
      en: 'Formalized registration under RC N° TG-LOM 2015 M 318 (COE N° 1000176031), strengthening capacity for public tenders and cross-border contracts.',
      fr: 'Enregistrement formalisé sous le RC N° TG-LOM 2015 M 318 (COE N° 1000176031), renforçant la capacité sur les marchés publics et régionaux.',
    },
  },
  {
    year: 'Present',
    title: {
      en: 'Six Divisions Across West Africa',
      fr: 'Six pôles en Afrique de l’Ouest',
    },
    location: { en: 'Togo · Burkina Faso · Ghana · Mali', fr: 'Togo · Burkina Faso · Ghana · Mali' },
    description: {
      en: 'Active mandates with WACEM (130,000 CBM/mo mining & ship unloading), Diamond Cement Group, Plan International Togo (completed), and the Ministry of Agriculture (ongoing).',
      fr: 'Mandats actifs avec WACEM (130 000 m³/mois et déchargement portuaire), Diamond Cement Group, Plan International Togo (achevé) et le Ministère de l’Agriculture (en cours).',
    },
  },
];

export const STRENGTHS: { number: string; title: BilingualText; description: BilingualText }[] = [
  {
    number: '01',
    title: {
      en: 'Strong customer relationships',
      fr: 'Relations clients durables',
    },
    description: {
      en: 'Long-term trust built with industrial partners, NGOs, and government ministries through transparent, straightforward collaboration.',
      fr: 'Une confiance bâtie sur la durée avec nos partenaires industriels, ONG et ministères grâce à une collaboration simple et transparente.',
    },
  },
  {
    number: '02',
    title: {
      en: 'Close project monitoring',
      fr: 'Suivi rapproché des projets',
    },
    description: {
      en: 'Hands-on oversight on every corridor, quarry shift, and bore well site ensures schedules, volumes, and deliverables stay on track.',
      fr: 'Une supervision directe sur chaque corridor, carrière et chantier de forage garantit le respect des volumes et des délais.',
    },
  },
  {
    number: '03',
    title: {
      en: 'Outside-the-box problem solving',
      fr: 'Réactivité et prise de décision rapide',
    },
    description: {
      en: 'We think creatively and act decisively when site conditions shift, resolving logistical bottlenecks before they stall progress.',
      fr: 'Nous pensons différemment et décidons rapidement pour lever les blocages logistiques dès qu’une contrainte terrain survient.',
    },
  },
  {
    number: '04',
    title: {
      en: 'Ready in any circumstances',
      fr: 'Disponibilité en toutes circonstances',
    },
    description: {
      en: 'Our key point of success is operational readiness—deploying trucks, rigs, and crews reliably whenever and wherever the task requires.',
      fr: 'Notre clé de réussite est notre engagement opérationnel : mobiliser camions, foreuses et équipes quelles que soient les conditions.',
    },
  },
];

export interface DepthTier {
  maxDepth: number;
  title: BilingualText;
  summary: BilingualText;
  pumpOption: BilingualText;
  powerOption: BilingualText;
  storageOption: BilingualText;
  assemblyNote: BilingualText;
}

export const BOREWELL_TIERS: DepthTier[] = [
  {
    maxDepth: 120,
    title: {
      en: 'Shallow to medium rural & domestic supply',
      fr: 'Alimentation rurale et domestique peu à moyennement profonde',
    },
    summary: {
      en: 'Suited for community standpipes, schools, small farms, and residential compounds requiring reliable water access.',
      fr: 'Adapté aux points d’eau communautaires, écoles, petites exploitations et résidences.',
    },
    pumpOption: {
      en: 'Submersible or hand/surface pump installation',
      fr: 'Installation de pompe immergée ou manuelle',
    },
    powerOption: {
      en: 'Grid, generator, or compact solar panel array',
      fr: 'Réseau électrique, groupe électrogène ou panneaux solaires',
    },
    storageOption: {
      en: 'Optional elevated overhead water tank',
      fr: 'Château d’eau surélevé en option',
    },
    assemblyNote: {
      en: 'Casing & fittings sourced via our Togo-assembled equipment line.',
      fr: 'Équipements disponibles via notre gamme assemblée au Togo.',
    },
  },
  {
    maxDepth: 280,
    title: {
      en: 'Deep community & agricultural irrigation',
      fr: 'Forage profond communautaire et irrigation agricole',
    },
    summary: {
      en: 'Designed for multi-village networks, institutional programs, and agricultural land development such as Plaine de l’Oti.',
      fr: 'Conçu pour les réseaux multi-villages, programmes institutionnels et périmètres agricoles comme la Plaine de l’Oti.',
    },
    pumpOption: {
      en: 'High-head submersible pumping system installation',
      fr: 'Pompe immergée haute pression avec colonne complète',
    },
    powerOption: {
      en: 'Solar panel array recommended for remote off-grid sites',
      fr: 'Panneaux solaires recommandés pour les sites isolés',
    },
    storageOption: {
      en: 'Structural overhead tank construction included on request',
      fr: 'Construction de château d’eau incluse sur demande',
    },
    assemblyNote: {
      en: 'Full bore well hardware sales & local assembly support in Togo.',
      fr: 'Vente complète de matériel et assemblage local au Togo.',
    },
  },
  {
    maxDepth: 450,
    title: {
      en: 'Ultra-deep industrial & high-yield bore well',
      fr: 'Forage très grande profondeur industriel et grand débit',
    },
    summary: {
      en: 'Heavy-duty drilling executed with our truck-mounted ELGi-powered rigs to reach deep bedrock aquifers up to 450 meters.',
      fr: 'Forage lourd exécuté avec nos foreuses sur camion équipées ELGi pour atteindre les nappes profondes jusqu’à 450 mètres.',
    },
    pumpOption: {
      en: 'Industrial high-depth submersible pump & riser assembly',
      fr: 'Pompe immergée industrielle grande profondeur et colonne',
    },
    powerOption: {
      en: 'Dedicated heavy electrical or solar-hybrid power setup',
      fr: 'Alimentation électrique dédiée ou hybride solaire',
    },
    storageOption: {
      en: 'Custom overhead storage tank & distribution tie-in',
      fr: 'Château d’eau sur mesure et raccordement de distribution',
    },
    assemblyNote: {
      en: 'Maximum rated depth capacity of Sree Sai Transport Togo rigs.',
      fr: 'Capacité maximale des foreuses de Sree Sai Transport Togo.',
    },
  },
];

export function getTierForDepth(depth: number): DepthTier {
  if (depth <= 120) return BOREWELL_TIERS[0];
  if (depth <= 280) return BOREWELL_TIERS[1];
  return BOREWELL_TIERS[2];
}
