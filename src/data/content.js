/** Marketing blocks. Every claim in this file must stay true for TuneOnTV. */
import SIZE from './screen-sizes.json'; // pixel size of each processed screenshot (scripts/prepare-images.mjs)

const LOGIN = '/support/getting-started/#login-types';

/** Line-up sections (homepage + /channels/). Only the confirmed totals are published, never per-section counts. */
export const categoryTabs = [
  { id: 'all', label: 'All sections' },
  { id: 'sport', label: 'Sport' },
  { id: 'screen', label: 'Films & series' },
  { id: 'live', label: 'News & networks' },
  { id: 'family', label: 'Kids & family' },
  { id: 'world', label: 'World TV' },
];

export const categories = [
  { id: 'soccer', tab: 'sport', icon: 'trophy', tone: 'orange', title: 'Football, every match day', text: 'League games, cup nights and international tournaments, with each kick-off listed in the guide so nothing catches you out.' },
  { id: 'us-leagues', tab: 'sport', icon: 'trophy', tone: 'pink', title: 'NFL, NBA, MLB and NHL', text: 'American league sport on the big sports networks, plus extra single-game channels that show up around fixtures.' },
  { id: 'fight-race', tab: 'sport', icon: 'bolt', tone: 'butter', title: 'Racing and fight nights', text: 'Grand Prix weekends, boxing and MMA cards get folders of their own, so Saturday night needs no scrolling.' },
  { id: 'films', tab: 'screen', icon: 'film', tone: 'orange', title: 'Films from a 200,000+ library', text: 'Fresh releases and old favourites, each one with a poster, a rating and a short synopsis before you press play.' },
  { id: 'boxsets', tab: 'screen', icon: 'play', tone: 'pink', title: 'Box sets by season', text: 'Series are split into seasons and episodes, so you can begin at episode one or pick up right after the last one you saw.' },
  { id: 'uhd', tab: 'screen', icon: 'spark', tone: 'butter', title: 'A 4K corner', text: 'Ultra HD channels and titles sit together in one group, with Full HD versions close by for slower lines and older TVs.' },
  { id: 'news', tab: 'live', icon: 'news', tone: 'orange', title: 'News from dawn to midnight', text: 'National and world bulletins all day, with live coverage the moment a big story breaks.' },
  { id: 'local', tab: 'live', icon: 'tv', tone: 'pink', title: 'Networks and local stations', text: 'The major networks and their regional stations, sorted by city, each showing what is on now and what follows.' },
  { id: 'lifestyle', tab: 'live', icon: 'music', tone: 'butter', title: 'Documentaries, music, lifestyle', text: 'Nature, travel, cooking, reality and music channels for the evenings when no match is on.' },
  { id: 'cartoons', tab: 'family', icon: 'kids', tone: 'orange', title: 'Kids’ channels', text: 'Cartoon and children’s channels share one folder, and most players let you keep it apart from the grown-up groups.' },
  { id: 'family-films', tab: 'family', icon: 'users', tone: 'pink', title: 'Movie night for everyone', text: 'Animated features and all-ages films in the on-demand shelf, ready for a rainy Sunday.' },
  { id: 'world', tab: 'world', icon: 'globe', tone: 'butter', title: 'Channels from abroad', text: 'Packages from Europe, Latin America, Africa, the Middle East and Asia, handy for homes that speak more than one language.' },
];

export const steps = [
  { n: 1, title: 'Choose your plan', text: 'Select 1, 2 or 3 screens and a 3, 6 or 12-month card on the [pricing page](/pricing/), or begin with a [free trial](/free-trial/).', href: '/pricing/', cta: 'See the plans' },
  { n: 2, title: 'Send us a WhatsApp message', text: `The [order form](/order/) types the message for you. Once payment is sorted in the chat, your [Xtream, M3U or MAG login](${LOGIN}) arrives in the same conversation.`, href: '/order/', cta: 'Open the order form' },
  { n: 3, title: 'Log in and press play', text: 'Open the [guide for your device](/installation/), paste the login and the list fills up. If anything sticks, a person replies on WhatsApp.', href: '/installation/', cta: 'Pick your device guide' },
];

/** Genuine customer reviews only. Leave empty until real, consented reviews exist. */
export const reviews = [];

export const screenFilters = [
  { id: 'all', label: 'Everything' },
  { id: 'sport', label: 'Live sport' },
  { id: 'live', label: 'News & TV' },
  { id: 'vod', label: 'Films & series' },
];

const S = (name) => `/images/player/${name}.webp`;

export const screenSize = (src) => SIZE[src.split('/').pop().replace('.webp', '')] || [1920, 950];

