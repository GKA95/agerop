import { INDUSTRIAL_IMAGES, type ImageAsset } from '@/src/config/company';

export type GalleryCategory =
  | 'All'
  | 'Road infrastructure'
  | 'Asphalt construction'
  | 'Bitumen transportation'
  | 'Industrial haulage'
  | 'Construction machinery'
  | 'Civil construction'
  | 'Industrial operations';

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'All',
  'Road infrastructure',
  'Asphalt construction',
  'Bitumen transportation',
  'Industrial haulage',
  'Construction machinery',
  'Civil construction',
  'Industrial operations',
];

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  description: string;
  image: ImageAsset;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-road-infra',
    title: 'Highway Asphalt Paving Corridor',
    category: 'Road infrastructure',
    description: 'Illustrative Ghanaian road paving operation showing asphalt laying and traffic lane surfacing.',
    image: INDUSTRIAL_IMAGES.roadHero,
  },
  {
    id: 'gal-asphalt-compaction',
    title: 'Hot-Mix Asphalt Compaction & Grade Check',
    category: 'Asphalt construction',
    description: 'Illustrative tandem steel-drum roller compacting freshly laid asphalt with surface level inspection.',
    image: INDUSTRIAL_IMAGES.asphaltCompaction,
  },
  {
    id: 'gal-bitumen-transport',
    title: 'Insulated Bitumen Tanker Logistics',
    category: 'Bitumen transportation',
    description: 'Illustrative heavy-duty cylindrical bitumen tanker staged beside an active road surfacing project.',
    image: INDUSTRIAL_IMAGES.bitumenTanker,
  },
  {
    id: 'gal-industrial-haulage',
    title: 'Arterial Highway Tanker & Freight Haulage',
    category: 'Industrial haulage',
    description: 'Illustrative bulk tanker and commercial freight transport along a paved Ghanaian highway.',
    image: INDUSTRIAL_IMAGES.haulageFleet,
  },
  {
    id: 'gal-construction-machinery',
    title: 'Earthworks Excavation & Heavy Plant',
    category: 'Construction machinery',
    description: 'Illustrative tracked excavator and site plant supporting structural foundation preparation in Accra.',
    image: INDUSTRIAL_IMAGES.civilConstruction,
  },
  {
    id: 'gal-civil-construction',
    title: 'Civil Engineering & Site Supervision',
    category: 'Civil construction',
    description: 'Illustrative Ghanaian civil engineers reviewing structural drawings on an active reinforced-concrete site.',
    image: INDUSTRIAL_IMAGES.civilConstruction,
  },
  {
    id: 'gal-industrial-operations',
    title: 'Drummed Bitumen & Material Staging Yard',
    category: 'Industrial operations',
    description: 'Illustrative open-bay logistics warehouse staging sealed steel bitumen drums and material pallets.',
    image: INDUSTRIAL_IMAGES.bitumenDrums,
  },
];
