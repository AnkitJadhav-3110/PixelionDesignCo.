export interface Certification {
  id: string;
  title: string;
  issuer: string;
  image: string;
  year?: string;
  credentialId?: string;
  description?: string;
}

export const certificationsData: Certification[] = [
  {
    id: 'canva-graphic-design-essentials',
    title: 'Graphic Design Essentials',
    issuer: 'Canva Design School (The Canva Team)',
    image: '/assets/aistudio/Screenshot_2026-12-14-17-12-25-09_e5d3893ac03954c6bb675ef2555b879b_28f2c9bc.jpg',
    year: 'Apr 2026',
    credentialId: '5f51d2',
    description:
      'Certificate of Completion awarded to Rana Dhruvrajsinh for Graphic Design Essentials by Canva Design School.',
  },
  {
    id: 'teachnook-uiux',
    title: 'UI/UX Designing Course Completion',
    issuer: 'Teachnook × Wissenaire IIT Bhubaneswar',
    image: '/assets/aistudio/Screenshot_2026-12-14-17-12-55-84_e5d3893ac03954c6bb675ef2555b879b_34afccc9.jpg',
    year: 'Mar 2023',
    credentialId: 'TNINTC22-2961',
    description:
      'Verified UI/UX Designing training completed with Teachnook in association with Wissenaire IIT Bhubaneswar (Jan–Feb 2023).',
  },
  {
    id: 'red-white-ai-ux-workshop',
    title: 'Workshop: Redefining UX Workflows with AI',
    issuer: 'Red & White Skill Education',
    image: '/assets/aistudio/Screenshot_2026-12-14-17-11-36-15_e5d3893ac03954c6bb675ef2555b879b_e5206f55.jpg',
    year: 'Nov 2025',
    description:
      'Certificate of Participation for human-centered design and AI-driven UX workflow innovation, mentored by Mohit Savaliya & Ankit Dubey.',
  },
  {
    id: 'ced-gujarat',
    title: 'Entrepreneurship Development Program',
    issuer: 'CED Gujarat (Govt. of Gujarat)',
    image: '/assets/certificates/ced-gujarat.svg',
    year: '2022',
    description: 'Design Agency Operations, Client Strategy & Creative Enterprise Leadership.',
  },
  {
    id: 'red-and-white',
    title: 'Graphic & UI Diploma',
    issuer: 'Red & White Skill Education',
    image: '/assets/certificates/red-and-white.svg',
    year: '2020 — 2022',
    description: 'Professional Diploma in Graphic Design Software Suite, Prepress & UI Principles.',
  },
  {
    id: 'blue-prism',
    title: 'Process Logic & Systems Automation',
    issuer: 'SS&C Blue Prism',
    image: '/assets/certificates/blue-prism.svg',
    year: '2022',
    description: 'Process Flow Architecture, Logic Mapping & Systems Interaction.',
  },
];
