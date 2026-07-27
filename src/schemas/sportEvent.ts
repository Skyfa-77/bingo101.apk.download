// src/schemas/sportEvent.ts

import { SITE_URL } from './base';
import brand from '../config/brand.js';

export const sportEventSchema = () => ({
  '@type': 'SportEvent',
  '@id': `${SITE_URL}/#sportevent`,
  name: 'Cricket Betting',
  description: `Bet on IPL, Test matches, and international cricket with ${brand.brand.name}.`,
  location: {
    '@type': 'Place',
    address: {
      '@type': 'PostalAddress',
      addressCountry: brand.brand.country,
    },
  },
});