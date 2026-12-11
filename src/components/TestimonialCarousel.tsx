import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { Testimonial, verifiedTestimonials } from '../data/testimonials';

interface TestimonialCarouselProps {
  testimonials?: Testimonial[];
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  onOpenContact?: () => void;
  hideIfEmpty?: boolean;
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'P';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function ClientAvatar({ avatar, clientName }: { avatar?: string; clientName: string }) {
  const [failed, setFailed] = useState(false);
  const initials = getInitials(clientName);

  return (
    <div className="w-11 h-11 rounded-full md:rounded-xl bg-[#EEF4F9] border border-[#DDE8F2] text-[#2C3D6C] flex items-center justify-center font-display font-bold text-xs tracking-wide shrink-0 overflow-hidden select-none">
      {avatar && !failed ? (
        <img
          src={avatar}
          alt={clientName}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setFailed(true)}
          className="w-full h-full object-cover object-top"
        />
      ) : (
        <span aria-hidden="true">{initials}</span>
      )}
    </div>
  );
}

export default function TestimonialCarousel({
  testimonials = verifiedTestimonials,
  eyebrow = 'TESTIMONIALS',
  title = 'What They Say',
  subtitle = 'Real feedback from founders and organizations who collaborated with Pixelion Design Co.',
  hideIfEmpty = false,
}: TestimonialCarouselProps) {
  const [viewportWidth, setViewportWidth] = useState<number>(() =>
    typeof window !== 'undefined' ? window.innerWidth : 1280
  );
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  // Touch swipe state (mobile & touch devices)
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const [dragDeltaX, setDragDeltaX] = useState(0);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    const handleResize = () => setViewportWidth(window.innerWidth);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const total = testimonials?.length || 0;

  // Responsive card count matching reference architecture:
  // Mobile (<768px): 1 card
  // Tablet (768px-1023px): 2 cards
  // Small Laptop (1024px-1279px): 3 cards
  // Desktop (>=1280px): 4 staggered cards
  const visibleCount = useMemo(() => {
    if (viewportWidth >= 1280) return Math.min(4, total || 4);
    if (viewportWidth >= 1024) return Math.min(3, total || 3);
    if (viewportWidth >= 768) return Math.min(2, total || 2);
    return 1;
  }, [viewportWidth, total]);

  const handleNext = useCallback(() => {
    if (total <= 1) return;
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % total);
  }, [total]);

  const handlePrev = useCallback(() => {
    if (total <= 1) return;
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const handleSelectDot = (idx: number) => {
    if (idx === currentIndex || total <= 1) return;
    setDirection(idx > currentIndex ? 1 : -1);
    setCurrentIndex(idx);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handlePrev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleNext();
    }
  };

  // Touch gesture handlers
  const handleTouchStart = (e: React.TouchEvent) => {
    if (total <= 1) return;
    setTouchStartX(e.touches[0].clientX);
    setDragDeltaX(0);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (touchStartX === null) return;
    const delta = e.touches[0].clientX - touchStartX;
    // Clamp drag feedback so card stays cleanly inside mobile viewport
    setDragDeltaX(Math.max(-90, Math.min(90, delta)));
  };

  const handleTouchEnd = () => {
    if (touchStartX === null) return;
    if (dragDeltaX < -45) {
      handleNext();
    } else if (dragDeltaX > 45) {
      handlePrev();
    }
    setTouchStartX(null);
    setDragDeltaX(0);
  };

  if (!total && hideIfEmpty) {
    return null;
  }

  const visibleItems = useMemo(() => {
    if (!total) return [];
    const items: Testimonial[] = [];
    for (let i = 0; i < visibleCount; i++) {
      items.push(testimonials[(currentIndex + i) % total]);
    }
    return items;
  }, [testimonials, currentIndex, visibleCount, total]);

  // Architectural stagger offsets matching the 4-column desktop reference
  const getStaggerClass = (slotIdx: number) => {
    if (visibleCount === 4) {
      switch (slotIdx) {
        case 0:
          return 'xl:mt-0';
        case 1:
          return 'xl:mt-16';
        case 2:
          return 'xl:mt-5';
        case 3:
          return 'xl:mt-10';
        default:
          return '';
      }
    }
    if (visibleCount === 3) {
      switch (slotIdx) {
        case 0:
          return 'lg:mt-0';
        case 1:
          return 'lg:mt-12';
        case 2:
          return 'lg:mt-4';
        default:
          return '';
      }
    }
    if (visibleCount === 2) {
      return slotIdx === 1 ? 'md:mt-8' : 'md:mt-0';
    }
    return '';
  };

  const formattedSlideCounter = `${String(currentIndex + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;

  return (
    <section
      aria-label="Client Testimonials"
      className="py-16 sm:py-24 bg-[#F7F9FC] border-y border-[#E2E6EE] overflow-hidden relative"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10 relative">
        {/* Architectural Vertical Dashed Column Guides (Tablet / Desktop Reference Frame) */}
        <div
          aria-hidden="true"
          className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 lg:gap-6 absolute inset-y-0 inset-x-5 sm:inset-x-6 lg:inset-x-10 pointer-events-none"
        >
          {Array.from({ length: visibleCount }).map((_, colIdx) => (
            <div
              key={colIdx}
              className={`h-full border-l border-dashed border-[#E2E6EE] ${
                colIdx === visibleCount - 1 ? 'border-r' : ''
              }`}
            />
          ))}
        </div>

        {/* 1. Header Zone — Reference Composition */}
        <div className="relative z-10 pb-8 md:pb-10 border-b border-dashed border-[#E2E6EE]">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-end">
            {/* Column 1: Small Crimson Square + Kicker */}
            <div className="md:col-span-3 flex items-center justify-center md:justify-start md:self-start md:pt-1.5 gap-2">
              <span
                aria-hidden="true"
                className="w-1.5 h-1.5 bg-[#E31E24] shrink-0"
              />
              <span className="font-mono text-[11px] font-bold text-[#2C3D6C] tracking-[0.18em] uppercase whitespace-nowrap">
                {eyebrow}
              </span>
            </div>

            {/* Columns 2-3: Editorial Headline + Subtitle */}
            <div className="md:col-span-6 text-center md:text-left">
              <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-[42px] text-[#2C3D6C] tracking-tight leading-[1.08] text-balance">
                {title}
              </h2>
              {subtitle && (
                <p className="font-sans-body text-xs sm:text-sm text-[#46516A] mt-2.5 max-w-lg mx-auto md:mx-0 leading-relaxed">
                  {subtitle}
                </p>
              )}
            </div>

            {/* Column 4: Desktop Slide Counter & Prev/Next Controls */}
            <div className="hidden md:flex md:col-span-3 items-center justify-end gap-3">
              <span className="font-mono tabular-nums text-xs font-semibold text-[#46516A] mr-1">
                {formattedSlideCounter}
              </span>
              <button
                type="button"
                onClick={handlePrev}
                disabled={total <= 1}
                aria-label="Previous testimonial"
                className="w-11 h-11 rounded-full bg-[#FDFEFE] border border-[#E2E6EE] text-[#2C3D6C] hover:bg-[#E31E24] hover:text-white hover:border-[#E31E24] shadow-2xs flex items-center justify-center transition-colors duration-200 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#E31E24] focus-visible:ring-offset-2 disabled:opacity-40 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4 stroke-[2.5]" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                disabled={total <= 1}
                aria-label="Next testimonial"
                className="w-11 h-11 rounded-full bg-[#2C3D6C] border border-[#2C3D6C] text-white hover:bg-[#E31E24] hover:border-[#E31E24] shadow-xs flex items-center justify-center transition-colors duration-200 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#E31E24] focus-visible:ring-offset-2 disabled:opacity-40 cursor-pointer"
              >
                <ChevronRight className="w-4 h-4 stroke-[2.5]" />
              </button>
            </div>
          </div>

          {/* Architectural Intersection Crosshairs (+) aligned to vertical column guides */}
          {visibleCount > 1 && (
            <div
              aria-hidden="true"
              className={`hidden md:grid gap-5 lg:gap-6 absolute -bottom-[7px] inset-x-0 pointer-events-none select-none ${
                visibleCount === 4
                  ? 'grid-cols-4'
                  : visibleCount === 3
                  ? 'grid-cols-3'
                  : 'grid-cols-2'
              }`}
            >
              {Array.from({ length: visibleCount }).map((_, idx) => (
                <div key={idx} className="relative h-3">
                  {idx > 0 && (
                    <span className="absolute -left-[4px] top-0 font-mono text-xs text-[#2C3D6C]/55 bg-[#F7F9FC] px-0.5 leading-none">
                      +
                    </span>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* 2. Interactive Carousel Region */}
        <div
          tabIndex={0}
          role="region"
          aria-roledescription="carousel"
          aria-label="Client testimonials carousel"
          onKeyDown={handleKeyDown}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          className="relative z-10 pt-8 sm:pt-10 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#E31E24] focus-visible:ring-offset-4 rounded-2xl touch-pan-y"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={`${currentIndex}-${visibleCount}`}
              initial={
                prefersReducedMotion
                  ? { opacity: 1, x: 0 }
                  : { opacity: 0, x: direction * 20 }
              }
              animate={{
                opacity: 1,
                x: touchStartX !== null ? dragDeltaX : 0,
              }}
              exit={
                prefersReducedMotion
                  ? { opacity: 1, x: 0 }
                  : { opacity: 0, x: direction * -16 }
              }
              transition={{
                duration: touchStartX !== null ? 0 : prefersReducedMotion ? 0.01 : 0.24,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={`grid gap-5 lg:gap-6 items-start ${
                visibleCount === 4
                  ? 'grid-cols-4'
                  : visibleCount === 3
                  ? 'grid-cols-3'
                  : visibleCount === 2
                  ? 'grid-cols-2'
                  : 'grid-cols-1 max-w-md mx-auto'
              }`}
            >
              {visibleItems.map((item, slotIdx) => {
                const ratingValue = Math.min(5, Math.max(1, item.rating ?? 5));
                const formattedRating = `${ratingValue.toFixed(1)}/5`;
                const subtitleMeta = [item.role, item.company].filter(Boolean).join(' · ');

                return (
                  <article
                    key={`${item.id}-${slotIdx}`}
                    className={`bg-[#FDFEFE] border border-[#E2E6EE] rounded-2xl p-6 sm:p-7 flex flex-col justify-between shadow-[0_12px_30px_-14px_rgba(44,61,108,0.10)] hover:border-[#2C3D6C]/35 hover:shadow-[0_18px_36px_-14px_rgba(44,61,108,0.14)] transition-[border-color,box-shadow] duration-200 min-h-[290px] sm:min-h-[305px] ${getStaggerClass(
                      slotIdx
                    )}`}
                  >
                    <div>
                      {/* Top Row: Rating + Crimson Stars + Mobile Quote Glyph */}
                      <div className="flex items-center justify-between gap-3 mb-4">
                        {/* Desktop Rating Left / Mobile Stars Left */}
                        <div className="hidden md:flex items-center justify-between w-full gap-2">
                          <span className="font-mono tabular-nums text-xs font-bold text-[#2C3D6C]">
                            {formattedRating}
                          </span>
                          <div
                            className="flex items-center gap-0.5"
                            aria-label={`${ratingValue} out of 5 stars`}
                          >
                            {Array.from({ length: 5 }).map((_, starIdx) => (
                              <Star
                                key={starIdx}
                                className={`w-3.5 h-3.5 ${
                                  starIdx < Math.round(ratingValue)
                                    ? 'fill-[#E31E24] text-[#E31E24]'
                                    : 'fill-[#E2E6EE] text-[#E2E6EE]'
                                }`}
                              />
                            ))}
                          </div>
                        </div>

                        {/* Mobile Top Row matching Mobile Reference */}
                        <div className="flex md:hidden items-center justify-between w-full gap-3">
                          <div
                            className="flex items-center gap-1"
                            aria-label={`${ratingValue} out of 5 stars`}
                          >
                            {Array.from({ length: 5 }).map((_, starIdx) => (
                              <Star
                                key={starIdx}
                                className={`w-4 h-4 ${
                                  starIdx < Math.round(ratingValue)
                                    ? 'fill-[#E31E24] text-[#E31E24]'
                                    : 'fill-[#E2E6EE] text-[#E2E6EE]'
                                }`}
                              />
                            ))}
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            <span className="font-mono tabular-nums text-xs font-bold text-[#2C3D6C]">
                              {formattedRating}
                            </span>
                            <span
                              aria-hidden="true"
                              className="w-7 h-7 rounded-full bg-[#E31E24]/10 text-[#E31E24] flex items-center justify-center font-serif-expressive font-bold text-lg leading-none pt-1"
                            >
                              “
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Quiet Service / Scope Metadata (Unboxed) */}
                      {item.projectScope && (
                        <p className="font-sans-body text-[11px] font-medium text-[#46516A] mb-3 truncate">
                          {item.projectScope}
                        </p>
                      )}

                      {/* Quote Prose with Clean Opening Mark */}
                      <blockquote className="font-sans-body text-[15px] md:text-[13.5px] leading-[1.65] text-[#2C3D6C]">
                        <span
                          aria-hidden="true"
                          className="hidden md:inline font-serif-expressive font-bold text-[#E31E24] mr-0.5"
                        >
                          “
                        </span>
                        <span className="md:hidden">“</span>
                        {item.quote}”
                      </blockquote>
                    </div>

                    {/* Client Identity Footer */}
                    <div className="flex items-center gap-3 pt-6 mt-auto">
                      <ClientAvatar avatar={item.avatar} clientName={item.clientName} />
                      <div className="min-w-0 flex-1">
                        <h3 className="font-display font-bold text-sm text-[#2C3D6C] truncate">
                          {item.clientName}
                        </h3>
                        {subtitleMeta && (
                          <p className="font-sans-body text-xs text-[#46516A] truncate mt-0.5">
                            {subtitleMeta}
                          </p>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* 3. Pagination & Mobile Navigation Controls */}
        <div className="relative z-10 mt-8 sm:mt-10 flex items-center justify-center gap-2 sm:gap-3">
          {/* Mobile Prev Button */}
          <button
            type="button"
            onClick={handlePrev}
            disabled={total <= 1}
            aria-label="Previous testimonial"
            className="flex md:hidden w-11 h-11 rounded-full bg-[#FDFEFE] border border-[#E2E6EE] text-[#2C3D6C] hover:bg-[#E31E24] hover:text-white hover:border-[#E31E24] shadow-2xs items-center justify-center transition-colors duration-200 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#E31E24] disabled:opacity-40 shrink-0 cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4 stroke-[2.5]" />
          </button>

          {/* Pagination Dots */}
          <div
            role="tablist"
            aria-label="Select testimonial slide"
            className="flex items-center justify-center flex-wrap gap-0.5 sm:gap-1"
          >
            {testimonials.map((t, idx) => {
              const isActive = idx === currentIndex;
              return (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Show testimonial ${idx + 1} of ${total}: ${t.clientName}`}
                  onClick={() => handleSelectDot(idx)}
                  className="w-7 h-9 sm:w-8 sm:h-9 flex items-center justify-center rounded-full focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#E31E24] cursor-pointer group"
                >
                  <span
                    className={`block rounded-full transition-all duration-200 ${
                      isActive
                        ? 'w-2.5 h-2.5 bg-[#E31E24]'
                        : 'w-2 h-2 bg-[#2C3D6C]/25 group-hover:bg-[#2C3D6C]/55'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Mobile Next Button */}
          <button
            type="button"
            onClick={handleNext}
            disabled={total <= 1}
            aria-label="Next testimonial"
            className="flex md:hidden w-11 h-11 rounded-full bg-[#2C3D6C] border border-[#2C3D6C] text-white hover:bg-[#E31E24] hover:border-[#E31E24] shadow-xs items-center justify-center transition-colors duration-200 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#E31E24] disabled:opacity-40 shrink-0 cursor-pointer"
          >
            <ChevronRight className="w-4 h-4 stroke-[2.5]" />
          </button>
        </div>
      </div>
    </section>
  );
}
