import ContactForm from "./ContactForm";
import FaqAccordion from "./FaqAccordion";
import GooeyButton, { ArrowIcon } from "../components/GooeyButton";
import VideoPlayer from "../components/VideoPlayer";
import { SOCIAL_LINKS } from "../components/AiSocialLinks";

const SERVD = "https://servd-made-byshape.b-cdn.net/production/uploads";
const CDN = "https://made-byshape.transforms.svdcdn.com/production/uploads";

// The 9 FAQ questions and answers, verbatim from the live contact page.
const FAQS: { q: string; a: React.ReactNode }[] = [
  {
    q: "How long does a website project usually take to complete?",
    a: (
      <>
        {/* R33 (Worker B): fresh live /contact/ HTML 2026-12-09 — the
            answer is NOT a list: an intro <p> plus four "- " <p> items,
            each with the service name as a <strong> INLINE LINK
            (absolute live href, target _blank, rel noreferrer
            noopener). The /frequently-asked-questions/ page's same
            answer has NO links on live (plain <strong>), so only the
            contact copy gets them. The old <ul> with plain bullets is
            removed. <p> spacing (24px, last 0) is the scoped
            .r24-faq-answer-text p rule in FaqAccordion. */}
        <p>Timelines depend on the spec of the website project, but here are some guidelines...</p>
        <p>
          -{" "}
          <strong>
            <a href="https://madebyshape.co.uk/shopify/" target="_blank" rel="noreferrer noopener">
              Shopify
            </a>
          </strong>{" "}
          projects usually take around four weeks.
        </p>
        <p>
          -{" "}
          <strong>
            <a href="https://madebyshape.co.uk/craft-cms/" target="_blank" rel="noreferrer noopener">
              Craft CMS
            </a>
          </strong>{" "}
          projects usually take a minimum of five weeks.
        </p>
        <p>
          -{" "}
          <strong>
            <a href="https://madebyshape.co.uk/craft-commerce/" target="_blank" rel="noreferrer noopener">
              Craft Commerce
            </a>
          </strong>{" "}
          projects usually take a minimum of eight weeks.
        </p>
        <p>
          -{" "}
          <strong>
            <a href="https://madebyshape.co.uk/branding/" target="_blank" rel="noreferrer noopener">
              Branding
            </a>
          </strong>{" "}
          projects usually take around four weeks.
        </p>
      </>
    ),
  },
  {
    q: "How much does a website cost?",
    a: (
      <>
        Unfortunately, we don't have set project prices. Every brief we
        work on has different requirements which alters the spec of the job.
        So, once we've received the brief, we can give you an indication
        of the cost and timescale. We wrote this article about the{" "}
        <a href="/web-design-blog/the-importance-of-a-website-budget/">
          importance of a website budget
        </a>{" "}
        a while back and it's still relevant.
      </>
    ),
  },
  {
    q: "We have a limited budget, will you still work with us?",
    a: (
      <>
        We work with a range of clients, from start-up brands to large global
        organisations such as the NHS and Blackberry. Our mindset is that we
        want to work with clients of the same vision. If you want to improve
        your brand online and understand the way we work (and the discussions
        are of mutual understanding) then we want to work with you. In terms
        of budget, the easiest way to find out if a project is possible is to
        let us know what your budget is. That way we can advise the best way
        of spending your money. We wrote this article about the{" "}
        <a href="/web-design-blog/the-importance-of-a-website-budget/">
          importance of a website budget
        </a>{" "}
        a while back and it's still relevant.
      </>
    ),
  },
  {
    q: "Do you outsource any work?",
    a: (
      <>
        The only aspects we outsource (but offer full project management to
        the client on) are:
        <ul style={{ marginTop: 8, paddingLeft: 20 }}>
          <li>Photography</li>
          <li>Videography</li>
          <li>Social Media Campaigns</li>
        </ul>
      </>
    ),
  },
  {
    q: "What services do you offer?",
    a: "We offer a full branding service in-house here at Shape. We win awards for our websites, and in particular specialise in building websites in Craft CMS and Shopify. We also offer SEO, hosting, and Shape Support to look after your site once live. We also have content writers who understand tone of voice, messaging, and SEO.",
  },
  {
    q: "We're not based in Manchester, does that matter?",
    a: "We work with clients all over the UK... all over the world in fact. So location does not matter. We will guide you through the process and communicate clearly at certain stages via email and sometimes Zoom. If available, we are happy to have face-to-face meetings.",
  },
  {
    q: "What are your payment terms?",
    a: "We usually do 50% upfront, 25% on design sign-off, and 25% on build. But these terms can be discussed if need be. We are flexible. We just want to work with the right partner.",
  },
  {
    q: "How many meetings can we have?",
    a: "As many as you want. But we guide you through this process and ask for your feedback at certain stages. We have vast experience in delivering brand + website projects. We will go through multiple stages in a hierarchy so that you never get to a stage where you don’t feel comfortable with the progress.",
  },
  {
    q: "Can we arrange a phone call to discuss?",
    a: "Yes of course, we can schedule a traditional phone call or zoom meeting into the diary that convenient for both parties. All of our staff work from home at the moment, and occasionally go into the studio. So it's quicker to email us and organise a time for a discussion, rather than just ringing the studio number.",
  },
];

