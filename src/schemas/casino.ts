// src/schemas/casino.ts

import { SITE_URL } from './base';
import brand from '../config/brand.js';

export const casinoSchema = () => ({
  '@type': 'Casino',
  '@id': `${SITE_URL}/#casino`,
  name: brand.brand.name,
  url: SITE_URL,
  description: brand.seo.description,
  parentOrganization: { '@id': `${SITE_URL}/#organization` },
});