/** Real player captures (app title bar cropped, upscaled to 1920px). Captions describe only what is visible. */
export const screens = [
  { id: 'college-football', cat: 'sport', tag: 'American football', image: S('tn-college-football'), title: 'College football, live', text: 'A game under way in the preview window, with a list of US sports channels and their current shows beside it.' },
  { id: 'series-wall', cat: 'vod', tag: 'Series', image: S('tn-series-wall'), title: 'Series covers by streaming service', text: 'Rows of covers showing title, year and score, filed under streaming-service folders on the left.' },
  { id: 'nba-package', cat: 'sport', tag: 'Basketball', image: S('tn-nba-package'), title: 'NBA games, one channel each', text: 'A basketball group with a numbered channel for every fixture and an end-of-game screen in the preview.' },
  { id: 'uefa-replay', cat: 'sport', tag: 'Football', image: S('tn-uefa-replay'), title: 'European football replays', text: 'A cup replay on the screen while the replay channels for the competition run down the middle column.' },
  { id: 'anime-shelf', cat: 'vod', tag: 'Anime', image: S('tn-anime-shelf'), title: 'Anime on demand', text: 'A grid of anime covers inside an animation folder, with other category groups listed alongside.' },
  { id: 'mlb-package', cat: 'sport', tag: 'Baseball', image: S('tn-mlb-package'), title: 'Baseball, a channel per game', text: 'An MLB package with a pitcher mid-throw in the preview and every fixture as its own list entry.' },
  { id: 'sports-vip', cat: 'live', tag: 'Sports TV', image: S('tn-sports-vip'), title: 'Studio talk on a sports group', text: 'A pundit on a sports network, with the numbered channels of the same premium group stacked on the left.' },
  { id: 'disney-shelf', cat: 'vod', tag: 'Family series', image: S('tn-disney-shelf'), title: 'Family shows by service', text: 'A page of bright family and teen series covers, each tagged with its year and rating.' },
  { id: 'news-aerial', cat: 'live', tag: 'News', image: S('tn-news-aerial'), title: 'Live news channel', text: 'A bulletin with a ticker along the bottom and a column of news channels next to it.' },
  { id: 'champions-replay', cat: 'sport', tag: 'Football', image: S('tn-champions-replay'), title: 'Champions League replays', text: 'A match replay open in the player, with the numbered replay channels for the tournament beside it.' },
  { id: 'f1-interview', cat: 'live', tag: 'Motorsport', image: S('tn-f1-interview'), title: 'Formula 1 channels', text: 'A paddock-style interview on a racing channel, with motorsport channels and programme lines on the left.' },
  { id: 'hbo-originals', cat: 'vod', tag: 'Drama', image: S('tn-hbo-originals'), title: 'A drama from a premium group', text: 'A period drama playing in the built-in player, next to a long column of premium network channels.' },
  { id: 'nhl-night', cat: 'sport', tag: 'Ice hockey', image: S('tn-nhl-night'), title: 'NHL with a programme timeline', text: 'Ice hockey in the large preview, with the timeline of programmes running under the player.' },
];

/** Headline figures (confirmed facts only; see config/site.js). */
export const highlights = [
  { icon: 'tv', value: '50,000+', label: 'live channels' },
  { icon: 'film', value: '200,000+', label: 'movies & series' },
  { icon: 'spark', value: '4K & FHD', label: 'picture options' },
  { icon: 'shield', value: '99.9%', label: 'server uptime' },
  { icon: 'epg', value: 'EPG', label: 'TV guide included' },
  { icon: 'screens', value: '1–3', label: 'screens per plan' },
  { icon: 'chat', value: '24/7', label: 'WhatsApp support' },
  { icon: 'globe', value: 'USA · CA · EU', label: 'regions served' },
];

export const features = [
  { icon: 'spark', title: 'Up to 4K picture', text: 'Many channels and titles come in 4K Ultra HD, the rest in Full HD. What you get on screen also depends on the source, your TV and [your connection](/blog/fix-iptv-buffering/).' },
  { icon: 'epg', title: 'A built-in TV guide', text: 'In players that support it, the [EPG](/support/troubleshooting/#empty-guide) lists what is on now and next, so nobody has to flick through channels.' },
  { icon: 'devices', title: 'Works on what you own', text: 'Install a player app on a [device you already have](/devices/): Fire TV, Smart TV, Apple TV, MAG, phone, tablet or PC.' },
  { icon: 'doc', title: 'Xtream, M3U or MAG portal', text: `Use the login style your app likes best. The [login types answer](${LOGIN}) explains the three in plain language.` },
  { icon: 'grid', title: 'A tidy channel list', text: 'Sport, news, films, kids and world TV are filed by type and country, so the [line-up](/channels/) is easy to browse.' },
  { icon: 'screens', title: 'One, two or three screens', text: 'Decide how many screens play at once. Install the app on more devices if you like; your [plan](/pricing/) caps simultaneous streams only.' },
  { icon: 'chat', title: 'Real people on WhatsApp', text: 'Write to the [support team](/support/) at any hour. Someone looks at your setup and answers with a real fix.' },
  { icon: 'gift', title: 'Try it before you pay', text: 'Ask for a [free trial](/free-trial/) and see how it looks on your own TV and broadband first.' },
];

/** Short reassurances shown next to the plans. */
export const promises = [
  { icon: 'gift', title: 'Free trial on request', text: 'Ask for a [free trial](/free-trial/) and watch TuneOnTV on your own screen before you order.' },
  { icon: 'plans', title: 'One clear price', text: 'Every [plan card](/pricing/) shows the length, the screens and the whole price. No contract, no extras added later.' },
  { icon: 'shield', title: '5-day refund window', text: 'When a technical fault blocks playback and support cannot solve it, the [refund policy](/refund-policy/) covers your first 5 days.' },
  { icon: 'globe', title: 'Built for three regions', text: 'Made for viewers in the USA, Canada and Europe, with channels gathered from around the world.' },
];
