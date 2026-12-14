import { useState, useMemo } from 'react';
import { Star, Pause, Play } from 'lucide-react';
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
    <div className="w-10 h-10 rounded-full bg-[#2C3D6C] border border-white/20 text-[#FDFEFE] flex items-center justify-center font-display font-bold text-xs tracking-wide shrink-0 overflow-hidden select-none transition-transform duration-300 group-hover:scale-105 group-hover:border-[#E31E24]/60">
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

function TestimonialCard({ item, isDuplicate = false }: { item: Testimonial; isDuplicate?: boolean }) {
  const ratingValue = Math.min(5, Math.max(1, item.rating ?? 5));
  const subtitleMeta = [item.role, item.company].filter(Boolean).join(' · ');

  return (
    <article
      tabIndex={isDuplicate ? undefined : 0}
      className="group w-[275px] min-[400px]:w-[305px] sm:w-[340px] lg:w-[370px] shrink-0 rounded-2xl bg-white/[0.045] backdrop-blur-md border border-white/[0.09] p-5 sm:p-6 flex flex-col justify-between min-h-[205px] sm:min-h-[225px] shadow-[0_14px_34px_-16px_rgba(0,0,0,0.55)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:bg-white/[0.08] hover:border-white/25 hover:shadow-[0_22px_44px_-16px_rgba(227,30,36,0.22)] focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#E31E24] focus-visible:bg-white/[0.08]"
    >
      <div>
        {/* 5 Crisp Stars Top-Left matching Reference */}
        <div
          className="flex items-center gap-1.5 mb-4"
          aria-label={`${ratingValue} out of 5 stars`}
        >
          {Array.from({ length: 5 }).map((_, starIdx) => (
            <Star
              key={starIdx}
              className={`w-4 h-4 transition-transform duration-300 group-hover:scale-105 ${
                starIdx < Math.round(ratingValue)
                  ? 'fill-[#FDFEFE] text-[#FDFEFE]'
                  : 'fill-white/20 text-white/20'
              }`}
            />
          ))}
        </div>

        {/* Quote Text */}
        <blockquote className="font-sans-body text-[13px] sm:text-[14px] leading-[1.6] text-[#FDFEFE]/90 font-normal">
          "{item.quote}"
        </blockquote>
      </div>

      {/* Client Identity Footer */}
      <div className="flex items-center gap-3 pt-5 mt-auto">
        <ClientAvatar avatar={item.avatar} clientName={item.clientName} />
        <div className="min-w-0 flex-1">
          <h3 className="font-display font-semibold text-xs sm:text-[13px] text-[#FDFEFE] truncate">
            {item.clientName}
          </h3>
          {subtitleMeta && (
            <p className="font-sans-body text-[11px] sm:text-xs text-[#FDFEFE]/60 truncate mt-0.5">
              {subtitleMeta}
            </p>
          )}
        </div>
      </div>
    </article>
  );
}

