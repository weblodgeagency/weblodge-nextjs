// Frequently Asked Questions — Round 24 rebuild from fresh live
// /frequently-asked-questions/ HTML (2026-12-09). Live layout: sticky
// left column (eyebrow + H2 + "Get in touch now" gooey button, 5/16)
// beside a 9/16 accordion column with three groups — General,
// Working with Shape, Other Questions — 12 items total. Each item is a
// grey rounded card whose button expands its answer; buttons carry NO
// aria-expanded / [collapsed] state (live has none — same finding as
// the /contact FAQ). Live scopes: General + Working with Shape share
// one Alpine active state, Other Questions has its own — mirrored here
// with two useState hooks. Live values @1920 (saved live HTML + CSS,
// rendered locally): eyebrow x=176 y=160, H2 48px/2 lines x=176 y=204,
// CTA x=176 y=320, first button x=876 w=868 h=80, h3 20px, circle 32px
// at x=1688, group H2s 32px at x=876, open first answer 260px tall
// (last paragraph's mb-6 is zeroed by live's global
// `p:last-of-type{margin-bottom:0}` rule — replicated below).
// Live Tailwind scale (custom): text-lg=20px, text-2xl=32px,
// text-4xl=48px, text-md=18px, bg-gray-50=#f5f5f5, bg-gray-600=#010202,
// rounded-3xl=24px.
// Round 34 (Worker C): this component is shared with /branding-faqs/
// (same live layout, different eyebrow + question set — props below,
// defaults keep /frequently-asked-questions/ unchanged). Two
// corrections from fresh live HTML of BOTH faq pages (2026-12-09):
// (1) live omits mb-4 ONLY on the last card of each Alpine scope
// (items 9 and 11 on both pages), NOT on the last card of each group
// — so section 1's groups share ONE wrapper div and :last-child only
// zeroes the section's final card; (2) a later group's H2 is
// "mb-3 | lg:mb-5mt-10 | lg:mt-16" on live — mt-0 below lg, mt-64 at
// lg (the old mt-40 base was a replica invention).
"use client";

import { useState, Fragment } from "react";
import type { ReactNode } from "react";
import GooeyButton from "../components/GooeyButton";

export type FaqItem = { id: string; q: string; a: ReactNode[] };
export type FaqGroup = { title: string; items: FaqItem[] };

