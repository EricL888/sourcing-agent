import { getBlogPermalink, getPermalink } from './utils/permalinks';

export const headerData = {
  links: [
    {
      text: 'Services',
      links: [
        { text: 'All Services', href: getPermalink('/services') },
        { text: '1688 Sourcing Agent', href: getPermalink('/1688-agent') },
        { text: 'Sourcing & Purchasing', href: getPermalink('/services/sourcing-purchasing') },
        { text: 'Quality Control & Inspection', href: getPermalink('/services/quality-control') },
        { text: 'Private Label & Packaging', href: getPermalink('/services/private-label') },
        { text: 'Product Development', href: getPermalink('/services/product-development') },
        { text: 'Shipping & Consolidation', href: getPermalink('/services/shipping-consolidation') },
        { text: 'Amazon FBA Prep', href: getPermalink('/services/amazon-fba') },
        { text: 'Dropshipping', href: getPermalink('/services/dropshipping') },
        { text: 'Photography & Design', href: getPermalink('/services/photography-design') },
      ],
    },
    { text: 'Products', href: getPermalink('/products') },
    { text: 'Pricing', href: getPermalink('/pricing') },
    {
      text: 'Resources',
      links: [
        { text: 'Case Studies', href: getPermalink('/case-studies') },
        { text: 'Payment Information', href: getPermalink('/payment') },
        { text: 'Sourcing Blog', href: getBlogPermalink() },
      ],
    },
    { text: 'About', href: getPermalink('/about') },
  ],
  actions: [{ variant: 'primary' as const, text: 'Get a Quote', href: getPermalink('/contact') }],
};

export const footerData = {
  links: [
    {
      title: 'Services',
      links: [
        { text: 'Sourcing & Purchasing', href: getPermalink('/services/sourcing-purchasing') },
        { text: '1688 Sourcing Agent', href: getPermalink('/1688-agent') },
        { text: 'Quality Control', href: getPermalink('/services/quality-control') },
        { text: 'Private Label', href: getPermalink('/services/private-label') },
        { text: 'Product Development', href: getPermalink('/services/product-development') },
        { text: 'Shipping & Consolidation', href: getPermalink('/services/shipping-consolidation') },
      ],
    },
    {
      title: 'Solutions',
      links: [
        { text: 'Amazon FBA Prep', href: getPermalink('/services/amazon-fba') },
        { text: 'Dropshipping', href: getPermalink('/services/dropshipping') },
        { text: 'Photography & Design', href: getPermalink('/services/photography-design') },
        { text: 'Product Categories', href: getPermalink('/products') },
        { text: 'Case Studies', href: getPermalink('/case-studies') },
      ],
    },
    {
      title: 'Company',
      links: [
        { text: 'About Us', href: getPermalink('/about') },
        { text: 'Pricing', href: getPermalink('/pricing') },
        { text: 'Payment Info', href: getPermalink('/payment') },
        { text: 'Sourcing Blog', href: getBlogPermalink() },
        { text: 'Contact Us', href: getPermalink('/contact') },
      ],
    },
  ],
  secondaryLinks: [
    { text: 'Privacy Policy', href: getPermalink('/privacy') },
    { text: 'Terms', href: getPermalink('/terms') },
  ],
  socialLinks: [
    {
      ariaLabel: 'WhatsApp',
      icon: 'tabler:brand-whatsapp',
      href: 'https://wa.me/8617156076767?text=Hi%20DHD%20Sourcing%2C%20I%27m%20interested%20in%20sourcing%20products%20from%20China.',
    },
    { ariaLabel: 'Email', icon: 'tabler:mail', href: 'mailto:eric@dhd-mfg.com' },
  ],
  footNote: `© ${new Date().getFullYear()} DHD Sourcing · Local Offices Across China. All rights reserved.`,
};
