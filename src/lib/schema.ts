/**
 * Pembuat structured data (JSON-LD) untuk Google.
 * Semua data diambil dari src/data, jadi cukup ubah data di sana.
 */
import { site } from '@/data/site';

const abs = (path: string) => new URL(path, site.url).href;

export const organizationSchema = () => ({
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': abs('/#organization'),
  name: site.name,
  legalName: site.legalName,
  taxID: site.legal.npwpRaw,
  identifier: { '@type': 'PropertyValue', propertyID: 'AHU', value: site.legal.ahu },
  url: site.url,
  logo: abs('/logo.png'),
  image: abs(site.ogImage),
  description: site.description,
  telephone: site.phoneE164,
  email: site.emails[0],
  foundingDate: String(site.foundingYear),
  priceRange: 'Rp500.000 - Rp5.000.000+',
  address: {
    '@type': 'PostalAddress',
    streetAddress: `${site.address.street}, ${site.address.district}`,
    addressLocality: site.address.city,
    addressRegion: site.address.region,
    postalCode: site.address.postalCode,
    addressCountry: site.address.country,
  },
  ...(site.geo
    ? { geo: { '@type': 'GeoCoordinates', latitude: site.geo.lat, longitude: site.geo.lng } }
    : {}),
  areaServed: [
    { '@type': 'AdministrativeArea', name: 'Kabupaten Sragen' },
    { '@type': 'Country', name: 'Indonesia' },
  ],
  sameAs: [...site.socials.map((x) => x.url), ...site.sameAs],
  hasMap: site.mapsUrl,
});

export const websiteSchema = () => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': abs('/#website'),
  name: site.name,
  url: site.url,
  inLanguage: 'id-ID',
  publisher: { '@id': abs('/#organization') },
});

export const breadcrumbSchema = (items: { name: string; href: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: item.name,
    item: abs(item.href),
  })),
});

export const faqSchema = (faqs: { q: string; a: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
});

export const serviceSchema = (s: {
  name: string;
  description: string;
  path: string;
  priceFrom: number | null;
  areaServed?: string;
}) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: s.name,
  description: s.description,
  url: abs(s.path),
  serviceType: s.name,
  provider: { '@id': abs('/#organization') },
  areaServed: s.areaServed ?? 'Indonesia',
  ...(s.priceFrom
    ? {
        offers: {
          '@type': 'Offer',
          priceCurrency: 'IDR',
          price: s.priceFrom,
          priceSpecification: {
            '@type': 'PriceSpecification',
            priceCurrency: 'IDR',
            minPrice: s.priceFrom,
          },
        },
      }
    : {}),
});

export const articleSchema = (a: {
  title: string;
  description: string;
  path: string;
  published: Date;
  updated?: Date;
  image?: string;
}) => ({
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  headline: a.title,
  description: a.description,
  url: abs(a.path),
  datePublished: a.published.toISOString(),
  // Tanggal diperbarui tidak boleh lebih awal dari tanggal terbit
  dateModified: (a.updated && a.updated > a.published ? a.updated : a.published).toISOString(),
  image: abs(a.image ?? site.ogImage),
  mainEntityOfPage: abs(a.path),
  inLanguage: 'id-ID',
  author: { '@id': abs('/#organization') },
  publisher: { '@id': abs('/#organization') },
});
