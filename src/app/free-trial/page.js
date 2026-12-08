import Link from 'next/link';
import Icon from '@/components/Icon';
import FaqAccordion from '@/components/FaqAccordion';
import { TrialForm } from '@/components/Forms';
import { JsonLd, PageHero } from '@/components/ui';
import { trialFaq } from '@/data/faq';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, faqLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'TuneOnTV Free Trial: Test 4K IPTV on Your Own TV';
const description =
  'TuneOnTV free trial of the best IPTV subscription: test 50,000+ channels and 200,000+ VOD in 4K on your own TV and connection. No card, no commitment.';
const path = '/free-trial/';

export const metadata = buildMetadata({ title, description, path });

const how = [
  { icon: 'doc', title: 'Fill in three details', text: 'Give us your device, your player and the channels you want to test. It takes about a minute.' },
  { icon: 'whatsapp', title: 'Hit send in WhatsApp', text: 'The form opens WhatsApp with your details already typed for you.' },
  { icon: 'play', title: 'Watch first, decide later', text: 'We answer with trial access, and you judge the picture on your own screen and connection.' },
];

export default function FreeTrialPage() {
  const crumbs = [{ name: 'Free trial', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs), faqLd(trialFaq))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Free trial"
        title="Try TuneOnTV at home before you pay"
        lead="The only test that matters is the one at home, on your own television, over your own internet line, with the channels you really watch. TuneOnTV, which many people also search as TuneOn TV or Tuneontv, offers a free trial on request, with no card and no strings. Choose a [plan](/pricing/) afterwards only if you liked what you saw."
      />
      <section className="section">
        <div className="container trial-layout">
          <TrialForm />
          <aside className="trial-aside" aria-label="How the free trial runs">
            <h2 className="heading-style trial-aside__title">What happens next</h2>
            <ol className="mini-steps">
              {how.map((h, i) => (
                <li key={h.title}>
                  <span className="mini-steps__n" aria-hidden="true">{i + 1}</span>
                  <div>
                    <h3>{h.title}</h3>
                    <p>{h.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="card card--quiet">
              <p><Icon name="info" width="18" height="18" style={{ display: 'inline', verticalAlign: '-3px' }} /> Before you start, skim the <Link href="/blog/choose-iptv-plan/">plan length guide</Link> and the <Link href="/installation/">setup guide</Link> for your device.</p>
            </div>
          </aside>
        </div>
      </section>
      <section className="section section--alt" aria-labelledby="tfaq-title">
        <div className="container faq-split">
          <div className="section-head">
            <span className="eyebrow">The trial in brief</span>
            <h2 id="tfaq-title">Free trial questions</h2>
            <p>Missed something? <Link href="/contact/">Write to the team</Link> any time.</p>
          </div>
          <FaqAccordion items={trialFaq} />
        </div>
      </section>
    </>
  );
}
