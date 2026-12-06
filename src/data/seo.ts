import { companyInfo } from './site';

/** Микроразметка schema.org (JSON-LD). Данные берутся из companyInfo, чтобы не расходиться с контактами на странице. */

export const SITE_URL = 'https://ufaklimat.ru';

export function organizationLd() {
  return {
    '@context': 'https://schema.org',
    '@type': ['LocalBusiness', 'HVACBusiness'],
    '@id': `${SITE_URL}/#organization`,
    name: 'УфаКлимат',
    url: `${SITE_URL}/`,
    logo: new URL(companyInfo.logo, SITE_URL).href,
    image: new URL(companyInfo.logo, SITE_URL).href,
    telephone: companyInfo.phoneHref.replace('tel:', ''),
    email: companyInfo.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'проспект Октября, 66а',
      addressLocality: 'Уфа',
      addressRegion: 'Республика Башкортостан',
      addressCountry: 'RU',
    },
    areaServed: { '@type': 'City', name: 'Уфа' },
    openingHours: 'Mo-Su 00:00-23:59',
    priceRange: 'от 1 000 ₽',
  };
}

export function breadcrumbsLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: new URL(item.path, SITE_URL).href,
    })),
  };
}

/** «от 1 500 ₽» -> 1500; null, если цены нет. */
function parsePrice(text: string) {
  const digits = text.replace(/[^\d]/g, '');
  return digits ? Number(digits) : null;
}

export function serviceLd(opts: { name: string; description: string; path: string; price?: string }) {
  const price = opts.price ? parsePrice(opts.price) : null;
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: opts.name,
    description: opts.description,
    url: new URL(opts.path, SITE_URL).href,
    provider: { '@id': `${SITE_URL}/#organization` },
    areaServed: { '@type': 'City', name: 'Уфа' },
    ...(price && {
      offers: {
        '@type': 'Offer',
        priceCurrency: 'RUB',
        priceSpecification: { '@type': 'PriceSpecification', minPrice: price, priceCurrency: 'RUB' },
      },
    }),
  };
}

export function faqLd(items: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };
}
