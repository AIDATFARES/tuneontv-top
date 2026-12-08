import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Pricing from '@/components/Pricing';
import FaqAccordion from '@/components/FaqAccordion';
import WhatsAppButton from '@/components/WhatsAppButton';
import Reveal from '@/components/Reveal';
import CategoryExplorer from '@/components/CategoryExplorer';
import ScreenGallery from '@/components/ScreenGallery';
import PosterStrip from '@/components/PosterStrip';
import { DeviceGrid, PostCard, Steps } from '@/components/Sections';
import { CtaBand, JsonLd, RichText, SectionHead } from '@/components/ui';
import { facts, whatsappMessages } from '@/config/site';
import { highlights, promises } from '@/data/content';
import { homeFaq } from '@/data/faq';
import { posts } from '@/data/blog';
import { resellerConfig } from '@/config/pricing';
import { activeDurations, formatMoney, getPrice, lowestPlanPrice } from '@/lib/pricing';
import { buildMetadata } from '@/lib/seo';
import { faqLd, graph, serviceLd, webPageLd } from '@/lib/jsonld';

const homeFrom = formatMoney(lowestPlanPrice(1));
const title = 'TuneOnTV IPTV Service: 50,000+ Channels, Free 4K Trial';
const description =
  'TuneOnTV is the best IPTV subscription and a #1 pick for the USA, Canada and Europe: 50,000+ channels and 200,000+ VOD in 4K. Try it free, 24/7 help.';

export const metadata = buildMetadata({ title, description, path: '/' });

