export interface ImageAsset {
  src: string;
  alt: string;
  caption: string;
  illustrativeNote: string;
}

export const COMPANY_CONFIG = {
  companyName: 'Agerop Ghana Limited',
  brandName: 'AGEROP',
  established: '2007',
  location: 'Adenta, Accra, Ghana',
  postalAddress: 'P.O. Box 5840, Accra-North',
  primaryTelephone: '+233 24 564 8598',
  primaryTelephoneHref: 'tel:+233245648598',
  secondaryTelephone: '+233 27 930 7750',
  secondaryTelephoneHref: 'tel:+233279307750',
  listedManager: 'Eric Opoku Agyemang',
  listedEmployees: '26–50',
  workingHours: 'Monday to Friday, 8:00 am – 5:00 pm',
  slogan: 'Powering Infrastructure. Delivering Progress.',
  businessReferenceUrl: 'https://www.ghanayello.com/company/56284/Agerop_Ghana_Limited',
  googleMapsAreaSearchUrl: 'https://www.google.com/maps/search/?api=1&query=Adenta,+Accra,+Ghana',
  whatsapp: {
    provisionalUrl: 'https://wa.me/233245648598',
    provisionalDisplayNumber: '+233 24 564 8598',
    isConfirmedByOwner: false,
    defaultInquiryMessage:
      'Hello Agerop Ghana Limited, I would like to make an enquiry regarding your bitumen supply, oil supply, haulage, or construction services.',
    confirmationNotice:
      'Provisional WhatsApp routing uses the listed primary telephone number and awaits owner confirmation that WhatsApp Business is active on this line.',
  },
  demoNotice:
    'Personalized corporate website demonstration developed by NexaFlow Technologies. Publicly listed historical directory records are presented subject to management confirmation.',
  developer: {
    name: 'NexaFlow Technologies',
    url: 'https://nexaflow-technologies.vercel.app/',
  },
} as const;

export function getWhatsAppInquiryUrl(customMessage?: string): string {
  const message = customMessage?.trim() || COMPANY_CONFIG.whatsapp.defaultInquiryMessage;
  return `${COMPANY_CONFIG.whatsapp.provisionalUrl}?text=${encodeURIComponent(message)}`;
}

export const INDUSTRIAL_IMAGES = {
  roadHero: {
    src: '/src/assets/images/ghana_road_hero_1796405757857.jpg',
    alt: 'Illustrative Ghanaian asphalt road construction scene showing paving equipment, roller compaction, and road crew in protective gear',
    caption: 'Asphalt road surfacing and highway infrastructure development in Ghana.',
    illustrativeNote: 'Illustrative Ghanaian infrastructure photograph — not an actual AGEROP project or crew.',
  },
  bitumenTanker: {
    src: '/src/assets/images/ghana_bitumen_tanker_1796405758510.jpg',
    alt: 'Illustrative heavy-duty insulated bitumen tanker truck staged along a Ghanaian road paving corridor',
    caption: 'Insulated bitumen tanker logistics supporting road surfacing operations.',
    illustrativeNote: 'Illustrative Ghanaian bitumen transport photograph — not an actual AGEROP vehicle.',
  },
  haulageFleet: {
    src: '/src/assets/images/ghana_haulage_fleet_1796405757220.jpg',
    alt: 'Illustrative heavy-duty industrial oil tanker and commercial freight haulage vehicles on a Ghanaian highway',
    caption: 'Industrial oil supply and commercial haulage along Ghanaian arterial corridors.',
    illustrativeNote: 'Illustrative Ghanaian highway logistics photograph — not an actual AGEROP fleet.',
  },
  civilConstruction: {
    src: '/src/assets/images/ghana_civil_construction_1796405759364.jpg',
    alt: 'Illustrative civil engineering and commercial building construction site in Accra, Ghana with site supervisors and heavy equipment',
    caption: 'Civil construction supervision and structural works in Accra, Ghana.',
    illustrativeNote: 'Illustrative Ghanaian construction photograph — not an actual AGEROP site or personnel.',
  },
  bitumenDrums: {
    src: '/src/assets/images/ghana_bitumen_drums_1796405760102.jpg',
    alt: 'Illustrative sealed steel bitumen drums and construction material pallets staged in a Ghanaian industrial warehouse yard',
    caption: 'Packaged bitumen drums and industrial material staging yard.',
    illustrativeNote: 'Illustrative industrial storage photograph — not an actual AGEROP facility or stock.',
  },
  asphaltCompaction: {
    src: '/src/assets/images/ghana_asphalt_compaction_1796405760396.jpg',
    alt: 'Illustrative tandem steel drum road roller compacting hot asphalt pavement with technician inspecting surface grade in Ghana',
    caption: 'Precision asphalt compaction and surface level verification.',
    illustrativeNote: 'Illustrative Ghanaian roadwork photograph — not an actual AGEROP operation.',
  },
} satisfies Record<string, ImageAsset>;
