import { devices } from './devices';

/**
 * Setup guides, one per supported device. Steps stay player-neutral: the TuneOnTV
 * team tells each customer which login type applies (Xtream Codes, M3U or MAG
 * portal) and which player currently behaves best on their hardware.
 */

const LOGIN = '/support/getting-started/#login-types';
const BUFFER = '/blog/fix-iptv-buffering/';

const loginStep = {
  title: 'Type in your TuneOnTV login',
  body: `Take the [login type](${LOGIN}) from our WhatsApp message: Xtream Codes (server address, username, password) or an M3U link. Fill the boxes one at a time and keep an eye on capital letters. A stray space after the password is the most common reason a sign-in is refused.`,
};

const firstLoadStep = {
  title: 'Let the list load and mark favourites',
  body: 'The first time you sign in, the player fetches the channel list and the TV guide, which can take a minute or two. Once it settles, open a group, start a channel and star the ones you watch most so they rise to the top.',
};

const sharedRequirements = [
  'An active TuneOnTV plan or trial, with the login we sent on WhatsApp',
  'A steady internet line (on a TV, a network cable is better than Wi-Fi)',
  'A little free storage for one player app',
];

const sharedFixes = [
  {
    q: 'The player refuses my login',
    a: 'Type the details by hand instead of pasting them. Look for capital letters, a zero that is really the letter O, and a server address that has to begin with http:// and end with its port. Still blocked? Send a screenshot via the [contact page](/contact/).',
  },
  {
    q: 'Channels freeze or buffer',
    a: `Restart the device and the router, use a cable where you can and pause large downloads on the network. Make sure you stay inside the screens of [your plan](/pricing/). The [buffering guide](${BUFFER}) lists each check in order.`,
  },
  {
    q: 'The TV guide shows nothing',
    a: 'Guide data may need a few minutes after the first sign-in. If it remains empty, pick Refresh EPG or Update guide in the player settings. The [empty guide fix](/support/troubleshooting/#empty-guide) has the detail.',
  },
];

