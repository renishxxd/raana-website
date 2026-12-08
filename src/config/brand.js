export const siteUrl = (import.meta.env.VITE_SITE_URL || '').replace(/\/+$/, '');

export const brand = {
  name: 'RAANA',
  identity: 'THE RULER',
  specialty: 'Dhotis · Shirts',
  quote: 'Tradition is pride. Wearing it is identity.',
  company: 'Raana Clothing Company',
};

export const contact = {
  whatsapp: '919095059258',
  phones: ['9095059258', '9626318500'],
  addressLines: [
    'Raana Clothing Company',
    '11, Nehru Nagar',
    'Pallipalayam',
    'Erode – 638006',
    'Tamil Nadu, India',
  ],
  mapsUrl: 'https://maps.google.com/?q=11,+Nehru+Nagar,+Pallipalayam,+Erode+638006,+Tamil+Nadu,+India',
  instagram: 'https://www.instagram.com/',
};

export const whatsappLink = (text) =>
  `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(text)}`;
