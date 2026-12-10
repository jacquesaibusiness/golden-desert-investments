// Single source of truth for Golden Desert's business details.
// Pages, metadata and structured data all read from here, so the site never
// shows two different versions of the same fact.

export const SITE_URL = 'https://goldendesert.ae';
export const SITE_NAME = 'Golden Desert';

export const COMPANY = {
  brand: 'Golden Desert Investment Consultant',
  legalName: 'Golden Desert Investment Consultant LLC',
  email: 'info@goldendesert.ae',
  // Same office as Haysal Real Estate and Desert Build.
  address: {
    street: 'Office 1601, Concord Tower',
    area: 'Dubai Media City',
    city: 'Dubai',
    country: 'United Arab Emirates',
    countryCode: 'AE',
  },
  addressOneLine: 'Office 1601, Concord Tower, Dubai Media City, Dubai, UAE',
  mapsQuery: 'Concord Tower, Dubai Media City, Dubai',
  // Not published yet. Fill these in to show them in the footer, on the
  // Contact page and in structured data.
  phoneDisplay: '',
  phoneE164: '',
  licenceNumber: '',
} as const;

export const GROUP = [
  {
    name: 'Haysal Real Estate',
    legalName: 'Haysal Real Estate L.L.C',
    url: 'https://haysal.ae',
    role: 'Brokerage',
    summary:
      'A licensed Dubai brokerage (RERA ORN 42091) for off-plan and resale property in Dubai. When a Golden Desert investment needs buying or selling, Haysal runs the transaction.',
    image: '/photos/haysal-marina-sunset.jpg',
    imageAlt: 'Dubai Marina at sunset, seen from a Haysal-listed apartment',
  },
  {
    name: 'Desert Build',
    legalName: 'Desert Build Building Contracting LLC',
    url: 'https://desertbuild.ae',
    role: 'Construction',
    summary:
      'A Dubai building contractor for villa construction, renovation and fit-out. Desert Build delivers the build and refurbishment work on projects we invest in, so cost and programme stay under one roof.',
    image: '/photos/desert-build-opera-district.jpg',
    imageAlt: 'Apartment renovated by Desert Build in the Opera District, Downtown Dubai',
  },
] as const;
