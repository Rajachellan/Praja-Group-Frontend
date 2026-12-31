'use client';

import React, { useCallback, useEffect, useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, Images, X } from 'lucide-react';
import type { PropertyImage } from '@/src/types/property';

interface PropertyGalleryProps {
  images: PropertyImage[];
  title: string;
}

export default function PropertyGallery({
  images,
  title,
}: PropertyGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const count = images.length;

  const openLightboxAt = (index: number) => {
    setActiveIndex(index);
    setLightboxOpen(true);
  };

  const goPrevious = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + count) % count);
  }, [count]);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % count);
  }, [count]);

  useEffect(() => {
    if (!lightboxOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxOpen(false);
      } else if (event.key === 'ArrowLeft' && count > 1) {
        goPrevious();
      } else if (event.key === 'ArrowRight' && count > 1) {
        goNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxOpen, count, goNext, goPrevious]);

  if (!images || images.length === 0) return null;

  const activeImage = images[activeIndex] || images[0];
  const primaryImage = images[0];
  const secondaryImages = images.slice(1, 3);
  const extraCount = Math.max(0, images.length - 3);

  return (
    <div className="space-y-4">
      {/* Desktop Architectural Mosaic Grid (when 2+ images) */}
      {count >= 2 ? (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          {/* Primary Large Frame */}
          <button
            type="button"
            onClick={() => openLightboxAt(0)}
            aria-label={`Open full view: ${primaryImage.alt || title}`}
            className="md:col-span-8 relative aspect-[16/10] md:aspect-auto md:min-h-[380px] rounded-xl overflow-hidden bg-stone-100 border border-stone-200 text-left group cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#166534]"
          >
            <Image
              src={primaryImage.src}
              alt={primaryImage.alt || title}
              fill
              sizes="(max-width: 767px) 100vw, 50vw"
              quality={80}
              className="object-cover group-hover:scale-[1.03] transition-transform duration-500"
            />
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/65 via-black/15 to-transparent"
            />
            {primaryImage.caption && (
              <p className="absolute bottom-3.5 left-4 right-4 text-xs sm:text-sm font-medium text-white/95">
                {primaryImage.caption}
              </p>
            )}
          </button>

          {/* Stacked Side Previews */}
          <div
            className={`md:col-span-4 grid gap-3 ${
              secondaryImages.length === 1
                ? 'grid-cols-1'
                : 'grid-cols-2 md:grid-cols-1 md:grid-rows-2'
            }`}
          >
            {secondaryImages.map((image, idx) => {
              const realIndex = idx + 1;
              const isLastVisible = idx === secondaryImages.length - 1;

              return (
                <button
                  key={`${image.src}-${realIndex}`}
                  type="button"
                  onClick={() => openLightboxAt(realIndex)}
                  aria-label={`Open full view: ${image.alt || title}`}
                  className="relative aspect-[16/10] md:aspect-auto md:min-h-[184px] rounded-xl overflow-hidden bg-stone-100 border border-stone-200 group cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#166534]"
                >
                  <Image
                    src={image.src}
                    alt={image.alt || title}
                    fill
                    sizes="(max-width: 767px) 50vw, 25vw"
                    quality={75}
                    className="object-cover group-hover:scale-[1.04] transition-transform duration-500"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors"
                  />

                  {isLastVisible && (
                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/95 text-slate-900 text-xs font-semibold shadow-sm">
                      <Images className="w-3.5 h-3.5 text-[#166534]" />
                      {extraCount > 0
                        ? `+${extraCount} more photos`
                        : `View all ${count} photos`}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      ) : (
        /* Single Image Frame */
        <button
          type="button"
          onClick={() => openLightboxAt(0)}
          aria-label={`Open full view: ${primaryImage.alt || title}`}
          className="relative block w-full aspect-[16/9] rounded-xl overflow-hidden bg-stone-100 border border-stone-200 text-left group cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#166534]"
        >
          <Image
            src={primaryImage.src}
            alt={primaryImage.alt || title}
            fill
            sizes="(max-width: 1023px) 100vw, 66vw"
            quality={80}
            className="object-cover group-hover:scale-[1.02] transition-transform duration-500"
          />
          {primaryImage.caption && (
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/65 to-transparent px-4 py-3">
              <p className="text-xs sm:text-sm font-medium text-white/95">
                {primaryImage.caption}
              </p>
            </div>
          )}
        </button>
      )}

      {/* Keyboard-Accessible Fullscreen Lightbox */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${title} photo gallery`}
          className="fixed inset-0 z-[100] bg-black/92 flex flex-col items-center justify-center p-4 sm:p-8"
          onClick={() => setLightboxOpen(false)}
        >
          <div className="w-full max-w-5xl flex items-center justify-between text-white mb-4">
            <p className="text-xs sm:text-sm font-semibold text-white/85">
              {title} — {activeIndex + 1} / {count}
            </p>
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close photo gallery"
              className="w-10 h-10 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div
            className="relative w-full max-w-5xl aspect-[16/10] max-h-[72vh] rounded-xl overflow-hidden bg-slate-950"
            onClick={(event) => event.stopPropagation()}
          >
            <Image
              src={activeImage.src}
              alt={activeImage.alt || title}
              fill
              sizes="100vw"
              quality={80}
              className="object-contain"
            />

            {count > 1 && (
              <>
                <button
                  type="button"
                  onClick={goPrevious}
                  aria-label="Previous photo"
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-lg bg-black/60 hover:bg-[#166534] text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next photo"
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-lg bg-black/60 hover:bg-[#166534] text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}

            {activeImage.caption && (
              <div className="absolute inset-x-0 bottom-0 bg-black/75 px-5 py-3 text-center text-xs sm:text-sm text-white">
                {activeImage.caption}
              </div>
            )}
          </div>

          {/* Lightbox Thumbnails */}
          {count > 1 && (
            <div
              className="flex items-center justify-center gap-2.5 mt-4 overflow-x-auto max-w-full py-1"
              onClick={(event) => event.stopPropagation()}
            >
              {images.map((img, idx) => (
                <button
                  key={`${img.src}-lb-${idx}`}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Select photo ${idx + 1}`}
                  className={`relative w-16 h-11 rounded-md overflow-hidden border-2 shrink-0 transition-all cursor-pointer ${
                    idx === activeIndex
                      ? 'border-[#F37924] opacity-100'
                      : 'border-white/20 opacity-60 hover:opacity-100'
                  }`}
                >
                  <Image
                    src={img.src}
                    alt={img.alt || title}
                    fill
                    sizes="64px"
                    quality={60}
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
