export const faqCategories = [
  {
    id: 'basics',
    title: 'About TuneOnTV',
    items: [
      { q: 'What is TuneOnTV?', a: 'TuneOnTV is an IPTV subscription service. Live television, movies and series reach you over your internet line, so there is no aerial, dish or cable box. Install a player app on a TV, stick, phone or computer, sign in with the login we send, and watch. Each popular device has its own [setup guide](/installation/).' },
      { q: 'Should I write TuneOnTV, TuneOn TV or Tuneontv?', a: 'All of them point to the same service. People write TuneOnTV, TuneOn TV, TuneonTV, Tuneontv, TuneOn IPTV or Tuneon TV, and you are reading the official site for that name, tuneontv.top.' },
      { q: 'What does a subscription include?', a: 'Every plan opens 50,000+ live channels, 200,000+ movies and series, 4K and Full HD streams and a TV guide. Plans differ only by length and by the number of screens that can play together. The [channels page](/channels/) explains how the line-up is sorted.' },
      { q: 'Is there a free trial?', a: 'Yes. Send a [free trial request](/free-trial/) and the team replies on WhatsApp with test access, so you can judge the picture on your own TV and connection before paying.' },
      { q: 'Where is it meant to be used?', a: 'TuneOnTV is made for homes in the USA, Canada and Europe, and the line-up also holds channels from many other regions. Living elsewhere? [Ask first](/contact/) and you get a straight answer.' },
    ],
  },
  {
    id: 'plans',
    title: 'Plans and screens',
    items: [
      { q: 'How long can a plan run?', a: 'You can pick 3, 6 or 12 months, each for 1, 2 or 3 screens. The [pricing page](/pricing/) prints the full price and the cost per month on every card.' },
      { q: 'What is a screen?', a: 'A device that is playing right now. The app can be installed on as many devices as you want; the plan only decides how many of them stream at the same moment.' },
      { q: 'Is a two-screen plan cheaper than two single plans?', a: 'Yes. Two screens on the same length cost 10% less than two separate one-screen plans, which helps in a shared household.' },
      { q: 'Can I add a screen or extend later?', a: 'In most cases, yes. [Write to the team](/contact/) with your current plan and they explain how to add a screen or lengthen the term.' },
      { q: 'Does my plan renew by itself?', a: 'No. The site holds no card details and never charges anything automatically. You choose when to renew, in the WhatsApp chat.' },
    ],
  },
  {
    id: 'devices',
    title: 'Devices and apps',
    items: [
      { q: 'Which devices work?', a: 'Fire TV and Firestick, Android TV and Google TV, Samsung and LG Smart TVs, Apple TV, MAG boxes, iPhone and iPad, Android phones and tablets, Windows PCs and Macs. The [devices page](/devices/) covers each of them.' },
      { q: 'Which app do I install?', a: 'It varies by device. When you order, we suggest a player that runs well on your model, and the [login types answer](/support/getting-started/#login-types) shows what each kind of app asks for.' },
      { q: 'Can I use it while travelling?', a: 'Yes. Your login works over any internet connection, provided you stay inside the screen count of your plan.' },
    ],
  },
  {
    id: 'setup',
    title: 'Setup and login',
    items: [
      { q: 'How do I receive my login?', a: 'After the order is confirmed we send an Xtream Codes login, an M3U link or a MAG portal address on WhatsApp. The [login types answer](/support/getting-started/#login-types) explains how they differ.' },
      { q: 'Is the setup complicated?', a: 'No, it takes a few minutes: install a player, type in the login, wait for the list to load. Follow the [guide for your device](/installation/) or ask us to talk you through it.' },
      { q: 'Is the TV guide included?', a: 'Yes, the EPG comes with every plan and shows now and next in players that support it. If it stays empty, the [empty guide fix](/support/troubleshooting/#empty-guide) normally clears it.' },
    ],
  },
  {
    id: 'payment',
    title: 'Payment and refunds',
    items: [
      { q: 'How do I pay?', a: 'Choose a plan on the pricing page or in the [order form](/order/). The team confirms the payment steps and switches on your line inside the chat. Nothing is paid on this website.' },
      { q: 'What if it does not work for me?', a: 'If a technical fault stops you watching and we cannot solve it within 5 days of purchase, you may ask for your money back. The [refund policy](/refund-policy/) sets out the terms.' },
    ],
  },
  {
    id: 'help',
    title: 'Playback problems',
    items: [
      { q: 'How fast should my internet be?', a: 'Plan on about 10 Mbps per screen for Full HD and 25 Mbps or more per screen for 4K. A network cable is steadier than Wi-Fi. The [buffering guide](/blog/fix-iptv-buffering/) runs through the checks in order.' },
      { q: 'A single channel will not open. What next?', a: 'Try two other channels to rule out your line, restart the app, then [tell us the channel name](/contact/). More ideas are on the [troubleshooting page](/support/troubleshooting/).' },
      { q: 'When can I reach support?', a: 'Day and night. A real person answers WhatsApp messages about setup, playback and your account, 24/7.' },
    ],
  },
];

export const allFaq = faqCategories.flatMap((c) => c.items);

export const homeFaq = [
  faqCategories[0].items[0],
  faqCategories[0].items[1],
  faqCategories[0].items[3],
  faqCategories[1].items[1],
  faqCategories[2].items[0],
  faqCategories[3].items[0],
  faqCategories[4].items[1],
];

export const pricingFaq = [
  faqCategories[1].items[0],
  faqCategories[1].items[1],
  faqCategories[1].items[2],
  faqCategories[1].items[4],
  faqCategories[4].items[0],
  faqCategories[4].items[1],
];

export const trialFaq = [
  { q: 'Is the trial really free?', a: 'Yes. It costs nothing and no card is requested. You pay only if you later choose a [plan](/pricing/).' },
  { q: 'What do I get during the trial?', a: 'Test access to the same line-up paying customers use, so you can try live channels, the TV guide and 4K playback on your own TV and connection.' },
  { q: 'How long is it?', a: 'The team states the exact length in the WhatsApp chat when it sends your access. It is long enough to test your favourite channels and your broadband.' },
  { q: 'What should I test?', a: 'Open the channels you watch most, start a 4K title, look at the TV guide and use the app on the device you will really watch on. If anything stutters, the [buffering guide](/blog/fix-iptv-buffering/) helps.' },
  { q: 'How do I ask for it?', a: 'Fill in the short form on this page. WhatsApp opens with your answers already typed and you only have to press send.' },
];

export const resellerFaq = [
  { q: 'How much is a credit?', a: 'One credit covers one month of one client connection. A 12-month, one-screen line uses 12 credits; a 3-month, two-screen line uses 6.' },
  { q: 'Who decides the resale price?', a: 'You do, to match your own market. The [profit calculator](/reseller/#calculator) gives a fast estimate of your margin.' },
  { q: 'How do I get panel access?', a: 'Pick a credit package and send the request on WhatsApp. When the payment is confirmed, the team opens your reseller panel.' },
  { q: 'Can I look at the panel first?', a: 'Yes. Ask for a demo on WhatsApp and the team shows how lines are created and renewed.' },
  { q: 'Who looks after my customers?', a: 'You are their first contact. TuneOnTV supports you, the reseller, on WhatsApp 24/7, and your customers can read the public [setup guides](/installation/).' },
];
