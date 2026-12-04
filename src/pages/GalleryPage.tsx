import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { PageHeader } from '@/src/components/PageHeader';
import { SafeImage } from '@/src/components/SafeImage';
import { AppLink } from '@/src/context/RouterContext';
import { GALLERY_CATEGORIES, GALLERY_ITEMS, type GalleryCategory } from '@/src/data/gallery';

export function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  const filteredItems =
    selectedCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, filteredItems.length]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || lightboxIndex === null) return;
    const delta = (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) > 48) {
      if (delta < 0) {
        setLightboxIndex((lightboxIndex + 1) % filteredItems.length);
      } else {
        setLightboxIndex((lightboxIndex - 1 + filteredItems.length) % filteredItems.length);
      }
    }
  };

  const activeItem = lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  return (
    <div>
      <PageHeader
        kicker="Illustrative Visual Reference"
        title="Projects and Gallery"
        subtitle="Illustrative Ghanaian road infrastructure, bitumen transport, industrial haulage, and civil construction photography. Authentic AGEROP project records remain unpublished until supplied by management."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Projects & Gallery' }]}
      />

      <section className="bg-[#F4F5F7] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Authentic Portfolio Status Notice */}
          <div className="mb-8 flex flex-col justify-between gap-4 border border-slate-200 bg-white p-6 sm:flex-row sm:items-center">
            <div className="max-w-3xl text-sm text-[#1F2937]">
              <strong className="font-semibold text-[#081C2C]">Portfolio Publishing Policy:</strong>{' '}
              The photographs in this gallery depict authentic Ghanaian industrial and road construction environments for visual demonstration only. Agerop Ghana Limited’s verified project portfolio will be published here once confirmed project records and site photographs are provided by management.
            </div>
            <AppLink
              to="/quotation"
              className="inline-flex min-h-[44px] shrink-0 items-center justify-center bg-[#081C2C] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#F4A900] hover:text-[#081C2C]"
            >
              Request Quotation
            </AppLink>
          </div>

          {/* Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Gallery category filter"
            className="mb-8 flex flex-wrap gap-2"
          >
            {GALLERY_CATEGORIES.map((category) => {
              const active = category === selectedCategory;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setSelectedCategory(category);
                    setLightboxIndex(null);
                  }}
                  className={`min-h-[40px] border px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors ${
                    active
                      ? 'border-[#081C2C] bg-[#081C2C] text-white'
                      : 'border-slate-300 bg-white text-[#1F2937] hover:border-[#081C2C]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Gallery Grid */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredItems.map((item, idx) => (
              <article
                key={item.id}
                className="group flex flex-col border border-slate-200 bg-white"
              >
                <div className="relative overflow-hidden">
                  <SafeImage
                    src={item.image.src}
                    alt={item.image.alt}
                    aspectClassName="aspect-[16/10]"
                    className="transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    aria-label={`Inspect ${item.title} in lightbox`}
                    className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center bg-[#081C2C]/80 text-white transition-colors hover:bg-[#F4A900] hover:text-[#081C2C]"
                  >
                    <Maximize2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <p className="text-xs font-medium text-[#64748B]">
                      {item.category} · Illustrative Photo
                    </p>
                    <h2 className="mt-1.5 font-heading text-lg font-bold text-[#081C2C]">
                      {item.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-[#1F2937]">
                      {item.description}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Lightbox */}
      {activeItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#081C2C]/95 p-4 text-white sm:p-8"
        >
          <div className="flex items-center justify-between gap-4">
            <div className="text-xs text-slate-300 tabular-nums">
              {lightboxIndex + 1} / {filteredItems.length} · {activeItem.category}
            </div>
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close lightbox"
              className="inline-flex h-10 w-10 items-center justify-center border border-white/25 text-white hover:border-[#F4A900] hover:text-[#F4A900]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="relative mx-auto my-auto flex w-full max-w-5xl items-center justify-center gap-4">
            <button
              type="button"
              onClick={() =>
                setLightboxIndex((lightboxIndex - 1 + filteredItems.length) % filteredItems.length)
              }
              aria-label="Previous gallery photograph"
              className="hidden h-11 w-11 shrink-0 items-center justify-center border border-white/25 bg-[#081C2C]/70 text-white hover:border-[#F4A900] hover:text-[#F4A900] sm:inline-flex"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <div className="w-full overflow-hidden border border-white/15 bg-black">
              <img
                src={activeItem.image.src}
                alt={activeItem.image.alt}
                referrerPolicy="no-referrer"
                className="max-h-[68vh] w-full object-contain"
              />
            </div>

            <button
              type="button"
              onClick={() => setLightboxIndex((lightboxIndex + 1) % filteredItems.length)}
              aria-label="Next gallery photograph"
              className="hidden h-11 w-11 shrink-0 items-center justify-center border border-white/25 bg-[#081C2C]/70 text-white hover:border-[#F4A900] hover:text-[#F4A900] sm:inline-flex"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          <div className="mx-auto w-full max-w-5xl border-t border-white/15 pt-4">
            <h3 className="font-heading text-lg font-bold text-white">{activeItem.title}</h3>
            <p className="mt-1 text-sm text-slate-300">{activeItem.image.illustrativeNote}</p>
          </div>
        </div>
      )}
    </div>
  );
}
