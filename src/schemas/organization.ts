// src/schemas/organization.ts

import { SITE_URL, SITE_NAME, SITE_DESCRIPTION, SITE_LOGO } from './base';

export const organizationSchema = () => ({
  '@type': 'Organization',
  '@id': `${SITE_URL}/#organization`,
  name: SITE_NAME,
  url: SITE_URL,
  description: SITE_DESCRIPTION,
  logo: `${SITE_URL}${SITE_LOGO}`,   // ← ТЕПЕРЬ ДИНАМИЧЕСКИ
});