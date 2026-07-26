// Centrale plek voor alle site-brede gegevens: naam, email, links, teksten die
// op meerdere plekken terugkomen. Pas hier aan in plaats van in losse componenten.

export const siteConfig = {
  companyName: 'XANDR',
  tagline: 'Websites, software & solutions',

  contact: {
    email: 'infoo.xandr@gmail.com',
    phone: '', // optioneel, laat leeg als je geen telefoonnummer wil tonen
  },

  social: {
    github: 'https://github.com/JOUW_USERNAME',
    linkedin: '', // laat leeg om te verbergen
  },

  seo: {
    defaultDescription:
      'Xandr bouwt websites, software en digitale oplossingen op maat voor kleine bedrijven en zelfstandigen.',
  },

  nav: [
    { label: 'Diensten', href: '#diensten' },
    { label: 'Over mij', href: '#over-mij' },
    { label: 'Portfolio', href: '#portfolio' },
    { label: 'Contact', href: '#contact' },
  ],
} as const;

export type SiteConfig = typeof siteConfig;