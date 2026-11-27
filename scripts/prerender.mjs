// Renders the English page into dist/index.html, adds structured data, canonical/hreflang
// (when SITE_URL or clinic.siteUrl is set), a sitemap and robots.txt.
import { readFileSync, writeFileSync, rmSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dist = resolve(root, process.env.OUT_DIR || 'dist');
const ssrDir = process.env.SSR_DIR || 'dist-ssr';
const ssr = await import(pathToFileURL(resolve(root, ssrDir, 'entry-server.js')).href);
const { render, clinic, content } = ssr;

const siteUrl = (process.env.SITE_URL || clinic.siteUrl || '').replace(/\/$/, '');
const abs = (p) => (siteUrl ? `${siteUrl}/${p.replace(/^\.?\//, '')}` : `./${p.replace(/^\.?\//, '')}`);

const en = content.en;
const jsonld = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': ['MedicalClinic', 'MedicalBusiness'],
      '@id': `${siteUrl || ''}#clinic`,
      name: clinic.name.en,
      alternateName: [clinic.name.ar, clinic.registeredArabicName],
      description: en.footer.description,
      ...(siteUrl ? { url: `${siteUrl}/` } : {}),
      image: abs('images/reception-1600.jpg'),
      telephone: clinic.phone.e164,
      address: {
        '@type': 'PostalAddress',
        streetAddress: `${clinic.address.floor.en}, ${clinic.address.street.en}`,
        addressLocality: clinic.address.city.en,
        addressCountry: clinic.address.countryCode,
      },
      geo: { '@type': 'GeoCoordinates', latitude: clinic.address.geo.lat, longitude: clinic.address.geo.lng },
      hasMap: clinic.maps.placeUrl,
      medicalSpecialty: ['Urologic', 'Endocrine'],
      availableService: [
        { '@type': 'MedicalSpecialty', name: 'Urology' },
        { '@type': 'MedicalSpecialty', name: 'Andrology' },
        { '@type': 'MedicalSpecialty', name: 'Endocrinology' },
      ],
      areaServed: [
        { '@type': 'City', name: 'Lusail' },
        { '@type': 'City', name: 'Doha' },
        { '@type': 'Country', name: 'Qatar' },
      ],
      knowsLanguage: ['ar', 'en'],
      employee: { '@id': `${siteUrl || ''}#doctor` },
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: clinic.phone.e164,
        contactType: 'appointments',
        availableLanguage: ['Arabic', 'English'],
      },
    },
    {
      '@type': 'Physician',
      '@id': `${siteUrl || ''}#doctor`,
      name: clinic.doctor.name.en,
      alternateName: clinic.doctor.name.ar,
      medicalSpecialty: ['Urologic', 'Endocrine'],
      image: abs('images/doctor-864.jpg'),
      telephone: clinic.phone.e164,
      address: {
        '@type': 'PostalAddress',
        streetAddress: `${clinic.address.floor.en}, ${clinic.address.street.en}`,
        addressLocality: clinic.address.city.en,
        addressCountry: clinic.address.countryCode,
      },
      worksFor: { '@id': `${siteUrl || ''}#clinic` },
    },
    {
      '@type': 'FAQPage',
      mainEntity: en.faq.items.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ],
};

let headExtra = '';
if (siteUrl) {
  headExtra += `<link rel="canonical" href="${siteUrl}/" />
    <link rel="alternate" hreflang="en" href="${siteUrl}/" />
    <link rel="alternate" hreflang="ar" href="${siteUrl}/?lang=ar" />
    <link rel="alternate" hreflang="x-default" href="${siteUrl}/" />
    <meta property="og:url" content="${siteUrl}/" />
    `;
}
headExtra += `<meta property="og:image" content="${abs('og-image.jpg')}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="The reception of Doctor Yasser Clinics in Lusail, Qatar" />
    <meta name="twitter:image" content="${abs('og-image.jpg')}" />`;

const file = resolve(dist, 'index.html');
let html = readFileSync(file, 'utf8');
html = html
  .replace('<!--app-->', render())
  .replace('<!--head-extra-->', headExtra)
  .replace('<!--jsonld-->', `<script type="application/ld+json">${JSON.stringify(jsonld).replace(/</g, '\\u003c')}</script>`);
writeFileSync(file, html);

writeFileSync(
  resolve(dist, 'robots.txt'),
  `User-agent: *\nAllow: /\n${siteUrl ? `Sitemap: ${siteUrl}/sitemap.xml\n` : ''}`,
);
if (siteUrl) {
  writeFileSync(
    resolve(dist, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
  <url>
    <loc>${siteUrl}/</loc>
    <xhtml:link rel="alternate" hreflang="en" href="${siteUrl}/"/>
    <xhtml:link rel="alternate" hreflang="ar" href="${siteUrl}/?lang=ar"/>
  </url>
</urlset>
`,
  );
}
rmSync(resolve(root, ssrDir), { recursive: true, force: true });
console.log(`Prerendered dist/index.html${siteUrl ? ` for ${siteUrl}` : ' (set SITE_URL to add canonical, hreflang and sitemap)'}`);
