export interface VideoPackage {
  id: string;
  code: string;
  videoCount: 5 | 10 | 15 | 20;
  label: string;
  priceNumeric: number;
  priceFormatted: string;
  tierTitle: string;
  summary: string;
  deliverables: string[];
  featured?: boolean;
  iconKey: 'clapperboard' | 'film' | 'sparkles' | 'video';
}

export interface CreativeService {
  index: string;
  title: string;
  subtitle: string;
  description: string;
  iconName: 'sparkles' | 'film' | 'smartphone' | 'megaphone' | 'scissors' | 'layers';
}

export const WHATSAPP_DISPLAY_NUMBER = '+92 301 5091216';
export const WHATSAPP_BASE_URL = 'https://wa.me/923015091216';

export const INSTAGRAM_HANDLE = '@visioncraft269';
export const INSTAGRAM_URL = 'https://www.instagram.com/visioncraft269/';

export const BRAND_ASSETS = {
  emblemCircle: '/assets/aistudio/file_00000000709881f58c9be323a3e2737e_47488957.png',
  fullLockup: '/assets/aistudio/file_000000004ce881f5b2b1a2f5770a551d_44d2bf96.png',
} as const;

export const VIDEO_PACKAGES: VideoPackage[] = [
  {
    id: 'pkg-01',
    code: 'PACKAGE 01',
    videoCount: 5,
    label: '5 VIDEOS',
    priceNumeric: 4500,
    priceFormatted: 'Rs. 4,500',
    tierTitle: 'Starter Campaign',
    summary: 'Focused visual launch suite built for emerging brands and product introductions.',
    deliverables: [
      '5 custom-produced brand videos',
      'Bespoke motion graphics & pacing',
      'Color grading & mastered audio',
      'Ready for web & social channels',
    ],
    iconKey: 'clapperboard',
  },
  {
    id: 'pkg-02',
    code: 'PACKAGE 02',
    videoCount: 10,
    label: '10 VIDEOS',
    priceNumeric: 9000,
    priceFormatted: 'Rs. 9,000',
    tierTitle: 'Growth Suite',
    summary: 'Consistent monthly storytelling designed to establish lasting brand recognition.',
    deliverables: [
      '10 custom-produced brand videos',
      'Cohesive visual brand direction',
      'Professional editing & sound design',
      'Vertical & widescreen formatting',
    ],
    iconKey: 'film',
  },
  {
    id: 'pkg-03',
    code: 'PACKAGE 03',
    videoCount: 15,
    label: '15 VIDEOS',
    priceNumeric: 10500,
    priceFormatted: 'Rs. 10,500',
    tierTitle: 'Executive Studio',
    summary: 'High-impact multi-campaign production tailored for active, fast-growing brands.',
    deliverables: [
      '15 custom-produced brand videos',
      'AI commercial & promo sequences',
      'Typography & brand identity framing',
      'Multi-platform export optimization',
    ],
    featured: true,
    iconKey: 'sparkles',
  },
  {
    id: 'pkg-04',
    code: 'PACKAGE 04',
    videoCount: 20,
    label: '20 VIDEOS',
    priceNumeric: 14000,
    priceFormatted: 'Rs. 14,000',
    tierTitle: 'Flagship Production',
    summary: 'Full-scale visual library engineered for continuous market presence.',
    deliverables: [
      '20 custom-produced brand videos',
      'Comprehensive campaign visual suite',
      'Priority editing & presentation polish',
      'Complete multi-format delivery',
    ],
    iconKey: 'video',
  },
];

export const CREATIVE_SERVICES: CreativeService[] = [
  {
    index: '01',
    title: 'AI Video Advertisements',
    subtitle: 'Commercial Visual Synthesis',
    description:
      'Next-generation commercial advertisements engineered to stop the scroll and showcase products with studio-grade polish.',
    iconName: 'sparkles',
  },
  {
    index: '02',
    title: 'Cinematic Promotional Videos',
    subtitle: 'Narrative Brand Storytelling',
    description:
      'Story-driven promotional films crafted with purposeful framing, atmospheric lighting, and dramatic visual pacing.',
    iconName: 'film',
  },
  {
    index: '03',
    title: 'Social Media Reels',
    subtitle: 'Vertical Momentum Formats',
    description:
      'Rhythmic vertical edits built specifically for Instagram Reels, TikTok, and YouTube Shorts with crisp visual hooks.',
    iconName: 'smartphone',
  },
  {
    index: '04',
    title: 'Creative Brand Advertisements',
    subtitle: 'Identity-Led Campaigns',
    description:
      'Tailored campaign spots aligned seamlessly with your brand voice, visual palette, and positioning.',
    iconName: 'megaphone',
  },
  {
    index: '05',
    title: 'Professional Video Editing',
    subtitle: 'Precision Post-Production',
    description:
      'Clean structural cuts, fluid motion transitions, balanced color grading, and crisp audio mastering.',
    iconName: 'scissors',
  },
  {
    index: '06',
    title: 'Premium Business Graphics',
    subtitle: 'Visual Presentation Systems',
    description:
      'High-impact motion titles, brand graphics, and visual presentations designed for executive clarity.',
    iconName: 'layers',
  },
];
