// src/schemas/localBusiness.ts

import { SITE_URL } from './base';
import brand from '../config/brand.js';

export const localBusinessSchema = () => ({
  '@type': 'LocalBusiness',
  '@id': `${SITE_URL}/#localbusiness`,
  name: brand.brand.name,
  description: brand.seo.description,
  address: {
    '@type': 'PostalAddress',
    addressCountry: brand.brand.country ,   // ← ДИНАМИКА
  },
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: brand.appInfo.rating ,    // ← ДИНАМИКА
    reviewCount: brand.appInfo.votes ,     // ← ДИНАМИКА (БЕЗ replace)
  },
});