export default function HomePage() {
  const monthly = activeDurations()
    .map((d) => ({ d, p: getPrice(1, d.id).price }))
    .filter((x) => x.p != null)
    .map((x) => x.p / x.d.months);
  const lowestMonthly = monthly.length ? formatMoney(Math.min(...monthly)) : null;
  const packs = resellerConfig.packages;

  return (
    <>
      <JsonLd data={graph(webPageLd({ path: '/', name: title, description }), serviceLd(), faqLd(homeFaq))} />

      {/* Hero: full-width photo, flat dark overlay, copy on the left */}
      <section className="ls-hero" aria-labelledby="hero-title">
        <Image
          className="ls-hero__bg"
          src="/images/sections/tn-hero-couple.webp"
          alt="A smiling couple on a sofa, the woman holding the remote, choosing what to watch on TuneOnTV"
          fill
          sizes="100vw"
          priority
          unoptimized
        />
        <div className="ls-hero__shade" aria-hidden="true" />
        <div className="container ls-hero__inner">
          <div className="ls-hero__copy">
            <p className="ls-hero__pill">{homeFrom ? `IPTV plans from ${homeFrom}` : 'The official TuneOnTV website'}</p>
            <h1 id="hero-title">TuneOnTV: live TV, big matches and movie nights, all on one subscription</h1>
            <p className="lead">
              With TuneOnTV you get <Link href="/channels/">50,000+ live channels</Link> and a library of 200,000+ movies and series on the screens you already own. The picture goes up to 4K, the servers stay up 99.9% of the time, and every <Link href="/devices/">TV, stick, phone or computer</Link> has its own <Link href="/installation/">step-by-step setup guide</Link>.
            </p>
            <div className="btn-row">
              <Link href="/pricing/" className="btn btn--primary btn--lg">
                See the plans <Icon name="arrow" />
              </Link>
              {facts.freeTrial && (
                <WhatsAppButton message={whatsappMessages.freeTrial} size="lg" variant="outline">
                  Try it free
                </WhatsAppButton>
              )}
            </div>
            <ul className="ls-hero__points">
              <li><Icon name="spark" /> Up to 4K</li>
              <li><Icon name="screens" /> 1, 2 or 3 screens</li>
              <li><Icon name="chat" /> WhatsApp help 24/7</li>
              {lowestMonthly && <li><Icon name="plans" /> From {lowestMonthly} a month</li>}
            </ul>
          </div>
        </div>
      </section>

      {/* Fact board: confirmed facts only */}
      <section className="specs" aria-label="TuneOnTV at a glance">
        <ul className="specs__list">
          {highlights.map((h) => (
            <li key={h.label}>
              <Icon name={h.icon} />
              <span><strong>{h.value}</strong> <span>{h.label}</span></span>
            </li>
          ))}
        </ul>
      </section>

      {/* Plans */}
      <section className="section section--alt" id="plans" aria-labelledby="plans-title">
        <div className="container">
          <SectionHead eyebrow="IPTV subscription plans" title="Choose how long, then how many screens" id="plans-title" center>
            Every TuneOnTV plan includes the full [channel line-up](/channels/), the movie and series library, 4K and Full HD, the TV guide and [help at any hour](/support/). The longer you commit, the less each month costs.
          </SectionHead>
          <Pricing />
          <div className="grid grid--4 promises">
            {promises.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.05} className="promise">
                <Icon name={p.icon} />
                <div>
                  <h3>{p.title}</h3>
                  <p><RichText text={p.text} /></p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="section" aria-labelledby="how-title">
        <div className="container">
          <SectionHead eyebrow="How it works" title="From order to first channel in three steps" id="how-title" center>
            No technician, no dish, no rented box. A [compatible device](/devices/) and your home internet are all it takes.
          </SectionHead>
          <Steps />
        </div>
      </section>

      {/* Categories */}
      <section className="section" aria-labelledby="cats-title">
        <div className="container">
          <SectionHead eyebrow="Inside the line-up" title="Live TV and on demand, filed so you find things quickly" id="cats-title">
            Sport, movies, news, children’s shows and world channels each get their own corner, so tonight’s match or the next episode is only a few taps away.
          </SectionHead>
          <CategoryExplorer />
        </div>
      </section>

      {/* Movies and series posters */}
      <section className="section section--alt" aria-labelledby="posters-title">
        <div className="container">
          <SectionHead eyebrow="On demand" title="A movie and series shelf that never runs out" id="posters-title" center>
            More than 200,000 titles sit behind every plan, from new releases to long-running series. Each one opens with a cover, a score and a short synopsis.
          </SectionHead>
        </div>
        <PosterStrip />
      </section>

      {/* Player screenshot strip */}
      <section className="section" aria-labelledby="gallery-title">
        <div className="container">
          <SectionHead eyebrow="Real player captures" title="See the player before you subscribe" id="gallery-title">
            Untouched captures from a player app: live sport, news, series and movie shelves. All of it comes with one [TuneOnTV plan](/pricing/), and the [channels page](/channels/) shows how the groups are laid out. Tap a capture to enlarge it.
          </SectionHead>
          <ScreenGallery />
          <div className="gallery-cta">
            <div>
              <p className="gallery-cta__title">Want this on your own TV?</p>
              <p>Browse the <Link href="/pricing/">plans</Link>, look up your <Link href="/devices/">device</Link> or ask whether your favourite channel is in the line-up.</p>
            </div>
            <div className="btn-row">
              <Link href="/pricing/" className="btn btn--primary">View plans <Icon name="arrow" /></Link>
              <WhatsAppButton message={whatsappMessages.channels} variant="outline">Ask about a channel</WhatsAppButton>
            </div>
          </div>
        </div>
      </section>

      {/* Screens in the home */}
      <section className="section" aria-labelledby="home-title">
        <div className="container">
          <div className="build-intro">
            <div>
              <span className="eyebrow">One login, every room</span>
              <h2 id="home-title">Pick the screen count that fits your home</h2>
              <p className="lead">
                With two or three screens, the match can play in the lounge, a series in the bedroom and a cartoon on a tablet, all at the same time and all under one TuneOnTV login.
              </p>
              <ul className="check-list">
                <li><Icon name="check" /> <span>Two screens cost 10% less than two single-screen plans</span></li>
                <li><Icon name="check" /> <span>Put the player on as many devices as you like; the plan only limits streams that run together</span></li>
                <li><Icon name="check" /> <span>Not sure which length to take? Read the <Link href="/blog/choose-iptv-plan/">plan length guide</Link></span></li>
              </ul>
            </div>
            <div className="media-frame media-frame--soft">
              <Image
                src="/images/sections/tn-remote-wall.webp"
                alt="A hand pointing a remote at a wall of TV channel thumbnails, a taste of the TuneOnTV channel range"
                width={1400}
                height={952}
                sizes="(max-width: 900px) 100vw, 540px"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Devices */}
      <section className="section section--alt" aria-labelledby="devices-title">
        <div className="container">
          <SectionHead eyebrow="Devices" title="It runs on the screens you already have" id="devices-title">
            TuneOnTV runs on [Fire TV Stick](/installation/firestick/), [Samsung](/installation/samsung-tv/) and [LG](/installation/lg-tv/) Smart TVs, [Android TV](/installation/android-tv/), Apple TV, MAG boxes, phones, tablets and computers, and each of them has a step-by-step guide.
          </SectionHead>
          <DeviceGrid limit={6} />
          <div className="btn-row" style={{ marginTop: 32 }}>
            <Link href="/devices/" className="btn btn--secondary">All devices <Icon name="arrow" /></Link>
            <Link href="/installation/" className="btn btn--ghost">Setup guides</Link>
          </div>
        </div>
      </section>

      {/* Reseller teaser */}
      <section className="section" aria-labelledby="resell-title">
        <div className="container">
          <div className="resell-teaser">
            <div>
              <span className="eyebrow">For resellers</span>
              <h2 id="resell-title">Start your own IPTV business with TuneOnTV</h2>
              <p className="lead">
                Buy credits in bulk, create customer lines in your own panel and set your own retail prices. One credit pays for one month of one connection, and packs start at {packs[0].credits} credits for {formatMoney(packs[0].price)}.
              </p>
              <div className="btn-row">
                <Link href="/reseller/" className="btn btn--primary">Reseller program <Icon name="arrow" /></Link>
                <WhatsAppButton message={whatsappMessages.resellerDemo} variant="outline">Request a panel demo</WhatsAppButton>
              </div>
            </div>
            <ul className="resell-teaser__list">
              <li><Icon name="panel" /> <span><strong>A personal panel</strong> to create, renew and track lines</span></li>
              <li><Icon name="coins" /> <span><strong>Credit packs</strong> running from {packs[0].credits} to {packs[packs.length - 1].credits} credits</span></li>
              <li><Icon name="calc" /> <span><strong>A profit calculator</strong> on the <Link href="/reseller/">reseller page</Link></span></li>
              <li><Icon name="chat" /> <span><strong>A direct WhatsApp line</strong> to the TuneOnTV team</span></li>
            </ul>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section section--alt" aria-labelledby="faq-title">
        <div className="container faq-split">
          <div className="faq-split__aside">
            <SectionHead eyebrow="FAQ" title="Questions people ask before they subscribe" id="faq-title">
              Short answers to what we hear most. The [full FAQ](/faq/) and the [help centre](/support/) go further.
            </SectionHead>
            <div className="faq-foot">
              <p>Something we did not cover?</p>
              <WhatsAppButton message={whatsappMessages.general} variant="outline">Ask the team</WhatsAppButton>
            </div>
          </div>
          <FaqAccordion items={homeFaq} />
        </div>
      </section>

      {/* Blog */}
      <section className="section" aria-labelledby="blog-title">
        <div className="container">
          <SectionHead eyebrow="From the blog" title="Two in-depth IPTV guides" id="blog-title">
            Two long, hands-on articles written by the TuneOnTV team. Read them on the [blog](/blog/).
          </SectionHead>
          <div className="post-grid post-grid--two">
            {posts.slice(0, 2).map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Ready to tune in with TuneOnTV?"
        text="Pick a plan today, or [request a free trial](/free-trial/) and check the picture on your own TV before you decide."
        primary={{ href: '/pricing/', label: 'View TuneOnTV plans' }}
        whatsappMessage={whatsappMessages.freeTrial}
        whatsappLabel="Ask for a free trial"
      />
    </>
  );
}
