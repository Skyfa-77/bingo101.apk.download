// src/schemas/article.ts

import { SITE_URL, SITE_NAME } from './base';
import brand from '../config/brand.js';

export const articleSchema = () => ({
  '@type': 'Article',
  '@id': `${SITE_URL}/#article`,
  headline: brand.seo.title,
  description: brand.seo.description,
  image: `${SITE_URL}${brand.brand.logo}`,
  author: {
    '@type': 'Organization',
    name: SITE_NAME,
  },
  publisher: { '@id': `${SITE_URL}/#organization` },
  datePublished: new Date().toISOString().split('T')[0],
  dateModified: new Date().toISOString().split('T')[0],
});