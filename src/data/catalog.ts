import { INDUSTRIAL_IMAGES, type ImageAsset } from '@/src/config/company';

export interface ServiceOverview {
  id: string;
  index: string;
  title: string;
  shortTitle: string;
  route: string;
  quotationServiceKey: 'bitumen' | 'oil' | 'haulage' | 'construction' | 'general';
  summary: string;
  highlights: string[];
  image: ImageAsset;
}

export const SERVICE_OVERVIEWS: ServiceOverview[] = [
  {
    id: 'bitumen-supply',
    index: '01',
    title: 'Bitumen Supply and Haulage',
    shortTitle: 'Bitumen Supply',
    route: '/bitumen-supply',
    quotationServiceKey: 'bitumen',
    summary:
      'Coordination of listed bitumen products — including Bitumen AC 20, Bitumen AC 10, and Bitumen Emulsion — paired with road-corridor haulage enquiries for infrastructure contractors across Ghana.',
    highlights: [
      'Bitumen AC 20, Bitumen AC 10, and Bitumen Emulsion enquiries',
      'Project-specific quantity and delivery location coordination',
      'Dedicated supply quotation workflow for contractors',
    ],
    image: INDUSTRIAL_IMAGES.bitumenTanker,
  },
  {
    id: 'oil-supply-haulage',
    index: '02',
    title: 'Oil Supply and Haulage',
    shortTitle: 'Oil Supply & Haulage',
    route: '/oil-supply-and-haulage',
    quotationServiceKey: 'oil',
    summary:
      'Corporate enquiries for oil supply coordination and heavy-duty industrial haulage along Ghana’s primary commercial and infrastructure routes, structured around client delivery schedules.',
    highlights: [
      'Corporate oil supply and procurement discussions',
      'Industrial freight and bulk haulage routing enquiries',
      'Schedule alignment with project site requirements',
    ],
    image: INDUSTRIAL_IMAGES.haulageFleet,
  },
  {
    id: 'construction',
    index: '03',
    title: 'Construction Services',
    shortTitle: 'Construction',
    route: '/construction',
    quotationServiceKey: 'construction',
    summary:
      'Structured project intake for road, civil, commercial, and infrastructure construction enquiries, allowing project owners and contractors to outline scope, site location, and timelines.',
    highlights: [
      'Road construction and civil works enquiry intake',
      'Site preparation and commercial development enquiries',
      'Direct coordination with project procurement teams',
    ],
    image: INDUSTRIAL_IMAGES.civilConstruction,
  },
  {
    id: 'general-supplies',
    index: '04',
    title: 'General Supplies and Business Services',
    shortTitle: 'General Supplies',
    route: '/general-supplies',
    quotationServiceKey: 'general',
    summary:
      'Responsive general industrial supplies and business support services tailored to corporate organizations, contractors, and procurement offices requiring dependable coordination in Ghana.',
    highlights: [
      'Construction and industrial material sourcing enquiries',
      'Corporate and institutional procurement support',
      'Flexible order scheduling and clear communication',
    ],
    image: INDUSTRIAL_IMAGES.bitumenDrums,
  },
];

export interface BitumenProduct {
  id: string;
  name: string;
  categoryLabel: string;
  description: string;
  typicalApplications: string[];
  handlingNotes: string;
  image: ImageAsset;
}