// Live Q&A verbatim from fresh live HTML (2026-12-09). Answer links
// use the replica's relative slugs (live's absolute madebyshape.co.uk
// hrefs); the "Do you outsource" answer is an intro paragraph plus
// three one-line paragraphs on live, not a list.
const GROUPS: FaqGroup[] = [
  {
    title: "General",
    items: [
      {
        id: "421001",
        q: "How long does a website project usually take to complete?",
        a: [
          <>Timelines depend on the spec of the website project, but here's some guidelines...</>,
          <>- <strong>Shopify</strong> projects usually take around 4 weeks.</>,
          <>- <strong>Craft CMS</strong> projects usually take a minimum of 5 weeks.</>,
          <>- <strong>Craft Commerce</strong> projects usually take a minimum of 8 weeks.</>,
          <>- <strong>Branding</strong> projects usually take around 4 weeks.</>,
        ],
      },
      {
        id: "421002",
        q: "How much does a website cost?",
        a: [
          <>Unfortunately, we don&rsquo;t have set project prices. Every brief we work on has different requirements which alters the spec of the job. So, once we&rsquo;ve received the brief - we can give you an indication of the cost and timescale.</>,
        ],
      },
      {
        id: "421003",
        q: "How easy is it for me to change content myself?",
        a: [
          <>VERY EASY! We build every site with the client in mind, and that&rsquo;s to improve the ability for you to add new content, edit content, remove content very easily and very quickly. Adding content to your website should not be stressful. We also give you the ability to create new pages yourself. We don&rsquo;t charge per page, we charge for the spec of the project, and base it off what your business needs and will benefit from. Thereafter, you can create unlimited pages.</>,
        ],
      },
      {
        id: "421004",
        q: "Can I create PPC landing pages myself?",
        a: [
          <>Yeh sure. If you have Google Ads as a strategy, or thinking of doing it in the future - this will be included in the brief and we will design a PPC specific landing page during the design phase. Once the website is live, you will then be able to add as many landing pages as you like, editing the URLs and page structure also if needed.</>,
        ],
      },
      {
        id: "421005",
        q: "We have a limited budget, will you still work with us?",
        a: [
          <>We work with a range of clients - from start up brands through to large global organisations such as the NHS and Blackberry. Our mindset is that we want to work with clients of the same vision. If you want to improve your brand online, and understand the way we work - and the discussions are of mutual understanding - then we want to work with you. In terms of budget, the easiest way to find out if a project is possible... is to let us know what your budget is. That way, if we know the budget, we can advise the best way of spending your money. We wrote this article about the <a className="r24-faq-link" href="/web-design-blog/the-importance-of-a-website-budget/">importance of a website budget</a> a while back that is still relevant.</>,
        ],
      },
      {
        id: "432280",
        q: "Do you outsource any work?",
        a: [
          <>The only aspects we outsource (but offer full project management to the client on) are:</>,
          <>Photography</>,
          <>Videography</>,
          <>Social Media Campaigns</>,
        ],
      },
    ],
  },
  {
    title: "Working with Shape",
    items: [
      {
        id: "447693",
        q: "How many meetings can we have?",
        a: [
          <>As many as you want. But we guide you through this process and ask for your feedback at certain stages. We have vast experience in delivering Brand + Website projects, so we will go through multiple stages in hierarchy so that you never get to a stage where you don&rsquo;t feel comfortable with the progress.</>,
        ],
      },
      {
        id: "447694",
        q: "Do we have a dedicated project manager?",
        a: [
          <>Yes, and all our staff are nice people, so it will be an enjoyable project to work on.</>,
        ],
      },
      {
        id: "447695",
        q: "What are your payment terms?",
        a: [
          <>We usually do 50% up front, 25% on design sign off, and 25% on build. But these terms can be discussed if need be. We are flexible, we just want to work with the right partner.</>,
        ],
      },
      {
        id: "447696",
        q: "We’re not based in Manchester, does that matter?",
        a: [
          <>We work with clients all over the UK..... all over the world in fact. So location does not matter, we will guide you through the process and communicate clearly at certain stages via Email, and sometimes Zoom. If available, we are happy to have F2F meetings.</>,
        ],
      },
    ],
  },
  {
    title: "Other Questions",
    items: [
      {
        id: "447698",
        q: "What services do you offer?",
        a: [
          <>We offer a full <a className="r24-faq-link" href="/branding/">Branding</a> service in-house here at Shape. We win awards for our <a className="r24-faq-link" href="/web-design/">websites</a>, and in particular specialise in building websites in <a className="r24-faq-link" href="/craft-cms/">Craft CMS</a> and <a className="r24-faq-link" href="/shopify/">Shopify</a>. We also offer <a className="r24-faq-link" href="/search-engine-optimisation/">SEO</a>, <a className="r24-faq-link" href="/web-hosting/">Hosting</a> and <a className="r24-faq-link" href="/shape-support/">Shape Support</a> to look after your site once live.</>,
        ],
      },
      {
        id: "447699",
        q: "Where are you based?",
        a: [
          <>Our studio is based in Manchester, but we have clients all over the world.</>,
        ],
      },
    ],
  },
];