const deviceGuides = {
  firestick: {
    intro: `A Fire TV Stick turns almost any HDMI television into a TuneOnTV screen. Install one player from the Amazon Appstore, enter your [login](${LOGIN}) once, and the channels are ready every time the TV wakes up.`,
    requirements: ['A Fire TV Stick, Fire TV Cube or Fire TV television linked to an Amazon account'],
    steps: [
      { title: 'Go to Find, then Search', body: 'On the Fire TV home screen select Find and open Search. Or hold the microphone button on the remote and say the name of the player we gave you.' },
      { title: 'Download the player', body: 'On the app page press Get or Download and wait until the button changes to Open. Unsure which player to choose? [Ask us](/contact/) before installing anything.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The player stutters or shuts down', a: 'Go to Settings, Applications, Manage Installed Applications, choose the player, then Clear cache and Force stop. Restart the stick from Settings, My Fire TV. A stick that is almost full is the usual culprit, so delete apps you never open.' },
    ],
  },
  'android-tv': {
    intro: 'Android TV and Google TV sets, Chromecast with Google TV and NVIDIA Shield all pull players from Google Play. After you sign in, TuneOnTV behaves like any channel app that came with the TV, and the same login also runs on [Android phones](/installation/android/).',
    requirements: ['An Android TV or Google TV device linked to a Google account'],
    steps: [
      { title: 'Launch Google Play', body: 'On Google TV open the Apps tab and pick Search for apps. On older Android TV models, start the Play Store from the app row.' },
      { title: 'Install the player', body: 'Search for the player we named, or the one on the [getting started page](/support/getting-started/), press Install, then Open.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The app freezes on the first screen', a: 'Open Settings, Apps, choose the player and clear its cache and data. Restart from Settings, System, Restart, then sign in again.' },
    ],
  },
  'samsung-tv': {
    intro: 'Samsung Smart TVs use Tizen and offer a store with a handful of IPTV players. Some accept your TuneOnTV login straight on the TV, others display a device code that you activate on the player website. [LG owners](/installation/lg-tv/) take a very similar route.',
    requirements: ['A Samsung Smart TV (Tizen) that is online and signed in to a Samsung account'],
    steps: [
      { title: 'Open Apps in Smart Hub', body: 'Press Home on the remote, choose Apps and use the magnifier to look for the player we named.' },
      { title: 'Install and open it', body: 'Select Install, then Open. If the app shows a device ID or MAC address instead of a login form, note it down for the next step.' },
      { title: 'Activate the TV or log in', body: 'For apps with a device code, go to the player website on a phone or computer, type in the code and add your TuneOnTV M3U link or Xtream details there. Other apps take the login directly on the TV. You can also send the code to the [team](/contact/) and we will go through it with you.' },
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The player is missing from the store', a: 'Catalogues differ by country and model year. Ask us for another player that runs on your set, or plug a [Firestick](/installation/firestick/) into a free HDMI port as a quick workaround.' },
    ],
  },
  'lg-tv': {
    intro: 'LG televisions run webOS and the LG Content Store. Put a player there and TuneOnTV plays on the set with no extra box. The steps are close to the ones for [Samsung TVs](/installation/samsung-tv/).',
    requirements: ['An LG Smart TV (webOS) connected to the internet'],
    steps: [
      { title: 'Open the LG Content Store', body: 'Press Home on the Magic Remote and start the LG Content Store. On some models it is named Apps.' },
      { title: 'Install the player', body: 'Search for the player we recommended, press Install and launch it from the home bar once it is done.' },
      { title: 'Register the TV or log in', body: 'If the app shows a MAC address or device key, register it on the player website together with your TuneOnTV playlist. If not, simply enter your login on the TV.' },
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'Fast sport looks jerky', a: `Switch off TruMotion (motion smoothing) in the picture settings and use a network cable if you can. The [buffering guide](${BUFFER}) explains why a wired link holds up better.` },
    ],
  },
  'apple-tv': {
    intro: 'On Apple TV, TuneOnTV runs in an App Store player operated with the Siri Remote, one of the neatest living-room setups going. Other devices have their own pages among the [setup guides](/installation/).',
    requirements: ['An Apple TV HD or Apple TV 4K on a current tvOS version'],
    steps: [
      { title: 'Open the App Store', body: 'From the home screen start the App Store and choose Search.' },
      { title: 'Download the player', body: 'Search for the player we named, press Get and open it when the download ends.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The app will not open after a tvOS update', a: 'Hold the TV button and pick Restart, or go to Settings, System, Restart. If that does not help, delete and reinstall the app, and [let us know](/contact/) if it comes back.' },
    ],
  },
  mag: {
    intro: `A MAG box needs no apps. It loads TuneOnTV from a portal that knows the box by its MAC address. We link the box to your plan and send a [portal address](${LOGIN}) for its settings.`,
    requirements: ['A MAG box connected to the TV and the internet', 'The MAC address on the label under the box (it usually begins with 00:1A:79)'],
    steps: [
      { title: 'Send us the MAC address', body: 'Copy the MAC address from the label and send it to TuneOnTV [on WhatsApp](/contact/). We attach it to your plan and answer with a portal URL.' },
      { title: 'Open the portal settings', body: 'On the box go to Settings, System settings, Servers, Portals.' },
      { title: 'Enter the portal', body: 'Name Portal 1 TuneOnTV, type the portal URL exactly as we sent it and press OK.' },
      { title: 'Restart the box', body: 'Select Restart portal, or unplug the box for ten seconds. The TuneOnTV channel list loads while it starts up.' },
    ],
    troubleshooting: [
      { q: 'Start-up shows an authentication error', a: `Compare the MAC address you sent with the label, character by character, check the portal URL for typing mistakes and restart. The [login types answer](${LOGIN}) explains portals.` },
    ],
  },
  iphone: {
    intro: 'With an App Store player, TuneOnTV goes wherever your iPhone or iPad goes: the kitchen, the garden or a hotel abroad. At home it pairs well with [Apple TV](/installation/apple-tv/).',
    requirements: ['An iPhone or iPad on a recent iOS or iPadOS'],
    steps: [
      { title: 'Install a player', body: 'Open the App Store, search for the player we suggested and tap Get.' },
      loginStep,
      firstLoadStep,
      { title: 'Optional: show it on the TV', body: 'Most players support AirPlay. Tap the AirPlay icon in the app, or open Control Center and pick Screen Mirroring.' },
    ],
    troubleshooting: [
      { q: 'Video stops on mobile data', a: `Go to Settings, Mobile Data (Cellular) and allow the player to use data. Live TV uses a lot of it, and the [buffering guide](${BUFFER}) shows how to keep the usage down.` },
    ],
  },
  android: {
    intro: `Google Play carries plenty of IPTV players for Android phones and tablets, so TuneOnTV can come with you wherever you have a [steady connection](${BUFFER}).`,
    requirements: ['An Android phone or tablet with Google Play'],
    steps: [
      { title: 'Install a player', body: 'Open Google Play, search for the player we recommended and tap Install.' },
      loginStep,
      firstLoadStep,
      { title: 'Optional: cast to the TV', body: 'If the player supports Chromecast, tap the cast icon while a channel plays and choose your television.' },
    ],
    troubleshooting: [
      { q: 'Playback stops when the screen goes dark', a: 'Open Settings, Apps, your player, Battery and allow unrestricted background use.' },
    ],
  },
  windows: {
    intro: 'On a Windows PC, use an IPTV player from the Microsoft Store or load your playlist into a media player such as VLC. The [Mac guide](/installation/mac/) is nearly the same.',
    requirements: ['A PC running Windows 10 or 11'],
    steps: [
      { title: 'Choose a player', body: 'Install the IPTV player we suggested from the Microsoft Store, or download VLC from its official website.' },
      { title: 'Open the playlist', body: `In an IPTV player, sign in as described in the next step. In VLC choose Media, Open Network Stream, paste your [M3U link](${LOGIN}) and press Play.` },
      loginStep,
      { title: 'Browse the channels', body: 'In VLC press Ctrl + L to see the whole playlist. A dedicated IPTV player adds groups, favourites and the TV guide.' },
    ],
    troubleshooting: [
      { q: 'VLC plays one channel only', a: 'Open View, Playlist (Ctrl + L) to list every channel and move between them.' },
    ],
  },
  mac: {
    intro: 'On a Mac, watch TuneOnTV in a native Mac App Store player or open the playlist in VLC, the same way you would on a [Windows PC](/installation/windows/).',
    requirements: ['A Mac on a recent macOS'],
    steps: [
      { title: 'Choose a player', body: 'Install the player we recommended from the Mac App Store, or download VLC from its official website.' },
      { title: 'Open the playlist', body: `In an IPTV player, enter your TuneOnTV login. In VLC choose File, Open Network, paste your [M3U link](${LOGIN}) and click Open.` },
      loginStep,
      { title: 'Browse the channels', body: 'In VLC open Window, Playlist to see every channel. Dedicated players add groups, favourites and the guide.' },
    ],
    troubleshooting: [
      { q: 'macOS blocks the app', a: 'Apps from outside the App Store may need approval under System Settings, Privacy and Security. Download only from the App Store or the developer site, and [ask us](/contact/) if you doubt a source.' },
    ],
  },
};