export default function TestimonialCarousel({
  testimonials = verifiedTestimonials,
  eyebrow = 'CLIENTS LOVE US',
  title = 'Testimonials',
  subtitle = 'Real feedback from founders and organizations who collaborated with Pixelion Design Co.',
  hideIfEmpty = false,
}: TestimonialCarouselProps) {
  const [isPaused, setIsPaused] = useState(false);

  const total = testimonials?.length || 0;

  // Split into two balanced, staggered rows matching the dual-row reference layout
  const { topRow, bottomRow } = useMemo(() => {
    if (!total) return { topRow: [], bottomRow: [] };
    const mid = Math.ceil(total / 2);
    const first = testimonials.slice(0, mid);
    const second = testimonials.slice(mid);
    const padRow = (arr: Testimonial[]) => {
      const result = [...arr];
      let idx = 0;
      while (result.length < 5) {
        result.push(testimonials[idx % total]);
        idx++;
      }
      return result;
    };
    return {
      topRow: padRow(first),
      bottomRow: padRow(second),
    };
  }, [testimonials, total]);

  if (!total && hideIfEmpty) {
    return null;
  }

  return (
    <section
      aria-label="Client Testimonials"
      className="py-16 sm:py-24 bg-[#0B1120] text-[#FDFEFE] relative overflow-hidden border-y border-white/10"
    >
      {/* Atmospheric Brand Radial Glow (Bottom-Right & Bottom-Center matching Reference) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(ellipse 75% 65% at 72% 100%, rgba(227, 30, 36, 0.34) 0%, rgba(121, 12, 23, 0.24) 36%, rgba(44, 61, 108, 0.16) 62%, transparent 80%), radial-gradient(ellipse 55% 45% at 22% 95%, rgba(44, 61, 108, 0.28) 0%, transparent 70%)',
        }}
      />

      {/* Subtle Fine Grain Texture Overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.04] pointer-events-none mix-blend-overlay"
        style={{
          backgroundImage:
            'radial-gradient(#ffffff 0.75px, transparent 0.75px)',
          backgroundSize: '18px 18px',
        }}
      />

      {/* Section Header */}
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10 relative z-10 mb-10 sm:mb-14">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="text-center sm:text-left">
            {eyebrow && (
              <span className="font-mono text-[11px] font-bold text-[#E31E24] tracking-[0.2em] uppercase block mb-2">
                {eyebrow}
              </span>
            )}
            <h2
              className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-[#FDFEFE] tracking-tight"
              style={{ color: '#FDFEFE' }}
            >
              {title}
            </h2>
            {subtitle && (
              <p className="font-sans-body text-xs sm:text-sm text-white/70 mt-2.5 max-w-xl mx-auto sm:mx-0 leading-relaxed">
                {subtitle}
              </p>
            )}
          </div>

          {/* Accessible Motion Toggle */}
          <div className="flex justify-center sm:justify-end">
            <button
              type="button"
              onClick={() => setIsPaused((prev) => !prev)}
              aria-pressed={isPaused}
              aria-label={isPaused ? 'Resume testimonial scroll' : 'Pause testimonial scroll'}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 text-xs font-sans-body font-semibold text-white/85 hover:text-white transition-colors cursor-pointer focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#E31E24]"
            >
              {isPaused ? (
                <>
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>Resume</span>
                </>
              ) : (
                <>
                  <Pause className="w-3.5 h-3.5" />
                  <span>Pause</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Dual-Row Staggered Marquee Container */}
      <div className="relative z-10 space-y-4 sm:space-y-5">
        {/* Soft Left & Right Edge Vignettes on Desktop */}
        <div
          aria-hidden="true"
          className="hidden sm:block absolute inset-y-0 left-0 w-16 lg:w-28 bg-gradient-to-r from-[#0B1120] to-transparent z-20 pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="hidden sm:block absolute inset-y-0 right-0 w-16 lg:w-28 bg-gradient-to-l from-[#0B1120] to-transparent z-20 pointer-events-none"
        />

        {/* Row 1 — Glides Left */}
        <div
          className={`testimonial-row-group py-1.5 ${
            isPaused ? 'overflow-x-auto no-scrollbar' : 'overflow-hidden'
          }`}
        >
          <div
            className={`flex w-max testimonial-marquee-left ${
              isPaused ? 'testimonial-marquee-paused' : ''
            }`}
          >
            <div className="flex items-stretch gap-4 sm:gap-5 pr-4 sm:pr-5 shrink-0">
              {topRow.map((item, idx) => (
                <div key={`row1-a-${item.id}-${idx}`} className="flex shrink-0">
                  <TestimonialCard item={item} />
                </div>
              ))}
            </div>
            <div className="flex items-stretch gap-4 sm:gap-5 pr-4 sm:pr-5 shrink-0" aria-hidden="true">
              {topRow.map((item, idx) => (
                <div key={`row1-b-${item.id}-${idx}`} className="flex shrink-0">
                  <TestimonialCard item={item} isDuplicate />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Row 2 — Horizontally Staggered Brick Offset, Glides Right */}
        <div
          className={`testimonial-row-group py-1.5 ${
            isPaused ? 'overflow-x-auto no-scrollbar' : 'overflow-hidden'
          }`}
        >
          <div
            className={`flex w-max -ml-20 sm:-ml-28 lg:-ml-36 testimonial-marquee-right ${
              isPaused ? 'testimonial-marquee-paused' : ''
            }`}
          >
            <div className="flex items-stretch gap-4 sm:gap-5 pr-4 sm:pr-5 shrink-0">
              {bottomRow.map((item, idx) => (
                <div key={`row2-a-${item.id}-${idx}`} className="flex shrink-0">
                  <TestimonialCard item={item} />
                </div>
              ))}
            </div>
            <div className="flex items-stretch gap-4 sm:gap-5 pr-4 sm:pr-5 shrink-0" aria-hidden="true">
              {bottomRow.map((item, idx) => (
                <div key={`row2-b-${item.id}-${idx}`} className="flex shrink-0">
                  <TestimonialCard item={item} isDuplicate />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
