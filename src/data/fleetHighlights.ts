import { BilingualText, ServiceId } from './companyData';

export interface FleetHotspot {
  id: string;
  xPercent: number;
  yPercent: number;
  label: BilingualText;
  detail: BilingualText;
}

export interface FleetAssetMeta {
  photoId: string;
  serviceId: ServiceId;
  marque: string;
  capabilityMetric: string;
  capabilityLabel: BilingualText;
  hotspots: FleetHotspot[];
}

export const FLEET_ASSET_META: Record<string, FleetAssetMeta> = {
  'mining-excavators': {
    photoId: 'mining-excavators',
    serviceId: 'mining',
    marque: 'CAT',
    capabilityMetric: '130,000 CBM / mo',
    capabilityLabel: {
      en: 'Overburden excavation & haulage',
      fr: 'Décapage et transport minier',
    },
    hotspots: [
      {
        id: 'excavator-boom',
        xPercent: 28,
        yPercent: 48,
        label: { en: 'Hydraulic Excavators', fr: 'Pelles hydrauliques' },
        detail: {
          en: 'CAT excavators configured for deep quarry benches and overburden loading at Tabligbo.',
          fr: 'Pelles CAT déployées pour l’extraction et le chargement de morts-terrains à Tabligbo.',
        },
      },
      {
        id: 'wheel-loader',
        xPercent: 56,
        yPercent: 58,
        label: { en: 'Heavy Wheel Loader', fr: 'Chargeuse sur pneus' },
        detail: {
          en: 'High-capacity loader staged for stockpile management and rapid truck loading.',
          fr: 'Chargeuse de forte capacité dédiée à la reprise et au chargement rapide.',
        },
      },
      {
        id: 'mining-tipper',
        xPercent: 78,
        yPercent: 54,
        label: { en: 'Mining Dump Trucks', fr: 'Camions bennes miniers' },
        detail: {
          en: 'Raised-bed heavy tippers hauling continuously for WACEM Tabligbo operations.',
          fr: 'Bennes lourdes assurant une rotation continue pour le site WACEM Tabligbo.',
        },
      },
    ],
  },
  'dump-truck-fleet': {
    photoId: 'dump-truck-fleet',
    serviceId: 'mining',
    marque: 'WACEM Fleet',
    capabilityMetric: 'Unit C6 Lineup',
    capabilityLabel: {
      en: 'Dedicated quarry tipper trucks',
      fr: 'Flotte dédiée de bennes minières',
    },
    hotspots: [
      {
        id: 'lead-unit',
        xPercent: 30,
        yPercent: 54,
        label: { en: 'Unit C6 Tipper', fr: 'Benne unité C6' },
        detail: {
          en: 'Yellow heavy-duty mining dump truck inspected before each active shift dispatch.',
          fr: 'Camion benne minier jaune contrôlé avant chaque prise de poste.',
        },
      },
      {
        id: 'fleet-row',
        xPercent: 64,
        yPercent: 48,
        label: { en: 'Continuous Shift Lineup', fr: 'Rotation multi-unités' },
        detail: {
          en: 'Multiple paired dump trucks sustaining our ~130,000 CBM monthly removal rate.',
          fr: 'Plusieurs unités alignées maintenant notre rythme moyen de ~130 000 m³/mois.',
        },
      },
    ],
  },
  'borewell-rigs-pair': {
    photoId: 'borewell-rigs-pair',
    serviceId: 'borewell',
    marque: 'Twin Rigs',
    capabilityMetric: 'Up to 450 m',
    capabilityLabel: {
      en: 'Turnkey bore well drilling & solar',
      fr: 'Forage clé en main et solaire',
    },
    hotspots: [
      {
        id: 'rig-mast',
        xPercent: 34,
        yPercent: 38,
        label: { en: 'Truck-Mounted Mast', fr: 'Mât sur camion' },
        detail: {
          en: 'Mobile drilling mast engineered for water bore wells up to 450 meters deep.',
          fr: 'Mât mobile conçu pour des forages hydrauliques jusqu’à 450 mètres.',
        },
      },
      {
        id: 'twin-unit',
        xPercent: 68,
        yPercent: 52,
        label: { en: 'Dual Deployment Capacity', fr: 'Double capacité de forage' },
        detail: {
          en: 'Two rigs staged together for NGO and government programs across Togo.',
          fr: 'Deux foreuses mobilisables ensemble pour les programmes publics et ONG.',
        },
      },
    ],
  },
  'borewell-rig-profile': {
    photoId: 'borewell-rig-profile',
    serviceId: 'borewell',
    marque: 'ELGi',
    capabilityMetric: 'PG 1100S-300',
    capabilityLabel: {
      en: 'Local assembly & deep drilling',
      fr: 'Assemblage local et forage profond',
    },
    hotspots: [
      {
        id: 'elgi-comp',
        xPercent: 48,
        yPercent: 50,
        label: { en: 'ELGi PG 1100S-300', fr: 'Compresseur ELGi PG 1100S-300' },
        detail: {
          en: 'High-pressure compressor unit supporting deep rock and rural borehole drilling.',
          fr: 'Unité de compression haute pression pour les forages profonds en zone rurale.',
        },
      },
      {
        id: 'assembly-mast',
        xPercent: 24,
        yPercent: 42,
        label: { en: 'Togo-Assembled Rig Setup', fr: 'Assemblage au Togo' },
        detail: {
          en: 'Bore well hardware assembled and maintained directly by our team in Togo.',
          fr: 'Équipements de forage assemblés et entretenus par nos équipes au Togo.',
        },
      },
    ],
  },
  'machinery-yard': {
    photoId: 'machinery-yard',
    serviceId: 'maintenance',
    marque: 'Komatsu & Volvo',
    capabilityMetric: 'Ops + Manpower',
    capabilityLabel: {
      en: 'Rentals & maintenance contracts',
      fr: 'Location et contrats de maintenance',
    },
    hotspots: [
      {
        id: 'loaders-line',
        xPercent: 34,
        yPercent: 56,
        label: { en: 'Komatsu & Volvo Loaders', fr: 'Chargeuses Komatsu & Volvo' },
        detail: {
          en: 'Ready-to-dispatch wheel loaders supporting rental needs and plant feeding.',
          fr: 'Chargeuses prêtes à être déployées pour la location et l’alimentation d’usines.',
        },
      },
      {
        id: 'service-support',
        xPercent: 72,
        yPercent: 54,
        label: { en: 'Field Support Vehicles', fr: 'Véhicules de maintenance' },
        detail: {
          en: 'Dedicated technicians and manpower backing contracts such as Diamond Cement Group.',
          fr: 'Techniciens et main-d’œuvre dédiés pour des contrats tels que Diamond Cement Group.',
        },
      },
    ],
  },
  'ship-unloading': {
    photoId: 'ship-unloading',
    serviceId: 'unloading',
    marque: 'Port of Lomé',
    capabilityMetric: 'Port Ops',
    capabilityLabel: {
      en: 'Bulk vessel hopper discharge',
      fr: 'Déchargement sous trémies portuaires',
    },
    hotspots: [
      {
        id: 'bulk-vessel',
        xPercent: 32,
        yPercent: 34,
        label: { en: 'Bulk Cargo Vessel', fr: 'Navire vraquier' },
        detail: {
          en: 'Ocean bulk carriers discharged continuously for WACEM at the Port of Lomé.',
          fr: 'Vraquiers déchargés en continu pour WACEM au Port de Lomé.',
        },
      },
      {
        id: 'port-hoppers',
        xPercent: 58,
        yPercent: 52,
        label: { en: 'Dual Port Hoppers', fr: 'Double trémie portuaire' },
        detail: {
          en: 'Twin discharge hoppers feeding heavy tipper trucks for rapid inland clearance.',
          fr: 'Trémies jumelles alimentant directement les bennes pour une évacuation rapide.',
        },
      },
    ],
  },
};
