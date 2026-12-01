// Public marketing page for the instant WhatsApp lead follow-up offer.
// Lives OUTSIDE the (app) route group and is listed in middleware's
// isPublicRoute so signed-out visitors can read it. Pricing numbers
// below mirror lib/plans.ts and the $149 setup service in
// app/api/billing/setup-service — update them together.

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Bricolage_Grotesque,
  Instrument_Sans,
  JetBrains_Mono,
} from "next/font/google";
import { PLANS } from "@/lib/plans";
import s from "./page.module.css";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["500", "700", "800"],
  variable: "--font-display",
  display: "swap",
});
const body = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});
const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

// Hosted n8n demo form: submitting it with your own number sends the
// real WhatsApp welcome template. Keep the n8n workflow published.
const DEMO_FORM_URL = "https://duzman.app.n8n.cloud/form/lead-form";
const SETUP_FEE = 149;
// GHL calendar (Beststartbiz → "SwiftReach Setup Call", 20 min).
const BOOKING_URL = "https://api.leadconnectorhq.com/widget/booking/GcMLVrkbuTkcMZ8goqos";

export const metadata: Metadata = {
  title: "Instant WhatsApp replies for every lead",
  description:
    "SwiftReach sends an instant WhatsApp message to every new lead from your website, Facebook and Instagram lead ads, or GoHighLevel, and alerts you the moment they reply.",
  alternates: { canonical: "https://swiftreach.app/lead-follow-up" },
};

const PAID_PLANS = [PLANS.starter, PLANS.growth, PLANS.pro];

function formatLimit(n: number | null): string {
  return n === null ? "Unlimited" : n.toLocaleString("en-US");
}

