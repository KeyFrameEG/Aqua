/** Shape of public/data/content.json (sections are loosely typed so content can grow freely). */
export interface Link { label: string; href?: string; }

export interface SiteContent {
  site: {
    title: string; brand: string; brandSub: string; tagline: string; languages: string[]; available: string[];
    whatsappNumber: string; email: string; mapsLink: string; workingHours: string;
    social: { name: 'facebook' | 'instagram' | 'tiktok'; label: string; url: string }[];
  };
  nav: Link[];
  hero: { autoplayMs: number; slides: any[] };
  booking: { title: string; text: string; levels: string[]; services: string[]; button: string };
  choose: any;
  openWater: any;
  training: any;
  experiences: any;
  gallery: any;
  why: any;
  packages: any;
  reviews: any;
  faq: any;
  cta: any;
  contact: any;
  thankYou: any;
  footer: any;
  ui: Record<string, string>;
}
