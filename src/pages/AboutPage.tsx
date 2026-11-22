import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Target,
  Eye,
  Diamond,
  Briefcase,
  Users,
  Trophy,
  Layers,
  CheckCircle2,
  Instagram,
  Sparkles,
  Clock,
  DollarSign,
  RotateCcw,
  Headphones,
  MapPin,
  Award,
  Compass,
} from 'lucide-react';
import { studioInfo } from '../data/pixelionData';
import { CursorState } from '../types';
import SEOHead from '../components/SEOHead';
import LazyImage from '../components/LazyImage';
import PageHero from '../components/PageHero';
import PreFooterBanner from '../components/PreFooterBanner';
import WhatsAppIcon from '../components/WhatsAppIcon';

interface AboutPageProps {
  setCursorState: (state: CursorState) => void;
  onOpenContact: () => void;
}

export default function AboutPage({ setCursorState, onOpenContact }: AboutPageProps) {
  return (
    <div className="pb-12">
      <SEOHead
        title="About Us | Pixelion Design Co."
        description="Learn about Pixelion Design Co., founded by Rana Dhruvrajsinh in Bharuch, Gujarat. Our story, mission, vision, values, and creative team."
        canonicalPath="/about"
      />

      {/* 1. CINEMATIC HERO SECTION */}
      <PageHero
        gradientTheme="midnight-steel"
        eyebrow="ABOUT US"
        title="We Design More Than Just Graphics,"
        highlightWord="We Design Trust."
        description="We are a creative design agency dedicated to helping businesses stand out, connect with their audience and achieve real results through powerful design."
        primaryCTA={{
          label: "Let's Work Together",
          href: '/contact',
        }}
        secondaryCTA={{
          label: 'Meet Our Founder',
          href: '/founder',
        }}
        supportingLogosTitle="PIXELION STUDIO METRICS"
        supportingLogos={[
          { name: '3+ YEARS', subtitle: 'EXPERIENCE', symbol: '★' },
          { name: '250+ PROJECTS', subtitle: 'COMPLETED', symbol: '✦' },
          { name: '120+ CLIENTS', subtitle: 'GLOBAL REACH', symbol: '●' },
          { name: '98% RETENTION', subtitle: 'SATISFACTION', symbol: '◆' },
        ]}
        onHoverCursor={(text) => setCursorState({ variant: 'hover', text })}
        onLeaveCursor={() => setCursorState({ variant: 'default' })}
      />

      {/* 2. "OUR STORY / The Story Behind PixelionDesignCo" */}
      <section className="py-16 sm:py-20 bg-[#FDFEFE] border-y border-[#E2E6EE]/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Column: Authentic Studio Brand & Stationery Visual Showcase */}
            <div className="lg:col-span-5 space-y-4">
              <div className="relative rounded-2xl overflow-hidden border border-[#E2E6EE] shadow-lg group bg-white">
                <LazyImage
                  src="/assets/aistudio/WhatsApp_Image_2026-10-18_at_8.44.23_PM_1a129a33.jpeg"
                  alt="Pixelion Design Co. Official Letterhead & Stationery Suite"
                  placeholderTone="light"
                  className="w-full aspect-[4/3] object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="grid grid-cols-2 gap-3.5">
                <div className="rounded-xl overflow-hidden border border-[#E2E6EE] bg-[#F4F6FA] p-1.5 shadow-2xs">
                  <LazyImage
                    src="/assets/aistudio/WhatsApp_Image_2026-10-18_at_8.45.02_PM_cf2a78a4.jpeg"
                    alt="Pixelion Design Co. Master Brand Identity Sheet"
                    placeholderTone="light"
                    objectFit="contain"
                    className="w-full aspect-[4/3]"
                  />
                </div>
                <div className="rounded-xl overflow-hidden border border-[#E2E6EE] bg-white shadow-2xs">
                  <LazyImage
                    src="/assets/aistudio/WhatsApp_Image_2026-10-18_at_8.44.26_PM_1503fc47.jpeg"
                    alt="Pixelion Design Co. Business Card Design"
                    placeholderTone="light"
                    className="w-full aspect-[4/3] object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Right Column: Story Copy + 4 Stats Cards */}
            <div className="lg:col-span-7 space-y-6">
              <span className="font-mono text-xs font-bold text-[#E31E24] tracking-widest uppercase block">
                OUR STORY
              </span>
              <h2 className="font-display font-black text-3xl sm:text-4xl text-[#2C3D6C] tracking-tight">
                The Story Behind PixelionDesignCo
              </h2>
              <p className="font-sans-body text-xs sm:text-sm text-[#46516A] leading-relaxed">
                PixelionDesignCo was founded with a simple idea - to deliver creative, modern and result-driven design solutions for businesses of all sizes. From startups to established brands, we help turn ideas into visuals that leave a lasting impact.
              </p>
              <p className="font-sans-body text-xs sm:text-sm text-[#46516A] leading-relaxed">
                Our passion for design, attention to detail and commitment to quality drive everything we do. We don't just design, we create experiences.
              </p>

              {/* 4 Stat Cards in 4 Columns */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 pt-4">
                {[
                  { num: '250+', label: 'Projects Completed', icon: Briefcase },
                  { num: '120+', label: 'Happy Clients', icon: Users },
                  { num: '3+', label: 'Years Experience', icon: Trophy },
                  { num: '20+', label: 'Industries Served', icon: Layers },
                ].map((stat) => {
                  const Icon = stat.icon;
                  return (
                    <div
                      key={stat.label}
                      className="bg-white border border-[#E2E6EE] rounded-xl p-4 text-center shadow-2xs hover:border-[#E31E24] transition-colors"
                    >
                      <div className="w-8 h-8 rounded-lg bg-[#2C3D6C]/5 text-[#2C3D6C] flex items-center justify-center mx-auto mb-2">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="font-display font-black text-xl text-[#2C3D6C]">
                        {stat.num}
                      </div>
                      <div className="font-sans-body text-[10px] text-[#46516A] mt-0.5 font-medium leading-tight">
                        {stat.label}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. "OUR MISSION, VISION & VALUES" (3 Distinct Pillar Cards) */}
      <section className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <span className="font-mono text-xs font-bold text-[#E31E24] tracking-widest uppercase block mb-2">
            OUR MISSION, VISION & VALUES
          </span>
          <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-[#2C3D6C] tracking-tight">
            Guiding Principles
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {/* Mission */}
          <div className="bg-white border border-[#E2E6EE] rounded-2xl p-7 hover:border-[#E31E24] transition-colors shadow-2xs text-center flex flex-col justify-between">
            <div>
              <div className="w-14 h-14 rounded-full bg-[#E31E24]/10 text-[#E31E24] flex items-center justify-center mx-auto mb-5">
                <Target className="w-7 h-7" />
              </div>
              <h3 className="font-display font-extrabold text-xl text-[#2C3D6C] mb-3">
                Our Mission
              </h3>
              <div className="w-8 h-[2px] bg-[#E31E24] mx-auto mb-4" />
              <p className="font-sans-body text-xs sm:text-sm text-[#46516A] leading-relaxed">
                To deliver innovative and impactful design solutions that help brands grow, communicate and succeed in a competitive world.
              </p>
            </div>
          </div>

          {/* Vision */}
          <div className="bg-white border border-[#E2E6EE] rounded-2xl p-7 hover:border-[#E31E24] transition-colors shadow-2xs text-center flex flex-col justify-between">
            <div>
              <div className="w-14 h-14 rounded-full bg-[#2C3D6C]/10 text-[#2C3D6C] flex items-center justify-center mx-auto mb-5">
                <Eye className="w-7 h-7" />
              </div>
              <h3 className="font-display font-extrabold text-xl text-[#2C3D6C] mb-3">
                Our Vision
              </h3>
              <div className="w-8 h-[2px] bg-[#2C3D6C] mx-auto mb-4" />
              <p className="font-sans-body text-xs sm:text-sm text-[#46516A] leading-relaxed">
                To become a globally trusted creative design agency known for quality, creativity and client satisfaction.
              </p>
            </div>
          </div>

          {/* Values */}
          <div className="bg-white border border-[#E2E6EE] rounded-2xl p-7 hover:border-[#E31E24] transition-colors shadow-2xs text-left flex flex-col justify-between">
            <div>
              <div className="w-14 h-14 rounded-full bg-[#E31E24]/10 text-[#E31E24] flex items-center justify-center mx-auto mb-5">
                <Diamond className="w-7 h-7" />
              </div>
              <h3 className="font-display font-extrabold text-xl text-[#2C3D6C] mb-3 text-center">
                Our Values
              </h3>
              <div className="w-8 h-[2px] bg-[#E31E24] mx-auto mb-4" />
              <div className="space-y-2.5 font-sans-body text-xs text-[#46516A]">
                {[
                  'Creativity in every idea',
                  'Commitment to quality',
                  'Honesty and transparency',
                  'Client success is our priority',
                  'Continuous learning and growth',
                ].map((val) => (
                  <div key={val} className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#E31E24] shrink-0" />
                    <span className="font-medium text-[#2C3D6C]">{val}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. "MEET THE FOUNDER" — Expanded Editorial Studio Profile */}
      <section className="py-16 sm:py-24 bg-[#FDFEFE] border-y border-[#E2E6EE]/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="max-w-[1200px] mx-auto">
            <span className="font-mono text-xs font-bold text-[#E31E24] tracking-widest uppercase block mb-5 text-center md:text-left">
              MEET THE FOUNDER
            </span>

            <div className="bg-white border border-[#E2E6EE] rounded-3xl shadow-sm overflow-hidden">
              <div className="p-6 sm:p-9 lg:p-12 grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center">
                {/* Left Column — Founder Portrait */}
                <div className="md:col-span-5 lg:col-span-4 flex justify-center">
                  <div className="w-full max-w-[300px] md:max-w-none aspect-[4/5] rounded-2xl overflow-hidden border border-[#E2E6EE] shadow-md bg-[#F3F5F9]">
                    <img
                      src="/assets/dhruvrajsinh-rana.jpg"
                      alt="Rana Dhruvrajsinh — Founder of Pixelion Design Co."
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                </div>

                {/* Right Column — Founder Information */}
                <div className="md:col-span-7 lg:col-span-8 space-y-5 text-center md:text-left">
                  <div>
                    <h3 className="font-display font-black text-2xl sm:text-3xl lg:text-4xl text-[#2C3D6C] tracking-tight">
                      Rana Dhruvrajsinh
                    </h3>
                    <p className="font-mono text-xs sm:text-sm font-bold text-[#E31E24] uppercase tracking-wider mt-1.5">
                      Founder &amp; Creative Designer
                    </p>
                  </div>

                  <p className="font-sans-body text-sm sm:text-base text-[#46516A] leading-relaxed max-w-2xl mx-auto md:mx-0">
                    A passionate designer with a vision to help brands tell their story through design. With years of experience and a keen eye for detail, he leads PixelionDesignCo with creativity, dedication and purpose.
                  </p>

                  {/* Creative Expertise — Verified Capabilities Only */}
                  <div className="pt-1">
                    <span className="font-mono text-[10px] font-bold text-[#46516A]/80 uppercase tracking-widest block mb-2.5">
                      CREATIVE EXPERTISE
                    </span>
                    <div className="flex flex-wrap items-center justify-center md:justify-start gap-2">
                      {[
                        'Brand Identity Systems',
                        'UI/UX Design',
                        'Packaging & Print',
                        'Digital Invitations',
                        'Social Media Creatives',
                        'Corporate Stationery',
                      ].map((skill) => (
                        <span
                          key={skill}
                          className="px-3 py-1.5 rounded-lg bg-[#F7F9FC] border border-[#E2E6EE] font-sans-body text-xs font-semibold text-[#2C3D6C]"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Social Links & Full Bio Navigation */}
                  <div className="pt-4 border-t border-[#E2E6EE] flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="flex items-center gap-2.5 text-[#2C3D6C]">
                      <a
                        href={studioInfo.linkedin}
                        target="_blank"
                        rel="noreferrer"
                        className="w-9 h-9 rounded-full bg-[#2C3D6C]/5 hover:bg-[#E31E24] hover:text-white flex items-center justify-center transition-colors text-xs font-bold"
                        title="LinkedIn"
                      >
                        in
                      </a>
                      <a
                        href={studioInfo.behance}
                        target="_blank"
                        rel="noreferrer"
                        className="w-9 h-9 rounded-full bg-[#2C3D6C]/5 hover:bg-[#E31E24] hover:text-white flex items-center justify-center transition-colors text-xs font-bold"
                        title="Behance"
                      >
                        Bē
                      </a>
                      <a
                        href={studioInfo.instagram}
                        target="_blank"
                        rel="noreferrer"
                        className="w-9 h-9 rounded-full bg-[#2C3D6C]/5 hover:bg-[#E31E24] hover:text-white flex items-center justify-center transition-colors text-xs"
                        title="Instagram"
                      >
                        <Instagram className="w-4 h-4" />
                      </a>
                      <a
                        href={studioInfo.whatsapp}
                        target="_blank"
                        rel="noreferrer"
                        className="w-9 h-9 rounded-full bg-[#2C3D6C]/5 hover:bg-[#E31E24] hover:text-white flex items-center justify-center transition-colors"
                        title="WhatsApp"
                        aria-label="WhatsApp"
                      >
                        <WhatsAppIcon className="w-4 h-4" />
                      </a>
                    </div>

                    <Link
                      to="/founder"
                      className="inline-flex items-center gap-2 font-sans-body text-xs sm:text-sm font-bold text-[#2C3D6C] hover:text-[#E31E24] transition-colors group"
                    >
                      <span>View Full Bio &amp; Credentials</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              </div>

              {/* Subtle Bottom Studio & Credential Information Strip */}
              <div className="border-t border-[#E2E6EE] bg-[#F7F9FC]/70 px-6 sm:px-9 lg:px-12 py-4 grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-6 text-center sm:text-left">
                <div className="flex items-center justify-center sm:justify-start gap-2.5 text-xs">
                  <MapPin className="w-4 h-4 text-[#E31E24] shrink-0" />
                  <span className="text-[#46516A]">
                    Studio Base: <strong className="text-[#2C3D6C]">{studioInfo.location}</strong>
                  </span>
                </div>
                <div className="flex items-center justify-center sm:justify-start gap-2.5 text-xs">
                  <Award className="w-4 h-4 text-[#E31E24] shrink-0" />
                  <span className="text-[#46516A]">
                    Certified: <strong className="text-[#2C3D6C]">CED Gujarat &amp; UI/UX Design</strong>
                  </span>
                </div>
                <div className="flex items-center justify-center sm:justify-start gap-2.5 text-xs">
                  <Compass className="w-4 h-4 text-[#E31E24] shrink-0" />
                  <span className="text-[#46516A]">
                    Studio: <strong className="text-[#2C3D6C]">{studioInfo.brandName}</strong>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. "WHY CHOOSE US?" (5 Inline Feature Cards) */}
      <section className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <span className="font-mono text-xs font-bold text-[#2C3D6C] tracking-widest uppercase block mb-2">
            WHY CHOOSE US?
          </span>
          <h2 className="font-display font-black text-2xl sm:text-3xl text-[#2C3D6C] tracking-tight">
            Our Studio Commitments
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-6">
          {[
            {
              title: 'Creative & Unique Ideas',
              desc: 'We bring fresh and innovative ideas to every project.',
              icon: Sparkles,
            },
            {
              title: 'On-Time Delivery',
              desc: 'We value your time and deliver on schedule.',
              icon: Clock,
            },
            {
              title: 'Affordable Pricing',
              desc: 'Quality design solutions that fit your budget.',
              icon: DollarSign,
            },
            {
              title: 'Unlimited Revisions',
              desc: 'Your satisfaction is our top priority.',
              icon: RotateCcw,
            },
            {
              title: 'Dedicated Support',
              desc: 'We are here to support you at every step.',
              icon: Headphones,
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="bg-white border border-[#E2E6EE] rounded-2xl p-5 sm:p-6 text-center hover:border-[#E31E24] transition-colors shadow-2xs group"
              >
                <div className="w-12 h-12 rounded-xl bg-[#E31E24]/10 text-[#E31E24] flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-display font-bold text-sm text-[#2C3D6C] mb-2">
                  {item.title}
                </h3>
                <p className="font-sans-body text-xs text-[#46516A] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 6. PRE-FOOTER BANNER */}
      <PreFooterBanner
        title="Have a"
        highlightWord="Project"
        titleEnd="in Mind?"
        subtitle="Let's work together and create something amazing."
        buttonText="Get a Free Quote"
        buttonLink="/get-a-quote"
      />
    </div>
  );
}
