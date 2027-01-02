import type { Project, Testimonial } from '~/types';

export interface CaseStudy extends Project {
  slug: string;
}

export const COMPANY = {
  brand: 'DHD Sourcing',
  foundingDate: '2021',
  email: 'info@dhd-mfg.com',
  whatsapp: '+86 171 5607 6767',
  whatsappTel: '+86-171-5607-6767',
  whatsappBase: 'https://wa.me/8617156076767',
  whatsappHref:
    'https://wa.me/8617156076767?text=Hi%20DHD%20Sourcing%2C%20I%27m%20interested%20in%20sourcing%20products%20from%20China.',
  hours: 'Mon–Sat, 9:00–18:00 China Time (UTC+8)',
} as const;

export const getOrgProvider = (site?: string, name?: string) => ({
  '@type': 'Organization',
  name: name || COMPANY.brand,
  url: site,
  email: COMPANY.email,
  telephone: COMPANY.whatsappTel,
  address: {
    '@type': 'PostalAddress',
    addressCountry: 'CN',
  },
});

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: 'packaging',
    title: 'Amazon Private Label Packaging & Bundling',
    description:
      'Coordinated 3 suppliers for the product and custom rigid retail boxes, applied FNSKU barcodes in China, and shipped DDP to FBA—cutting unit price by 10% and total landed cost by 6%.',
    tags: ['Private Label', 'FBA Prep', 'DDP'],
    result: '10% lower unit · 6% lower landed cost',
    linkText: 'View packaging case',
    image: {
      src: '~/assets/images/site/case-packaging.jpg',
      alt: 'Custom-printed die-cut retail packaging boxes in multiple finishes',
    },
  },
  {
    slug: 'consolidation',
    title: '5-Factory Consolidation into One 40HQ Container',
    description:
      'Stored orders from 5 different factories up to 5 weeks free, unified export documents, and loaded a single 40HQ container.',
    tags: ['Consolidation', 'Warehousing', 'Sea Freight'],
    result: 'Saved $2,800+ in logistics',
    linkText: 'View consolidation case',
    image: {
      src: '~/assets/images/site/case-consolidation.jpg',
      alt: 'Consolidated export cartons staged beside a COSCO shipping container',
    },
  },
  {
    slug: 'qc',
    title: 'AQL 2.5 Sampling Caught 12% Cosmetic Defects',
    description:
      'AQL 2.5 sampling flagged scratches on 12% of sampled units; the factory sorted and replaced defective units before passing re-inspection.',
    tags: ['Quality Control', 'AQL 2.5'],
    result: 'Passed re-inspection before loading',
    linkText: 'View QC case',
    image: {
      src: '~/assets/images/site/case-inspection.jpg',
      alt: 'Unpacked upholstered furniture frame and hardware undergoing pre-shipment inspection',
    },
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    rating: 5,
    testimonial:
      'Marc is a straight-talking, quality-focused partner. DHD Sourcing gives us honest guidance we can count on—easily recommended.',
    name: 'Michael Anderson',
    job: 'Wholesale Business Owner',
  },
  {
    rating: 5,
    testimonial:
      "Over a year in with DHD Sourcing, three orders closed this year alone. Christina keeps things smooth and dependable, and we're building on it.",
    name: 'Daniel Carter',
    job: 'E-commerce Entrepreneur',
  },
  {
    rating: 5,
    testimonial:
      'When our original factory fell behind, DHD Sourcing lined up a backup fast. Tight QC and follow-through saved both budget and schedule.',
    name: 'Ryan Mitchell',
    job: 'Founder of an Online Retail Brand',
  },
  {
    rating: 5,
    testimonial:
      "Multi-year partnership, sharp pricing, and end-to-end execution. Sarah's communication is top-notch, and handling packing to freight frees up my time.",
    name: 'Emily Richardson',
    job: 'Boutique Store Owner',
  },
];