export const metadata = {
  title: "Contact Shape Web Design Studio Manchester | MadeByShape",
  description:
    "We work with businesses of all sizes, all over the world - from our studio in Manchester, UK. For all enquiries please email: hello@madebyshape.co.uk",
};

export default function ContactPage() {
  return (
    <>
      {/* Live contact hero H2: text-11vw | md:text-10vw | lg:text-9vw,
          leading-0.9, lg:indent-32 | xl:indent-48. Green scroll circle:
          w-9 h-9 | md:w-16 md:h-16 | lg:w-6vw lg:h-6vw, with the live
          diagonal arrow. */}
      <style
        dangerouslySetInnerHTML={{
          __html:
            ".contact-hero-h2{font-size:11vw;line-height:.9}@media(min-width:768px){.contact-hero-h2{font-size:10vw}}@media(min-width:1024px){.contact-hero-h2{font-size:9vw;text-indent:8rem}}@media(min-width:1280px){.contact-hero-h2{text-indent:12rem}}.contact-scroll-circle{display:inline-flex;width:36px;height:36px;border-radius:50%;align-items:center;justify-content:center;padding:0;vertical-align:middle;position:relative;top:8px}.contact-scroll-circle svg{width:20px;height:20px;fill:currentColor}@media(min-width:768px){.contact-scroll-circle{width:64px;height:64px}.contact-scroll-circle svg{width:24px;height:24px}}@media(min-width:1024px){.contact-scroll-circle{width:6vw;height:6vw;top:12px}.contact-scroll-circle svg{width:32px;height:32px}}" +
            /* Round 20 (2026-12-09, fresh live /contact/ HTML
               ~/workspace/r20/c-contact.html): the live hero is a
               justify-between row — text column w-11/16 | lg:w-12/16 |
               2xl:w-13/16 next to the video column w-6/12 | sm:w-4/12 |
               md:w-3/12 | lg:w-2/12 — inside a LEFT-padding-only wrapper
               (px-2 | sm:px-6 | xl:px-12 | 2xl:px-20 | 3xl:px-40 |
               4xl:px-60), with section padding pt-20 pb-10 | lg:pt-32
               lg:pb-16 | xl:pt-40 and a bottom border. The replica used
               a flex 1 1 420px text column + a fixed 200px video column
               inside the symmetric .container, which put the heading
               and the thumbnail at different widths/offsets from live.
               The "Contact" eyebrow is absolutely positioned at
               lg:top-4 lg:left-0 of the inner relative div on live (it
               shares the H2's top row; the H2's indent clears it), not
               in flow above the H2 — i.e. at the H2's content-box left
               edge, so the replica tracks the text column's padding
               (round 22) rather than left:0. */
            ".contact-hero{padding:80px 0 40px}@media(min-width:1024px){.contact-hero{padding:128px 0 64px}}@media(min-width:1280px){.contact-hero{padding:160px 0 64px}}.contact-hero-wrap{padding:0 8px}@media(min-width:640px){.contact-hero-wrap{padding:0 24px}}@media(min-width:1280px){.contact-hero-wrap{padding:0 48px}}@media(min-width:1450px){.contact-hero-wrap{padding:0 80px}}@media(min-width:1800px){.contact-hero-wrap{padding:0 160px}}@media(min-width:2100px){.contact-hero-wrap{padding:0 240px}}.contact-hero-row{display:flex;justify-content:space-between;width:100%;border-bottom:1px solid #f3f4f6;padding-bottom:40px}.contact-hero-textcol{position:relative;padding:0 8px;width:68.75%;margin-bottom:40px}@media(min-width:1024px){.contact-hero-textcol{width:75%;margin-bottom:0;padding:0 12px}}@media(min-width:1280px){.contact-hero-textcol{padding:0 16px}}@media(min-width:1450px){.contact-hero-textcol{width:81.25%}}.contact-hero-videocol{padding:0 8px;width:50%}@media(min-width:640px){.contact-hero-videocol{width:33.333%}}@media(min-width:768px){.contact-hero-videocol{width:25%}}@media(min-width:1024px){.contact-hero-videocol{width:16.667%;padding:0 12px}}@media(min-width:1280px){.contact-hero-videocol{padding:0 16px}}" +
            /* Round 22: live /contact/ eyebrow (fresh live HTML) is lg:absolute
               lg:top-4 lg:left-0 of the inner relative div, so its left
               edge sits at the H2's content-box left edge — 64px @1440,
               176px @1920 — not at the text column's border-box edge.
               The replica had left:0 (x=48 @1440, x=160 @1920). Track the
               text column's own padding-left instead (12px @1024,
               16px @1280+). Top stays 16px = live's lg:top-4. */
            ".contact-hero-eyebrow{margin-bottom:12px}@media(min-width:1024px){.contact-hero-eyebrow{position:absolute;top:16px;left:12px;margin-bottom:0}}@media(min-width:1280px){.contact-hero-eyebrow{left:16px}}" +
            /* Round 21 (2026-12-09, fresh live /contact/ HTML + live
               stylesheet app-1ce29d0770.css): live's form section has NO
               top padding — its wrapper is `pb-20 | lg:pb-24 | 2xl:pb-32
               | 4xl:pb-40` (bottom only: 80/96/128/160px) — and the inner
               flex row carries `lg:-mt-4` (-16px at >=1024). The replica
               instead got globals `section{padding:96px 0}` (+96px) plus
               `.contact-wrap{margin-top:48px}` (+48px), pushing the form
               intro ~160px below live. Page-scoped overrides (globals.css
               untouched): top padding 0, live's bottom padding scale, and
               the -16px row offset. Hero padding/geometry untouched
               (round 20 verified it exact). */
            ".contact{padding:0 0 80px}@media(min-width:1024px){.contact{padding:0 0 96px}}@media(min-width:1450px){.contact{padding:0 0 128px}}@media(min-width:2100px){.contact{padding:0 0 160px}}.contact-wrap{margin-top:0}@media(min-width:1024px){.contact-wrap{margin-top:-16px}}" +
            /* Round 24 (item 11): live intro paragraph is near-black
               (#010202, 18px, weight 300 — fresh live /contact/ HTML +
               live-render measurement 2026-12-09); the replica's
               .contact-info p rule colours it muted grey. Only the FIRST
               <p> (the intro) changes — y stays 614. */
            ".contact-info p:first-of-type{color:#010202}" +
            /* Round 24 (item 15): live /contact/ FAQ is a two-column row
               (fresh live /contact/ HTML 2026-12-09): left col lg:w-5/16
               (sticky lg:top-32) with the eyebrow, the "The answers to
               your questions." H2 and the lime gooey "View all FAQs"
               button stacked (space-y-3 | lg:space-y-5); right col
               lg:w-10/16 | xl:w-9/16 with the grey cards. The replica's
               row sits in the .container content box (1568 wide at 1920,
               starting x=176); live's row is 1600 wide starting x=160
               with 16px column padding, so live's eyebrow sits at x=176
               and its first card at x=876. The 5/16 + 9/16 fractions
               with a 14px left padding on the right column reproduce
               both x-positions exactly at 1920 (left content 176, first
               card 176+1568-882+14=876, card width 868). */
            ".contact-faq-row{display:flex;flex-wrap:wrap;justify-content:space-between}.contact-faq-left{flex:0 0 100%;box-sizing:border-box;margin-bottom:40px}.contact-faq-left-inner{position:static}.contact-faq-left-col{display:flex;flex-direction:column;align-items:flex-start;gap:12px}.contact-faq-right{flex:0 0 100%;box-sizing:border-box}@media(min-width:1024px){.contact-faq-left{flex-basis:31.25%;margin-bottom:0}.contact-faq-left-inner{position:sticky;top:128px;left:0}.contact-faq-left-col{gap:20px}.contact-faq-right{flex-basis:62.5%}}@media(min-width:1280px){.contact-faq-right{flex-basis:56.25%;padding-left:14px}}" +
            /* Round 24 (item 15): live FAQ H2 is text-2xl | md:text-3xl |
               xl:text-4xl | 4xl:text-5xl (24/30/36/48px at breakpoints
               768/1280/1800), tracking-tight, leading-none, weight 400,
               #010202, max-w-lg | lg:max-w-none (live-render measurement
               2026-12-09: 48px/400 at 1920, 2 lines, w=468). The
               replica's .section-title (clamp 36–56px, 700) is wrong
               here, so the H2 gets its own class. */
            ".contact-faq-h2{font-size:24px;line-height:1;letter-spacing:-0.025em;font-weight:400;color:#010202;margin:0;max-width:512px;text-wrap:balance}@media(min-width:768px){.contact-faq-h2{font-size:30px}}@media(min-width:1280px){.contact-faq-h2{font-size:36px;max-width:none}}@media(min-width:1800px){.contact-faq-h2{font-size:48px}}" +
            /* Round 25 (item 7, fresh live /contact/ HTML
               ~/workspace/r25/live-html/contact.html, 2026-12-09): the
               "Our Manchester Studio" block is a SIDE-BY-SIDE GREY CARD,
               not a stacked section. Live structure: outer wrapper
               `w-full pb-20 | lg:pb-24 | 2xl:pb-32 | 4xl:pb-40` (bottom
               padding only, 80/96/128/160), outer padding px-2 | sm:px-6
               | xl:px-12 | 2xl:px-20 | 3xl:px-40 | 4xl:px-60, inner
               px-2 | lg:px-3 | xl:px-4, then the card `w-full bg-gray-50
               rounded-2xl transform-gpu flex flex-wrap justify-between
               p-8 | lg:rounded-3xl lg:p-10` (grey #f5f5f5 =
               var(--panel), radius 16/24, padding 32/40). Left column
               `w-full | lg:w-6/16 lg:py-12` (37.5% + 48px vertical
               padding at lg); right column `w-full h-60 relative
               overflow-hidden transform-gpu rounded-xl mt-10 bg-gray-100
               | md:h-80 | lg:rounded-2xl lg:mt-0 lg:h-auto lg:w-9/16`
               (56.25% wide, height 240/320 below lg, stretches to the
               card height at lg) with the HR-18 photo absolute inset-0
               object-cover. The H2 is text-2xl | md:text-3xl |
               xl:text-4xl | 4xl:text-5xl (24/30/36/48), weight 400,
               leading-none, tracking-tight, text-balance, mb-3, #010202
               — NOT the bold .section-title. The intro sits in
               `w-full relative mb-5 | lg:max-w-sm lg:mb-10` (384px max
               at lg), its <p> text-base | xl:text-md (16/18px), weight
               300, leading-7 (28px), mb-6, #010202. Address + Follow us
               are `w-full flex flex-col space-y-5 mb-10 | md:space-y-0
               md:flex-row md:space-x-5` (column gap 20 below md, row
               gap 20 at md, mb-10), two flex-1 columns; the address
               carries live's 12px pin icon (flex-shrink-0 pt-1.5) and
               the socials are the same 32px lime circles as the replica
               already had. "Get directions" is live's dark gooey pill
               (bg-gray-600 = #010202, py-2 px-5) + w-9 h-9 icon circle,
               built with the same raw gooey-btn pattern + inline
               overrides as the page's "View all FAQs" button. The FAQ
               section below uses live's identical pb-only wrapper, so
               it gets the same treatment (its 96px global top padding
               and the container's inline paddingBottom:96 are removed);
               the FAQ row itself is untouched. */
            ".contact-studio-sec{padding:0 0 80px}@media(min-width:1024px){.contact-studio-sec{padding:0 0 96px}}@media(min-width:1450px){.contact-studio-sec{padding:0 0 128px}}@media(min-width:2100px){.contact-studio-sec{padding:0 0 160px}}.contact-studio-inner{padding:0 8px}@media(min-width:1024px){.contact-studio-inner{padding:0 12px}}@media(min-width:1280px){.contact-studio-inner{padding:0 16px}}.contact-studio-card{display:flex;flex-wrap:wrap;justify-content:space-between;width:100%;background:var(--panel);border-radius:16px;padding:32px}@media(min-width:1024px){.contact-studio-card{border-radius:24px;padding:40px}}.contact-studio-left{width:100%}@media(min-width:1024px){.contact-studio-left{width:37.5%;padding-top:48px;padding-bottom:48px}}.contact-studio-h2{font-size:24px;line-height:1;letter-spacing:-0.025em;font-weight:400;color:#010202;margin:0 0 12px;text-wrap:balance}@media(min-width:768px){.contact-studio-h2{font-size:30px}}@media(min-width:1280px){.contact-studio-h2{font-size:36px}}@media(min-width:1800px){.contact-studio-h2{font-size:48px}}.contact-studio-intro{width:100%;position:relative;margin-bottom:20px}@media(min-width:1024px){.contact-studio-intro{max-width:384px;margin-bottom:40px}}.contact-studio-intro p{font-size:16px;font-weight:300;line-height:28px;color:#010202;margin:0 0 24px}@media(min-width:1280px){.contact-studio-intro p{font-size:18px}}.contact-studio-row{display:flex;flex-direction:column;gap:20px;width:100%;margin-bottom:40px}@media(min-width:768px){.contact-studio-row{flex-direction:row;gap:20px}}.contact-studio-col{flex:1;min-width:0}.contact-studio-label{color:var(--muted);font-weight:300;margin-bottom:8px}.contact-studio-addr{display:flex;gap:12px}.contact-studio-pin{flex-shrink:0;padding-top:6px;color:#010202}.contact-studio-photo{position:relative;width:100%;height:240px;overflow:hidden;border-radius:12px;margin-top:40px;background:var(--panel)}@media(min-width:768px){.contact-studio-photo{height:320px}}@media(min-width:1024px){.contact-studio-photo{width:56.25%;height:auto;margin-top:0;border-radius:16px}}.contact-studio-photo img{position:absolute;top:0;left:0;width:100%;height:100%;object-fit:cover;object-position:center;display:block}.contact-faq-sec{padding:0 0 80px}@media(min-width:1024px){.contact-faq-sec{padding:0 0 96px}}@media(min-width:1450px){.contact-faq-sec{padding:0 0 128px}}@media(min-width:2100px){.contact-faq-sec{padding:0 0 160px}}" +
            /* Round 26 (Worker C — /contact FAQ depth; fresh live
               /contact/ HTML + live app.css): live's studio address
               label and address <p> run at body leading 1.5 (24px);
               the replica inherited 1.6 (25.6px), making the
               address/follow row 136px tall vs live's 128 and the
               studio card 600 vs live's 592. -8px. */
            ".contact-studio-label{line-height:24px}.contact-studio-addr p{line-height:24px}" +
            /* Round 28 (item 7 — check 27's /contact FAQ "regression"):
               the FAQ left column is sticky (top 128, round 24), but
               globals.css sets `html, body { overflow-x: hidden }` and
               overflow-x:hidden on BODY traps position:sticky in Chrome
               — round 21 found the same trap for the homepage hero pill
               and fixed it the same way. Locally the replica H2 scrolled
               to viewport y -82.8 at scrollY 2000 while live's stuck at
               172 — exactly check 27's replica-y~0 vs live-y~120-220.
               Same pattern as round 21: override BODY only to
               overflow-x:visible; html keeps overflow-x:hidden so the
               viewport still clips horizontal overflow (no horizontal
               scrollbar: scrollWidth stays 1920 at 1920). docY is
               unchanged (1917.2); only the stick-on-scroll behaviour is
               restored. NOTE: this is the same root cause behind the
               other sticky columns site-wide (FAQ page, careers share
               rail, privacy, blog share rail) — those need the same
               one-line override on their own pages, or a globals.css
               change (coordinator call, not this page). */
            "body{overflow-x:visible}",
        }}
      />
      <section className="page-hero contact-hero">
        <div className="contact-hero-wrap">
          <div className="contact-hero-row">
            <div className="contact-hero-textcol">
              {/* Live contact hero: the H1 is the SMALL "• Contact" eyebrow
                  (inline size overrides .page-hero h1's giant clamp), then the
                  LARGE H2 "It's nice to meet ya" with the scroll-down arrow. */}
              <h1
                className="section-label contact-hero-eyebrow"
                style={{ fontSize: 15, fontWeight: 500, lineHeight: 1.4 }}
              >
                <span className="dot" /> Contact
              </h1>
              <h2 className="contact-hero-h2">
                It's nice to <br /> meet ya{" "}
                <a
                  href="#contact-form"
                  className="btn btn-primary contact-scroll-circle"
                  aria-label="Scroll to next section"
                >
                  <span className="sr-only">Scroll to next section</span>
                  <svg viewBox="0 0 384 512" aria-hidden="true">
                    <path d="M344 416h8V160h-16v228.7L53.7 106.3l-5.7-5.6L36.7 112l5.7 5.7L324.7 400H96v16h248z" />
                  </svg>
                </a>
              </h2>
            </div>
            <div className="contact-hero-videocol">
              <VideoPlayer
                src={`${SERVD}/videos/C-240304%20-%20Shape%20-%20P1.mp4`}
                portrait
              />
            </div>
          </div>
        </div>
      </section>

      <section className="contact" id="contact-form">
        <div className="container">
          <div className="contact-wrap">
            <div className="contact-info">
              <p>
                For general enquiries, please fill out the form to get in
                touch. Alternatively, if you know your project details — head
                over to our project planner for a more refined step-by-step
                process.
              </p>
              <div style={{ marginTop: 24 }}>
                {/* R46 Worker C (item 14): live's planner link is the
                    standard gooey button — lime pill + 36px arrow circle
                    merged via #buttonFilter. The old plain .btn had no
                    arrow; the filter is defined once in SiteNav (item 12). */}
                <GooeyButton href="/project-planner/">
                  Go to Project Planner
                </GooeyButton>
              </div>
              <p style={{ marginTop: 24 }}>
                Hate contact forms?{" "}
                <a href="mailto:hello@madebyshape.co.uk">
                  hello@madebyshape.co.uk
                </a>
              </p>
            </div>

            <ContactForm />
          </div>
        </div>
      </section>

      {/* Round 25 (item 7): rebuilt as live's side-by-side grey card
          (fresh live /contact/ HTML 2026-12-09) — see the
          .contact-studio-* rules in the <style> block above for the
          live classes/values. Live DOM order inside the card: H2 →
          intro → "Studio Address" + address → "Follow us" + socials →
          "Get directions" → studio photo HR-18 (right column, the only
          studio photo on the live contact page). "Our Manchester Studio"
          appears exactly ONCE, as the h2 below — no eyebrow label above
          it. "Follow us" appears exactly ONCE on the page. */}
      <section className="contact-studio-sec">
        <div className="container-outer">
          <div className="contact-studio-inner">
            <div className="contact-studio-card">
              <div className="contact-studio-left">
                <h2 className="contact-studio-h2">Our Manchester Studio</h2>
                <div className="contact-studio-intro">
                  <p>
                    Just a short drive from Manchester city centre, our Studio is in a
                    very convenient location, near two train stations, a motorway, and
                    the east Lancashire road.
                  </p>
                </div>
                <div className="contact-studio-row">
                  <div className="contact-studio-col">
                    {/* Live renders "Studio Address" as a plain grey div
                        label above the address, not a heading. */}
                    <div className="contact-studio-label">Studio Address</div>
                    <div className="contact-studio-addr">
                      <span className="contact-studio-pin" aria-hidden="true">
                        <svg width={12} height={16} viewBox="0 0 384 512" fill="currentColor" aria-hidden="true">
                          <path d="M192 512s192-208 192-320C384 86 298 0 192 0S0 86 0 192c0 112 192 320 192 320zm0-384a64 64 0 110 128 64 64 0 110-128z" />
                        </svg>
                      </span>
                      <p>
                        MadeByShape
                        <br />
                        1 Gibfield Park Avenue
                        <br />
                        Atherton Manchester
                        <br />
                        M46 0SU
                      </p>
                    </div>
                  </div>
                  {/* "Follow us" lives in the Studio section on the live
                      page. Live renders it as PLAIN TEXT, not a heading —
                      <div class="text-gray-400 font-light mb-2">Follow
                      us</div> — and the five socials as icon-only lime
                      32px circles, no visible text, sr-only "MadeByShape"
                      + brand SVG. */}
                  <div className="contact-studio-col">
                    <div className="contact-studio-label">Follow us</div>
                    <ul style={{ listStyle: "none", padding: 0, display: "flex", gap: 6, flexWrap: "wrap" }}>
                      {SOCIAL_LINKS.map((s) => (
                        <li key={s.href}>
                          <a
                            href={s.href}
                            target="_blank"
                            rel="noreferrer"
                            style={{
                              display: "inline-flex",
                              alignItems: "center",
                              justifyContent: "center",
                              background: "var(--lime)",
                              color: "var(--text)",
                              borderRadius: 999,
                              width: 32,
                              height: 32,
                            }}
                          >
                            <span className="sr-only">MadeByShape</span>
                            <svg width={14} height={14} viewBox={s.viewBox} fill="currentColor" aria-hidden="true">
                              <path d={s.path} />
                            </svg>
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                {/* Live "Get directions" is the dark gooey pill
                    (bg-gray-600 = #010202, py-2 px-5) + w-9 h-9 icon
                    circle — same raw gooey-btn pattern + inline
                    overrides as the page's "View all FAQs" button. */}
                <a
                  href="https://maps.app.goo.gl/2rmk5J3Fh5z1YLFPA"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="gooey-btn dark"
                >
                  <span className="gooey-pill" style={{ fontSize: 16, padding: "8px 20px" }}>
                    Get directions
                  </span>
                  <span className="gooey-chip" style={{ width: 36, height: 36 }}>
                    <ArrowIcon />
                  </span>
                </a>
              </div>
              <div className="contact-studio-photo">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`${CDN}/images/India-2022/Empty-Studio/Shape-April-2022-HR-18.jpg?w=1200&h=675&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651142707&s=7f354cbc73b99c48d00b94395023dfc9`}
                  alt="Shape April 2022 HR 18"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="contact-faq-sec">
        <div className="container">
          {/* Live contact has the HR-18 studio photo exactly ONCE (in "Our
              Manchester Studio" above) — the duplicate standalone copy that
              used to sit here was removed (round 11). The FAQ block below
              stays: the live page has "Anything else?" / "The answers to
              your questions." here. */}
          {/* Round 24 (item 15): live's FAQ is a TWO-COLUMN row — left
              sticky col (eyebrow + H2 + lime gooey "View all FAQs") and
              right col of grey cards — not the replica's old full-width
              list. The "View all FAQs" button is live's gooey pill +
              arrow chip (16px text, 8px 20px pill, 36px chip; live
              164.8x36 at 1920). The H2 break after "to" is forced with a
              <br> — live's own source breaks there and its 468px column
              wraps the same way; the replica's 490px column might not. */}
          <div className="contact-faq-row">
            <div className="contact-faq-left">
              <div className="contact-faq-left-inner">
                <div className="contact-faq-left-col">
                  <h2 className="section-label" style={{ marginTop: 0, marginBottom: 0, fontSize: 16, fontWeight: 400 }}>
                    <span className="dot" /> Anything else?
                  </h2>
                  <h2 className="contact-faq-h2">The answers to your questions.</h2>
                  <a href="/frequently-asked-questions/" className="gooey-btn">
                    <span className="gooey-pill" style={{ fontSize: 16, padding: "8px 20px" }}>
                      View all FAQs
                    </span>
                    <span className="gooey-chip" style={{ width: 36, height: 36 }}>
                      <ArrowIcon />
                    </span>
                  </a>
                </div>
              </div>
            </div>
            <div className="contact-faq-right">
              <FaqAccordion faqs={FAQS} />
            </div>
          </div>
          {/* Live contact (r18/live-contact.html) has NO second social set
              after the FAQs: the five links after the FAQ answers in the
              live HTML (offset ~111648) are the FOOTER panel's left-edge
              column (inside <footer> at 105192–138271), not a post-FAQ
              set — the replica's duplicate set here is removed in round
              18, bringing the page total to 10 (5 "Follow us" + 5 footer),
              as live. */}
        </div>
      </section>

    </>
  );
}
