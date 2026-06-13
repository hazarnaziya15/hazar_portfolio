export default function StructuredData() {
  const personSchema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Hazar Digital',
    jobTitle: 'Independent Digital Marketing Expert',
    description: 'Independent digital marketing strategy, SEO, paid media, content, and analytics support.',
    url: 'https://hazardigital.com',
    email: 'hello@hazardigital.com',
    knowsAbout: [
      'Digital marketing strategy',
      'SEO',
      'Paid media',
      'Content strategy',
      'Marketing analytics',
      'Conversion optimisation',
    ],
  };

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: 'Hazar Digital',
    serviceType: 'Digital Marketing Consulting',
    url: 'https://hazardigital.com',
    email: 'hello@hazardigital.com',
    areaServed: {
      '@type': 'Country',
      name: 'United States',
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Digital Marketing Consulting Services',
      itemListElement: [
        'Marketing Audit',
        'SEO Strategy',
        'Paid Media Review',
        'Content Direction',
        'Analytics Setup',
        'Growth Roadmap',
      ].map((name) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name,
        },
      })),
    },
  };

  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Hazar Digital',
    url: 'https://hazardigital.com',
    description: 'Portfolio website for an independent digital marketing expert.',
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
    </>
  );
}
