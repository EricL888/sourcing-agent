import { getPermalink } from './utils/permalinks';

const home = (id: string) => getPermalink('/') + '#' + id;

export const headerData = {
  links: [
    { text: 'Who We Help', href: home('who') },
    { text: 'How It Works', href: home('process') },
    { text: 'Services', href: home('services') },
    { text: 'Pricing', href: getPermalink('/pricing') },
    { text: 'About', href: getPermalink('/about') },
  ],
  actions: [{ text: 'Get a Quote', href: home('inquiry') }],
};

export const footerData = {
  links: [
    {
      title: 'Company',
      links: [
        { text: 'Why Us', href: home('why') },
        { text: 'Services', href: home('services') },
        { text: 'Contact', href: getPermalink('/contact') },
      ],
    },
  ],
  secondaryLinks: [{ text: 'Privacy Policy', href: getPermalink('/privacy') }],
  socialLinks: [],
  footNote: 'DHD Sourcing. All rights reserved.',
};
