// src/config/site.config.ts

export const SITE = {
  url: 'https://bingo101-777.com',
  name: 'bingo101-777.com',
  shortName: 'Bingo101',
  description: 'Gambling information portal',
  themeColor: '#44b357',
  backgroundColor: '#ffffff',
  display: 'standalone',
  image: '/images/main.webp',        // ← ДОБАВЬ
  imageAlt: 'Bingo 101 APK Download', // ← ДОБАВЬ (опционально)
  logo: '/images/logo.webp',        // ← ДОБАВИЛИ
  logoType: 'image/webp',           // ← ДОБАВИЛИ (или image/png)
};

export const PAGES = [
  { slug: '', priority: 1.0, changefreq: 'daily' },
  { slug: 'privacy-policy', priority: 0.5, changefreq: 'monthly' },
  { slug: 'terms', priority: 0.5, changefreq: 'monthly' },
  { slug: 'responsible-gambling', priority: 0.5, changefreq: 'monthly' },
];

export const PWA = {
  icons: [
    { src: '/icons/icon-512.webp', sizes: '512x512', type: 'image/webp', purpose: 'any' },
    { src: '/icons/icon-192.webp', sizes: '192x192', type: 'image/webp', purpose: 'any' },
  ],
  cache: {
    urls: [
      '/',
      '/manifest.json',
      '/styles/global.css',
      '/app.js',
      '/images/lg_main.webp',
      '/images/main.webp',
      '/icons/icon-512.webp',
      '/icons/icon-192.webp'
    ],
    version: 'v1',
  },
};