export default function LeadFollowUpPage() {
  return (
    <div className={`${s.page} ${display.variable} ${body.variable} ${mono.variable}`}>
      <div className={s.wrap}>
        <header className={s.nav}>
          <Link className={s.logo} href="/" aria-label="SwiftReach home">
            <Image src="/swiftreach-mark.png" alt="" width={32} height={32} className={s.logoMark} priority />
            SwiftReach
          </Link>
          <nav className={s.navLinks}>
            <a className={s.navLink} href={BOOKING_URL}>
              Book a call
            </a>
            <Link className={s.navLink} href="/sign-in">
              Sign in
            </Link>
          </nav>
        </header>

        <main className={s.hero}>
          <div className={s.heroCopy}>
            <span className={s.eyebrow}>WhatsApp lead follow-up</span>
            <h1>
              Reply to every lead on WhatsApp <em>in seconds.</em>
            </h1>
            <p className={s.lede}>
              SwiftReach sends an instant, personalised WhatsApp message to every new lead from your
              website, Facebook and Instagram lead ads, or GoHighLevel. Then it alerts you the moment
              they reply.
            </p>
            <div className={s.btns}>
              <a className={`${s.btn} ${s.btnPrimary}`} href={DEMO_FORM_URL}>
                See it work on your phone →
              </a>
              <Link className={`${s.btn} ${s.btnGhost}`} href="/sign-up">
                Start free
              </Link>
            </div>
            <div className={s.trust}>
              <span>Official WhatsApp Business Platform</span>
              <span>STOP opt-out built in</span>
              <span>Works with GoHighLevel</span>
            </div>
          </div>

          <div className={s.stage}>
            <div className={`${s.speed} ${s.seq} ${s.s3}`}>
              <strong>2 sec</strong>form → WhatsApp
            </div>
            <div
              className={s.phone}
              role="img"
              aria-label="Example: a lead submits a form and receives a WhatsApp message two seconds later"
            >
              <div className={s.screen}>
                <div className={s.chatTop}>
                  <div className={s.avatar}>B</div>
                  <div>
                    <b>Best Start Business</b>
                    <small>Business account</small>
                  </div>
                </div>
                <div className={s.chatBody}>
                  <div className={`${s.formCard} ${s.seq} ${s.s1}`}>
                    <div className={s.row}>Name <b>Ada Okafor</b></div>
                    <div className={s.row}>WhatsApp <b>+1 310 555 0142</b></div>
                    <div className={s.row}>Interested in <b>Free consultation</b></div>
                    <div className={s.ok}>✓ Form submitted · 9:41:03 PM</div>
                  </div>
                  <span className={`${s.sys} ${s.seq} ${s.s2}`}>TODAY</span>
                  <div className={`${s.bubble} ${s.seq} ${s.s3}`}>
                    Hi Ada, thanks for contacting Best Start Business! We&apos;ve received your inquiry
                    and will get back to you shortly. Feel free to reply here with any questions.
                    <div className={s.meta}>9:41:05 PM</div>
                  </div>
                  <div className={`${s.bubble} ${s.bubbleOut} ${s.seq} ${s.s4}`}>
                    Great, can someone call me tomorrow morning?
                    <div className={s.meta}>
                      9:43 PM <span className={s.ticks}>✓✓</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className={`${s.alert} ${s.seq} ${s.s5}`}>
              <b>Ada replied on WhatsApp</b>
              &ldquo;Great, can someone call me tomorrow morning?&rdquo; · tagged{" "}
              <span className={s.tag}>wa-replied</span>
            </div>
          </div>
        </main>
      </div>

      <section className={s.section}>
        <div className={`${s.wrap} ${s.problem}`}>
          <div className={s.secHead}>
            <span className={s.eyebrow}>The problem</span>
            <h2>You paid for the lead. Then it went cold.</h2>
            <p className={s.lede}>
              Most leads don&apos;t go cold because of price. They go cold because the reply came too
              late, or never came.
            </p>
            <p className={s.pull}>
              The business that replies first usually wins the conversation. SwiftReach makes sure
              that&apos;s you.
            </p>
          </div>
          <div className={s.timeline} aria-label="A typical slow follow-up">
            <div className={s.tl}><time>Tue 9:04 PM</time>A lead fills in your Facebook form.</div>
            <div className={s.tl}><time>Tue 9:20 PM</time>They fill in two competitors&apos; forms too.</div>
            <div className={`${s.tl} ${s.tlBad}`}><time>Wed 10:15 AM</time>You see the email and call. Voicemail.</div>
            <div className={`${s.tl} ${s.tlBad}`}><time>Wed 2:40 PM</time>They already booked with whoever answered first.</div>
          </div>
        </div>
      </section>

      <section className={`${s.section} ${s.band}`}>
        <div className={s.wrap}>
          <div className={`${s.secHead} ${s.secHeadSpaced}`}>
            <span className={s.eyebrow}>How it works</span>
            <h2>Three steps, no manual work.</h2>
          </div>
          <div className={s.steps}>
            <div className={s.step}>
              <span className={s.n}>STEP 1</span>
              <h3>A lead comes in</h3>
              <p>From your website form, a Facebook or Instagram lead ad, or a GoHighLevel form.</p>
            </div>
            <div className={s.step}>
              <span className={s.n}>STEP 2</span>
              <h3>They get a WhatsApp message</h3>
              <p>Personalised with their name and your business, sent from your own WhatsApp Business number within seconds, day or night.</p>
            </div>
            <div className={s.step}>
              <span className={s.n}>STEP 3</span>
              <h3>You hear the moment they reply</h3>
              <p>An email alert with their message and a one-tap link to the chat, so you&apos;re talking while they&apos;re still interested.</p>
            </div>
          </div>
        </div>
      </section>

      <section className={s.section}>
        <div className={s.wrap}>
          <div className={`${s.secHead} ${s.secHeadSpaced}`}>
            <span className={s.eyebrow}>What you get</span>
            <h2>Everything after the first message is handled too.</h2>
          </div>
          <div className={s.features}>
            <div className={s.feat}><h3>Instant WhatsApp welcome</h3><p>Every consented lead gets a Meta-approved, personalised message within seconds, 24/7.</p></div>
            <div className={s.feat}><h3>Real-time alerts</h3><p>Email notifications for every new lead and every reply, with the lead&apos;s details and a link to open the chat.</p></div>
            <div className={s.feat}><h3>Delivered, read, replied</h3><p>See exactly who opened your message and who answered, for every lead.</p></div>
            <div className={s.feat}><h3>One automatic follow-up</h3><p>Leads who read your message but don&apos;t reply within 24 hours get a single polite follow-up. Never more.</p></div>
            <div className={s.feat}>
              <h3>GoHighLevel sync</h3>
              <p>
                Contacts are tagged as things happen, ready for smart lists and workflows.
                <br />
                <span className={s.tag}>whatsapp-lead</span>
                <span className={s.tag}>wa-read</span>
                <span className={s.tag}>wa-replied</span>
                <span className={s.tag}>wa-opted-out</span>
              </p>
            </div>
            <div className={s.feat}><h3>Compliant by default</h3><p>Messages only leads who consented on your form. A reply of STOP adds them to your do-not-contact list instantly, and sets DND in GoHighLevel.</p></div>
          </div>
        </div>
      </section>

      <section className={`${s.section} ${s.band}`}>
        <div className={`${s.wrap} ${s.split}`}>
          <div className={s.secHead}>
            <span className={s.eyebrow}>Connects to</span>
            <h2>Works with the forms you already use.</h2>
            <div className={s.chips}>
              {["Website forms", "Facebook Lead Ads", "Instagram Lead Ads", "GoHighLevel", "WordPress", "Webflow", "Zapier", "Make", "n8n"].map((c) => (
                <span key={c} className={s.chip}>{c}</span>
              ))}
            </div>
          </div>
          <div>
            <span className={s.eyebrow}>Built for</span>
            <ul className={s.who}>
              <li><b>Real estate</b><span>Reply to property enquiries before other agents do.</span></li>
              <li><b>Clinics &amp; med spas</b><span>Turn enquiries into booked consultations.</span></li>
              <li><b>Coaches &amp; courses</b><span>Follow up with every webinar or ad sign-up.</span></li>
              <li><b>Home services</b><span>Catch quote requests while the customer is still deciding.</span></li>
              <li><b>Agencies</b><span>Add instant WhatsApp follow-up to every client funnel.</span></li>
            </ul>
          </div>
        </div>
      </section>

      <section className={s.section}>
        <div className={s.wrap}>
          <div className={s.offer}>
            <div className={s.secHead}>
              <span className={s.eyebrow}>Done-for-you setup</span>
              <h2>Live in 24 hours. We set it up with you.</h2>
              <p className={s.lede}>
                We connect your forms, prepare your WhatsApp templates, and test everything with your
                own phone. You just watch the leads come in.
              </p>
              <ul className={s.checks}>
                <li>Connect your website, Facebook Lead Ads or GoHighLevel</li>
                <li>Write your welcome and follow-up templates and submit them to Meta</li>
                <li>Set up reply alerts and CRM tagging</li>
                <li>A live end-to-end test before you go live</li>
              </ul>
            </div>
            <div className={s.priceCard}>
              <span className={s.eyebrow}>One-time setup</span>
              <div className={s.amt}>${SETUP_FEE} <small>once</small></div>
              <p className={s.fine}>
                Then any paid SwiftReach plan below. API access, which powers instant lead replies,
                starts on {PLANS.starter.name}.
              </p>
              <a className={`${s.btn} ${s.btnPrimary}`} href={BOOKING_URL}>Book a setup call →</a>
              <p className={s.fine}>
                Free 20-minute call. Prefer to do it yourself? <Link href="/sign-up">Start free</Link>.
              </p>
            </div>
          </div>

          <div className={s.tablewrap}>
            <table className={s.plans}>
              <thead>
                <tr><th>Plan</th><th>Price</th><th>Messages / month</th><th>API keys</th><th>Automations</th></tr>
              </thead>
              <tbody>
                {PAID_PLANS.map((p) => (
                  <tr key={p.id} className={p.id === "growth" ? s.hl : undefined}>
                    <td>{p.name}</td>
                    <td>${p.monthlyPrice}/mo</td>
                    <td>{formatLimit(p.limits.messagesPerMonth)}</td>
                    <td>{formatLimit(p.limits.apiKeys)}</td>
                    <td>{formatLimit(p.limits.automations)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={s.fine}>
            Annual plans include two months free. WhatsApp conversation fees are charged by Meta to
            your WhatsApp Business account.
          </p>
        </div>
      </section>

      <section className={`${s.section} ${s.band}`}>
        <div className={s.wrap}>
          <div className={`${s.secHead} ${s.secHeadSpaced}`}>
            <span className={s.eyebrow}>Questions</span>
            <h2>Before you start</h2>
          </div>
          <div className={s.faq}>
            {FAQ.map(([q, a]) => (
              <details key={q}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className={s.section}>
        <div className={`${s.wrap} ${s.closing}`}>
          <span className={s.eyebrow}>Try it now</span>
          <h2>Your next lead could get a reply in 2 seconds.</h2>
          <p className={s.lede}>Fill in the demo form with your own number and watch your phone.</p>
          <div className={s.btns}>
            <a className={`${s.btn} ${s.btnPrimary}`} href={DEMO_FORM_URL}>Try the live demo →</a>
            <a className={`${s.btn} ${s.btnGhost}`} href={BOOKING_URL}>Book a setup call</a>
          </div>
        </div>
      </section>

      <footer className={s.footer}>
        <div className={`${s.wrap} ${s.footerRow}`}>
          <span>© {new Date().getFullYear()} SwiftReach · swiftreach.app</span>
          <nav aria-label="Legal" className={s.footerNav}>
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
            <Link href="/data-deletion">Data deletion</Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}

const FAQ: Array<[string, string]> = [
  ["Do I need a WhatsApp Business account?", "You need a number on the WhatsApp Business Platform. We'll help you connect one during setup."],
  ["Is this allowed by WhatsApp?", "Yes. SwiftReach uses the official WhatsApp Business Platform and Meta-approved message templates, and it only messages leads who gave consent on your form."],
  ["What if someone doesn't want messages?", "They reply STOP. They're added to your do-not-contact list immediately and never messaged again. In GoHighLevel, the contact is also tagged and set to DND."],
  ["Will it work with my CRM?", "GoHighLevel is supported natively with live tags and DND sync. Other CRMs connect through Zapier, Make or n8n."],
  ["How fast is \"instant\"?", "Typically a few seconds after the form is submitted, at any hour."],
  ["Can I try it before paying?", "Yes. Fill in the live demo form with your own WhatsApp number and you'll receive the message yourself."],
];
