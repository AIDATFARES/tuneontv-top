import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { highlights } from '@/data/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'TuneOnTV About Us: The Team Behind Your IPTV';
const description =
  'TuneOnTV is a best-value IPTV service for the USA, Canada and Europe: 50,000+ channels, 200,000+ VOD in 4K, a free trial and 24/7 WhatsApp help. Meet the team.';
const path = '/about-us/';

export const metadata = buildMetadata({ title, description, path });

const values = [
  { icon: 'doc', title: 'Everything in the open', text: 'Prices, setup guides and [policies](/terms-of-service/) are all published on this site, so you decide knowing everything.' },
  { icon: 'devices', title: 'No new hardware', text: 'TuneOnTV plays on the [devices you already have](/devices/), from a Fire TV Stick to a MacBook.' },
  { icon: 'guide', title: 'One guide per device', text: 'Each [setup guide](/installation/) covers a single device, so you read only the steps that apply to you.' },
  { icon: 'chat', title: 'People, not scripts', text: 'Your message reaches a team member who looks at your actual setup. Start on the [contact page](/contact/).' },
];

export default function AboutPage() {
  const crumbs = [{ name: 'About us', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'AboutPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="About us"
        title="About TuneOnTV"
        lead="TuneOnTV is a [4K IPTV service](/features/) for people who want live TV, sport and movies on their own schedule, with no cable contract, no dish and no technical background needed. You will also see the name written as TuneOn TV, Tuneontv or TuneOn IPTV, and it all means the same service."
      />

      <section className="section">
        <div className="container split">
          <div className="split__media">
            <div className="media-frame media-frame--soft">
              <Image src="/images/player/tn-series-wall.webp" alt="The TuneOnTV player with a wall of series covers showing years and scores" width={1920} height={952} sizes="(max-width: 900px) 100vw, 560px" unoptimized />
            </div>
          </div>
          <div className="prose">
            <h2>What TuneOnTV gives you</h2>
            <p>
              TuneOnTV delivers live channels and an on-demand library over your internet connection, in up to 4K. Install a player on a <Link href="/devices/">device you already own</Link>, enter the login we send, and the whole line-up shows up, sorted by genre and country.
            </p>
            <h2>How we see it</h2>
            <p>
              Hardly any home shares one screen today. The match plays in the lounge, a drama on a tablet and the news on a phone, often together. TuneOnTV is built around that: <Link href="/pricing/">plans that are easy to read</Link>, a <Link href="/free-trial/">free trial</Link> before you commit, and support that never assumes you know what an M3U link is.
            </p>
          </div>
        </div>
      </section>

      <section className="specs" aria-label="TuneOnTV by the numbers">
        <ul className="specs__list">
          {highlights.map((h) => (
            <li key={h.label}>
              <Icon name={h.icon} />
              <span><strong>{h.value}</strong> <span>{h.label}</span></span>
            </li>
          ))}
        </ul>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead eyebrow="How we work" title="What matters to us" />
          <CardGrid items={values} cols={4} />
        </div>
      </section>

      <section className="section section--alt">
        <div className="container split">
          <div className="prose">
            <h2>Made for the USA, Canada and Europe</h2>
            <p>
              TuneOnTV serves viewers in the USA, Canada and Europe, with national and local channels from those regions alongside packages from the rest of the world. After something specific? Read the <Link href="/channels/">channels page</Link> or send us your list.
            </p>
            <h2>For resellers</h2>
            <p>
              Independent sellers can offer TuneOnTV to their own customers through the <Link href="/reseller/">reseller program</Link>, with a personal panel and credit packs.
            </p>
            <h2>Content owners</h2>
            <p>
              Our <Link href="/dmca/">copyright policy</Link> is published, and valid notices from rights holders are acted on.
            </p>
            <div className="btn-row" style={{ marginTop: 32 }}>
              <Link href="/pricing/" className="btn btn--primary">View plans <Icon name="arrow" /></Link>
              <Link href="/faq/" className="btn btn--secondary">Read the FAQ</Link>
            </div>
          </div>
          <div className="split__media">
            <div className="media-frame media-frame--soft">
              <Image src="/images/player/tn-college-football.webp" alt="The TuneOnTV player showing a live college football game next to a list of US sports channels" width={1920} height={951} sizes="(max-width: 900px) 100vw, 560px" unoptimized />
            </div>
          </div>
        </div>
      </section>

      <CtaBand title="Ask before you buy" text="Send us a WhatsApp message first. Many answers are already in the [FAQ](/faq/)." whatsappMessage={whatsappMessages.general} />
    </>
  );
}
