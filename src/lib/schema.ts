import { COMPANY, GROUP, SITE_NAME, SITE_URL } from './site';

export const organizationSchema = () => ({
  '@context': 'https://schema.org',
  '@type': ['Organization', 'ProfessionalService'],
  '@id': `${SITE_URL}/#organization`,
  name: COMPANY.legalName,
  alternateName: [SITE_NAME, COMPANY.brand],
  url: SITE_URL,
  logo: `${SITE_URL}/gd-logo-1.jpg`,
  image: `${SITE_URL}/photos/dubai-marina-aerial.jpg`,
  email: COMPANY.email,
  ...(COMPANY.phoneE164 ? { telephone: COMPANY.phoneE164 } : {}),
  address: {
    '@type': 'PostalAddress',
    streetAddress: COMPANY.address.street,
    addressLocality: COMPANY.address.city,
    addressRegion: COMPANY.address.area,
    addressCountry: COMPANY.address.countryCode,
  },
  areaServed: [{ '@type': 'Country', name: 'United Arab Emirates' }],
  knowsAbout: ['Real estate investment', 'SPV structuring', 'Due diligence', 'Dubai property market'],
  subOrganization: GROUP.map((g) => ({ '@type': 'Organization', name: g.legalName, url: g.url })),
});
