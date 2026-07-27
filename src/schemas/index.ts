// src/schemas/index.ts

import { organizationSchema } from './organization';
import { localBusinessSchema } from './localBusiness';
import { casinoSchema } from './casino';
import { articleSchema } from './article';
import { eventSchema } from './event';
import { sportEventSchema } from './sportEvent';

export const mainSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    organizationSchema(),
    localBusinessSchema(),
    casinoSchema(),
    articleSchema(),
    eventSchema(),
    sportEventSchema(),
  ],
};