const relatedMap = {
  firestick: ['android-tv', 'samsung-tv', 'lg-tv'],
  'android-tv': ['firestick', 'android', 'samsung-tv'],
  'samsung-tv': ['lg-tv', 'firestick', 'android-tv'],
  'lg-tv': ['samsung-tv', 'firestick', 'android-tv'],
  'apple-tv': ['iphone', 'mac', 'firestick'],
  mag: ['android-tv', 'firestick', 'samsung-tv'],
  iphone: ['apple-tv', 'android', 'mac'],
  android: ['android-tv', 'iphone', 'windows'],
  windows: ['mac', 'android', 'firestick'],
  mac: ['windows', 'iphone', 'apple-tv'],
};

export const guides = devices
  .filter((d) => d.supported && deviceGuides[d.slug])
  .map((d) => {
    const g = deviceGuides[d.slug];
    return {
      slug: d.slug,
      device: d,
      title: `How to set up TuneOnTV IPTV on ${d.name}`,
      intro: g.intro,
      requirements: [...sharedRequirements, ...g.requirements],
      steps: g.steps,
      troubleshooting: [...g.troubleshooting, ...sharedFixes],
      faq: [
        {
          q: `Which player works best on ${d.short}?`,
          a: 'Players change fast, so the [TuneOnTV team](/contact/) tells you which one runs well on your exact model right now. Message us on WhatsApp any time.',
        },
        {
          q: `Is one plan enough for ${d.short} and my other devices?`,
          a: 'Yes. You can install the player on every device you own. The number that may stream together is set by the [screens in your plan](/pricing/).',
        },
      ],
      related: (relatedMap[d.slug] || []).filter((s) => deviceGuides[s]),
    };
  });

export const getGuide = (slug) => guides.find((g) => g.slug === slug);
