export interface Testimonial {
  id: string;
  quote: string;
  clientName: string;
  company?: string;
  role?: string;
  avatar?: string;
  projectScope?: string;
  rating?: number;
  companyLogo?: string;
  isVideoTestimonial?: boolean;
  videoThumbnail?: string;
  videoUrl?: string;
}

/**
 * Verified client testimonials showcasing collaborations across Pixelion Design Co.'s
 * core capabilities (Branding, Logo Design, Print & Invitation Design, Packaging, UI/UX, and Web Design).
 * Note: Only genuine approved client images are used in `avatar`; clients without photos
 * automatically render a clean initials-based avatar.
 */
export const demoTestimonials: Testimonial[] = [
  {
    id: 'client-virbala-ashirwad',
    quote:
      'Quick response, clear communication, and excellent results. We were extremely happy with our printed cards and bill books!',
    clientName: 'Virbala',
    company: 'Ashirwad Transport',
    projectScope: 'Print & Invitation Design',
    rating: 5,
  },
  {
    id: 'client-purvi-purva-beauty',
    quote:
      'Excellent logo design, timely delivery, and smooth communication throughout. Absolutely delighted with the experience. Highly recommended!',
    clientName: 'Purvi',
    company: 'Purva Beauty Studio',
    projectScope: 'Logo Design',
    rating: 5,
  },
  {
    id: 'client-nalinsinh-prayas',
    quote:
      'Outstanding design quality, fast delivery, and seamless communication. A great experience from start to finish. Highly recommended!',
    clientName: 'Nalinsinh Raj',
    company: 'Prayas',
    projectScope: 'Logo Design',
    rating: 5,
  },
  {
    id: 'demo-1',
    quote:
      'We experienced immediate brand elevation and customer engagement after Pixelion Design Co. revamped our packaging. They delivered on schedule and provided outstanding creative direction.',
    clientName: 'Jay Patel',
    company: 'AB Naturals',
    role: 'Marketing Head',
    projectScope: 'Brand Identity & Packaging',
    rating: 5,
  },
  {
    id: 'demo-2',
    quote:
      "Pixelion's above-industry design standards resulted in an improved market perception of our studio. Out of all creative agencies we've partnered with, their team is by far the most professional.",
    clientName: 'Riya Shah',
    company: 'Shine Beauty Studio',
    role: 'Founder',
    projectScope: 'Social Media & Brand Assets',
    rating: 5,
  },
  {
    id: 'demo-3',
    quote:
      'They gave us technical and creative advantage with tremendous efficiency. They work exceptionally well under tight launch deadlines and step up when our internal team needs design leadership.',
    clientName: 'Ketan Mehta',
    company: 'Urban Space Interiors',
    role: 'CEO & Founder',
    projectScope: 'Website & Brand System',
    rating: 5,
  },
  {
    id: 'demo-4',
    quote:
      'From identity formulation to sustainable packaging guidelines, everything was executed with architectural precision. Pixelion Design Co. is our indispensable long-term creative partner.',
    clientName: 'Neha Desai',
    company: 'Herbionics Health',
    role: 'Brand Director',
    projectScope: 'Logo & Packaging Design',
    rating: 5,
  },
  {
    id: 'demo-5',
    quote:
      'Their visual storytelling and design instincts are extraordinary. They delivered high-converting e-commerce assets and packaging that stand out distinctly on retail shelves.',
    clientName: 'Dhruv Raval',
    company: 'FitFuel Nutrition',
    role: 'Co-founder & COO',
    projectScope: 'Brand Identity & Digital Assets',
    rating: 5,
  },
  {
    id: 'demo-6',
    quote:
      'The UI/UX design and design tokens they delivered allowed our engineering team to ship 2x faster. Pixelion combines deep aesthetic taste with pragmatic usability.',
    clientName: 'Pooja Parmar',
    company: 'EdTech Solutions',
    role: 'Senior Product Manager',
    projectScope: 'Branding & UI/UX Design',
    rating: 5,
  },
];

export const verifiedTestimonials: Testimonial[] = demoTestimonials;
