/**
 * FOLO Academy - SEO Utility Module
 * Manages dynamic document title, meta descriptions, canonical URLs, and schema.org structured data
 */

import { Formation } from '../data/formations';

export interface SEOConfig {
  title: string;
  description: string;
  canonicalPath?: string;
  courseData?: Formation;
}

const BASE_URL = 'https://foloacademy.vercel.app';

export function updatePageSEO(config: SEOConfig) {
  if (typeof document === 'undefined') return;

  // 1. Title
  document.title = config.title;

  // 2. Meta description
  let metaDesc = document.querySelector('meta[name="description"]');
  if (!metaDesc) {
    metaDesc = document.createElement('meta');
    metaDesc.setAttribute('name', 'description');
    document.head.appendChild(metaDesc);
  }
  metaDesc.setAttribute('content', config.description);

  // 3. Open Graph Tags
  const setMeta = (property: string, content: string) => {
    let el = document.querySelector(`meta[property="${property}"]`);
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute('property', property);
      document.head.appendChild(el);
    }
    el.setAttribute('content', content);
  };

  setMeta('og:title', config.title);
  setMeta('og:description', config.description);
  if (config.canonicalPath) {
    setMeta('og:url', `${BASE_URL}${config.canonicalPath}`);
  }

  // 4. Canonical Link
  if (config.canonicalPath) {
    let linkCanonical = document.querySelector('link[rel="canonical"]');
    if (!linkCanonical) {
      linkCanonical = document.createElement('link');
      linkCanonical.setAttribute('rel', 'canonical');
      document.head.appendChild(linkCanonical);
    }
    linkCanonical.setAttribute('href', `${BASE_URL}${config.canonicalPath}`);
  }

  // 5. Schema.org Structured Data
  let scriptJsonLd = document.getElementById('folo-jsonld');
  if (!scriptJsonLd) {
    scriptJsonLd = document.createElement('script');
    scriptJsonLd.id = 'folo-jsonld';
    scriptJsonLd.setAttribute('type', 'application/ld+json');
    document.head.appendChild(scriptJsonLd);
  }

  if (config.courseData) {
    const course = config.courseData;
    const structuredData = {
      '@context': 'https://schema.org',
      '@type': 'Course',
      name: course.title,
      description: course.summary,
      provider: {
        '@type': 'EducationalOrganization',
        name: 'FOLO Academy',
        url: BASE_URL,
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Bobo-Dioulasso',
          addressCountry: 'BF',
        },
      },
      offers: {
        '@type': 'Offer',
        category: 'Paid',
        price: course.price,
        priceCurrency: 'XOF',
        availability: course.isPublished
          ? 'https://schema.org/InStock'
          : 'https://schema.org/PreOrder',
      },
      timeRequired: `PT${course.hours}H`,
      courseMode: course.format === 'presentiel' ? 'onsite' : 'online',
    };
    scriptJsonLd.textContent = JSON.stringify(structuredData);
  } else {
    // Default Organization Structured Data
    const orgData = {
      '@context': 'https://schema.org',
      '@type': 'EducationalOrganization',
      name: 'FOLO Academy',
      url: BASE_URL,
      logo: `${BASE_URL}/logo.png`,
      description:
        "Académie d'élite en Leadership, Management et Transformation Digitale au Burkina Faso.",
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Bobo-Dioulasso',
        addressCountry: 'BF',
      },
      telephone: '+22604581198',
    };
    scriptJsonLd.textContent = JSON.stringify(orgData);
  }
}
