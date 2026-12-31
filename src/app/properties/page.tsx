import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronRight, Phone } from 'lucide-react';
import { getAllProperties } from '@/src/data/properties';
import PropertiesListing from './PropertiesListing';

const SITE_URL = 'https://www.prajhagroup.com';

export const metadata: Metadata = {
  title:
    'Properties in Chennai | Villas, Apartments, Plots & Commercial | Prajha Group',
  description:
    'Explore residential apartments, independent villas, gated plots, eco farmlands, and commercial properties by Prajha Group across Chennai and Tamil Nadu.',
  alternates: {
    canonical: `${SITE_URL}/properties/`,
  },
  openGraph: {
    title: 'Properties in Chennai | Prajha Group',
    description:
      'Browse apartments, villas, plots, farmlands, and commercial spaces by Prajha Group across Chennai.',
    url: `${SITE_URL}/properties/`,
    siteName: 'Prajha Group',
    type: 'website',
    images: [
      {
        url: `${SITE_URL}/skyline-chennai.png`,
        width: 1200,
        height: 630,
        alt: 'Prajha Group Properties in Chennai',
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function PropertiesPage() {
  const properties = getAllProperties();
  const categoryCount = new Set(properties.map((item) => item.type)).size;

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
    ],
  };

  const collectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Properties by Prajha Group',
    description:
      'Portfolio of residential apartments, independent villas, gated plots, eco farmlands, and commercial spaces across Chennai.',
    url: `${SITE_URL}/properties/`,
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: properties.length,
      itemListElement: properties.map((property, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: property.title,
        url: `${SITE_URL}/properties/${property.slug}/`,
      })),
    },
  };

  return (
    <div className="min-h-screen bg-[#F7F7F5] flex flex-col text-slate-900 font-sans pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />

      {/* Architectural Full-Bleed Hero Banner */}
      <section className="relative min-h-[380px] sm:min-h-[430px] lg:min-h-[470px] flex items-end overflow-hidden bg-[#0B1D14]">
        {/* Real Estate Background Photograph */}
        <Image
          src="/skyline-chennai.png"
          alt="Residential developments and landscaped architecture by Prajha Group in Chennai"
          fill
          priority
          quality={80}
          sizes="100vw"
          className="object-cover object-center"
        />

        {/* Editorial Scrim for Crisp Typography Contrast */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#071810]/92 via-[#071810]/54 to-[#071810]/28"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#071810]/55 via-transparent to-[#071810]/20"
        />

        {/* Hero Foreground Content */}
        <div className="relative z-10 w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 pt-10 pb-16 sm:pt-14 sm:pb-20">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-2xl space-y-4">
              {/* Breadcrumb */}
              <nav
                aria-label="Breadcrumb"
                className="flex items-center gap-1.5 text-xs font-medium text-white/75"
              >
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
                <ChevronRight className="w-3.5 h-3.5 text-white/50" />
                <span className="text-white font-semibold">Properties</span>
              </nav>

              {/* Subtle Architectural Accent Line */}
              <div className="flex items-center gap-3 pt-1">
                <span className="w-8 h-[2px] bg-[#F37924]" aria-hidden="true" />
                <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-white/85">
                  Chennai &amp; Suburbs
                </span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-bold tracking-tight text-white leading-[1.12] font-playfair">
                Properties by Prajha Group
              </h1>

              <p className="text-sm sm:text-base text-white/80 leading-relaxed max-w-xl">
                Apartments, independent villas, residential plots, farmlands,
                and commercial spaces built with transparent documentation and
                17+ years of construction expertise.
              </p>
            </div>

            {/* Grounded Right Summary Strip */}
            <div className="flex flex-wrap items-center gap-6 sm:gap-8 border-t border-white/20 pt-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8 text-white">
              <div>
                <p className="text-2xl sm:text-3xl font-bold font-playfair text-white leading-none">
                  {properties.length}
                </p>
                <p className="text-[11px] uppercase tracking-wider text-white/70 mt-1.5">
                  Listings
                </p>
              </div>
              <div className="h-8 w-px bg-white/20" aria-hidden="true" />
              <div>
                <p className="text-2xl sm:text-3xl font-bold font-playfair text-white leading-none">
                  {categoryCount}
                </p>
                <p className="text-[11px] uppercase tracking-wider text-white/70 mt-1.5">
                  Categories
                </p>
              </div>
              <div className="h-8 w-px bg-white/20 hidden sm:block" aria-hidden="true" />
              <div className="hidden sm:block">
                <p className="text-[11px] uppercase tracking-wider text-white/70">
                  Direct Sales Desk
                </p>
                <a
                  href="tel:+919499933461"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-white hover:text-[#F37924] transition-colors mt-1"
                >
                  <Phone className="w-3.5 h-3.5 text-[#F37924]" />
                  <span>+91 94999 33461</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Listing & Docked Filter Section */}
      <div className="flex-1 max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-12 -mt-8 relative z-20">
        <PropertiesListing properties={properties} />
      </div>
    </div>
  );
}
