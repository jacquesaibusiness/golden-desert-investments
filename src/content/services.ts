export const SERVICES = [
  {
    slug: 'investment-management',
    title: 'Investment management',
    short: 'We find opportunities, check them, set them up and manage them until they are sold.',
    body: [
      'Most of what we invest in comes through people we know in the Dubai market: developers, owners, brokers and contractors. We look at many more deals than we take on.',
      'Once an investment is made we stay with it. That means managing tenants or a renovation, keeping investors informed and planning the sale from the start.',
    ],
    points: ['Finding deals through our own network', 'Downside cases modelled before upside', 'Hands-on management until exit'],
  },
  {
    slug: 'spv-structuring',
    title: 'SPV structuring',
    short: 'Each investment gets its own company, so assets, money and returns are kept apart.',
    body: [
      'We set up a special purpose vehicle for every deal. Investors own shares in that company, which owns the asset. Nothing else sits inside it.',
      'The documents set out who puts in what, how profits are split and what happens if things change. We explain the terms in plain language before anyone signs.',
    ],
    points: ['A separate company for each deal', 'Clear shareholder agreements', 'Profit split agreed in writing up front'],
  },
  {
    slug: 'due-diligence',
    title: 'Due diligence',
    short: 'Title, legal, financial and background checks on the asset and the people behind it.',
    body: [
      'Before we recommend anything we check the title and permits, read the contracts, test the numbers and look into the developer or seller.',
      'We write up what we found, including the problems. Plenty of deals stop at this stage, and that is the point of doing it.',
    ],
    points: ['Title and permit checks', 'Background checks on sellers and developers', 'Financial and market review'],
  },
  {
    slug: 'investor-relations',
    title: 'Investor reporting',
    short: 'Regular updates on each investment, and a partner you can call.',
    body: [
      'Investors get regular written updates on their investment, with the figures and anything that has changed. If something goes wrong, we tell you straight away.',
      'You always deal with one of the partners, not an account manager.',
    ],
    points: ['Regular written updates', 'Statements for each investor', 'Direct access to the partners'],
  },
] as const;
