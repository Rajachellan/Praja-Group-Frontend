import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpDown,
  Car,
  Check,
  ChevronRight,
  Download,
  Droplets,
  ExternalLink,
  Flame,
  Home,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Shield,
  ShieldCheck,
  Trees,
  Zap,
} from 'lucide-react';
import {
  getAllProperties,
  getPropertyBySlug,
  getRelatedProperties,
  TNRERA_URL,
} from '@/src/data/properties';
import { PROPERTY_TYPE_LABELS } from '@/src/types/property';
import PropertyGallery from './PropertyGallery';
import PropertyEnquiryForm from './PropertyEnquiryForm';

const SITE_URL = 'https://www.prajhagroup.com';
const CONTACT_PHONE_HREF = 'tel:+919499933461';
const WHATSAPP_NUMBER = '919499933461';

interface PropertyDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllProperties().map((property) => ({
    slug: property.slug,
  }));
}

export async function generateMetadata({
  params,
}: PropertyDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const property = getPropertyBySlug(slug);

  if (!property) {
    return {
      title: 'Property Not Found | Prajha Group',
      description: 'The requested property listing could not be found.',
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const typeLabel = PROPERTY_TYPE_LABELS[property.type];
  const title = `${property.title} | ${typeLabel} in ${property.location} | Prajha Group`;
  const description = property.shortDescription;
  const canonicalUrl = `${SITE_URL}/properties/${property.slug}/`;
  const primaryImage = property.images[0];
  const socialImageUrl = primaryImage
    ? primaryImage.src.startsWith('http')
      ? primaryImage.src
      : `${SITE_URL}${primaryImage.src}`
    : `${SITE_URL}/skyline-chennai.png`;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: 'Prajha Group',
      type: 'website',
      images: [
        {
          url: socialImageUrl,
          width: 1200,
          height: 630,
          alt: primaryImage?.alt || property.title,
        },
      ],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

function getAmenityIcon(label: string) {
  const lower = label.toLowerCase();
  if (lower.includes('park') && !lower.includes('zone')) return Car;
  if (lower.includes('car') || lower.includes('porch')) return Car;
  if (lower.includes('lift') || lower.includes('elevator')) return ArrowUpDown;
  if (
    lower.includes('cctv') ||
    lower.includes('security') ||
    lower.includes('gate') ||
    lower.includes('fence') ||
    lower.includes('compound') ||
    lower.includes('access')
  ) {
    return Shield;
  }
  if (lower.includes('power') || lower.includes('light') || lower.includes('inverter')) {
    return Zap;
  }
  if (
    lower.includes('water') ||
    lower.includes('drain') ||
    lower.includes('irrigation')
  ) {
    return Droplets;
  }
  if (
    lower.includes('tree') ||
    lower.includes('landscape') ||
    lower.includes('plant') ||
    lower.includes('yard') ||
    lower.includes('park zone')
  ) {
    return Trees;
  }
  if (lower.includes('fire')) return Flame;
  if (lower.includes('road')) return Navigation;
  return Home;
}

export default async function PropertyDetailPage({
  params,
}: PropertyDetailPageProps) {
  const { slug } = await params;
  const property = getPropertyBySlug(slug);

  if (!property) {
    notFound();
  }

  const typeLabel = PROPERTY_TYPE_LABELS[property.type];
  const relatedProperties = getRelatedProperties(
    property.slug,
    property.type,
    3
  );
  const canonicalUrl = `${SITE_URL}/properties/${property.slug}/`;
  const heroImage = property.images[0];

  const hasOverview = property.fullDescription.length > 0;
  const hasGallery = property.images.length > 0;
  const hasHighlights = Boolean(
    property.highlights && property.highlights.length > 0
  );
  const hasAmenities = Boolean(
    property.amenities && property.amenities.length > 0
  );
  const hasSpecifications = Boolean(
    property.specifications && property.specifications.length > 0
  );
  const hasFloorPlan = Boolean(
    property.floorPlan &&
      (property.floorPlan.image || property.floorPlan.description)
  );
  const hasMap = Boolean(property.mapEmbedUrl || property.mapLink);
  const hasApprovalOrRera = Boolean(
    property.approvalNumber ||
      property.reraNumber ||
      property.showReraVerification
  );

  const sectionNav = [
    hasOverview ? { id: 'overview', label: 'Overview' } : null,
    hasGallery ? { id: 'gallery', label: 'Photos' } : null,
    hasHighlights ? { id: 'highlights', label: 'Highlights' } : null,
    hasAmenities ? { id: 'amenities', label: 'Amenities' } : null,
    hasSpecifications ? { id: 'specifications', label: 'Specifications' } : null,
    hasFloorPlan ? { id: 'floor-plan', label: 'Floor Plan' } : null,
    hasApprovalOrRera ? { id: 'rera-approvals', label: 'RERA & Approvals' } : null,
    hasMap ? { id: 'location-map', label: 'Location' } : null,
  ].filter((item): item is { id: string; label: string } => Boolean(item));

  const whatsappHeroUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hello Prajha Group, I am interested in ${property.title} (${property.location}). Please share details.`
  )}`;

  // Structured data using only real values
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: `${SITE_URL}/`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Properties',
        item: `${SITE_URL}/properties/`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: property.title,
        item: canonicalUrl,
      },
    ],
  };

  const listingSchema = {
    '@context': 'https://schema.org',
    '@type': 'RealEstateListing',
    name: property.title,
    description: property.shortDescription,
    url: canonicalUrl,
    image: property.images.map((img) =>
      img.src.startsWith('http') ? img.src : `${SITE_URL}${img.src}`
    ),
    address: {
      '@type': 'PostalAddress',
      addressLocality: property.location,
      addressRegion: 'Tamil Nadu',
      addressCountry: 'IN',
    },
    provider: {
      '@type': 'Organization',
      name: 'Prajha Group',
      url: `${SITE_URL}/`,
      telephone: '+91-94999-33461',
    },
  };

  return (
    <div className="min-h-screen bg-[#F7F7F5] text-slate-900 font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(listingSchema) }}
      />

      {/* Compact Sharp Architectural Property Hero */}
      <section className="relative overflow-hidden bg-[#0B2217]">
        {heroImage && (
          <div className="absolute inset-y-0 right-0 w-full lg:w-[70%] pointer-events-none">
            <Image
              src={heroImage.src}
              alt={heroImage.alt || property.title}
              fill
              priority
              quality={80}
              sizes="(max-width: 1023px) 100vw, 60vw"
              className="object-cover object-center"
            />
            {/* Clean left-edge fade only — keeps building photo crisp and unblurred */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-[#0B2217] via-[#0B2217]/55 to-black/15 lg:via-[#0B2217]/30 lg:to-transparent"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#0B2217]/80 via-transparent to-transparent lg:from-[#0B2217]/55"
            />
          </div>
        )}

        {/* Compact Hero Content — zero dead vertical gaps, aligned to site 1440px grid */}
        <div className="relative z-10 w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 py-6 sm:py-8 lg:py-10 space-y-6">
          {/* Top Bar: Breadcrumb & Back Link */}
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-1.5 text-xs font-medium text-white/80 flex-wrap"
            >
              <Link href="/" className="hover:text-white transition-colors">
                Home
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-white/50 shrink-0" />
              <Link
                href="/properties/"
                className="hover:text-white transition-colors"
              >
                Properties
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-white/50 shrink-0" />
              <span className="text-white font-semibold">{property.title}</span>
            </nav>

            <Link
              href="/properties/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-white bg-black/45 hover:bg-black/65 px-3.5 py-2 rounded-lg border border-white/20 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              All Properties
            </Link>
          </div>

          {/* Title, Badges & Direct Actions */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
            <div className="space-y-3 max-w-2xl">
              <div className="flex items-center gap-2.5 flex-wrap">
                <span className="px-3 py-1 bg-[#166534] text-white rounded-md text-[11px] font-semibold uppercase tracking-wider">
                  {typeLabel}
                </span>
                <span className="px-3 py-1 bg-black/40 text-white border border-white/25 rounded-md text-[11px] font-semibold">
                  {property.status}
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[46px] font-bold text-white tracking-tight leading-[1.12] font-playfair drop-shadow-xs">
                {property.title}
              </h1>

              <p className="flex items-center gap-2 text-sm sm:text-base font-medium text-white/90">
                <MapPin className="w-4 h-4 text-[#F37924] shrink-0" />
                <span>{property.location}</span>
              </p>
            </div>

            {/* Hero Direct Actions */}
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#property-enquiry"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#F37924] hover:bg-[#e06816] text-white text-xs sm:text-sm font-semibold transition-colors shadow-sm"
              >
                <span>Enquire Now</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href={whatsappHeroUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-3 rounded-lg bg-black/45 hover:bg-black/65 text-white border border-white/25 text-xs sm:text-sm font-semibold transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-emerald-300" />
                <span>WhatsApp</span>
              </a>

              {property.brochureLink && (
                <a
                  href={property.brochureLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-3 rounded-lg bg-white text-slate-900 hover:bg-stone-100 text-xs sm:text-sm font-semibold transition-colors"
                >
                  <Download className="w-4 h-4 text-[#166534]" />
                  <span>Brochure</span>
                </a>
              )}
            </div>
          </div>

          {/* Integrated Architectural Key Facts Strip */}
          <dl className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6 pt-5 border-t border-white/20 text-white">
            <div>
              <dt className="text-[11px] font-medium uppercase tracking-wider text-white/70">
                Price
              </dt>
              <dd className="text-base sm:text-lg font-bold text-amber-300 mt-0.5 font-playfair">
                {property.price || 'Price on Request'}
              </dd>
            </div>

            <div>
              <dt className="text-[11px] font-medium uppercase tracking-wider text-white/70">
                Property Type
              </dt>
              <dd className="text-sm sm:text-base font-semibold text-white mt-0.5">
                {typeLabel}
              </dd>
            </div>

            <div>
              <dt className="text-[11px] font-medium uppercase tracking-wider text-white/70">
                Status
              </dt>
              <dd className="text-sm sm:text-base font-semibold text-white mt-0.5">
                {property.status}
              </dd>
            </div>

            {property.area && (
              <div>
                <dt className="text-[11px] font-medium uppercase tracking-wider text-white/70">
                  Area
                </dt>
                <dd className="text-sm sm:text-base font-semibold text-white mt-0.5">
                  {property.area}
                </dd>
              </div>
            )}

            {property.bedrooms && (
              <div>
                <dt className="text-[11px] font-medium uppercase tracking-wider text-white/70">
                  Configuration
                </dt>
                <dd className="text-sm sm:text-base font-semibold text-white mt-0.5">
                  {property.bedrooms}
                </dd>
              </div>
            )}
          </dl>
        </div>
      </section>

      {/* In-Page Section Anchor Bar */}
      {sectionNav.length > 0 && (
        <div className="bg-white border-b border-stone-200">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 flex items-center justify-between gap-4">
            <nav
              aria-label="Property sections"
              className="flex items-center gap-1 overflow-x-auto py-3"
            >
              {sectionNav.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="px-3.5 py-1.5 rounded-lg text-xs font-semibold text-stone-600 hover:text-[#166534] hover:bg-stone-100 whitespace-nowrap transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <a
              href={CONTACT_PHONE_HREF}
              className="hidden md:inline-flex items-center gap-1.5 text-xs font-bold text-[#166534] hover:text-[#F37924] transition-colors shrink-0"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>+91 94999 33461</span>
            </a>
          </div>
        </div>
      )}

      {/* Main Content + Sticky Enquiry Sidebar */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 py-8 sm:py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Primary Editorial Content Column */}
          <div className="lg:col-span-8 space-y-12 min-w-0">
            {/* Overview Section (Open Editorial Layout — no redundant box border) */}
            {hasOverview && (
              <section
                id="overview"
                aria-labelledby="overview-heading"
                className="scroll-mt-40 space-y-5"
              >
                <div className="flex items-center gap-3">
                  <span
                    className="w-6 h-[2px] bg-[#F37924]"
                    aria-hidden="true"
                  />
                  <h2
                    id="overview-heading"
                    className="text-2xl sm:text-3xl font-bold text-slate-900 font-playfair"
                  >
                    Project Overview
                  </h2>
                </div>

                <p className="text-base sm:text-lg font-medium text-slate-800 leading-relaxed">
                  {property.shortDescription}
                </p>

                <div className="space-y-4 text-sm sm:text-base text-stone-700 leading-relaxed">
                  {property.fullDescription.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>
              </section>
            )}

            {/* Photo Gallery Section */}
            {hasGallery && (
              <section
                id="gallery"
                aria-labelledby="gallery-heading"
                className="scroll-mt-40 pt-10 border-t border-stone-200 space-y-5"
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span
                      className="w-6 h-[2px] bg-[#F37924]"
                      aria-hidden="true"
                    />
                    <h2
                      id="gallery-heading"
                      className="text-2xl sm:text-3xl font-bold text-slate-900 font-playfair"
                    >
                      Photo Gallery
                    </h2>
                  </div>
                  <span className="text-xs font-semibold text-stone-500">
                    {property.images.length}{' '}
                    {property.images.length === 1 ? 'Photo' : 'Photos'}
                  </span>
                </div>

                <PropertyGallery
                  images={property.images}
                  title={property.title}
                />
              </section>
            )}

            {/* Highlights Section (Numbered Architectural Grid) */}
            {hasHighlights && (
              <section
                id="highlights"
                aria-labelledby="highlights-heading"
                className="scroll-mt-40 pt-10 border-t border-stone-200 space-y-6"
              >
                <div className="flex items-center gap-3">
                  <span
                    className="w-6 h-[2px] bg-[#F37924]"
                    aria-hidden="true"
                  />
                  <h2
                    id="highlights-heading"
                    className="text-2xl sm:text-3xl font-bold text-slate-900 font-playfair"
                  >
                    Project Highlights
                  </h2>
                </div>

                <ol className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {property.highlights!.map((item, index) => (
                    <li
                      key={index}
                      className="bg-white border border-stone-200 rounded-xl p-5 flex items-start gap-4"
                    >
                      <span className="text-lg font-bold font-playfair text-[#166534] leading-none pt-0.5 shrink-0">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <p className="text-sm text-stone-700 leading-relaxed">
                        {item}
                      </p>
                    </li>
                  ))}
                </ol>
              </section>
            )}

            {/* Amenities Section (Icon-Matched Architectural Grid) */}
            {hasAmenities && (
              <section
                id="amenities"
                aria-labelledby="amenities-heading"
                className="scroll-mt-40 pt-10 border-t border-stone-200 space-y-6"
              >
                <div className="flex items-center gap-3">
                  <span
                    className="w-6 h-[2px] bg-[#F37924]"
                    aria-hidden="true"
                  />
                  <h2
                    id="amenities-heading"
                    className="text-2xl sm:text-3xl font-bold text-slate-900 font-playfair"
                  >
                    Amenities &amp; Features
                  </h2>
                </div>

                <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5">
                  {property.amenities!.map((amenity, index) => {
                    const Icon = getAmenityIcon(amenity);
                    return (
                      <li
                        key={index}
                        className="bg-white border border-stone-200 rounded-xl p-4 flex items-center gap-3"
                      >
                        <span className="w-9 h-9 rounded-lg bg-[#F3F8F5] text-[#166534] flex items-center justify-center shrink-0">
                          <Icon className="w-4 h-4" />
                        </span>
                        <span className="text-sm font-medium text-slate-800 leading-snug">
                          {amenity}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </section>
            )}

            {/* Specifications Sheet */}
            {hasSpecifications && (
              <section
                id="specifications"
                aria-labelledby="specifications-heading"
                className="scroll-mt-40 pt-10 border-t border-stone-200 space-y-6"
              >
                <div className="flex items-center gap-3">
                  <span
                    className="w-6 h-[2px] bg-[#F37924]"
                    aria-hidden="true"
                  />
                  <h2
                    id="specifications-heading"
                    className="text-2xl sm:text-3xl font-bold text-slate-900 font-playfair"
                  >
                    Technical Specifications
                  </h2>
                </div>

                <div className="bg-white border border-stone-200 rounded-xl overflow-hidden">
                  <dl className="divide-y divide-stone-200">
                    {property.specifications!.map((spec, index) => (
                      <div
                        key={index}
                        className="grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-6 px-5 py-4 sm:px-6"
                      >
                        <dt className="sm:col-span-4 text-xs sm:text-sm font-bold text-slate-900 flex items-start gap-2">
                          <Check className="w-4 h-4 text-[#166534] shrink-0 mt-0.5" />
                          <span>{spec.label}</span>
                        </dt>
                        <dd className="sm:col-span-8 text-sm text-stone-700 leading-relaxed pl-6 sm:pl-0">
                          {spec.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </section>
            )}

            {/* Floor Plan / Layout (Automatically hidden when empty) */}
            {hasFloorPlan && property.floorPlan && (
              <section
                id="floor-plan"
                aria-labelledby="floorplan-heading"
                className="scroll-mt-40 pt-10 border-t border-stone-200 space-y-5"
              >
                <div className="flex items-center justify-between flex-wrap gap-3">
                  <div className="flex items-center gap-3">
                    <span
                      className="w-6 h-[2px] bg-[#F37924]"
                      aria-hidden="true"
                    />
                    <h2
                      id="floorplan-heading"
                      className="text-2xl sm:text-3xl font-bold text-slate-900 font-playfair"
                    >
                      {property.floorPlan.title || 'Floor Plan & Layout'}
                    </h2>
                  </div>
                  {property.floorPlan.area && (
                    <span className="text-xs font-bold text-[#166534] bg-[#F3F8F5] border border-[#166534]/20 px-3 py-1.5 rounded-md">
                      {property.floorPlan.area}
                    </span>
                  )}
                </div>

                {property.floorPlan.description && (
                  <p className="text-sm text-stone-700 leading-relaxed">
                    {property.floorPlan.description}
                  </p>
                )}

                {property.floorPlan.image && (
                  <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden border border-stone-200 bg-white">
                    <Image
                      src={property.floorPlan.image}
                      alt={
                        property.floorPlan.alt ||
                        `${property.title} floor plan`
                      }
                      fill
                      sizes="(max-width: 1023px) 100vw, 66vw"
                      quality={80}
                      className="object-contain p-4"
                    />
                  </div>
                )}
              </section>
            )}

            {/* Approval & RERA Verification Band */}
            {hasApprovalOrRera && (
              <section
                id="rera-approvals"
                aria-labelledby="rera-heading"
                className="scroll-mt-40 pt-10 border-t border-stone-200 space-y-5"
              >
                <div className="bg-[#F3F8F5] border border-[#166534]/20 rounded-xl p-6 sm:p-8 space-y-5">
                  <div className="flex items-start justify-between flex-wrap gap-4">
                    <div className="space-y-1">
                      <h2
                        id="rera-heading"
                        className="text-xl sm:text-2xl font-bold text-slate-900 font-playfair flex items-center gap-2.5"
                      >
                        <ShieldCheck className="w-5 h-5 text-[#166534] shrink-0" />
                        <span>Approvals &amp; RERA Verification</span>
                      </h2>
                      <p className="text-xs sm:text-sm text-stone-600">
                        Verify project approvals and statutory registrations
                        before booking.
                      </p>
                    </div>

                    <a
                      href={TNRERA_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#166534] hover:bg-[#0F2D24] text-white text-xs font-semibold transition-colors shrink-0"
                    >
                      <span>TNRERA Website</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>

                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="bg-white rounded-lg p-4 border border-stone-200">
                      <dt className="text-[11px] font-bold uppercase tracking-wider text-stone-500">
                        Planning / Layout Approval
                      </dt>
                      <dd className="text-sm font-semibold text-slate-900 mt-1">
                        {property.approvalNumber ||
                          'Available on request — contact our team for verified copy'}
                      </dd>
                    </div>

                    <div className="bg-white rounded-lg p-4 border border-stone-200">
                      <dt className="text-[11px] font-bold uppercase tracking-wider text-stone-500">
                        TNRERA Registration Number
                      </dt>
                      <dd className="text-sm font-semibold text-slate-900 mt-1">
                        {property.reraNumber ||
                          'Available on request — verify status on TNRERA portal'}
                      </dd>
                    </div>
                  </dl>

                  <p className="text-xs text-stone-600">
                    Tamil Nadu Real Estate Regulatory Authority (TNRERA):{' '}
                    <a
                      href={TNRERA_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-[#166534] underline underline-offset-2 hover:text-[#F37924]"
                    >
                      https://rera.tn.gov.in/
                    </a>
                  </p>
                </div>
              </section>
            )}

            {/* Location & Map Section */}
            {hasMap && (
              <section
                id="location-map"
                aria-labelledby="map-heading"
                className="scroll-mt-40 pt-10 border-t border-stone-200 space-y-5"
              >
                <div className="flex items-center gap-3">
                  <span
                    className="w-6 h-[2px] bg-[#F37924]"
                    aria-hidden="true"
                  />
                  <h2
                    id="map-heading"
                    className="text-2xl sm:text-3xl font-bold text-slate-900 font-playfair"
                  >
                    Location &amp; Connectivity
                  </h2>
                </div>

                <div className="rounded-xl overflow-hidden border border-stone-200 bg-white shadow-xs">
                  {property.mapEmbedUrl && (
                    <iframe
                      title={`${property.title} location map — ${property.location}`}
                      src={property.mapEmbedUrl}
                      className="w-full h-[340px] sm:h-[380px] border-0 block"
                      loading="lazy"
                      allowFullScreen
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                  )}

                  <div className="bg-[#0B2217] text-white px-5 py-4 flex items-center justify-between flex-wrap gap-3">
                    <div className="flex items-center gap-2.5 text-sm">
                      <MapPin className="w-4 h-4 text-[#F37924] shrink-0" />
                      <span className="font-medium">{property.location}</span>
                    </div>

                    {property.mapLink && (
                      <a
                        href={property.mapLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-300 hover:text-white transition-colors"
                      >
                        <Navigation className="w-3.5 h-3.5" />
                        <span>Open in Google Maps</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </section>
            )}
          </div>

          {/* Sticky Right Sidebar */}
          <aside className="lg:col-span-4 lg:sticky lg:top-[156px] space-y-6">
            <PropertyEnquiryForm
              propertyTitle={property.title}
              propertyLocation={property.location}
            />
          </aside>
        </div>
      </div>

      {/* Full-Width Related Properties Band */}
      {relatedProperties.length > 0 && (
        <section
          aria-labelledby="related-properties-heading"
          className="bg-white border-t border-stone-200 py-12 sm:py-14"
        >
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 space-y-7">
            <div className="flex items-end justify-between flex-wrap gap-4">
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <span
                    className="w-6 h-[2px] bg-[#F37924]"
                    aria-hidden="true"
                  />
                  <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-stone-500">
                    More from Prajha Group
                  </span>
                </div>
                <h2
                  id="related-properties-heading"
                  className="text-2xl sm:text-3xl font-bold text-slate-900 font-playfair"
                >
                  Related Properties
                </h2>
              </div>

              <Link
                href="/properties/"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#166534] hover:text-[#F37924] transition-colors"
              >
                <span>View All Properties</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
              {relatedProperties.map((item) => {
                const thumb = item.images[0];
                return (
                  <article
                    key={item.slug}
                    className="bg-[#FAF9F7] border border-stone-200 rounded-xl overflow-hidden hover:border-[#166534]/50 hover:shadow-lg transition-all duration-300 flex flex-col justify-between group"
                  >
                    <div>
                      <Link
                        href={`/properties/${item.slug}/`}
                        className="block relative aspect-[16/10] overflow-hidden bg-stone-100"
                      >
                        {thumb && (
                          <Image
                            src={thumb.src}
                            alt={thumb.alt}
                            fill
                            sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
                            quality={70}
                            className="object-cover group-hover:scale-[1.03] transition-transform duration-500"
                          />
                        )}
                        <span className="absolute top-3 left-3 px-2.5 py-1 bg-slate-900/90 text-white text-[11px] font-semibold rounded-md">
                          {item.status}
                        </span>
                      </Link>

                      <div className="p-5 space-y-2">
                        <div className="flex items-center gap-2 text-xs text-stone-500">
                          <span className="font-bold uppercase tracking-wider text-[#166534]">
                            {PROPERTY_TYPE_LABELS[item.type]}
                          </span>
                          <span aria-hidden="true" className="text-stone-300">
                            •
                          </span>
                          <span className="inline-flex items-center gap-1 font-medium text-stone-600">
                            <MapPin className="w-3.5 h-3.5 text-[#F37924] shrink-0" />
                            <span>{item.location}</span>
                          </span>
                        </div>
                        <h3 className="text-lg font-bold text-slate-900 group-hover:text-[#166534] transition-colors font-playfair leading-snug">
                          <Link href={`/properties/${item.slug}/`}>
                            {item.title}
                          </Link>
                        </h3>
                        <p className="text-xs sm:text-sm text-stone-600 line-clamp-2 leading-relaxed">
                          {item.shortDescription}
                        </p>
                      </div>
                    </div>

                    <div className="px-5 py-3.5 border-t border-stone-200/80 bg-white flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-slate-900">
                        {item.price || 'Price on Request'}
                      </span>
                      <Link
                        href={`/properties/${item.slug}/`}
                        className="inline-flex items-center gap-1 text-xs font-bold text-[#166534] hover:text-[#F37924] transition-colors"
                      >
                        <span>View Details</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
