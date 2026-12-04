import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { INDUSTRIAL_IMAGES, type ImageAsset } from '@/src/config/company';
import { AppLink } from '@/src/context/RouterContext';

interface HeroSlide {
  id: string;
  headline: string;
  subheadline: string;
  contextLine: string;
  image: ImageAsset;
  primaryTarget: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-1',
    headline: 'Powering Infrastructure. Delivering Progress.',
    subheadline:
      'Agerop Ghana Limited is a Ghanaian enterprise established in 2007 with publicly listed activities across bitumen supply, oil supply, haulage, and construction.',
    contextLine: 'Adenta, Accra, Ghana · Established 2007',
    image: INDUSTRIAL_IMAGES.roadHero,
    primaryTarget: '/quotation',
  },
  {
    id: 'slide-2',
    headline: 'Bitumen Supply for Infrastructure Development.',
    subheadline:
      'Structured quotation intake for Bitumen AC 20, Bitumen AC 10, and Bitumen Emulsion coordinated for Ghanaian road and civil engineering projects.',
    contextLine: 'Bitumen AC 20 · Bitumen AC 10 · Bitumen Emulsion',
    image: INDUSTRIAL_IMAGES.bitumenTanker,
    primaryTarget: '/bitumen-supply',
  },
  {
    id: 'slide-3',
    headline: 'Industrial Supply and Haulage Solutions.',
    subheadline:
      'Commercial oil supply discussions and bulk haulage scheduling structured around project locations, offloading requirements, and corporate procurement.',
    contextLine: 'Oil Supply · Commercial Haulage · Procurement Support',
    image: INDUSTRIAL_IMAGES.haulageFleet,
    primaryTarget: '/oil-supply-and-haulage',
  },
  {
    id: 'slide-4',
    headline: 'Building Infrastructure for Tomorrow.',
    subheadline:
      'Dedicated enquiry categories covering road works, civil engineering packages, site preparation, and commercial building requirements across Ghana.',
    contextLine: 'Road Works · Civil Engineering · Commercial Construction',
    image: INDUSTRIAL_IMAGES.civilConstruction,
    primaryTarget: '/construction',
  },
];

export function HeroSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const touchStartX = useRef<number | null>(null);

  const goToNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  }, []);

  const goToPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  }, []);

  useEffect(() => {
    if (paused || shouldReduceMotion) return;
    const timer = window.setInterval(goToNext, 6500);
    return () => window.clearInterval(timer);
  }, [paused, shouldReduceMotion, goToNext]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const deltaX = (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(deltaX) > 48) {
      if (deltaX < 0) goToNext();
      else goToPrev();
    }
  };

  const currentSlide = HERO_SLIDES[activeIndex];

  return (
    <section
      aria-label="Featured Corporate Highlights"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative min-h-[540px] w-full overflow-hidden bg-[#081C2C] text-white sm:min-h-[600px] lg:min-h-[640px]"
    >
      {/* Background Slide Image */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide.id}
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0.25, scale: 1.02 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0.2 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0"
        >
          <img
            src={currentSlide.image.src}
            alt={currentSlide.image.alt}
            loading="eager"
            decoding="async"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#081C2C]/95 via-[#081C2C]/75 to-[#081C2C]/35"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#081C2C]/80 via-transparent to-[#081C2C]/30"
          />
        </motion.div>
      </AnimatePresence>

      {/* Foreground Copy & Actions */}
      <div className="relative z-10 mx-auto flex min-h-[540px] max-w-7xl flex-col justify-between px-4 py-12 sm:min-h-[600px] sm:px-6 lg:min-h-[640px] lg:px-8 lg:py-16">
        <div className="my-auto max-w-3xl">
          <p className="text-xs font-semibold tracking-wider text-[#F4A900] uppercase">
            {currentSlide.contextLine}
          </p>

          <h1
            className="mt-3 font-heading font-extrabold tracking-tight text-white"
            style={{ fontSize: 'clamp(2.25rem, 4.2vw, 3.75rem)', lineHeight: 1.08 }}
          >
            {currentSlide.headline}
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
            {currentSlide.subheadline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <AppLink
              to="/quotation"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 bg-[#F4A900] px-6 py-3 text-sm font-bold text-[#081C2C] whitespace-nowrap transition-colors duration-150 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Request a Quotation
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </AppLink>

            <AppLink
              to="/services"
              className="inline-flex min-h-[44px] items-center justify-center border border-white/40 bg-[#081C2C]/60 px-5 py-3 text-sm font-semibold text-white whitespace-nowrap backdrop-blur-xs transition-colors duration-150 hover:border-white hover:bg-white/10"
            >
              Explore Our Services
            </AppLink>

            <AppLink
              to="/contact"
              className="inline-flex min-h-[44px] items-center justify-center px-4 py-3 text-sm font-semibold text-slate-200 whitespace-nowrap underline decoration-[#F4A900]/70 underline-offset-4 transition-colors duration-150 hover:text-white"
            >
              Contact Our Team
            </AppLink>
          </div>
        </div>

        {/* Bottom Slider Controls & Illustrative Photo Caption */}
        <div className="mt-8 flex flex-col gap-4 border-t border-white/15 pt-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-slate-300">
            {currentSlide.image.illustrativeNote}
          </p>

          <div className="flex items-center gap-3">
            {/* Indicators */}
            <div className="flex items-center gap-2" role="tablist" aria-label="Hero slides">
              {HERO_SLIDES.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeIndex}
                  aria-label={`Show slide ${idx + 1}: ${slide.headline}`}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-2 transition-all duration-200 ${
                    idx === activeIndex ? 'w-8 bg-[#F4A900]' : 'w-2.5 bg-white/40 hover:bg-white/70'
                  }`}
                />
              ))}
            </div>

            <div className="ml-2 flex items-center gap-1.5">
              <button
                type="button"
                onClick={goToPrev}
                aria-label="Previous slide"
                className="inline-flex h-9 w-9 items-center justify-center border border-white/25 bg-[#081C2C]/70 text-white transition-colors hover:border-[#F4A900] hover:text-[#F4A900]"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setPaused((prev) => !prev)}
                aria-label={paused ? 'Resume automatic slideshow' : 'Pause automatic slideshow'}
                className="inline-flex h-9 w-9 items-center justify-center border border-white/25 bg-[#081C2C]/70 text-white transition-colors hover:border-[#F4A900] hover:text-[#F4A900]"
              >
                {paused ? (
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                )}
              </button>
              <button
                type="button"
                onClick={goToNext}
                aria-label="Next slide"
                className="inline-flex h-9 w-9 items-center justify-center border border-white/25 bg-[#081C2C]/70 text-white transition-colors hover:border-[#F4A900] hover:text-[#F4A900]"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