function FaqCard({
  item,
  open,
  onToggle,
}: {
  item: FaqItem;
  open: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="r24-faq-item">
      {/* Live FAQ buttons carry NO aria-expanded / aria-controls
          (fresh live /frequently-asked-questions/ HTML 2026-12-09:
          plain <button x-on:click="active != …"> toggling an Alpine
          x-show panel), so this one carries none either. The open
          state rotates the arrow circle inline (live uses
          x-bind:class rotate-180). The circle is a plain div with a
          plain SVG like live's — no aria-hidden on either, so the
          button exposes the same image/generic AX nodes as live
          (that is most of the FAQ ref-count gap: live's circles are
          12 image + 10 generic nodes, the old replica's 0). */}
      <button type="button" className="r24-faq-btn" onClick={onToggle}>
        <h3>{item.q}</h3>
        <div
          className="r24-faq-circle"
          style={open ? { transform: "rotate(180deg)" } : undefined}
        >
          <svg width="12" height="12" viewBox="0 0 384 512" fill="currentColor">
            <path d="M328 96h24v288h-48V177.9L81 401l-17 17-33.9-34 17-17 223-223H64V96h264z" />
          </svg>
        </div>
      </button>
      {open && (
        <div className="r24-faq-answer">
          {item.a.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      )}
    </div>
  );
}

export default function FaqClient({
  eyebrow = "Frequently Asked Questions",
  groups = GROUPS,
}: {
  eyebrow?: string;
  groups?: FaqGroup[];
} = {}) {
  // Live scopes: the first two groups share one active id;
  // Other Questions has its own. All load collapsed.
  const [openA, setOpenA] = useState<string | null>(null);
  const [openB, setOpenB] = useState<string | null>(null);
  const toggleA = (id: string) => setOpenA(openA === id ? null : id);
  const toggleB = (id: string) => setOpenB(openB === id ? null : id);

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: `
/* Round 24: live /frequently-asked-questions layout (fresh live HTML +
   CSS, 2026-12-09). Section pt-20 | lg:pt-32 | xl:pt-40 (80/128/160px),
   pb-10 | lg:pb-16 (40/64px). Row lives in .container-outer (live's
   outer px scale) so the columns start at live's outer edge (160px
   @1920); columns carry their own px-2 | lg:px-3 | xl:px-4 (8/12/16px).
   Left col lg:w-5/16, right col lg:w-10/16 | xl:w-9/16. Left col is
   lg:sticky lg:top-32 (128px). Live font scale (custom): H2
   text-2xl|md:text-3xl|xl:text-4xl|4xl:text-5xl = 32/40/48/60px
   leading-none; group H2 text-xl|xl:text-2xl|4xl:text-3xl = 24/32/40px
   leading-tighter (1.15); question h3 text-lg|4xl:text-xl = 20/24px
   leading-tighter; answer text-base|xl:text-md = 16/18px font-light
   leading-7 (28px) mb-6. Item bg gray-50 #f5f5f5, rounded-2xl
   (16px) | lg:rounded-3xl (24px), mb-4. Circle 32px bg gray-600
   #010202, arrow 12px white. */
.r24-faq-sec{padding:80px 0 40px}
@media(min-width:1024px){.r24-faq-sec{padding:128px 0 64px}}
@media(min-width:1280px){.r24-faq-sec{padding-top:160px}}
.r24-faq-row{display:flex;flex-wrap:wrap;justify-content:space-between}
.r24-faq-col-l,.r24-faq-col-r{width:100%;padding:0 8px}
.r24-faq-col-l{margin-bottom:40px}
@media(min-width:1024px){
.r24-faq-col-l,.r24-faq-col-r{padding:0 12px}
.r24-faq-col-l{width:31.25%;margin-bottom:0}
.r24-faq-col-r{width:62.5%}
}
@media(min-width:1280px){
.r24-faq-col-l,.r24-faq-col-r{padding:0 16px}
.r24-faq-col-r{width:56.25%}
}
.r24-faq-sticky{width:100%}
@media(min-width:1024px){.r24-faq-sticky{position:sticky;top:128px;left:0}}
.r24-faq-left{display:flex;flex-direction:column;align-items:flex-start;gap:12px}
@media(min-width:1024px){.r24-faq-left{gap:20px}}
.r24-faq-left .section-label{margin-bottom:0;font-size:14px}
@media(min-width:1024px){.r24-faq-left .section-label{font-size:16px}}
.r24-faq-h2{font-size:32px;line-height:1;letter-spacing:-.025em;font-weight:700;margin:0;max-width:512px;text-wrap:balance}
@media(min-width:768px){.r24-faq-h2{font-size:40px}}
@media(min-width:1280px){.r24-faq-h2{font-size:48px;max-width:none}}
@media(min-width:2100px){.r24-faq-h2{font-size:60px}}
.r24-faq-group{font-size:24px;line-height:1.15;letter-spacing:-.025em;font-weight:700;margin:0 0 12px}
@media(min-width:1024px){.r24-faq-group{margin-bottom:20px}}
@media(min-width:1280px){.r24-faq-group{font-size:32px}}
@media(min-width:2100px){.r24-faq-group{font-size:40px}}
.r24-faq-group-later{margin-top:0}
@media(min-width:1024px){.r24-faq-group-later{margin-top:64px}}
/* Live's "Working with Shape" H2 keeps mb-3 (12px): its live class
   string is garbled ("lg:mb-5mt-10"), so lg:mb-5 never applies. */
.r24-faq-group-tight{margin-bottom:12px}
/* Live puts "Other Questions" in a SECOND section (no top padding,
   pb-20|lg:pb-24|2xl:pb-32|4xl:pb-40 = 80/96/128/160px) whose left
   column is empty — that is what puts its H2 at y=1322 @1920. */
.r24-faq-sec2{padding:0 0 80px}
@media(min-width:1024px){.r24-faq-sec2{padding-bottom:96px}}
@media(min-width:1450px){.r24-faq-sec2{padding-bottom:128px}}
@media(min-width:2100px){.r24-faq-sec2{padding-bottom:160px}}
.r24-faq-item{width:100%;background:#f5f5f5;border-radius:16px;margin-bottom:16px}
/* Round 34: live omits mb-4 only on the last card of each Alpine scope
   (items 9 and 11 on both faq pages) — section 1's groups share one
   wrapper below, so :last-child zeroes only the section's final card,
   not the last card of each group (the old per-group wrapper wrongly
   zeroed General's last card too). */
.r24-faq-item:last-child{margin-bottom:0}
@media(min-width:1024px){.r24-faq-item{border-radius:24px}}
.r24-faq-btn{display:flex;justify-content:space-between;align-items:center;text-align:left;cursor:pointer;width:100%;padding:24px;background:none;border:0;font-family:inherit;color:inherit}
.r24-faq-btn:focus{outline:none}
.r24-faq-btn h3{font-size:20px;line-height:1.15;letter-spacing:-.025em;font-weight:700;margin:0;padding-right:40px;text-wrap:balance}
@media(min-width:2100px){.r24-faq-btn h3{font-size:24px}}
.r24-faq-circle{flex-shrink:0;width:32px;height:32px;background:#010202;border-radius:50%;display:flex;align-items:center;justify-content:center;color:#fff;transition:transform .3s ease}
.r24-faq-answer{width:100%;padding:0 24px 24px}
@media(min-width:1024px){.r24-faq-answer{padding-right:112px}}
.r24-faq-answer p{font-size:16px;font-weight:300;line-height:28px;margin:0 0 24px;color:var(--text)}
.r24-faq-answer p:last-child{margin-bottom:0}
@media(min-width:1280px){.r24-faq-answer p{font-size:18px}}
.r24-faq-answer strong{font-weight:500}
.r24-faq-link{text-decoration:underline;background:#f5f5f5;border-radius:6px;padding:2px 4px;transition:background .5s}
.r24-faq-link:hover{background:var(--lime)}
` }} />

      <section className="r24-faq-sec">
        <div className="container-outer">
          <div className="r24-faq-row">
            <div className="r24-faq-col-l">
              <div className="r24-faq-sticky">
                <div className="r24-faq-left">
                  <h1 className="section-label">
                    <span className="dot" /> {eyebrow}
                  </h1>
                  <h2 className="r24-faq-h2">The answers to your questions.</h2>
                  <GooeyButton href="/contact/">Get in touch now</GooeyButton>
                </div>
              </div>
            </div>
            <div className="r24-faq-col-r">
              {/* Live: the first two groups share one scope in the
                  first section; "Other Questions" lives in a second
                  section below (see below). Round 34: the two groups
                  share ONE wrapper (no per-group div) so the
                  :last-child mb-0 rule hits only the section's final
                  card, as on live. */}
              <div>
                {groups.slice(0, 2).map((g, gi) => (
                  <Fragment key={g.title}>
                    <h2
                      className={
                        "r24-faq-group" +
                        (gi > 0 ? " r24-faq-group-later r24-faq-group-tight" : "")
                      }
                    >
                      {g.title}
                    </h2>
                    {g.items.map((item) => (
                      <FaqCard
                        key={item.id}
                        item={item}
                        open={openA === item.id}
                        onToggle={() => toggleA(item.id)}
                      />
                    ))}
                  </Fragment>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Live's second FAQ section: no top padding, empty left column,
          "Other Questions" with its own scope. */}
      <section className="r24-faq-sec2">
        <div className="container-outer">
          <div className="r24-faq-row">
            <div className="r24-faq-col-l">
              <div className="r24-faq-sticky">
                <div className="r24-faq-left" />
              </div>
            </div>
            <div className="r24-faq-col-r">
              <div>
                <h2 className="r24-faq-group">{groups[2].title}</h2>
                {groups[2].items.map((item) => (
                  <FaqCard
                    key={item.id}
                    item={item}
                    open={openB === item.id}
                    onToggle={() => toggleB(item.id)}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
