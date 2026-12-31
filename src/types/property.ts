export type PropertyType =
  | 'apartment'
  | 'villa'
  | 'plot'
  | 'farm-land'
  | 'commercial';

export type PropertyStatus =
  | 'Ready to Move'
  | 'Under Construction'
  | 'New Launch'
  | 'Plots Available'
  | 'Upcoming';

export interface PropertyImage {
  src: string;
  alt: string;
  caption?: string;
}

export interface PropertySpecification {
  label: string;
  value: string;
}

export interface PropertyFloorPlan {
  title: string;
  image?: string;
  alt?: string;
  area?: string;
  description?: string;
}

export interface Property {
  slug: string;
  title: string;
  type: PropertyType;
  location: string;
  price?: string;
  area?: string;
  bedrooms?: string;
  status: PropertyStatus;
  shortDescription: string;
  fullDescription: string[];
  highlights?: string[];
  amenities?: string[];
  specifications?: PropertySpecification[];
  images: PropertyImage[];
  floorPlan?: PropertyFloorPlan;
  mapLink?: string;
  mapEmbedUrl?: string;
  approvalNumber?: string;
  reraNumber?: string;
  showReraVerification?: boolean;
  brochureLink?: string;
  isPlaceholder?: boolean;
}

export const PROPERTY_TYPE_LABELS: Record<PropertyType, string> = {
  apartment: 'Apartment',
  villa: 'Villa',
  plot: 'Plot',
  'farm-land': 'Farm Land',
  commercial: 'Commercial',
};

export const PROPERTY_TYPE_ORDER: PropertyType[] = [
  'apartment',
  'villa',
  'plot',
  'farm-land',
  'commercial',
];
