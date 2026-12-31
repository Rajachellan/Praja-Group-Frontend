import type { Property } from '@/src/types/property';

/**
 * ============================================================================
 * PRAJHA GROUP — PROPERTIES DATA FILE
 * ============================================================================
 * Single source of truth for /properties/ and /properties/[slug]/ pages.
 *
 * HOW TO UPDATE OR ADD A PROPERTY:
 * 1. Copy one object below and paste it at the bottom of the `PROPERTIES` array.
 * 2. Give it a unique URL-safe `slug` (lowercase, hyphenated, no spaces).
 * 3. Replace all placeholder fields (`price`, `area`, `approvalNumber`,
 *    `reraNumber`, `floorPlan`, `brochureLink`, `images`, descriptions) with
 *    verified project details.
 * 4. Any optional section left empty or `undefined` (highlights, amenities,
 *    specifications, floorPlan, mapLink, approvalNumber/reraNumber,
 *    brochureLink) is automatically hidden on the detail page.
 *
 * IMPORTANT: Never publish unverified prices, approval numbers, or RERA numbers.
 * ============================================================================
 */

export const TNRERA_URL = 'https://rera.tn.gov.in/';

export const PROPERTIES: Property[] = [
  {
    slug: 'prajha-pallavaram-residences',
    title: 'Prajha Pallavaram Residences',
    type: 'apartment',
    location: 'Pallavaram, Chennai',
    price: 'Price on Request', // PLACEHOLDER: Replace with verified starting price
    area: 'Area on Request', // PLACEHOLDER: Replace with verified sq. ft. range
    bedrooms: 'Configuration on Request', // PLACEHOLDER: e.g. '2 & 3 BHK'
    status: 'Under Construction',
    shortDescription:
      'Contemporary residential apartments near Pallavaram with thoughtfully planned layouts, natural ventilation, and swift connectivity to GST Road and Chennai Airport.',
    fullDescription: [
      'Prajha Pallavaram Residences is a planned residential apartment community designed for families seeking everyday convenience in South Chennai. Set close to GST Road, Pallavaram Railway Station, and the airport corridor, the project balances calm neighbourhood living with rapid urban access.',
      'Placeholder project overview — update this paragraph with final unit configurations, tower count, stilt parking details, and possession timeline once finalized.',
    ],
    highlights: [
      'Prime South Chennai neighbourhood close to GST Road & Airport corridor',
      'Vastu-conscious floor layouts with ample daylight and cross-ventilation',
      'Covered stilt car parking and lift access to all residential floors',
      'Dedicated rainwater harvesting and reliable groundwater infrastructure',
    ],
    amenities: [
      'Covered Car Parking',
      'Passenger Lift',
      '24/7 CCTV Surveillance',
      'Power Backup for Common Areas',
      'Rainwater Harvesting',
      'Landscaped Entryway',
    ],
    specifications: [
      {
        label: 'Structure',
        value: 'RCC framed seismic-compliant structure (Placeholder — update final spec)',
      },
      {
        label: 'Flooring',
        value: 'Vitrified tiles in living/bedrooms & anti-skid tiles in wet areas',
      },
      {
        label: 'Main Door',
        value: 'Teak wood frame with polished panelled shutter',
      },
      {
        label: 'Windows',
        value: 'UPVC sliding windows with clear glass and MS safety grills',
      },
    ],
    images: [
      {
        src: '/flats-apartments.png',
        alt: 'Prajha Pallavaram Residences apartment exterior elevation in Chennai',
        caption: 'Representative architectural visual (Placeholder)',
      },
      {
        src: '/skyline-chennai.png',
        alt: 'Chennai residential skyline surrounding Pallavaram neighbourhood',
        caption: 'South Chennai connectivity & urban neighbourhood',
      },
    ],
    // floorPlan: {
    //   title: 'Typical Floor Plan (Placeholder)',
    //   image: '/floor-plans/pallavaram-residences.png',
    //   alt: 'Floor plan of Prajha Pallavaram Residences',
    //   area: 'Replace with verified sq. ft.',
    //   description: 'Replace with floor plan notes',
    // },
    mapLink:
      'https://www.google.com/maps/search/?api=1&query=Pallavaram,+Chennai,+Tamil+Nadu',
    mapEmbedUrl:
      'https://www.google.com/maps?q=Pallavaram,Chennai,Tamil+Nadu&output=embed',
    approvalNumber: undefined, // PLACEHOLDER: Add verified CMDA / DTCP approval number
    reraNumber: undefined, // PLACEHOLDER: Add verified TNRERA registration number
    showReraVerification: true,
    brochureLink: undefined, // PLACEHOLDER: Add verified PDF brochure path
    isPlaceholder: true,
  },
  {
    slug: 'prajha-sriperumbudur-villas',
    title: 'Prajha Kaduvancheri Villas',
    type: 'villa',
    location: 'Sriperumbudur, Chennai',
    price: 'Price on Request', // PLACEHOLDER: Replace with verified price
    area: 'Area on Request', // PLACEHOLDER: Replace with verified built-up / land area
    bedrooms: 'Configuration on Request', // PLACEHOLDER: e.g. '3 & 4 BHK Independent Villas'
    status: 'Under Construction',
    shortDescription:
      'Independent gated-community villas in Kaduvancheri, Sriperumbudur featuring granite staircases, teakwood main doors, and calm green surroundings.',
    fullDescription: [
      'Situated in the fast-developing Sriperumbudur corridor, Prajha Kaduvancheri Villas offers independent living inside a well-planned gated enclave with wide internal roads and serene residential surroundings.',
      'Placeholder project overview — update with confirmed villa unit count, plot extents, bank loan tie-ups, and handover schedule.',
    ],
    highlights: [
      'Independent gated villa community in Kaduvancheri, Sriperumbudur',
      'Strong industrial and highway connectivity along NH-48 (Chennai–Bengaluru)',
      'Quality structural finishes including teakwood main doors and granite stairs',
      'Ideal for both end-use family living and long-term capital appreciation',
    ],
    amenities: [
      'Gated Entry & Security',
      'Internal Paved Roads',
      'Street Lighting',
      'Private Car Porch',
      'Overhead Water Tank',
      'Rainwater Harvesting',
    ],
    specifications: [
      {
        label: 'Flooring',
        value: '2x2 vitrified tiles in main rooms; anti-skid ceramic tiles in bathrooms',
      },
      {
        label: 'Doors',
        value: '1st quality teak wood main door, WPC bathroom doors, membrane internal doors',
      },
      {
        label: 'Windows',
        value: 'UPVC sliding windows with MS safety grills',
      },
      {
        label: 'Staircase',
        value: 'Polished granite steps with Grade 304 stainless steel handrail',
      },
    ],
    images: [
      {
        src: '/sriperumbudur_villa_hero.png',
        alt: 'Prajha Kaduvancheri independent villa exterior in Sriperumbudur',
        caption: 'Representative villa elevation (Placeholder)',
      },
      {
        src: '/sriperumbudur_villa_interior.png',
        alt: 'Spacious contemporary living room interior of Prajha villa',
        caption: 'Representative living room interior',
      },
      {
        src: '/luxury-villa.png',
        alt: 'Luxury independent villa design by Prajha Group Chennai',
        caption: 'Architectural perspective',
      },
    ],
    mapLink:
      'https://www.google.com/maps/search/?api=1&query=Kaduvancheri,+Sriperumbudur,+Tamil+Nadu',
    mapEmbedUrl:
      'https://www.google.com/maps?q=Kaduvancheri,Sriperumbudur,Tamil+Nadu&output=embed',
    approvalNumber: undefined, // PLACEHOLDER: Add verified DTCP / CMDA approval number
    reraNumber: undefined, // PLACEHOLDER: Add verified TNRERA registration number
    showReraVerification: true,
    brochureLink: undefined, // PLACEHOLDER: Add verified PDF brochure path
    isPlaceholder: true,
  },
  {
    slug: 'prajha-omr-gated-plots',
    title: 'Prajha OMR Gated Plots',
    type: 'plot',
    location: 'OMR, Chennai',
    price: 'Price on Request', // PLACEHOLDER: Replace with verified price per sq. ft.
    area: 'Plot Sizes on Request', // PLACEHOLDER: e.g. '800 – 2,400 Sq. Ft.'
    bedrooms: undefined,
    status: 'Plots Available',
    shortDescription:
      'Well-demarcated residential plots along the OMR IT corridor with blacktop internal roads, clear documentation, and ready-to-construct infrastructure.',
    fullDescription: [
      'Prajha OMR Gated Plots offers thoughtfully laid out residential land parcels positioned near major IT parks, schools, colleges, and healthcare hubs along Old Mahabalipuram Road.',
      'Placeholder project overview — update with total acreage, number of plots, exact road widths, and official layout sanction reference.',
    ],
    highlights: [
      'Strategic location along Chennai’s high-growth OMR IT corridor',
      'Clear title documentation with end-to-end legal assistance',
      'Blacktop internal roads, avenue plantation, and demarcated plot boundaries',
      'Ready for immediate independent villa construction with Prajha Group',
    ],
    amenities: [
      'Compound Wall & Entry Arch',
      'Blacktop Internal Roads',
      'LED Street Lighting',
      'Avenue Trees & Park Zone',
      'Stormwater Drainage',
      'Sweet Groundwater Zone',
    ],
    specifications: [
      {
        label: 'Plot Category',
        value: 'Residential villa plots (Placeholder — update final dimensions)',
      },
      {
        label: 'Internal Roads',
        value: 'Well-laid blacktop roads with kerb stones',
      },
      {
        label: 'Boundary',
        value: 'Individual plot corner stones & perimeter compound',
      },
      {
        label: 'Utilities',
        value: 'EB power line provision along internal avenues',
      },
    ],
    images: [
      {
        src: '/plots-land.png',
        alt: 'Prajha OMR Gated Plots residential layout in Chennai',
        caption: 'Representative plotted development visual (Placeholder)',
      },
      {
        src: '/gated-community.png',
        alt: 'Gated community road network and landscaped avenues',
        caption: 'Representative gated enclave layout',
      },
    ],
    mapLink:
      'https://www.google.com/maps/search/?api=1&query=Old+Mahabalipuram+Road,+Chennai,+Tamil+Nadu',
    mapEmbedUrl:
      'https://www.google.com/maps?q=Old+Mahabalipuram+Road,Chennai,Tamil+Nadu&output=embed',
    approvalNumber: undefined, // PLACEHOLDER: Add verified CMDA / DTCP layout approval number
    reraNumber: undefined, // PLACEHOLDER: Add verified TNRERA registration number
    showReraVerification: true,
    brochureLink: undefined, // PLACEHOLDER: Add verified layout brochure PDF path
    isPlaceholder: true,
  },
  {
    slug: 'prajha-ecr-eco-farmlands',
    title: 'Prajha ECR Eco Farmlands',
    type: 'farm-land',
    location: 'ECR, Chennai',
    price: 'Price on Request', // PLACEHOLDER: Replace with verified price
    area: 'Unit Extent on Request', // PLACEHOLDER: e.g. '10,000+ Sq. Ft. / Quarter Acre'
    bedrooms: undefined,
    status: 'New Launch',
    shortDescription:
      'Managed coastal-corridor farmlands off East Coast Road offering serene weekend retreats, native plantation zones, and long-term land value.',
    fullDescription: [
      'Prajha ECR Eco Farmlands brings together tranquil green living and long-term land ownership along the scenic East Coast Road belt. Designed for weekend retreats, organic farming, and sustainable nature living.',
      'Placeholder project overview — update with total extent, plantation details, maintenance terms, and site access landmarks.',
    ],
    highlights: [
      'Peaceful green corridor accessible from East Coast Road (ECR)',
      'Fenced individual farm parcels with natural tree cover',
      'Optional farm-house design & turnkey construction support by Prajha Group',
      'Transparent documentation and boundary survey verification',
    ],
    amenities: [
      'Perimeter Fencing & Gate',
      'Drip Irrigation Provision',
      'Native Fruit & Shade Plantations',
      'Internal Gravel / Mud Access Roads',
      'Caretaker Assistance',
    ],
    specifications: [
      {
        label: 'Land Classification',
        value: 'Managed agricultural / farm parcel (Placeholder — verify patta details)',
      },
      {
        label: 'Water Source',
        value: 'Borewell & rainwater recharge pit provision',
      },
      {
        label: 'Demarcation',
        value: 'Survey-numbered individual corner boundary pillars',
      },
    ],
    images: [
      {
        src: '/farmlands.png',
        alt: 'Prajha ECR Eco Farmlands lush green parcels near Chennai',
        caption: 'Representative managed farmland visual (Placeholder)',
      },
      {
        src: '/landowner-carousel-aerial.png',
        alt: 'Aerial view of green land parcels near East Coast Road',
        caption: 'Representative aerial corridor view',
      },
    ],
    mapLink:
      'https://www.google.com/maps/search/?api=1&query=East+Coast+Road,+Chennai,+Tamil+Nadu',
    mapEmbedUrl:
      'https://www.google.com/maps?q=East+Coast+Road,Chennai,Tamil+Nadu&output=embed',
    approvalNumber: undefined, // PLACEHOLDER: Add verified patta / local authority reference if applicable
    reraNumber: undefined, // RERA typically does not apply to agricultural land; leave undefined unless registered
    showReraVerification: false,
    brochureLink: undefined, // PLACEHOLDER: Add verified brochure link
    isPlaceholder: true,
  },
  {
    slug: 'prajha-porur-commercial-hub',
    title: 'Prajha Porur Commercial Hub',
    type: 'commercial',
    location: 'Porur, Chennai',
    price: 'Price on Request', // PLACEHOLDER: Replace with verified commercial pricing
    area: 'Floor Plate on Request', // PLACEHOLDER: e.g. '1,200 – 8,000 Sq. Ft.'
    bedrooms: undefined,
    status: 'Upcoming',
    shortDescription:
      'Modern commercial office and retail spaces in Porur engineered for high visibility, flexible floor plates, and strong business connectivity.',
    fullDescription: [
      'Positioned in one of West Chennai’s busiest commercial junctions, Prajha Porur Commercial Hub is conceptualized for retail showrooms, corporate offices, clinics, and investor-grade commercial suites.',
      'Placeholder project overview — update with total built-up area, parking ratio, floor-plate specifications, and expected launch quarter.',
    ],
    highlights: [
      'High-visibility West Chennai commercial corridor near Mount–Poonamallee Road',
      'Flexible column-free floor plates suitable for retail and office fit-outs',
      'Dedicated visitor parking and high-speed elevator provisioning',
      'Strong rental demand from surrounding IT parks and residential catchments',
    ],
    amenities: [
      'Dedicated Commercial Parking',
      'High-Speed Passenger Lift',
      '100% Power Backup Provision',
      'Fire Safety & Sprinkler System',
      'CCTV & Access Control',
      'Modern Glass Facade',
    ],
    specifications: [
      {
        label: 'Facade',
        value: 'Contemporary architectural glass & ACP cladding (Placeholder)',
      },
      {
        label: 'Flooring',
        value: 'Heavy-duty vitrified / granite finish in lobbies; bare-shell or warm-shell suites',
      },
      {
        label: 'Electrical',
        value: 'Three-phase commercial power supply with DG backup provision',
      },
      {
        label: 'Safety',
        value: 'Fire detection, hydrant line, and emergency staircase compliance',
      },
    ],
    images: [
      {
        src: '/commercial-invest.png',
        alt: 'Prajha Porur Commercial Hub modern office and retail building',
        caption: 'Representative commercial elevation (Placeholder)',
      },
      {
        src: '/landowner-carousel-commercial.png',
        alt: 'Contemporary commercial complex exterior in Chennai',
        caption: 'Representative facade perspective',
      },
    ],
    mapLink:
      'https://www.google.com/maps/search/?api=1&query=Porur,+Chennai,+Tamil+Nadu',
    mapEmbedUrl:
      'https://www.google.com/maps?q=Porur,Chennai,Tamil+Nadu&output=embed',
    approvalNumber: undefined, // PLACEHOLDER: Add verified CMDA commercial planning permit number
    reraNumber: undefined, // PLACEHOLDER: Add verified TNRERA registration number
    showReraVerification: true,
    brochureLink: undefined, // PLACEHOLDER: Add verified brochure PDF path
    isPlaceholder: true,
  },
  {
    slug: 'prajha-tambaram-luxury-villas',
    title: 'Prajha Tambaram Courtyard Villas',
    type: 'villa',
    location: 'Tambaram, Chennai',
    price: 'Price on Request', // PLACEHOLDER: Replace with verified price
    area: 'Area on Request', // PLACEHOLDER: Replace with verified sq. ft.
    bedrooms: 'Configuration on Request', // PLACEHOLDER: e.g. '3 BHK Duplex Villa'
    status: 'Ready to Move',
    shortDescription:
      'Move-in-ready duplex villas in Tambaram combining private landscaped yards, contemporary architecture, and proximity to schools and rail transit.',
    fullDescription: [
      'Prajha Tambaram Courtyard Villas offers ready-to-occupy independent residences in an established residential pocket near Tambaram. Built with Prajha Group’s structural quality standards, each home is tailored for multi-generational comfort.',
      'Placeholder project overview — update with exact remaining unit count, completion certificate details, and possession terms.',
    ],
    highlights: [
      'Established residential neighbourhood near Tambaram transit hub',
      'Private terrace, dedicated car park, and thoughtfully designed duplex spaces',
      'Close to reputed CBSE schools, colleges, and multi-specialty hospitals',
      'Constructed with quality branded structural materials and finishes',
    ],
    amenities: [
      'Private Car Parking',
      'Landscaped Front Yard',
      'Compound Wall & Individual Gate',
      'Terrace Weathering Course',
      'Inverter Wiring Ready',
      'Rainwater Harvesting',
    ],
    specifications: [
      {
        label: 'Structure',
        value: 'RCC framed structure with red brick / AAC block masonry',
      },
      {
        label: 'Kitchen',
        value: 'Polished granite countertop with stainless steel sink & glazed dado tiles',
      },
      {
        label: 'Sanitaryware',
        value: 'Branded CP fittings and white ceramic sanitaryware',
      },
      {
        label: 'Painting',
        value: 'Interior putty with premium emulsion; weather-shield exterior paint',
      },
    ],
    images: [
      {
        src: '/villa-row-house.png',
        alt: 'Prajha Tambaram Courtyard Villas ready-to-move duplex homes in Chennai',
        caption: 'Representative villa elevation (Placeholder)',
      },
      {
        src: '/landowner-carousel-villa.png',
        alt: 'Luxury villa exterior with landscaped entrance in Chennai',
        caption: 'Representative courtyard facade',
      },
    ],
    mapLink:
      'https://www.google.com/maps/search/?api=1&query=Tambaram,+Chennai,+Tamil+Nadu',
    mapEmbedUrl:
      'https://www.google.com/maps?q=Tambaram,Chennai,Tamil+Nadu&output=embed',
    approvalNumber: undefined, // PLACEHOLDER: Add verified CMDA / DTCP building approval number
    reraNumber: undefined, // PLACEHOLDER: Add verified TNRERA registration number
    showReraVerification: true,
    brochureLink: undefined, // PLACEHOLDER: Add verified brochure PDF path
    isPlaceholder: true,
  },
];

export function getAllProperties(): Property[] {
  return PROPERTIES;
}

export function getPropertyBySlug(slug: string): Property | undefined {
  return PROPERTIES.find((property) => property.slug === slug);
}

export function getRelatedProperties(
  currentSlug: string,
  type: Property['type'],
  limit = 3
): Property[] {
  const others = PROPERTIES.filter((property) => property.slug !== currentSlug);
  const sameType = others.filter((property) => property.type === type);
  const differentType = others.filter((property) => property.type !== type);
  return [...sameType, ...differentType].slice(0, limit);
}