export const BITUMEN_PRODUCTS: BitumenProduct[] = [
  {
    id: 'bitumen-ac-20',
    name: 'Bitumen AC 20',
    categoryLabel: 'Viscosity-Graded Asphalt Binder',
    description:
      'A widely utilized asphalt cement binder in road construction and infrastructure development. Bitumen AC 20 is selected in hot-mix asphalt production where project engineering specifications call for a balanced binder capable of supporting heavy commercial traffic corridors.',
    typicalApplications: [
      'Hot-mix asphalt wearing courses and binder courses on highways and urban roads',
      'Heavy-duty arterial roadways and industrial yard pavements',
      'Infrastructure paving works subject to project engineering specifications',
    ],
    handlingNotes:
      'Exact grade requirements, delivery packaging, and batch documentation are confirmed against project specifications during quotation review.',
    image: INDUSTRIAL_IMAGES.asphaltCompaction,
  },
  {
    id: 'bitumen-ac-10',
    name: 'Bitumen AC 10',
    categoryLabel: 'Asphalt Binder Grade',
    description:
      'An asphalt cement binder utilized across selected asphalt paving and road surfacing applications depending on climate conditions, aggregate design, and applicable project specifications set by supervising civil engineers.',
    typicalApplications: [
      'Asphalt concrete mixes specified for moderate-load road surfaces',
      'Surface dressing and sealing works as determined by project engineers',
      'Selected municipal road surfacing and rehabilitation projects',
    ],
    handlingNotes:
      'Suitability for a given pavement structure is determined by the client’s engineering team and applicable road authority specifications.',
    image: INDUSTRIAL_IMAGES.bitumenTanker,
  },
  {
    id: 'bitumen-emulsion',
    name: 'Bitumen Emulsion',
    categoryLabel: 'Emulsified Bituminous Binder',
    description:
      'A bitumen-in-water dispersion used in selected road construction, surface preparation, and pavement maintenance activities where lower-temperature application or controlled bonding between pavement layers is required.',
    typicalApplications: [
      'Tack coat and prime coat applications between asphalt pavement layers',
      'Road surface maintenance, patching, and sealing works',
      'Selected cold-applied surface treatments specified by site engineers',
    ],
    handlingNotes:
      'Emulsion type and application method depend on surface conditions and project design requirements reviewed at enquiry stage.',
    image: INDUSTRIAL_IMAGES.bitumenDrums,
  },
];

export const CONSTRUCTION_ENQUIRY_CATEGORIES = [
  {
    id: 'road-construction',
    title: 'Road Construction',
    description: 'Enquiries covering urban roads, feeder corridors, asphalt surfacing, and pavement rehabilitation.',
  },
  {
    id: 'civil-construction',
    title: 'Civil Construction',
    description: 'Drainage structures, earthworks, concrete foundations, and municipal civil engineering packages.',
  },
  {
    id: 'infrastructure-development',
    title: 'Infrastructure Development',
    description: 'Multi-phase public and private infrastructure packages requiring coordinated site execution.',
  },
  {
    id: 'commercial-construction',
    title: 'Commercial Construction',
    description: 'Commercial complexes, industrial bays, warehousing facilities, and administrative buildings.',
  },
  {
    id: 'site-preparation',
    title: 'Site Preparation',
    description: 'Clearing, grading, sub-base earthmoving, and access road preparation ahead of structural builds.',
  },
  {
    id: 'building-construction',
    title: 'Building Construction',
    description: 'Structural concrete, masonry, and general building construction enquiries.',
  },
  {
    id: 'construction-materials',
    title: 'Construction Material Requirements',
    description: 'Bundled supply enquiries coordinating binders, aggregates, and site consumables.',
  },
];

export const INDUSTRIES_SERVED = [
  {
    sector: 'Construction Companies',
    focus: 'Bitumen supply, heavy haulage coordination, and material sourcing aligned to project schedules.',
  },
  {
    sector: 'Road Contractors',
    focus: 'Enquiries for Bitumen AC 20, AC 10, Bitumen Emulsion, and haulage to active paving sites.',
  },
  {
    sector: 'Infrastructure Developers',
    focus: 'Integrated civil construction enquiries and industrial supply planning for multi-stage developments.',
  },
  {
    sector: 'Corporate Organizations',
    focus: 'Commercial facility works, general supplies, and dependable procurement coordination.',
  },
  {
    sector: 'Industrial Businesses',
    focus: 'Oil supply enquiries, freight haulage, and yard or plant infrastructure support.',
  },
  {
    sector: 'Logistics Companies',
    focus: 'Heavy haulage coordination, yard surfacing enquiries, and industrial fleet support.',
  },
  {
    sector: 'Procurement Departments',
    focus: 'Structured quotation responses with clear scope summaries and transparent communication.',
  },
  {
    sector: 'Public Infrastructure Organizations',
    focus: 'Formal enquiry intake for road maintenance, civil packages, and material supply tenders.',
  },
];
