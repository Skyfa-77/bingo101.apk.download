// src/schemas/event.ts

import { SITE_URL } from './base';
import brand from '../config/brand.js';

export const eventSchema = () => ({
  '@type': 'Event',
  '@id': `${SITE_URL}/#event`,
  name: `${brand.brand.name} Promotions`,
  description: brand.seo.description,
  image: `${SITE_URL}${brand.brand.logo}`,
  startDate: new Date().toISOString().split('T')[0],
  location: {
    '@type': 'Place',
    address: {
      '@type': 'PostalAddress',
      addressCountry: brand.brand.country,
    },
  },
});