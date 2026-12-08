/**
 * TuneOnTV — central business configuration.
 *
 * Every statement the website makes about the business is read from this file
 * (or ./pricing.js). `null` means "not confirmed yet": the UI hides the value
 * rather than guessing. Only enter facts that are true for TuneOnTV.
 */

export const site = {
  name: 'TuneOnTV',
  shortName: 'TuneOnTV',
  /** Other spellings people type into search (structured data, Google site name). */
  alternateNames: ['TuneOn TV', 'Tuneontv', 'TuneonTV', 'Tuneon TV', 'TuneOn IPTV', 'Tuneontv IPTV', 'Tune On TV', 'tuneontv.top'],
  /** Date of the last meaningful content update, used as the sitemap lastmod. */
  contentUpdated: '2026-12-08',
  /**
   * Search-engine ownership codes. Paste ONLY the content="…" value:
   *  - google: Search Console → HTML tag
   *  - bing:   Bing Webmaster Tools → msvalidate.01
   *  - yandex: Yandex Webmaster → meta tag
   */
  verification: { google: null, bing: null, yandex: null },
  legalName: null, // registered company name, once confirmed
  /** www is the canonical host. Never mix it with the bare domain. */
  url: 'https://www.tuneontv.top',
  locale: 'en',
  ogLocale: 'en_US',
  tagline: 'Live channels, big matches and a huge movie library in up to 4K, on the screens already in your home.',
  description:
    'TuneOnTV: the best IPTV subscription for the USA, Canada and Europe, with 50,000+ live channels, 200,000+ VOD movies and series in 4K, a TV guide, 1 to 3 screens and 24/7 support.',
  ogImage: '/og/tuneontv-share.png',
  themeColor: '#b3203b',

  contact: {
    whatsappE164: '+213552069874',
    whatsappDigits: '213552069874',
    email: null, // add a real support mailbox when one exists
  },

  social: [], // real profiles only, e.g. { name: 'Instagram', url: 'https://…' }
};

/**
 * Confirmed business facts. `null` = unconfirmed → hidden on the site.
 * Never fill these with estimates.
 */
export const facts = {
  channelCount: 50000,
  vodCount: 200000,
  serverUptime: '99.9%',
  maxQuality: '4K Ultra HD & Full HD',
  epgAvailable: true,
  catchUpAvailable: null,
  activationTime: null,
  supportHours: '24/7',
  paymentMethods: [],
  refundWindowDays: 5,
  freeTrial: true, // requested over WhatsApp
  jurisdiction: null,
  servingRegions: ['USA', 'Canada', 'Europe'],
};

/** Prefilled WhatsApp messages, by context. */
export const whatsappMessages = {
  general: 'Hello TuneOnTV, can you explain how your IPTV plans work?',
  header: 'Hi TuneOnTV, I have a quick question before ordering.',
  support: 'Hi TuneOnTV, I need a hand with my setup.',
  help: (topic) => `Hi TuneOnTV, I looked at "${topic}" in your help centre but I am still stuck.`,
  installation: (device) => `Hi TuneOnTV, could you guide me through installing it on my ${device}?`,
  plan: (planLabel, devices) =>
    `Hello TuneOnTV, I want the ${planLabel} plan for ${devices} screen${devices > 1 ? 's' : ''}. What is the next step?`,
  planPrice: (planLabel, devices, price) =>
    `Hello TuneOnTV, I want the ${planLabel} plan for ${devices} screen${devices > 1 ? 's' : ''} at ${price}. What is the next step?`,
  channels: 'Hi TuneOnTV, can you tell me if a few channels I watch are in your line-up?',
  category: (name) => `Hi TuneOnTV, I would like more detail on your ${name} section.`,
  freeTrial: 'Hello TuneOnTV, I would like to try the service with a free trial.',
  reseller: (credits, price) =>
    credits
      ? `Hello TuneOnTV, I would like the ${credits}-credit reseller package (${price}).`
      : 'Hello TuneOnTV, please send me the details of your reseller program.',
  resellerDemo: 'Hello TuneOnTV, could I see the reseller panel in a demo before I buy credits?',
  footer: 'Hi TuneOnTV, I would like to ask the team something.',
};
