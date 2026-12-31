'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  BedDouble,
  Building2,
  MapPin,
  Maximize2,
  RotateCcw,
  SearchX,
} from 'lucide-react';
import {
  PROPERTY_TYPE_LABELS,
  PROPERTY_TYPE_ORDER,
  type Property,
  type PropertyType,
} from '@/src/types/property';

interface PropertiesListingProps {
  properties: Property[];
}

function getStatusBadgeClasses(status: Property['status']): string {
  switch (status) {
    case 'Ready to Move':
      return 'bg-[#166534] text-white';
    case 'Plots Available':
      return 'bg-[#0F2D24] text-white';
    case 'New Launch':
      return 'bg-[#F37924] text-white';
    case 'Under Construction':
      return 'bg-slate-900/90 text-white';
    case 'Upcoming':
    default:
      return 'bg-white/95 text-slate-900';
  }
}

export default function PropertiesListing({
  properties,
}: PropertiesListingProps) {
  const [selectedType, setSelectedType] = useState<'all' | PropertyType>('all');
  const [selectedLocation, setSelectedLocation] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');

  const availableTypes = useMemo(() => {
    const present = new Set(properties.map((item) => item.type));
    return PROPERTY_TYPE_ORDER.filter((type) => present.has(type));
  }, [properties]);

  const availableLocations = useMemo(() => {
    return Array.from(new Set(properties.map((item) => item.location))).sort();
  }, [properties]);

  const availableStatuses = useMemo(() => {
    return Array.from(new Set(properties.map((item) => item.status))).sort();
  }, [properties]);

  const filteredProperties = useMemo(() => {
    return properties.filter((property) => {
      const matchesType =
        selectedType === 'all' || property.type === selectedType;
      const matchesLocation =
        selectedLocation === 'all' || property.location === selectedLocation;
      const matchesStatus =
        selectedStatus === 'all' || property.status === selectedStatus;
      return matchesType && matchesLocation && matchesStatus;
    });
  }, [properties, selectedType, selectedLocation, selectedStatus]);

  const hasActiveFilters =
    selectedType !== 'all' ||
    selectedLocation !== 'all' ||
    selectedStatus !== 'all';

  const resetFilters = () => {
    setSelectedType('all');
    setSelectedLocation('all');
    setSelectedStatus('all');
  };

  return (
    <div className="space-y-8">
      {/* Docked Single-Row Filter Bar */}
      <section
        aria-label="Filter properties"
        className="bg-white border border-stone-200 rounded-xl shadow-md"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 divide-y sm:divide-y-0 lg:divide-x divide-stone-200">
          {/* Type Filter */}
          <div className="lg:col-span-3 p-4 sm:px-5">
            <label
              htmlFor="property-type-filter"
              className="block text-[11px] font-bold uppercase tracking-wider text-stone-500 mb-1"
            >
              Property Type
            </label>
            <select
              id="property-type-filter"
              value={selectedType}
              onChange={(event) =>
                setSelectedType(event.target.value as 'all' | PropertyType)
              }
              className="w-full bg-transparent text-sm font-semibold text-slate-900 py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#166534] rounded cursor-pointer"
            >
              <option value="all">All Property Types</option>
              {availableTypes.map((type) => (
                <option key={type} value={type}>
                  {PROPERTY_TYPE_LABELS[type]}
                </option>
              ))}
            </select>
          </div>

          {/* Location Filter */}
          <div className="lg:col-span-3 p-4 sm:px-5">
            <label
              htmlFor="property-location-filter"
              className="block text-[11px] font-bold uppercase tracking-wider text-stone-500 mb-1"
            >
              Location
            </label>
            <select
              id="property-location-filter"
              value={selectedLocation}
              onChange={(event) => setSelectedLocation(event.target.value)}
              className="w-full bg-transparent text-sm font-semibold text-slate-900 py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#166534] rounded cursor-pointer"
            >
              <option value="all">All Locations</option>
              {availableLocations.map((location) => (
                <option key={location} value={location}>
                  {location}
                </option>
              ))}
            </select>
          </div>

          {/* Status Filter */}
          <div className="lg:col-span-3 p-4 sm:px-5">
            <label
              htmlFor="property-status-filter"
              className="block text-[11px] font-bold uppercase tracking-wider text-stone-500 mb-1"
            >
              Project Status
            </label>
            <select
              id="property-status-filter"
              value={selectedStatus}
              onChange={(event) => setSelectedStatus(event.target.value)}
              className="w-full bg-transparent text-sm font-semibold text-slate-900 py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#166534] rounded cursor-pointer"
            >
              <option value="all">All Statuses</option>
              {availableStatuses.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>

          {/* Results Summary & Reset */}
          <div className="lg:col-span-3 p-4 sm:px-5 flex items-center justify-between gap-3 bg-stone-50/70 rounded-b-xl lg:rounded-b-none lg:rounded-r-xl">
            <p aria-live="polite" className="text-xs font-medium text-stone-600">
              Showing{' '}
              <span className="font-bold text-slate-900">
                {filteredProperties.length}
              </span>{' '}
              of {properties.length} properties
            </p>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-stone-300 bg-white hover:border-[#166534] hover:text-[#166534] text-xs font-semibold text-slate-700 transition-colors cursor-pointer shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Property Cards Grid or Empty State */}
      {filteredProperties.length === 0 ? (
        <div
          role="status"
          className="bg-white border border-stone-200 rounded-xl p-12 sm:p-16 text-center space-y-4 max-w-lg mx-auto"
        >
          <div className="w-12 h-12 rounded-lg bg-stone-100 text-[#166534] flex items-center justify-center mx-auto">
            <SearchX className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-bold text-slate-900 font-playfair">
            No Properties Match Your Filters
          </h2>
          <p className="text-sm text-stone-600 leading-relaxed">
            Try changing or resetting the property type, location, or status
            filters to view all listings.
          </p>
          <div className="pt-1">
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#166534] hover:bg-[#0F2D24] text-white text-xs font-semibold tracking-wide transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Show All Properties
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {filteredProperties.map((property) => {
            const coverImage = property.images[0];
            const typeLabel = PROPERTY_TYPE_LABELS[property.type];

            return (
              <article
                key={property.slug}
                className="bg-white border border-stone-200 rounded-xl overflow-hidden hover:border-[#166534]/50 hover:shadow-lg transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  {/* Property Image */}
                  <Link
                    href={`/properties/${property.slug}/`}
                    className="block relative aspect-[16/10] overflow-hidden bg-stone-100"
                    aria-label={`View details for ${property.title}`}
                  >
                    {coverImage ? (
                      <Image
                        src={coverImage.src}
                        alt={coverImage.alt}
                        fill
                        sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
                        quality={75}
                        className="object-cover group-hover:scale-[1.03] transition-transform duration-500"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-stone-400">
                        <Building2 className="w-10 h-10" />
                      </div>
                    )}

                    {/* Single Restrained Status Tag */}
                    <span
                      className={`absolute top-3 left-3 px-2.5 py-1 rounded-md text-[11px] font-semibold tracking-wide shadow-xs ${getStatusBadgeClasses(property.status)}`}
                    >
                      {property.status}
                    </span>
                  </Link>

                  {/* Card Details */}
                  <div className="p-5 sm:p-6 space-y-3">
                    <div className="flex items-center gap-2 text-xs text-stone-500 flex-wrap">
                      <span className="font-bold uppercase tracking-wider text-[#166534]">
                        {typeLabel}
                      </span>
                      <span aria-hidden="true" className="text-stone-300">
                        •
                      </span>
                      <span className="inline-flex items-center gap-1 font-medium text-stone-600">
                        <MapPin className="w-3.5 h-3.5 text-[#F37924] shrink-0" />
                        <span>{property.location}</span>
                      </span>
                    </div>

                    <h2 className="text-xl font-bold text-slate-900 group-hover:text-[#166534] transition-colors leading-snug font-playfair">
                      <Link href={`/properties/${property.slug}/`}>
                        {property.title}
                      </Link>
                    </h2>

                    <p className="text-sm text-stone-600 leading-relaxed line-clamp-2">
                      {property.shortDescription}
                    </p>

                    {/* Clean Key Specs Line */}
                    {(property.area || property.bedrooms) && (
                      <div className="flex items-center gap-4 flex-wrap pt-2 text-xs font-medium text-stone-600 border-t border-stone-100">
                        {property.area && (
                          <span className="inline-flex items-center gap-1.5">
                            <Maximize2 className="w-3.5 h-3.5 text-stone-400" />
                            <span>{property.area}</span>
                          </span>
                        )}
                        {property.bedrooms && (
                          <span className="inline-flex items-center gap-1.5">
                            <BedDouble className="w-3.5 h-3.5 text-stone-400" />
                            <span>{property.bedrooms}</span>
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                {/* Card Footer: Price & View Details */}
                <div className="px-5 sm:px-6 py-4 border-t border-stone-200/80 bg-stone-50/50 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-[11px] font-medium text-stone-500">
                      Price
                    </p>
                    <p className="text-sm font-bold text-slate-900 truncate">
                      {property.price || 'Price on Request'}
                    </p>
                  </div>

                  <Link
                    href={`/properties/${property.slug}/`}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#166534] hover:bg-[#0F2D24] text-white text-xs font-semibold tracking-wide transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#166534]"
                  >
                    <span>View Details</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
