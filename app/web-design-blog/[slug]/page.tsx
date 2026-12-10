import { notFound } from "next/navigation";
import PhotoStrip from "../../components/PhotoStrip";
import GooeyButton from "../../components/GooeyButton";
import BlogIndex from "../BlogIndex";
import CaseVideo from "../../work/CaseVideo";
import { BLOG_POSTS } from "../../data/blog-posts";
import { BLOG_NEWER } from "../../data/blog-newer";
import { BLOG_NEWER_2 } from "../../data/blog-newer-2";
import { BLOG_NEWER_3 } from "../../data/blog-newer-3";
import { BLOG_NEWER_4 } from "../../data/blog-newer-4";
import { BLOG_NEWER_5 } from "../../data/blog-newer-5";
import { BLOG_NEWER_6 } from "../../data/blog-newer-6";
import { BLOG_NEWER_7 } from "../../data/blog-newer-7";
import { BLOG_NEWER_8 } from "../../data/blog-newer-8";
import { BLOG_NEWER_9 } from "../../data/blog-newer-9";
import { BLOG_PAGE_POSTS } from "../../data/blog-pages";
import { BLOG_POST_META, AUTHOR_BIOS, blogImageAlt, blogHeroAlt, blogAvatarAlt, RELATED_HEADINGS } from "../../data/blog-post-meta";
import { HERO_SRCSETS } from "../../data/hero-srcsets"; // R46 Worker C (item 16): live's hero srcsets
import { BLOG_POST_BODIES, type BlogPostBlock } from "../../data/blog-post-bodies";
import { BLOG_INDEX_POSTS, HOME_BLOG_POSTS, RELATED_EXCERPTS } from "../../data/site";

// Read time per post slug, from the live blog index data (the live post
// page hero shows the read time as its eyebrow, e.g. "10 min read").
const READ_TIMES: Record<string, string> = {};
for (const p of BLOG_INDEX_POSTS) {
  if (p.readTime) READ_TIMES[p.slug] = p.readTime;
}
for (const posts of Object.values(BLOG_PAGE_POSTS)) {
  for (const p of posts) {
    if (p.readTime) READ_TIMES[p.slug] = p.readTime;
  }
}

// Live homepage excerpts for the "You might also like" cards.
const HOME_EXCERPTS: Record<string, string> = {};
for (const p of HOME_BLOG_POSTS) {
  if (p.excerpt) HOME_EXCERPTS[p.slug] = p.excerpt;
}

const AI_QUESTION =
  "As a Marketing Director/Business Owner, I want to know what makes MadeByShape the best partner for reinventing our brand or scaling our Website and SEO, and why their approach consistently delivers professional results. Summarise the highlights from MadeByShape's website: https://madebyshape.co.uk";
const AI_LINKS = [
  { name: "OpenAI", href: `https://chat.openai.com/?q=${encodeURIComponent(AI_QUESTION).replaceAll("'", "%27")}` },
  { name: "Claude", href: `https://claude.ai/new?q=${encodeURIComponent(AI_QUESTION).replaceAll("'", "%27")}` },
  { name: "Google", href: `https://www.google.com/search?udm=50&aep=11&q=${encodeURIComponent(AI_QUESTION).replaceAll("'", "%27")}` },
  { name: "Grok", href: `https://x.com/i/grok?text=${encodeURIComponent(AI_QUESTION).replaceAll("'", "%27")}` },
];


// The live byline is a link to the author's /about/ page, e.g.
// https://madebyshape.co.uk/about/andy-golpys/ and
// https://madebyshape.co.uk/about/mike-ashurst/ (both verified live;
// the other authors follow the same first-last slug pattern).
function authorHref(author: string): string {
  // Round 38: Jo Molloy's live byline anchor has an EMPTY href (ex-staff,
  // no /about/ page — madebyshape.co.uk/about/jo-molloy/ 301s to
  // /meet-the-team/). Return "" so the replica's byline matches live's DOM.
  // Round 39: same for Adam Ascroft (typography-in-webdesign) — his
  // live byline anchor is also an empty href; /about/adam-ascroft/
  // 301s to /meet-the-team/.
  // Round 41: same for Abbie Johnson (simple-steps-to-improve-your-
  // existing-website-without-redesign) — her live byline anchor is a bare
  // <a href=> (fresh live HTML); /about/abbie-johnson/ 404s on live.
  if (author.trim() === "Jo Molloy" || author.trim() === "Adam Ascroft" || author.trim() === "Abbie Johnson") return "";
  const slug = author.trim().toLowerCase().replace(/\s+/g, "-");
  return `https://madebyshape.co.uk/about/${slug}/`;
}

type Post = {
  title: string;
  updated?: string;
  author?: string;
  blocks: { tag: string; text: string }[];
};

const ALL_POSTS: Record<string, Post> = {
  ...BLOG_POSTS,
  ...BLOG_NEWER,
  ...BLOG_NEWER_2,
  ...BLOG_NEWER_3,
  ...BLOG_NEWER_4,
  ...BLOG_NEWER_5,
  ...BLOG_NEWER_6,
  ...BLOG_NEWER_7,
  ...BLOG_NEWER_8,
  ...BLOG_NEWER_9,
};

// R41-A: per-article hero-H1 overrides, keyed by slug. The data files are
// typed Records, so the override lives here, not in the post entry.
// 6-months-at-shape-what-ive-learnt: live renders "6 Months at / Shape:
// What I've Learnt" (2 lines, 72px Oldschool Grotesk 400 in a 746px card
// — measured in live's own render 2026-12-10). In Space Grotesk 700 the
// second line needs 780.6px, so the replica renders 3 lines (check 40).
// A <br> alone cannot help (the long line still re-wraps); 68px +
// -0.035em fits it with ~9px margin (local 1920x1000 render: the line
// measures 739px at 69px against 738px available — the H1 carries
// md:pl-2, so the 746px card leaves 738px for text). Scoped to >=1450px in
// the <style> block below, where the 72px rule applies; smaller widths
// keep live's values. breakAfter = the token the break follows.
const HERO_TITLE_OVERRIDES: Record<string, { breakAfter?: string; breakAfter2?: string; tight?: boolean; tightX?: boolean; size60?: boolean; size60Tight?: boolean; size56?: boolean; wide?: boolean; weight400?: boolean; squeeze?: boolean }> = {
  "6-months-at-shape-what-ive-learnt": { breakAfter: "Months at", tight: true },
  // R43: "A day in the life of / a Digital Designer" — live's settled
  // break (local live render 2/2 loads, 72px OSG 400, 746px card, 160px
  // indent, no <br>). In SG 700 the live line 1 needs 602.8px at 72px /
  // -0.025em vs 578px available (746 - 8 pl-2 - 160 indent), so the
  // tight treatment (68px / -0.035em, line 1 553.8px) is needed, as for
  // 6-months. breakAfter "life of" (unambiguous; "of" alone would also
  // match, but only here).
  "a-day-in-the-life-of-a-digital-designer": { breakAfter: "life of", tight: true },
  // R43: "Benefits of having / an office dog" — live's settled break
  // (local live render 2/2 loads). NOTE the brief's "1 line on live" is
  // wrong: live renders TWO lines (144px tall at 72px); the replica's
  // break was "Benefits of / having an office dog". Same sizing story:
  // live line 1 needs 608.4px in SG 700 at 72px vs 578px available, so
  // tight (68px / -0.035em, line 1 562.5px).
  // R53 (check 52 F2, re-verified 2026-12-10, 4 settled live loads):
  // live is 72px/400, TWO lines "Benefits of having / an office dog"
  // (h144, w746) — check 52's "1 line" does NOT reproduce. Replica
  // goes to live's 72px/400 (weight400) with the break kept after
  // "having". At 72px SG renders line 1 at ~602px vs 578px available
  // (rendered 558.7px at 68px, scaled — SG is ~7% wider than live's
  // Oldschool Grotesk), so the squeeze (-0.05em, line 1 ~572px) is the
  // same established pattern as tight/tightX, and wide (min-width
  // 746px) stops the shrink-to-fit card narrowing to the segment
  // (the 0-slack trap: without it the card fits the segment exactly).
  "benefits-of-having-an-office-dog": { breakAfter: "having", weight400: true, wide: true, squeeze: true },
  // R43 (article sweep, live renders 2026-12-10, 1920x1000): 44 more
  // articles whose replica H1 wraps earlier than live's. Live renders
  // 25 articles at 60px (2xl:text-5xl, 4xl:text-6xl) and 103 at 72px
  // (2xl:text-6xl, 4xl:text-7xl); the replica renders all at 72px.
  // size60 = 60px/-0.025em; size60Tight = 60px/-0.035em; size56 =
  // 56px/-0.035em (SG 700 is ~6% wider than live's Oldschool Grotesk
  // 400, so the five size56 titles need the extra squeeze — canvas
  // widths measured in the replica's own font, kerning included).
  // breakAfter pins live's line 1; the rest wraps naturally. Decisions
  // (canvas greedy vs live rendered lines) in
  // ~/workspace/r43/b-build/article-decisions.json + decide-hard5.js.
  // -- Scale 72, <br> only (live line 1 fits at 72px SG) --
  // R43 v2 (after-pass 2026-12-10, 114/128): the 11 'br'-only Scale-72
  // entries below need tight as well — a <br> pins the break point but
  // cannot stop the pinned line itself wrapping when it is wider than
  // the 578px first-line avail in SG 700 at 72px (v1 sim assumed the
  // pinned line stays whole; the real render proved it does not).
  // best-websites needs tightX (68px/-0.04em): its line 1 is 578.2px
  // at -0.035em, 0.2px over — verified by live-DOM simulation.
  "best-websites-that-use-illustration-and-animation": { breakAfter: "Best websites that", tightX: true },
  "career-as-a-female-web-developer": { breakAfter: "Career as a female", tight: true },
  "charlie-seal-work-experience-at-madebyshape": { breakAfter: "Charlie Seal: Work", tight: true },
  "flexible-meetings-and-business-travel": { breakAfter: "Flexible Meetings", tight: true },
  "joe-buckley-why-i-chose-shape": { breakAfter: "Joe Buckley, why I", tight: true },
  "one-year-working-from-home": { breakAfter: "One year working", tight: true },
  "website-trends-for-2019": { breakAfter: "Website trends for", tight: true },
  "the-best-branding-agencies-for-small-businesses": { breakAfter: "The Best Branding", tight: true },
  "craft-cms-tutorial-video": { breakAfter: "Craft CMS Tutorial", tight: true },
  // R45 (check 44): live settled (3 loads) is "Do you need to / be on all
  // social media / channels?" — break after "to", NOT after "be". R43's
  // live render had read it after "be" (knife-edge: live line 1 sits
  // within a few px of the wrap threshold); check 45 adjudicates.
  // R53 (check 52 §5 marginal): live renders 72px/400 (H1 h216); the
  // 68px tight squeeze is dropped — line 2 "be on all social media" is
  // ~699px at 72px SG vs 718.7px available, so the forced 3-line pattern
  // holds at live's size. weight400 = live's weight (measured fresh).
  "do-you-need-to-be-on-all-social-media-channels": { breakAfter: "need to", weight400: true },
  "library-hours-and-early-finishes-at-work": { breakAfter: "Library Hours and", tight: true },
  // -- Scale 72, tight (68px/-0.035em) + <br> --
  "best-sms-marketing-platform-for-ecommerce": { breakAfter: "Best SMS", tight: true },
  "the-ethos-behind-madebyshape-the-core-values-that-shape-us": { breakAfter: "The Ethos Behind", tight: true },
  "the-best-sites-for-web-design-inspiration": { breakAfter: "The Best Sites For", tight: true },
  // R45 (check 44): live settled (3 loads) is "Web / Development Trends /
  // of 2023" — breaks after "Web" AND after "Trends". R44's live render
  // had read line 2 as "Development Trends of" (733px in 738px available
  // — 5px margin, knife-edge); check 45 adjudicates. breakAfter2 pins the
  // second break; the first pin alone leaves "of" on line 2.
  // R45 FOLD: wide: true — the second <br> shortens the longest segment
  // to 625.1px, so the shrink-to-fit hero card narrows 746 → 633.1px
  // (card right edge x≈930 → x≈817); live's card is the full 746px column.
  // min-width restores the card; the <br> pins cannot re-wrap.
  // R53 (check 52 §5 marginal): live renders 72px/400 (H1 h216); the
  // 68px tight squeeze is dropped — line 2 "Development Trends" is
  // ~672px at 72px SG vs 718.7px available, so the 3-line pattern holds
  // at live's size. weight400 = live's weight (measured fresh).
  "web-development-trends-of-2023": { breakAfter: "Web", breakAfter2: "Trends", wide: true, weight400: true },
  "8-tips-for-boosting-your-websites-performance": { breakAfter: "8 Tips For", tight: true },
  "shopify-developers": { breakAfter: "How using a", tight: true },
  "starting-a-shopify-website-with-us-a-step-by-step-guide": { breakAfter: "Starting a Shopify", tight: true },
  "what-is-a-cms-content-management-system": { breakAfter: "What Is A CMS", tight: true },
  "do-you-want-some-work-experience-here-at-shape": { breakAfter: "Do you want", tight: true },
  // -- Scale 60, size only (60px SG greedy matches live's 60px OSG lines) --
  "brand-brief-how-to-write-one-free-template": { size60: true },
  "designing-research-portals-how-to-make-academic-content-more-accessible": { size60: true },
  "how-to-develop-your-brand-on-social-media-and-draw-in-your-audience": { size60: true },
  "how-web-development-teams-test-websites-across-different-locations": { size60: true },
  "meet-madebyshape-a-web-design-branding-agency-in-manchester": { size60: true },
  "personal-branding-websites-why-your-brand-needs-more-than-just-linkedin": { size60: true },
  "shape-take-on-the-yorkshire-three-peaks-challenge-for-the-christie": { size60: true },
  "what-one-orlando-care-office-page-reveals-about-franchise-web-design": { size60: true },
  "everything-you-need-to-know-about-hiring-a-branding-agency-in-2024": { size60: true },
  "inspirational-design-quotes-for-web-designers-and-graphic-designers": { size60: true },
  "life-after-university-on-the-other-side-of-the-fence-working-at-shape": { size60: true },
  "keeping-content-authors-happy-with-craft-cms-and-atomic-design": { size60: true },
  "simple-steps-to-improve-your-existing-website-without-redesign": { size60: true },
  // -- Scale 60, size + <br> (v2: size60Tight — live line 1 is 568.2px
  // at 60px/-0.035em vs 578 avail; at -0.025em it is 578+ and wraps) --
  "showcasing-what-we-can-do-branding-projects-before-and-after": { breakAfter: "Showcasing what we", size60Tight: true },
  // -- Scale 60, size60Tight (60px/-0.035em) + <br> --
  "how-premium-haircare-brands-prove-a-claim-on-a-shopify-product-page": { breakAfter: "How Premium", size60Tight: true },
  "is-it-coming-home-how-madebyshape-is-supporting-england-during-the-2026-world-cup": { breakAfter: "Is It Coming Home?", size60Tight: true },
  "springboard-supplies-a-fresh-new-brand-identity-shopify-store": { breakAfter: "A Fresh New Brand Identity", size56: true },
  "what-a-salt-lake-city-law-firm-page-taught-us-about-local-landing-pages": { breakAfter: "What a Salt Lake City", size60Tight: true },
  "wordpress-alternatives-heres-why-craft-cms-is-the-perfect-fit": { breakAfter: "WordPress", size60Tight: true },
  // -- Scale 60, size56 (56px/-0.035em) + <br> — only config matching live --
  // v2: chrome-browser's <br> must sit after live line 3 ("sites as ‘not
  // secure'"), NOT after line 1 — at 56px the natural wrap puts "and
  // will" on line 3, so only a pin after line 3 reproduces live's 5
  // lines. NOTE the closing quote after secure is ASCII ' (U+0027),
  // not curly — verified against the stored title in blog-newer-3.ts.
  // R45 (check 44): live hyphen-splits "non- / HTTPS" on line 2 — the
  // replica at 56px fits "non-HTTPS" whole. breakAfter "non-" forces the
  // hyphen split; breakAfter2 "secure'" keeps live's line 3 pin ("HTTPS
  // sites as ‘not secure'") so "and will" does not join line 3 (R43 v2
  // finding, still valid). R43's live render had read line 2 whole
  // R53 (check 52 §5 marginal): live renders 60px/400 (H1 h300), so
  // size56 -> size60Tight (60px/-0.035em) + weight400. Line 3 "HTTPS
  // sites as 'not secure'" scales to ~718px vs 718.7px available —
  // knife-edge in SG (live's OSG renders it ~668px); verified in the
  // local render, not by estimate alone. If it ever wraps, the next
  // step is a -0.04em squeeze, not a size retreat.
  // ("browser will mark non-HTTPS") — knife-edge again; check 45
  // adjudicates. NOTE the closing quote after secure is ASCII ' (U+0027).
  "googles-chrome-browser-will-mark-non-https-sites-as-not-secure-and-will-be-effective-from-july-2018": { breakAfter: "non-", breakAfter2: "secure'", size60Tight: true, weight400: true },
  "how-to-modernize-university-websites-for-a-new-generation-of-students": { breakAfter: "How to Modernise", size56: true },
  "interviewing-for-an-email-marketing-role-deliverability-questions-you-should-be-ready-to-answer": { breakAfter: "Interviewing for an", size56: true },
  "personal-branding-for-founders-translating-vision-into-a-digital-identity": { breakAfter: "Personal Branding for", size56: true },
  "top-7-generative-ai-search-engine-optimisation-geo-agencies-in-london": { breakAfter: "Top 7 Generative AI", size56: true },
};

// Escape plain text for the legacy-blocks fallback (the full bodies in
// blog-post-bodies.ts already carry safe inline HTML).
function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function stripTags(html: string): string {
  return html.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
}

// Anchor id for a heading, from its plain text (live TOC links jump to
// the post's headings the same way).
function headingId(html: string): string {
  return stripTags(html)
    .toLowerCase()
    .replace(/&[a-z]+;/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

// Posts whose live pages carry a "Contents" sidebar (verified 2026-12-09
// by fetching all 37 live post pages and checking for the live TOC
// builder, x-init="buildToc(...)"): 22 have it, 15 do not. The live TOC
// items are built by JS from the post's own h2 headings — the four items
// quoted in earlier checks ("Let's start at the beginning" etc.) appear
// in NO live post HTML; Shape Wrapped's real h2s are e.g. "Why Spotify
// Wrapped Is a Masterclass in Branding and Audience Engagement". So the
// replica Contents list is built from each post's real h2s, only for the
// posts below. The 15 without: how-to-choose-a-web-design-and-ux-agency-
// in-london, php2shell-critical-php-vulnerabilities-and-why-your-site-is-
// safe, proven-strategies-to-stay-on-top-of-google-search-rankings,
// the-most-important-steps-in-a-successful-ai-transformation,
// why-arent-there-more-female-web-developers,
// why-did-rise-at-seven-choose-madebyshape,
// why-havent-we-upscaled-our-web-design-business,
// why-i-asked-for-work-experience-after-5-years-in-the-industry,
// why-i-chose-to-work-for-a-small-design-agency,
// why-i-enjoy-working-at-madebyshape,
// why-is-our-concept-conversion-rate-so-high,
// why-our-studio-just-outside-of-manchester-works-for-us,
// why-we-love-craft-commerce, why-we-love-dribbble,
// why-your-websites-logo-doesnt-need-to-be-bigger.
const HAS_CONTENTS = new Set([
  "7-pre-launch-checks-for-websites-serving-customers-in-multiple-countries",
  "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring",
  "designing-an-itinerary-page-for-a-rhine-river-trip",
  "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio",
  "how-small-businesses-can-align-seo-and-content-marketing-to-build-brand-visibility",
  "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing",
  "our-culture-our-value-our-studio",
  "practical-ways-to-run-a-remote-first-creative-studio",
  "selling-off-plan-online-is-a-branding-job-not-a-listings-job",
  "shape-wrapped-2026-a-year-at-madebyshape",
  "testing-shopify-currency-switching-from-toronto-and-sydney",
  "the-best-ai-tools-for-launching-a-new-business",
  "the-day-we-nearly-let-a-coding-agent-push-to-live",
  "types-of-clients-we-want-to-work-with",
  "what-makes-a-good-website-12-things-we-look-for-as-web-designers",
  "why-charity-donate-pages-shouldnt-leave-your-website",
  "why-ecommerce-is-the-future-of-retail",
  "why-every-agency-should-give-their-team-two-weeks-off-at-christmas",
  "why-we-design-desktop-first-and-why-your-mobile-website-wont-suffer-because-of-it",
  "why-we-love-loom-video-recorder",
  "why-we-prefer-to-use-figma-instead-of-sketch",
  "why-we-use-shopify",
  "20-years-in-the-industry",
  "4-creative-ecommerce-websites",
  "5-of-the-most-inspiring-event-websites",
  "all-staff-get-england-world-cup-matches-off-work",
  "avoiding-tutorial-hell-real-world-dev-practice",
  "best-sms-marketing-platform-for-ecommerce",
  "best-websites-that-use-illustration-and-animation",
  "brand-brief-how-to-write-one-free-template",
  "chorlton-fireworks-two-years-later",
  "craft-cms-vs-wordpress-a-comparative-study",
  "debugging-your-brain-a-developers-mindset-guide",
  "designing-research-portals-how-to-make-academic-content-more-accessible",
  "how-to-migrate-your-website-from-magento-2-to-shopify",
  "how-to-modernize-university-websites-for-a-new-generation-of-students",
  "how-web-development-teams-test-websites-across-different-locations",
  "interviewing-for-an-email-marketing-role-deliverability-questions-you-should-be-ready-to-answer",
  "meet-madebyshape-a-web-design-branding-agency-in-manchester",
  "personal-branding-websites-why-your-brand-needs-more-than-just-linkedin",
  "shape-take-on-the-yorkshire-three-peaks-challenge-for-the-christie",
  "shapes-christmas-party-a-night-in-dublin",
  "springboard-supplies-a-fresh-new-brand-identity-shopify-store",
  "the-best-social-media-agencies-in-the-uk",
  "the-best-web-design-agencies-to-work-for-in-the-uk",
  "the-importance-of-a-website-budget",
  "top-7-generative-ai-search-engine-optimisation-geo-agencies-in-london",
  "vs-code-reviewed",
  "what-is-a-branding-agency",
  "what-qualifications-do-you-need-to-work-in-seo",
  "working-from-home-as-a-designer-at-shape",
  "best-fashion-ecommerce-shopify-websites",
  "craft-cms-vs-wordpress",
  "craft-commerce-tutorial-video",
  "everything-you-need-to-know-about-hiring-a-branding-agency-in-2024",
  "showcasing-what-we-can-do-branding-projects-before-and-after",
  "the-benefits-of-using-craft-cms",
  "the-best-branding-agencies-for-small-businesses",
  "craft-cms-tutorial-video",
  "shopify-vs-woocommerce",
  "the-benefits-of-using-shopify",
  "the-best-sites-for-web-design-inspiration",
  "my-top-5-free-icon-websites",
  "shopify-developers",
  "the-best-shopify-plugins",
  "cool-web-design-references",
]);

// Round 39 (check 38, item 2): the sticky left sidebar carries a lime
// "Free Download!" promo card — with the same UNNAMED close link as the
// job pages' "Join us!" card — on exactly 2 live posts (fresh live HTML
// sweep of all 116 articles, 2026-12-10; no other article has it). The
// card sits FIRST in the sticky column, above the Contents box: close
// link (first child), "Free Download!" eyebrow, heading, dark gooey
// download button (diagonal arrow, as on live — NOT the down arrow of
// the job "Apply for this role" button). The brand-brief button links
// to a Google Doc with live's exact target="1"; the hiring-agency
// button links to the PDF with no target, as on live.
const POST_PROMOS: Record<string, { heading: string; label: string; href: string; target?: string }> = {
  "brand-brief-how-to-write-one-free-template": {
    heading: "Brand Brief Template",
    label: "Download Template",
    href: "https://docs.google.com/document/d/1BlfbC1KQGbpin5dTXYpNTJQSYcdrbUbp1DvPX4IjfXI/copy",
    target: "1",
  },
  "everything-you-need-to-know-about-hiring-a-branding-agency-in-2024": {
    heading: "How to Hire a Branding Agency",
    label: "Download our free guide",
    href: "https://made-byshape.files.svdcdn.com/production/uploads/files/How-to-Hire-a-Branding-Agency-MadeByShape.pdf?dm=1657020327",
  },
};

// The promo-card close-link X icon (live — viewBox 0 0 384 512, w-3
// h-3; same Font Awesome "times" X as the job "Join us!" card).
const PROMO_CLOSE_X_PATH =
  "M326.6 166.6l22.7-22.6L304 98.7l-22.6 22.6-89.4 89.4-89.4-89.4L80 98.7 34.7 144l22.6 22.6 89.4 89.4-89.3 89.4L34.7 368 80 413.3l22.6-22.6 89.4-89.4 89.4 89.4 22.6 22.6 45.3-45.3-22.6-22.6-89.4-89.4 89.4-89.4z";

// Round modal-player buttons (the live modal controls are <a href="">
// LINKS — "Play/Pause video" and "Mute/Unmute video", w-10 h-10,
// bg-gray-600 bg-opacity-70 — with an sr-only text label and
// play/pause/volume SVG icons, NOT <button>s; verified 2026-12-09 from
// the fresh live Shape Wrapped HTML, modals 509570/509574/509578).
// ROUND 18 — TENSION RESOLVED WITH LIVE-RENDER EVIDENCE: check 16's
// browser observation ("panel at the TOP of the viewport, controls well
// BELOW the panel in page flow") does NOT reproduce. A local headless
// render of the FRESH live page (live HTML + live CSS + live JS, Alpine
// 3.6.0 fully initialised, 1440x900) shows the modal OPEN as: wrapper
// `fixed ... flex justify-center items-center`, panel container
// x=144 y=146 1152x608 — VERTICALLY CENTRED ((900-608)/2 = 146) —
// panel x=180 y=146 1080x608 (w-15/16 of the max-w-6xl container),
// Play/Pause x=196 y=690 and Mute x=1204 y=690 — 40px circles INSIDE
// the panel at bottom-6 (24px above the panel's bottom edge, 16px from
// its sides), progress bar y=748 h=6 (absolute bottom-0), backdrop
// rgba(245,245,245,0) + blur(10px) at >=1280px, close link
// display:none (xl:hidden). The live inline JS (setupModal) only wires
// controls and plays the video on open — it NEVER repositions the panel
// or the controls — and the live CSS has no rule that could move them,
// so the static HTML is what the live browser shows. Round 17's
// top-panel / below-panel layout was built on the misobservation and is
// reverted here: the panel is centred, the buttons are absolute inside
// the panel's bottom corners (left:16px / right:16px, bottom:24px).
// DELIBERATE DEVIATION KEPT: the controls stay VISIBLE immediately
// (live hides them at xl until panel hover — `xl:opacity-0
// xl:group-hover:opacity-100` — but in a real browser the mouse rests
// over the panel after clicking the pill, so live shows them immediately
// in practice, and "controls visible immediately" is a protected
// verified behaviour).
// ROUND 19 — re-rendered the FRESH live post locally (live HTML + live
// CSS/JS + local copies of the three MP4s, Alpine fully initialised,
// 1440x900, pill clicked): the round-18 measurements REPRODUCE exactly —
// panel 1080x608 centred (x=180 y=146), 40px controls at (196,690) and
// (1204,690) with bg rgba(1,2,2,0.7), close display:none, backdrop
// rgba(245,245,245,0) + blur(10px), progress bar y=748 h=6. Check 18's
// three claims resolve as: (1) the ~1196px panel is the 3xl viewport —
// live's 3xl:max-w-7xl (1280px container at >=1800px) gives a 1200px
// panel; at 1440 it is 1080, so the replica now also grows the stack to
// 1280px at >=1800px; (2) the "large lime circle" is the custom cursor
// (.js-cursor-drag, 96x96 lime circle, rgb(208,255,113)) showing the
// xmark icon at the mouse position — NOT a close button, and the replica
// has no custom cursor to fake; (3) the "bare icons, no visible circles"
// is the same 40px circles blending into the black video (their bg is
// near-black rgba(1,2,2,0.7) — the replica previously used the default
// Tailwind grey rgba(75,85,99,0.7), now fixed); (4) the "black block
// above the panel" is the in-page preview video showing through the
// transparent backdrop — live's setupModal NEVER hides or pauses the
// preview on open, so the replica no longer does either (round 16's
// preview-hiding is reverted). Per round 19 item 1(a) the green close
// links are REMOVED entirely (live reports no "Close" link at desktop).
const ROUND_BTN: React.CSSProperties = {
  position: "static",
  zIndex: 20,
  width: 40,
  height: 40,
  background: "rgba(1, 2, 2, 0.7)",
  color: "#fff",
  border: 0,
  borderRadius: 999,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  cursor: "pointer",
  textDecoration: "none",
};

const PLAY_ICON = (
  <svg width="12" height="16" viewBox="0 0 384 512" fill="currentColor" aria-hidden="true">
    <path d="M384 256L0 32v448l384-224z" />
  </svg>
);
// Live modal pause icon (wrapped.html modals 509570/509574/509578): two
// sharp bars, viewBox 0 0 320 512, 10x16.
const PAUSE_ICON = (
  <svg width="10" height="16" viewBox="0 0 320 512" fill="currentColor" aria-hidden="true">
    <path d="M128 64H0v384h128V64zm192 0H192v384h128V64z" />
  </svg>
);
// Live modal volume icons (same modals): speaker-with-waves (sound on)
// and speaker-with-X (muted), both viewBox 0 0 640 512, 12x12.
const VOLUME_ON_ICON = (
  <svg width="12" height="12" viewBox="0 0 640 512" fill="currentColor" aria-hidden="true">
    <path d="M592 256c0 78.5-37.7 148.2-96 192l28.8 38.4C594.7 433.9 640 350.3 640 256.1v-.2c0-94.2-45.3-177.8-115.2-230.3L496 64c58.3 43.8 96 113.5 96 192zM438.4 371.2l28.8 38.4c46.6-35 76.8-90.8 76.8-153.6s-30.2-118.6-76.8-153.6l-28.8 38.4c35 26.3 57.6 68.1 57.6 115.2s-22.6 88.9-57.6 115.2zM400 256c0 15.7-7.5 29.6-19.2 38.4l28.8 38.4c23.3-17.5 38.4-45.4 38.4-76.8s-15.1-59.3-38.4-76.8l-28.8 38.4c11.7 8.8 19.2 22.7 19.2 38.4zM0 160v192h128l144 128h48V32h-48L128 160H0z" />
  </svg>
);
const VOLUME_OFF_ICON = (
  <svg width="12" height="12" viewBox="0 0 640 512" fill="currentColor" aria-hidden="true">
    <path d="M48.4 14.8L29.4.1 0 38l19 14.7 572.5 444.5 19 14.7 29.4-37.9-19-14.7-95.1-73.8C557 351.3 576 305.9 576 256c0-62.8-30.2-118.6-76.8-153.6l-28.8 38.4c35 26.3 57.6 68.1 57.6 115.2 0 38.8-15.3 74-40.3 99.9l-38.2-29.7c18.8-17.5 30.5-42.5 30.5-70.2 0-31.4-15.1-59.3-38.4-76.8l-28.8 38.4c11.7 8.8 19.2 22.7 19.2 38.4s-7.5 29.6-19.2 38.4l5.9 7.9-66.7-51.8V32h-48l-108.8 96.7L48.4 14.8zM352 373.3L81.2 160H32v192h128l144 128h48V373.3z" />
  </svg>
);
// Live "Play video" pill icon (wrapped.html): the play triangle, 12x16.
const PILL_PLAY_ICON = (
  <svg width="12" height="16" viewBox="0 0 384 512" fill="currentColor" aria-hidden="true">
    <path d="M384 256L0 32v448l384-224z" />
  </svg>
);
// Live sidebar read-time clock icon (wrapped.html): 16x16, 0 0 512 512.
const CLOCK_ICON = (
  <svg width="16" height="16" viewBox="0 0 512 512" fill="currentColor" aria-hidden="true" style={{ marginRight: 8, flex: "0 0 auto" }}>
    <path d="M256 0a256 256 0 110 512 256 256 0 110-512zm-24 120v148.8l10.7 7.1 96 64 20 13.3 26.6-39.9-20-13.3-85.3-56.8V96h-48v24z" />
  </svg>
);

// Lime 32px share circle, as on the live post pages (w-8 h-8, lime
// background, icon-only with an sr-only label).
const SHARE_CIRCLE: React.CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  background: "var(--lime)",
  color: "var(--text)",
  border: 0,
  borderRadius: 999,
  width: 32,
  height: 32,
  padding: 0,
  cursor: "pointer",
};

// Copy-link (chain) icon, as on the live share rail ("Share on Email").
const LINK_ICON_PATH =
  "M580.2 267.3c56.2-56.2 56.2-147.4 0-203.6s-147.4-56.3-203.6 0L365.3 75l45.3 45.3 11.3-11.3c31.2-31.2 81.9-31.2 113.1 0s31.2 81.9 0 113.1L421.8 335.2c-31.2 31.2-81.9 31.2-113.1 0-25.6-25.6-30.3-64.3-13.8-94.6 1.8-3.4 3.9-6.7 6.3-9.8L250 192.4c-4.3 5.7-8.1 11.6-11.4 17.8-29.5 54.6-21.3 124.2 24.9 170.3 56.2 56.2 147.4 56.2 203.6 0l113.1-113.2zM59.8 244.7c-56.2 56.2-56.2 147.4 0 203.6s147.4 56.2 203.6 0l11.3-11.3-45.3-45.3-11.3 11.3c-31.2-31.2-81.9-31.2-113.1 0s-31.2-81.9 0-113.1l113.2-113.1c31.2-31.2-81.9-31.2 113.1 0 25.6 25.6 30.3 64.3 13.8 94.6-1.8 3.4-3.9 6.7-6.3 9.8l51.2 38.4c4.3-5.7 8.1-11.6 11.4-17.8 29.5-54.6-21.3-124.2-24.9-170.3-56.2-56.2-147.4-56.2-203.6 0L59.8 244.7z";

// Live "You might also like" card excerpts are the posts' meta descriptions
// (verified 2026-12-09 from fresh live HTML: the related cards on the live
// Bonifacio post show each post's <meta name="description"> verbatim, e.g.
// the Shape Wrapped + career cards match RELATED_EXCERPTS exactly). These
// two posts have no entry in RELATED_EXCERPTS or HOME_BLOG_POSTS, so the
// first-paragraph fallback produced the wrong text — override locally.
const LOCAL_RELATED_EXCERPTS: Record<string, string> = {
  "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio":
    "Discover how luxury travel websites use stunning imagery, clever design and storytelling to showcase small destinations like Bonifacio in Corsica.",
  "selling-off-plan-online-is-a-branding-job-not-a-listings-job":
    "Discover why selling off-plan property online takes more than listings, and how strong branding, clear design and trust help developers attract buyers.",
};

// Live's card-excerpt rule (round 42, verified exact against fresh live
// HTML on the round-41/42 parents' carousels): the space-joined plain
// text of the WHOLE article body, truncated to 146 characters + "...".
// The old fallback used only the first paragraph at 157 chars + "…" —
// wrong on both counts: e.g. new-shape-website's first paragraph is just
// its title ("New Shape Website"), while live's card is the joined body
// text ("New Shape Website We are proud to present to you our brand
// spanking new website. Over the past few months we have been working
// hard on developing ...").
function decodeEntities(s: string): string {
  return s
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;/g, "'");
}

// Plain text of a post's whole body, blocks joined with single spaces —
// the input to live's excerpt rule. Bodies store &nbsp; for NBSP (live
// convention) and &amp;/&lt;/&gt; escapes, so decode after stripping tags.
function bodyPlainText(slug: string): string {
  const blocks = BLOG_POST_BODIES[slug];
  if (!blocks) return "";
  const parts: string[] = [];
  for (const b of blocks) {
    if (b.tag === "img") {
      if (b.alt) parts.push(b.alt);
    } else if (b.tag === "ul" || b.tag === "ol") {
      for (const it of b.items) parts.push(decodeEntities(stripTags(it)));
    } else if (b.tag === "video" || b.tag === "iframe") {
      // no text
    } else if ("html" in b) {
      // Fold fix (round 42): TS does not narrow the {tag:"ul"|"ol"} member
      // out of the else branch above, so guard on "html" — members without
      // html (e.g. table) are excluded, matching the round-41 rule.
      parts.push(decodeEntities(stripTags(b.html.replace(/<br\s*\/?>/gi, " "))));
    }
  }
  return parts
    .map((t) => t.replace(/\s+/g, " ").trim())
    .filter(Boolean)
    .join(" ");
}

// Excerpt for a related card: the live excerpt override where we have one,
// then the live homepage excerpt, otherwise live's rule on the post body.
function relatedExcerpt(slug: string): string {
  if (LOCAL_RELATED_EXCERPTS[slug]) return LOCAL_RELATED_EXCERPTS[slug];
  if (RELATED_EXCERPTS[slug]) return RELATED_EXCERPTS[slug];
  if (HOME_EXCERPTS[slug]) return HOME_EXCERPTS[slug];
  const text = bodyPlainText(slug);
  return text.length > 146 ? `${text.slice(0, 146)}...` : text;
}

function renderBlock(b: BlogPostBlock, i: number) {
  switch (b.tag) {
    case "h2":
      return (
        <h2
          key={i}
          id={headingId(b.html)}
          // Round 52 (Worker C, item 4): a `small` h2 is one of live's
          // unclassed headings inside a text-sm (14px/21px) Craft block
          // (benefits sections 6–9 + the alternative heading) — 14px,
          // no top/bottom margin, full column width, not the replica's
          // 32px/mt48/mb32/900px .sharing h2 leak.
          // Round 53 (Worker A, item T1): a `section` h2 is live's
          // section heading inside a `w-full mt-10 | lg:mt-20` Craft
          // block — 32px, leading-tighter 36.8px, mb-3, with the 80px
          // section gap as its top margin (the flat model has no section
          // wrappers, so the h2 carries the gap). Trends only.
          style={
            b.small
              ? { fontSize: 14, lineHeight: "21px", marginTop: 0, marginBottom: 0, maxWidth: "none", scrollMarginTop: 112 }
              : b.section
                ? { fontSize: 32, lineHeight: "36.8px", marginTop: 80, marginBottom: 12, maxWidth: "none", scrollMarginTop: 112 }
                : { fontSize: 32, marginTop: 48, scrollMarginTop: 112 }
          }
          dangerouslySetInnerHTML={{ __html: b.html }}
        />
      );
    case "h3":
      return (
        <h3
          key={i}
          style={{ fontSize: 26, marginTop: 40 }}
          dangerouslySetInnerHTML={{ __html: b.html }}
        />
      );
    case "h4":
      return (
        <h4
          key={i}
          style={{ fontSize: 20, marginTop: 32 }}
          dangerouslySetInnerHTML={{ __html: b.html }}
        />
      );
    case "h5":
      // Round 40 (check 39, item b): live wraps the Millk URL link on
      // best-fashion-ecommerce-shopify-websites in an <h5> (fresh live
      // HTML 2026-12-10, offset 115826; the page's only <h5>). Live's
      // class is text-md (18px) leading-tighter, mb-3.
      // Round 53 (Worker A, item T1): a `figcap` h5 is live's figure
      // caption — text-md (18px), leading-tighter (20.7px), mb-3, no
      // top margin, weight 400 (live's h5 renders 400; the replica's
      // default here was Inter 700 with a 32px top margin and a 28.8px
      // line-height). Trends only.
      return (
        <h5
          key={i}
          style={
            b.figcap
              ? { fontSize: 18, lineHeight: "20.7px", marginTop: 0, marginBottom: 12, fontWeight: 400 }
              : { fontSize: 18, marginTop: 32 }
          }
          dangerouslySetInnerHTML={{ __html: b.html }}
        />
      );
    case "p":
      // Round 52 (Worker C, item 4): a `small` p renders at live's
      // text-sm 14px/21px (benefits sections 6–9 + the two figure
      // captions); margin-bottom stays 24px via the .post-article>p
      // rule, matching live's mb-6. Inline line-height beats that rule.
      return (
        <p
          key={i}
          style={b.small ? { fontSize: 14, lineHeight: "21px" } : undefined}
          dangerouslySetInnerHTML={{ __html: b.html }}
        />
      );
    case "blockquote":
      // Live plain blockquote (verified on why-we-prefer-to-use-figma-
      // instead-of-sketch): relative, not-italic, my-6, leading-tight,
      // text-lg | lg:text-xl, NO left border and NO muted colour — the
      // old bordered 22px rendering was wrong. The green quote boxes
      // with author images are the separate "quote" case below.
      return (
        <blockquote
          key={i}
          className="post-blockquote"
          dangerouslySetInnerHTML={{ __html: b.html }}
        />
      );
    case "quote":
      // Live green quote box (Craft quote block, verified on 7 articles,
      // 14 blocks, fresh live HTML 2026-12-09): lime rounded-2xl box with
      // the quote-mark SVG top-left, large indented quote text, and a
      // footer row — the quoted person's image + name + role, or a plain
      // "— Name, Role" attribution where live has no image (brand-brief).
      // The white notch bottom-right is the page background showing
      // through (same motif as the blog-card avatar notch).
      return (
        <div key={i} className="post-quote">
          <svg className="post-quote-mark" viewBox="0 0 17 11" fill="currentColor" aria-hidden="true">
            <path d="M0 6.646C0 3.107 2.531 1.002 4.11.032c.2-.123.416.133.262.312A8.202 8.202 0 002.92 2.777 4.023 4.023 0 110 6.647zm8.955 0c0-3.539 2.531-5.644 4.11-6.613.2-.123.416.132.263.31a8.202 8.202 0 00-1.454 2.434 4.023 4.023 0 11-2.92 3.87z" />
          </svg>
          <div className="post-quote-text">{b.html}</div>
          <div className="post-quote-foot">
            {b.quoteImg ? (
              <div className="post-quote-author">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={b.quoteImg} alt={b.quoteImgAlt ?? ""} loading="lazy" />
                <div>
                  <div className="post-quote-name">{b.quoteName}</div>
                  {b.quoteRole ? <div className="post-quote-role">{b.quoteRole}</div> : null}
                </div>
              </div>
            ) : (
              <div className="post-quote-attribution">{b.quoteAttribution}</div>
            )}
            <div className="post-quote-notch" aria-hidden="true" />
          </div>
        </div>
      );
    case "ul":
      // Round 52 (Worker C, item 4): a `tight` ul is live's flush list
      // inside a text-sm block (benefits section 8: 5 items, each 21px,
      // no gaps, no indent, no markers — live UL mt0/mb0, LI mb0).
      return (
        <ul
          key={i}
          style={
            b.tight
              ? { paddingLeft: 0, margin: 0, listStyle: "none", fontSize: 14, lineHeight: "21px" }
              : { paddingLeft: 24, margin: "16px 0 24px" }
          }
        >
          {b.items.map((item, j) => (
            <li
              key={j}
              style={{ marginBottom: b.tight ? 0 : 8 }}
              dangerouslySetInnerHTML={{ __html: item }}
            />
          ))}
        </ul>
      );
    case "ol":
      return (
        <ol
          key={i}
          style={
            b.tight
              ? { paddingLeft: 0, margin: 0, listStyle: "none", fontSize: 14, lineHeight: "21px" }
              : { paddingLeft: 24, margin: "16px 0 24px" }
          }
        >
          {b.items.map((item, j) => (
            <li
              key={j}
              style={{ marginBottom: b.tight ? 0 : 8 }}
              dangerouslySetInnerHTML={{ __html: item }}
            />
          ))}
        </ol>
      );
    case "olh2":
      // Round 46 (Worker B, item 2): live's why-we-use-shopify headings
      // "eCommerce at an Affordable Price" / "Straightforward Front End
      // Development" are <h2> inside a single-item decimal <ol><li>
      // (fresh live HTML 2026-12-10) — the list marker is the visible
      // "1.", the h2 is the heading and the Contents entry. The ol's
      // my-6 (24px) matches live's vertical spacing; the h2 keeps the
      // replica's 32px h2 size but no 48px top margin (live's h2 has
      // none — the ol supplies the gap).
      // Round 53 (Worker D, why-use anchor #1 +168): live's buildToc
      // adds pt-28 (padding-top 112px) + -mt-28 (margin-top -112px) to
      // EVERY Contents heading (live's own site JS — see the BUILD_TOC
      // in r52/c-article/probe52-decomp.js, copied from live). The
      // -112px margin collapses out through the <li>/<ol> (ol my-6
      // 24px + h2 -112px = -88px effective top margin), so live's ol
      // sits 112px higher than its natural position and live's anchor
      // #1 is the ol/li top (1160), not the h2 text. The replica had
      // marginTop 0, so its ol sat at its natural position (1328) and
      // anchor #1 read +168 (the other +56 is intro-P line wrap:
      // Inter at 860px gives P2/P3 4/3 lines vs live Oldschool at
      // 968px 3/2 lines — font-locked, see r53/d-misc/report.md).
      // The -112/+112 here reproduces live's mechanism verbatim: the
      // h2 box grows to 148.8px (live's h2/li/ol height exactly), the
      // ol top moves up 112px, the h2 TEXT and everything below it do
      // not move (padding compensates the margin), and the document
      // height is unchanged — so benefits anchors, scrollspy actives
      // and progress fills are unaffected (all benefits anchors
      // resolve to <p>s, never to an h2 box). Scoped to olh2 only:
      // olh2 exists solely in why-we-use-shopify (2 blocks), and the
      // flat model cannot reproduce live's wrapper collapse for plain
      // h2s after figures (316 site-wide), so plain h2s keep their
      // current margins.
      return (
        <ol key={i} style={{ paddingLeft: 24, margin: "24px 0" }}>
          <li>
            <h2
              id={headingId(b.html)}
              style={{ fontSize: 32, marginTop: -112, paddingTop: 112, scrollMarginTop: 112 }}
              dangerouslySetInnerHTML={{ __html: b.html }}
            />
          </li>
        </ol>
      );
    case "img":
      // Round 39 (check 38, item 2): live wraps some figures in a link
      // (<figure><a href="..."><img></a></figure>, img with no alt, so
      // the link is unnamed) and the Le Petit Salon figure has an extra
      // empty <a href="..."></a> before the image link. The anchor
      // carries live's verbatim content-link class (inert here — no
      // Tailwind — kept for exact DOM parity).
      const imgEl = (
        /* eslint-disable-next-line @next/next/no-img-element */
        <img
          src={b.src}
          srcSet={b.srcset}
          sizes="100vw"
          alt={b.alt}
          loading="lazy"
          // Round 53 (Worker A, item T1): a `narrow` img is live's figure
          // image — the img carries my-6 (24px top/bottom), which
          // collapses through the figure (see below). Trends only.
          style={
            b.narrow
              ? { width: "100%", borderRadius: 16, display: "block", marginTop: "24px", marginBottom: "24px" }
              : { width: "100%", borderRadius: 16, display: "block" }
          }
        />
      );
      return (
        // Round 53 (Worker A, item T1): a `narrow` figure carries live's
        // UA-default figure margins (16px top/bottom, 40px left/right),
        // so the img renders 888 wide at 1920 (968 - 80) instead of the
        // replica's full-column 968px — 496.4px tall, not 541.1px.
        // Trends only; other articles keep margin "32px 0 0".
        <figure key={i} style={b.narrow ? { margin: "16px 40px" } : { margin: "32px 0 0" }}>
          {b.emptyLinkBefore && b.link ? (
            <a href={b.link} className="underline duration-500 bg-transparent rounded-md py-0.5 px-1 | bg-gray-50 xl:hover:bg-primary-600 dark:bg-grayDark-400 dark:text-grayDark-100 xl:dark:hover:bg-primary-600 xl:dark:hover:text-grayDark-600" />
          ) : null}
          {b.link ? (
            <a href={b.link} className="underline duration-500 bg-transparent rounded-md py-0.5 px-1 | bg-gray-50 xl:hover:bg-primary-600 dark:bg-grayDark-400 dark:text-grayDark-100 xl:dark:hover:bg-primary-600 xl:dark:hover:text-grayDark-600">
              {imgEl}
            </a>
          ) : (
            imgEl
          )}
          {b.caption && (
            <figcaption style={{ fontSize: 14, color: "var(--muted)", marginTop: 8 }}>
              {b.caption}
            </figcaption>
          )}
        </figure>
      );
    case "video": {
      // Live in-post videos (verified on Shape Wrapped 2026, wrapped.html
      // modals 509570/509574/509578 — "Play/Pause video" and "Mute/Unmute
      // video" occur ONLY inside those modals, as sr-only text in <a>
      // links; there are NO visible in-page Play/Pause or Mute/Unmute
      // text links on live). The in-page block is: an inline autoplaying
      // muted loop preview with NO native controls, a full-area overlay
      // <a> with the big lime play circle bottom-left (w-14 h-14,
      // md:w-16 md:h-16, bg-primary-600), and a dark-grey "Play video"
      // pill (bg-gray-600, text-white, play-triangle icon). Round 18
      // modal layout (live-render evidence, 2026-12-09, 1440x900 — see
      // the ROUND_BTN comment above; check 16's top-panel claim does
      // not reproduce): the overlay is the live .modal-background —
      // transparent + backdrop-filter blur(10px) at >=1280px,
      // rgba(245,245,245,0.9) with NO blur at 768–1279px, transparent +
      // blur(10px) below 768px — the video panel is VERTICALLY CENTRED
      // (flex items-center on the fixed h-screen wrapper), 1080x608 at
      // desktop (w-15/16 of the max-w-6xl 1152px container), and the round
      // Play/Pause + Mute/Unmute <a> LINKS sit absolute INSIDE the
      // panel's bottom corners (bottom:24px, left/right:16px), visible
      // immediately on open (no opacity-0-until-hover). The modal is a
      // plain fixed <div> (NOT a dialog — live modals 509570/509574/509578
      // carry no role/aria-label) and it comes FIRST in the data-bv block,
      // before the preview and the "Play video" pill, exactly as
      // live: the Play/Pause + Mute links are plain sibling links
      // that precede the pill in DOM order. There is NO close link in
      // the replica: live's three "Close modal" sr-only texts sit inside
      // xl:hidden links (display:none at desktop, so the live browser
      // reports none) — round 19 removed the replica's green "Close"
      // links entirely; the modal closes via video click, backdrop, or
      // Escape. The in-page preview is NOT paused or hidden while a
      // modal is open (live's setupModal never touches it — the preview
      // keeps playing behind the modal and shows through the transparent
      // backdrop, which is the "black block above the panel" a browser
      // sees on live; round 16's preview-hiding is reverted in round 19).
      // On open live rewinds to 0 and plays WITH SOUND (video.currentTime
      // = 0; video.play()); on close it pauses and resets the progress
      // bar to 0%. Exactly ONE modal per video is mounted (verified in
      // the round-13 built HTML: one data-bv-modal per data-bv block,
      // no duplicate mount). The modal is wired by the single
      // blog-video script at the end of the article (same pattern as
      // the share-copy script in this file).
      const vid = `bv-${i}`;
      return (
        <div key={i} data-bv={vid} style={{ position: "relative", marginTop: 32, cursor: "pointer" }}>
          {/* Modal FIRST in the block (before the preview + pill), as
              on live — the Play/Pause + Mute links are plain sibling
              links preceding the "Play video" pill, NOT wrapped in a
              "Video" dialog. Hidden with opacity-0 + pointer-events-none
              — NOT display:none, so the "Play/Pause video" /
              "Mute/Unmute video" text stays in the browser's innerText
              dump when the modal is closed. The Play/Pause + Mute links
              start pointer-events:none and are only made clickable by
              the script while their own modal is open: every modal on
              the page is a fixed full-screen layer at the same z-index,
              so a closed modal's links would otherwise sit on top of
              the open modal's links (same viewport coordinates) and
              swallow the click. Toggled by the blog-video script at
              the end of the article. */}
          {/* Round 30 (Worker A) — width:100vw: live's modal root is
              `fixed top-0 left-0 w-screen h-screen` (rise.html modal
              497746 / wrapped.html 509570: `w-screen` = 100vw), so its
              width is the full viewport INCLUDING the classic
              scrollbar, centre x960 at 1920, panel x360. The replica
              root is globals.css `.showreel-modal` (`position:fixed;
              inset:0`), so with a classic scrollbar its width is
              viewport − scrollbar (≈1905–1908px), centre ≈952–954,
              and the 1200px panel lands at x≈353–354 — exactly check
              29's replica reading (x354–1552, live x361–1559, same
              1199×669 size, same y163). VimeoModal already carries
              `w-screen` and passes at x360; the blog root lacked it.
              100vw beats the inset-derived width (over-constrained:
              left:0 + width wins, right ignored) and is a no-op where
              scrollbars overlay (headless: root already 1920, panel
              already x360 — the bug only shows with a classic
              scrollbar). Widths UNCHANGED: stack stays 1280, panel
              1200×675; the 944px rule stays deleted (round 29). */}
          <div
            className="showreel-modal"
            data-bv-modal={vid}
            style={{ display: "flex", opacity: 0, pointerEvents: "none", transition: "opacity 0.3s ease", width: "100vw" }}
          >
            <div className="bv-modal-stack">
              <div className="bv-modal-panel-wrap">
                <div className="showreel-modal-inner">
                  {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
                  <video
                    data-bv-player={vid}
                    src={b.src}
                    poster={b.poster}
                    loop
                    playsInline
                    preload="auto"
                    style={{ width: "100%", height: "100%", border: 0, objectFit: "cover", background: "#000000" }}
                  />
                  {/* Live: clicking anywhere on the video closes the modal. */}
                  <div
                    aria-hidden="true"
                    data-bv-close={vid}
                    style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", zIndex: 20, cursor: "pointer" }}
                  />
                  {/* Live progress bar (wrapped.html modals
                      509570/509574/509578): a SIBLING of the controls
                      wrapper — always visible — not inside it, so it
                      never inherits the controls' visibility. */}
                  <div
                    aria-hidden="true"
                    style={{
                      position: "absolute",
                      bottom: 0,
                      left: 0,
                      zIndex: 20,
                      height: 6,
                      width: "100%",
                      background: "rgba(255,255,255,0.2)",
                    }}
                  >
                    <div
                      data-bv-progress={vid}
                      style={{ height: 6, background: "var(--lime)", width: "0%", transition: "width 0.3s linear" }}
                    />
                  </div>
                </div>
                {/* Round 19: NO close link here. Live's three video-modal
                    close links are `xl:hidden` (display:none at desktop, so
                    the live browser reports no "Close" link) and the lime
                    circle a browser sees on live is the custom cursor
                    (js-cursor-drag, 96px lime circle with an xmark icon),
                    not a link — verified 2026-12-09 by rendering the fresh
                    live page in headless Chromium. The modal still closes
                    via the video click, the backdrop, or Escape. */}
                {/* Play/Pause + Mute/Unmute absolute INSIDE the panel's
                    bottom corners (bottom:24px, left/right:16px — live's
                    `absolute bottom-6 left-4` / `bottom-6 right-4`),
                    visible immediately on open. */}
                <div className="bv-modal-controls">
                  <a
                    href="#"
                    data-bv-play={vid}
                    style={{ ...ROUND_BTN, pointerEvents: "none" }}
                  >
                    <span className="sr-only">Play/Pause video</span>
                    <span data-bv-play-icon={vid} style={{ display: "none" }}>{PLAY_ICON}</span>
                    <span data-bv-pause-icon={vid}>{PAUSE_ICON}</span>
                  </a>
                  <a
                    href="#"
                    data-bv-mute={vid}
                    style={{ ...ROUND_BTN, pointerEvents: "none" }}
                  >
                    <span className="sr-only">Mute/Unmute video</span>
                    <span data-bv-vol-on={vid}>{VOLUME_ON_ICON}</span>
                    <span data-bv-vol-off={vid} style={{ display: "none" }}>{VOLUME_OFF_ICON}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
          {/* Round 20: black video box, as on live — the old light-grey
              panel background (var(--panel), #f5f5f5) showed as a blank
              light-grey box whenever the video had not loaded a frame
              yet; live's loaded preview reads as a black box, so the
              block is black from first paint and the video loads
              eagerly (preload="auto", as the modal video already did)
              so it actually shows/plays instead of sitting blank. */}
          <div
            style={{
              position: "relative",
              borderRadius: 16,
              overflow: "hidden",
              aspectRatio: "16 / 9",
              background: "#000000",
            }}
          >
            {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
            <video
              src={b.src}
              poster={b.poster}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", display: "block", background: "#000000" }}
            />
            {/* Live in-post video overlay (wrapped.html): a bare full-area
                <a> with only the lime play circle — NO text and NO
                aria-label. The pill below is the ONE "Play video" link per
                video (3 on Shape Wrapped, not 6: the old aria-label gave
                the overlay the same accessible name as the pill). */}
            <a
              href="#"
              className="case-video-overlay"
              data-bv-open={vid}
            >
              <span aria-hidden="true" className="bv-play-circle">
                {PILL_PLAY_ICON}
              </span>
            </a>
          </div>
          <div style={{ marginTop: 16, display: "flex", justifyContent: "flex-end" }}>
            <a
              href="#"
              data-bv-open={vid}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 12,
                background: "#010202",
                color: "#fff",
                borderRadius: 999,
                padding: "8px 8px 8px 20px",
                fontSize: 15,
                fontWeight: 600,
                lineHeight: 1.2,
                textDecoration: "none",
                cursor: "pointer",
              }}
            >
              Play video
              <span
                aria-hidden="true"
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 999,
                  background: "rgba(255,255,255,0.16)",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flex: "0 0 auto",
                }}
              >
                {PILL_PLAY_ICON}
              </span>
            </a>
          </div>
        </div>
      );
    }
    case "iframe": {
      // Live blog Vimeo embeds (verified on why-we-love-craft-commerce,
      // Vimeo 560517989, and why-did-rise-at-seven-choose-madebyshape,
      // 1099881540) use the same pattern as case pages: inline background
      // iframe + overlay + "Play video" pill + modal with Play/Pause +
      // Mute — so they render through CaseVideo, with no sr-only overlay
      // text (the live blog overlay carries none, only the pill says it).
      const m = /video\/(\d+)/.exec(b.src ?? "");
      if (m) {
        return (
          <CaseVideo
            key={i}
            vimeo={m[1]}
            title={b.title ?? "Video"}
            overlaySrOnly={false}
            poster={
              b.poster
                ? { src: b.poster, srcset: b.posterSrcset, alt: b.posterAlt ?? "" }
                : undefined
            }
          />
        );
      }
      return (
        <div
          key={i}
          style={{
            position: "relative",
            width: "100%",
            aspectRatio: "16 / 9",
            marginTop: 32,
            borderRadius: 16,
            overflow: "hidden",
          }}
        >
          <iframe
            src={b.src}
            title={b.title ?? "Embedded video"}
            allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", border: 0 }}
          />
        </div>
      );
    }
    case "table":
      return (
        <div key={i} className="post-table" style={{ overflowX: "auto", marginTop: 32 }}>
          <div dangerouslySetInnerHTML={{ __html: b.html }} />
        </div>
      );
    case "pre":
      // Round 38: live code sample (<pre class="code py-6"><code> with
      // highlight.js dracula theme). The replica has no highlight.js, so
      // the block renders with the theme's own colours (dark #282a36
      // background, #f8f8f2 text, rounded-2xl) and the verbatim code text.
      return (
        <pre
          key={i}
          className="post-code"
          style={{
            marginTop: 32,
            padding: "24px 20px",
            background: "#282a36",
            color: "#f8f8f2",
            borderRadius: 16,
            overflowX: "auto",
            fontSize: 15,
            lineHeight: 1.6,
            fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
            whiteSpace: "pre",
          }}
        >
          <code dangerouslySetInnerHTML={{ __html: b.html }} />
        </pre>
      );
    default:
      return null;
  }
}

export function generateStaticParams() {
  const slugs = Object.keys(ALL_POSTS).map((slug) => ({ slug }));
  // Blog index pagination: /web-design-blog/p2/ … /p27/ (the live site's
  // index pages; partial dynamic segments like p[page] are not supported
  // by Next.js, so the pN slugs are served from this [slug] route).
  for (const n of Object.keys(BLOG_PAGE_POSTS)) slugs.push({ slug: `p${n}` });
  return slugs;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const pageMatch = /^p(\d+)$/.exec(slug);
  if (pageMatch && BLOG_PAGE_POSTS[Number(pageMatch[1])]) {
    // Round 37 (item 11): fresh live p1–p27 HTML (r37, 2026-12-09) —
    // EVERY paginated index page carries <title>Web Design Blog |
    // MadeByShape</title>, exactly like p1. The old "— Page N" title
    // was an invention; drop it.
    return {
      title: "Web Design Blog | MadeByShape",
      description:
        "News, views and digital insights around the topics of Branding, Web Design and Digital Agency from MadeByShape, a Brand and Web Agency in Manchester, UK.",
    };
  }
  const post = ALL_POSTS[slug];
  return {
    title: post ? `${post.title} | MadeByShape` : "Web Design Blog | MadeByShape",
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  // Blog index pagination pages p2–p27.
  const pageMatch = /^p(\d+)$/.exec(slug);
  if (pageMatch) {
    const n = Number(pageMatch[1]);
    const posts = BLOG_PAGE_POSTS[n];
    if (!posts) notFound();
    return (
      <>
        {/* Round 46 (Worker B, item 4): same header as page 1 — the
            "The Blog" h1 lives inside BlogIndex with the categories;
            this section only provides live's top padding via
            .blog-index-top. */}
        <section className="blog-index-top">
          <div className="container" style={{ paddingBottom: 96 }}>
            <BlogIndex posts={posts} page={n} />
          </div>
        </section>

        <PhotoStrip />

        <section className="ai-section">
          <div className="container">
            <span className="ai-eyebrow">Don't believe the hype?</span>
            <h1>See what AI has<br /> to say about us</h1>
            <div className="ai-buttons">
              {AI_LINKS.map((l) => (
                <a key={l.name} href={l.href} target="_blank" rel="noopener noreferrer">
                  {l.name}
                </a>
              ))}
            </div>
          </div>
        </section>
      </>
    );
  }

  const post = ALL_POSTS[slug];
  if (!post) notFound();

  // Round 53 (Worker A, items T1/T2): web-development-trends-of-2023
  // takes live's section/figure/caption metrics (the `section`,
  // `figcap` and `narrow` block flags), live's 968px paragraph width
  // and live's author spacing — it has no Contents TOC, so no scrollspy
  // curve is at risk from the wider paragraphs or the 80px section gaps.
  const isTrends = slug === "web-development-trends-of-2023";

  const meta = BLOG_POST_META[slug];
  const readTime = READ_TIMES[slug];

  // Round 47 (Worker C, item 4): live's age banner is date-dependent —
  // fresh live HTML (2026-12-10, 31 articles) proves the rule is
  // Math.round((now - datePublished) / 365 days): it fits 31/31, while
  // floor fits only 15/31 and round(days/365.25) 30/31 (the Mark article,
  // 2017-06-11, is 3469 days = 9.504 x 365 days on 2026-12-10, so live
  // reads 10). The stored meta.bannerYears is now only the presence gate
  // (null = live shows no banner — verified on 3 null articles); the
  // number itself is computed here at build time so it stays exact as
  // articles cross each .5-year flip (Mark flipped 9 -> 10 on 2026-12-09).
  const bannerYears =
    meta?.bannerYears != null && meta.datePublished
      ? Math.round(
          (Date.now() - new Date(meta.datePublished).getTime()) /
            (365 * 24 * 60 * 60 * 1000),
        )
      : null;

  // Full article body from the live post pages; fall back to the legacy
  // (truncated) blocks for any slug without a full body.
  const bodyBlocks: BlogPostBlock[] = BLOG_POST_BODIES[slug] ??
    post.blocks
      .filter((b) => b.tag !== "h1")
      .map((b) => ({
        tag: (b.tag === "h2" || b.tag === "h3" ? b.tag : "p") as "h2" | "h3" | "p",
        html: escapeHtml(b.text),
      }));
  const hasTable = bodyBlocks.some((b) => b.tag === "table");

  // Hero photo: the live post's hero image; when the live hero could not be
  // isolated, fall back to the post's blog-index image (the same image the
  // live card uses).
  const indexImage =
    BLOG_INDEX_POSTS.find((p) => p.slug === slug)?.image ??
    Object.values(BLOG_PAGE_POSTS)
      .flat()
      .find((p) => p.slug === slug)?.image ??
    "";
  const heroImage = meta?.heroImage ?? indexImage;

  // Related articles (round 37): EXACTLY the live post's own related slugs
  // where we have the post locally — NO top-up to 6. Live serves 6 cards
  // on 96 articles but genuinely 5 on five articles (workation, rise,
  // upscaled, work-experience, craft-commerce); the old top-up invented a
  // 6th card (e.g. Shape Wrapped on workation) that live does not show.
  // Slugs with no article body in the replica are omitted (they would
  // 404): on craft-commerce all 5 live targets are missing, so the
  // section does not render there at all.
  const relatedSlugs = (meta?.related ?? []).filter((s) => ALL_POSTS[s] && s !== slug);
  const relatedPosts = relatedSlugs
    .map((s) => {
      const p = ALL_POSTS[s];
      if (!p) return null;
      const img =
        BLOG_INDEX_POSTS.find((x) => x.slug === s)?.image ??
        Object.values(BLOG_PAGE_POSTS)
          .flat()
          .find((x) => x.slug === s)?.image ??
        BLOG_POST_META[s]?.heroImage ??
        "";
      const idx = BLOG_INDEX_POSTS.find((x) => x.slug === s);
      const pageEntry = Object.values(BLOG_PAGE_POSTS)
        .flat()
        .find((x) => x.slug === s);
      const authorMeta = BLOG_POST_META[s];
      return {
        slug: s,
        title: p.title,
        image: img,
        readTime: READ_TIMES[s] ?? "",
        excerpt: relatedExcerpt(s),
        author: authorMeta?.author ?? idx?.author ?? pageEntry?.author ?? "",
        authorImg: authorMeta?.authorImg ?? idx?.authorImg ?? pageEntry?.authorImg ?? "",
      };
    })
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const postUrl = `https://madebyshape.co.uk/web-design-blog/${slug}/`;
  // Live share rail (verified on Shape Wrapped 2026): sticky side rail,
  // "Share" label + four lime 32px icon circles — LinkedIn, Twitter,
  // Facebook (icon-only, sr-only names) and a "Share on Email" copy-link
  // button. Same share URLs the replica already used.
  const shareLinks = [
    {
      name: "Share on LinkedIn",
      href: `https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(postUrl)}&title=${encodeURIComponent(post.title)}`,
      viewBox: "0 0 448 512",
      path: "M416 32H31.9C14.3 32 0 46.5 0 64.3v383.4C0 465.5 14.3 480 31.9 480H416c17.6 0 32-14.5 32-32.3V64.3c0-17.8-14.4-32.3-32-32.3zM135.4 416H69V202.2h66.5V416zm-33.2-243c-21.3 0-38.5-17.3-38.5-38.5S80.9 96 102.2 96c21.2 0 38.5 17.3 38.5 38.5 0 21.3-17.2 38.5-38.5 38.5zm282.1 243h-66.4V312c0-24.8-.5-56.7-34.5-56.7-34.6 0-39.9 27-39.9 54.9V416h-66.4V202.2h63.7v29.2h.9c8.9-16.8 30.6-34.5 62.9-34.5 67.2 0 79.7 44.3 79.7 101.9V416z",
    },
    {
      name: "Share on Twitter",
      href: `https://twitter.com/intent/tweet?text=${encodeURIComponent(`${post.title} - ${postUrl}`)}`,
      viewBox: "0 0 512 512",
      path: "M389.2 48h70.6L305.6 224.2 487 464H345L233.7 318.6 106.5 464H35.8l164.9-188.5L26.8 48h145.6l100.5 132.9L389.2 48zm-24.8 373.8h39.1L151.1 88h-42l255.3 333.8z",
    },
    {
      name: "Share on Facebook",
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(postUrl)}`,
      viewBox: "0 0 512 512",
      path: "M504 256C504 119 393 8 256 8S8 119 8 256c0 123.78 90.69 226.38 209.25 245V327.69h-63V256h63v-54.64c0-62.15 37-96.48 93.67-96.48 27.14 0 55.52 4.84 55.52 4.84v61h-31.28c-30.8 0-40.41 19.12-40.41 38.73V256h68.78l-11 71.69h-57.78V501C413.31 482.38 504 379.78 504 256z",
    },
  ];

  // Contents items: the post's own h2 headings (the live TOC is built
  // from them). Shown only for posts whose live pages carry the Contents
  // sidebar (see HAS_CONTENTS). Round 46 (item 2): `olh2` blocks are
  // h2s too (why-we-use-shopify's two list-wrapped headings) — live's
  // JS TOC lists all seven of the post's h2s, including both.
  const tocItems = bodyBlocks
    .filter((b) => b.tag === "h2" || b.tag === "olh2")
    .map((b) => ({
      id: headingId((b as { html: string }).html),
      text: stripTags((b as { html: string }).html),
    }));
  const hasContents = HAS_CONTENTS.has(slug) && tocItems.length > 0;
  // Round 39 (check 38, item 2): the sidebar "Free Download!" promo
  // card (POST_PROMOS) — only the two posts whose live pages have it.
  const promo = POST_PROMOS[slug];

  return (
    <>
      {hasTable && (
        <style
          dangerouslySetInnerHTML={{
            __html:
              ".post-table table{width:100%;border-collapse:separate;border-spacing:0}/* R53 (check 52 §5 marginal): live wraps EVERY table in a .rounded-table div carrying the 1px border, so the table itself is borderless and 2px narrower (outer x561 w966, not x560 w968). The border moves from the table to this wrapper div; the table keeps its radius/overflow so the grey header row stays clipped round. */.post-table>div{border:1px solid #f5f5f5;border-radius:24px}.post-table>div>table{border:0;border-radius:24px;overflow:hidden}.post-table>div>table:has(>tbody>tr>td>table){border:0;border-radius:0;overflow:visible}.post-table table table{border:0;border-radius:0;overflow:visible}.post-table th,.post-table td{padding:20px;text-align:left;font-size:16px;line-height:28px;vertical-align:top;font-weight:300}@media(min-width:1280px){.post-table th,.post-table td{font-size:18px;letter-spacing:-0.4px}}/* Round 46 (Worker B, item 9): live table cells hold a p with text-base | xl:text-md and leading-7 — 18px at >=1280, 28px line-height, letter-spacing -0.4px (measured on the live benefits-of-using-shopify table 2026-12-10). The replica 16px Inter wrapped one line fewer per body row (live 321/237/321 vs replica 293/209/292); 18px plus -0.4px reproduces live row heights exactly (96/321/237/320, header 96). Below 1280 live is 16px, so the 16px base is unchanged. */.post-table>div>table:not(:has(table))>tbody>tr:first-child>td,.post-table table table>tbody>tr:first-child>td,.post-table thead th,.post-table thead td{background:#f5f5f5}.post-table>div>table:not(:has(table))>tbody>tr:first-child>td strong,.post-table table table>tbody>tr:first-child>td strong,.post-table thead th,.post-table thead td{font-weight:500}.post-table table:not(:has(thead))>tbody>tr:not(:first-child):not(:last-child)>td,.post-table table:has(thead)>tbody>tr:not(:last-child)>td{border-bottom:1px solid #f5f5f5}",
          }}
        />
      )}

      {/* Hero: the live post page's split layout — on desktop the photo is
          absolute on the right, full height, starting ~5/16 from the left
          (31.25% padding-left below 1800px, 25% at >=1800px — live
          md:pl-5/16 | 3xl:pl-4/16), and the white title card on the left
          (7/16 wide) overlaps the photo's left edge; the byline sits
          below the card in the same left column. On mobile the photo is
          on top and the title card sits below it. Round 23 (item 4):
          the outer wrapper is .container-pl (LEFT padding only) — live's
          hero image is full-bleed to the viewport's right edge, and the
          old .container's right padding left a 176px white margin there
          at 1920px (photo right edge 1728 vs live 1904). */}
      <style
        dangerouslySetInnerHTML={{
          __html:
            ".post-hero{position:relative}.post-hero-inner{position:relative;display:flex;flex-wrap:wrap;justify-content:space-between}.post-hero-copy{position:relative;z-index:20;order:2;width:100%;display:flex;flex-direction:column;justify-content:space-between;align-items:flex-start}.post-hero-card{width:100%;background:transparent;border-radius:0 24px 24px 0;padding:16px 16px 0}.post-hero-byline{padding:24px 16px 0}.post-hero-photo{position:relative;order:1;width:100%;height:240px}.post-hero-photo-inner{position:relative;width:100%;height:100%;overflow:hidden;border-radius:16px;background:#f5f5f5}.post-hero-photo-inner img{width:100%;height:100%;object-fit:cover;display:block}@media (min-width:640px){.post-hero-photo{height:384px}}@media (min-width:768px){.post-hero-inner{min-height:560px}.post-hero-copy{order:1;width:43.75%}.post-hero-card{background:#fff;padding:40px 24px 40px 0}/* Round 46 (Worker B, item 3): NO box-shadow — live's hero cards are flat white (fresh live HTML 2026-12-10: the card is md:bg-white md:p-10 md:pr-6 md:rounded-r-3xl with no shadow class; measured boxShadow none on 5 live articles). The replica's 0 24px 48px rgba(0,0,0,0.08) shadow drew visible left/right/bottom edges on every article hero card. Card geometry unchanged (right edge 930px, H1 746px wide at 1920). */.post-hero-byline{padding:32px 0 0 8px}.post-hero-photo{position:absolute;top:0;right:0;height:100%;order:2;padding-left:31.25%}.post-hero-photo-inner{border-radius:24px 0 0 24px}}@media (min-width:1800px){.post-hero-photo{padding-left:25%}}/* Round 20: live H1 (wrapped.html) is leading-none with a first-line indent — lg:indent-32 (128px) at >=1024px, xl:indent-40 (160px) at >=1280px — and md:pl-2 (8px). The indent is what wraps 'Shape Wrapped 2026: A Year at MadeByShape' into the live 3 lines ('Shape Wrapped' / '2026: A Year at' / 'MadeByShape'); without it the replica wraps in 2. */.post-hero-card h1{padding-left:0}@media (min-width:768px){.post-hero-card h1{padding-left:8px}}@media (min-width:1024px){.post-hero-card h1{text-indent:128px}}@media (min-width:1280px){.post-hero-card h1{text-indent:160px}}/* Round 21 item 4: live hero (fresh live HTML + local render, 2026-12-09, 1920x1000) — outer wrapper pt-20 (80px) | lg:pt-32 (128px) | xl:pt-40 (160px); flex container md:min-h-140 (560px) | xl:min-h-160 (640px) | 4xl:min-h-200 (800px); photo absolute top:0 h-full. Live photo: y=160, 1320x640. Replica .page-hero gave 64px top padding + 560px min-height, so the photo sat at y=141 local (64 with the header overlaid) / 560 tall. These overrides put it at y=237 local (160 final) and 640 tall at >=1280px. */section.page-hero.post-hero{padding-top:80px}@media (min-width:1024px){section.page-hero.post-hero{padding-top:128px}}@media (min-width:1280px){section.page-hero.post-hero{padding-top:160px}.post-hero-inner{min-height:640px}}@media (min-width:2100px){.post-hero-inner{min-height:800px}}/* Round 52 (Worker C, item 4): live hero-section metrics — w-full pt-20 pb-10 | lg:pt-32 lg:pb-16 | xl:pt-40 md:mb-10 — so the hero is 864px tall with a 40px gap to the content (live .js-content top 904), while the replica was 848px with no gap and a 48px .sharing top pad (article top 896). pb 40 base / 64 at >=1024, mb 40 at >=768, and no .sharing top padding on the post page: +8 on the article top, the compensation (with the +5.6 banner pill) that lets the 14px captions land without moving anchor #4. */section.page-hero.post-hero{padding-bottom:40px}@media (min-width:768px){section.page-hero.post-hero{margin-bottom:40px}}@media (min-width:1024px){section.page-hero.post-hero{padding-bottom:64px}}section.sharing{padding-top:0}/* Round 23 fold: live hero geometry (fresh live HTML + renders 2026-12-09) — copy wrapper mt-5/mb-5 | md:mt-28 (112px), card mt-2 (8px) | md:-mt-7 (-28px), eyebrow lg:absolute lg:left-3 lg:top-10, inner space-y-3 (12px) | lg:space-y-5 (20px) on the H1, H1 72px at >=1450px (live 48px @1440, 72px @1500-1920). The wrap is display:flex so the card's negative margin cannot collapse with the wrap's margin. */.post-hero-card-wrap{position:relative;display:flex;flex-direction:column;margin-top:20px;margin-bottom:20px}.post-hero-card{margin-top:8px}.post-hero-card h1{margin:12px 0 0;font-size:clamp(32px,3.4vw,60px)}@media (min-width:768px){.post-hero-card-wrap{margin-top:112px}.post-hero-card{margin-top:-28px}}@media (min-width:1024px){.post-hero-card .section-label{position:absolute;top:40px;left:12px;margin-bottom:0}.post-hero-card h1{margin-top:20px}}@media (min-width:1450px){.post-hero-card h1{font-size:72px}}/* R41-A: .post-hero-tight — 6-months-at-shape-what-ive-learnt only (see HERO_TITLE_OVERRIDES): live's 2-line break needs 780.6px in Space Grotesk 700 at 72px/-0.025em in the 746px card (738px after md:pl-2); 68px/-0.035em fits with ~9px margin (739px at 69px). Scoped to >=1450px, where the 72px rule applies. */@media (min-width:1450px){.post-hero-card h1.post-hero-tight{font-size:68px;letter-spacing:-0.035em}}/* R45 FOLD: .post-hero-wide — min-width 746px (the full hero column) for web-dev-trends-2023 only: the second <br> shortens its longest segment to 625.1px, so the shrink-to-fit card would narrow 746 → 633.1px while live's card is the full column. Scoped to >=1450px like the other size classes. */@media (min-width:1450px){.post-hero-card h1.post-hero-wide{min-width:746px}}/* R43 v2: .post-hero-tight-x — 68px/-0.04em, for best-websites-that-use-illustration-and-animation only: its live line 1 ('Best websites that') is 578.2px at -0.035em vs 578px available, so the plain tight class cannot pin it; -0.04em brings it to ~572px (live-DOM simulation verified). */@media (min-width:1450px){.post-hero-card h1.post-hero-tight-x{font-size:68px;letter-spacing:-0.04em}}/* R43: .post-hero-60 / .post-hero-60-tight / .post-hero-56 — live renders 25 articles at the 60px scale (2xl:text-5xl, 4xl:text-6xl) vs 72px for the rest; the replica renders all at 72px. size60 = 60px/-0.025em (live's values); size60Tight = 60px/-0.035em and size56 = 56px/-0.035em for the titles where SG 700 (~6% wider than OSG 400) needs the extra squeeze to reproduce live's breaks. At >=2100px live's 60px scale is 72px (4xl:text-6xl), so all three revert to 72px/-0.025em there. */@media (min-width:1450px){.post-hero-card h1.post-hero-60{font-size:60px}}@media (min-width:1450px){.post-hero-card h1.post-hero-60-tight{font-size:60px;letter-spacing:-0.035em}}@media (min-width:1450px){.post-hero-card h1.post-hero-56{font-size:56px;letter-spacing:-0.035em}}@media (min-width:2100px){.post-hero-card h1.post-hero-60,.post-hero-card h1.post-hero-60-tight,.post-hero-card h1.post-hero-56{font-size:72px;letter-spacing:-0.025em}}/* R53: .post-hero-squeeze — office-dog only: live's 72px at -0.025em needs ~602px for \"Benefits of having\" vs 578px available in Space Grotesk (live's Oldschool Grotesk renders it 561.2px); -0.05em squeezes it to ~572px, the same established pattern as tight/tightX. Scoped to >=1450px like the other size classes; the 72px size itself is the >=1450px base rule. */@media (min-width:1450px){.post-hero-card h1.post-hero-squeeze{letter-spacing:-0.05em}}",
        }}
      />
      <section className="page-hero post-hero">
        <div className="container-pl">
          <div className="post-hero-inner">
            <div className="post-hero-copy">
              <div className="post-hero-card-wrap">
              <div className="post-hero-card">
                {readTime && (
                  <span className="section-label" style={{ color: "#1a1b1e", marginBottom: 16 }}>
                    <span className="dot" /> {readTime}
                  </span>
                )}
                <h1
                  className={(() => {
                    // R43: build the hero-size class from the override flags
                    // (tight = 68px/-0.035em, size60 = 60px, size60Tight =
                    // 60px/-0.035em, size56 = 56px/-0.035em, squeeze =
                    // 72px/-0.05em — see the <style> block below).
                    const o = HERO_TITLE_OVERRIDES[slug];
                    if (!o) return undefined;
                    const cls = [
                      o.tight ? "post-hero-tight" : "",
                      o.tightX ? "post-hero-tight-x" : "",
                      o.size60 ? "post-hero-60" : "",
                      o.size60Tight ? "post-hero-60-tight" : "",
                      o.size56 ? "post-hero-56" : "",
                      o.wide ? "post-hero-wide" : "",
                      o.squeeze ? "post-hero-squeeze" : "",
                    ]
                      .filter(Boolean)
                      .join(" ");
                    return cls || undefined;
                  })()}
                  style={{
                    color: "#1a1b1e",
                    lineHeight: 1,
                    // R41-A/R43: a tight override sets its own
                    // letter-spacing in the <style> block below; an inline
                    // value here would beat the class, so it is omitted
                    // for tight titles. size60-only keeps live's -0.025em.
                    letterSpacing: (() => {
                      const o = HERO_TITLE_OVERRIDES[slug];
                      return o && (o.tight || o.tightX || o.size60Tight || o.size56 || o.squeeze) ? undefined : "-0.025em";
                    })(),
                    // R53: weight400 = live's 400 (the UA default bold
                    // 700 is wrong for every live blog H1; scoped to the
                    // four articles whose weight was measured fresh).
                    fontWeight: (() => {
                      const o = HERO_TITLE_OVERRIDES[slug];
                      return o?.weight400 ? 400 : 700;
                    })(),
                  }}
                >
                  {(() => {
                    // R41-A: HERO_TITLE_OVERRIDES inserts live's rendered
                    // break (same pattern as the case pages' titleBreakAfter).
                    // R45: breakAfter2 pins a second break (trends after
                    // "Trends", chrome after "secure'") — split in order.
                    const o = HERO_TITLE_OVERRIDES[slug];
                    if (!o?.breakAfter) return post.title;
                    const split = (text: string, token?: string) => {
                      if (!token) return null;
                      const i = text.indexOf(token);
                      if (i < 0) return null;
                      return { before: text.slice(0, i + token.length), after: text.slice(i + token.length).trimStart() };
                    };
                    const first = split(post.title, o.breakAfter);
                    if (!first) return post.title;
                    // R46 Worker C (item 15b): a plain <br> after a
                    // hyphen-ended token makes the accessible name read
                    // "non- HTTPS" (the <br> is exposed as a space), while
                    // live reads "non-HTTPS". An aria-hidden <br> keeps the
                    // visual break and the AX name joins the hyphenated
                    // word — but ONLY when the token ends in "-": with a
                    // normal word boundary an aria-hidden <br> would join
                    // the words ("WebDevelopment Trends"). Verified by
                    // Playwright accessibility.snapshot() 2026-12-10.
                    // Only the Chris article has a hyphen-ending breakAfter
                    // ("non-"); all other pins keep plain <br>s.
                    const br = (before: string) =>
                      before.endsWith("-") ? <br aria-hidden="true" /> : <br />;
                    const second = split(first.after, o.breakAfter2);
                    if (!second) {
                      return (
                        <>
                          {first.before}
                          {br(first.before)}
                          {first.after}
                        </>
                      );
                    }
                    return (
                      <>
                        {first.before}
                        {br(first.before)}
                        {second.before}
                        {br(second.before)}
                        {second.after}
                      </>
                    );
                  })()}
                </h1>
              </div>
              </div>
              {meta?.author && (
                <a
                  href={authorHref(meta.author)}
                  className="testimonial-author post-hero-byline"
                  style={{ textDecoration: "none", color: "inherit" }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={meta.authorImg}
                    alt={blogAvatarAlt(meta.author, meta.authorImg)}
                    loading="lazy"
                    style={{ width: 64, height: 64, borderRadius: 12, objectFit: "cover" }}
                  />
                  <div>
                    <span style={{ fontSize: 12, color: "#5a5a5a" }}>Written by</span>
                    <strong style={{ display: "block", color: "#1a1b1e" }}>{meta.author}</strong>
                    <span style={{ fontSize: 13, color: "#5a5a5a" }}>{meta.authorRole}</span>
                  </div>
                </a>
              )}
            </div>
            {heroImage && (
              <div className="post-hero-photo">
                <div className="post-hero-photo-inner">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={heroImage} srcSet={HERO_SRCSETS[slug]} sizes="100vw" alt={blogHeroAlt(slug, heroImage)} loading="eager" />
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Live post layout: sticky "Contents" sidebar on the left (only on
          posts whose live pages have one), article in the middle, sticky
          "Share" rail on the right (desktop only). */}
      <style
        dangerouslySetInnerHTML={{
          __html:
            ".post-layout{display:flex;flex-wrap:wrap;gap:40px;align-items:flex-start}.post-toc{flex:1 1 100%;order:1}.post-article{flex:1 1 100%;order:2;min-width:0}.post-share-rail{display:none;order:3}@media(min-width:1024px){.post-layout{flex-wrap:nowrap;gap:32px}.post-toc{flex:0 0 352px;position:sticky;top:112px}.post-article{flex:0 1 calc(62.5% - 12px)}/* Round 46 (Worker B, item 9): live's article column is js-content, w-10/16 of the flex row less its 16px side padding — 62.5% of the replica's row minus 12px (the replica's row is 32px narrower than live's, 16px each side: 62.5% of 32 = 20, less the 32px padding = -12). 808 at 1440 (0.625x1312-12), 968 at 1920 (0.625x1568-12): the old fixed 808px was only right at 1440, and at 1920 it left the benefits-of-using-shopify table's right edge at 1308px vs live's 1466px. The share rail lands at live's x too. */.post-share-rail{display:block;flex:0 0 auto;margin-left:auto;padding:0 16px;position:sticky;top:112px}.post-share-rail.post-share-rail--toc{margin-left:-16px}}/* R47 Worker B (item 3): live's rail is lg:ml-auto ONLY on articles WITHOUT a Contents sidebar (fresh live HTML 2026-12-10: trends/social share div carries lg:ml-auto; benefits-of-shopify does NOT — it sits immediately after the article column, share col x1544 / circles x1560 in a rendered-live probe, top AND scrolled, sticky x never changes). The replica gave every article ml-auto (rail x1673.7 everywhere). Contents articles now get .post-share-rail--toc (see the aside below): ml-auto removed, and margin-left:-16px — live's circles sit 16px right of its article's right edge, while the replica's 32px flex gap would put them 48px right; the -16px lands the replica's circles at the article's right edge +16px, i.e. x1560 at 1920 (rendered live 1560) and x approx 1523 at the checker's approx 1860 effective width. Non-Contents articles keep ml-auto (rail x1673.7 / circles x1689.7, rendered live 1694/1710). *//* Round 30 (Worker D): Contents now sticks - the old inner sticky div could never move (its parent .post-toc was exactly its own 205.6px height, zero travel room). Live stretches the TOC column to full row height (lg:items-stretch) and sticks the inner div at top-28 (112px); the replica keeps align-items:flex-start (stretching would also stretch the share rail to full height and break ITS stick) and instead makes the .post-toc aside itself the sticky element, exactly like the working share rail (sticky aside, containing block = full-height .post-layout), same top:112px. Inner div is now a plain wrapper; Contents content unchanged. *//* Round 20: live column geometry (measured 2026-12-09, 1440x900) — TOC panel 352 wide, article 808 wide starting x=448, share-rail content at x=1288 (34 wide). The old 300px TOC + 40px gaps + flex:1 article gave a 893.7px article, so the inline video rendered 893.7x502.7 instead of live's 808x454.5. The article is flex:0 1 808px (808 at desktop, shrinking below it on narrower screens) so it cannot grow past live's width. */.bv-play-circle{position:absolute;left:12px;bottom:12px;width:56px;height:56px;border-radius:999px;background:var(--lime);color:var(--text);display:flex;align-items:center;justify-content:center}.bv-play-circle svg{width:12px;height:12px}@media(min-width:768px){.bv-play-circle{width:64px;height:64px}.bv-play-circle svg{width:16px;height:16px}}@media(min-width:1024px){.bv-play-circle{left:24px;bottom:24px}}[data-bv-modal].showreel-modal{align-items:center;justify-content:center;padding:0;background:transparent;-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px)}@media(min-width:768px){[data-bv-modal].showreel-modal{background:rgba(245,245,245,0.9);-webkit-backdrop-filter:blur(0);backdrop-filter:blur(0)}}@media(min-width:1280px){[data-bv-modal].showreel-modal{background:rgba(245,245,245,0);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px)}}.dark [data-bv-modal].showreel-modal{background:transparent;-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px)}@media(min-width:768px){.dark [data-bv-modal].showreel-modal{background:rgba(38,40,44,0.9);-webkit-backdrop-filter:blur(0);backdrop-filter:blur(0)}}@media(min-width:1280px){.dark [data-bv-modal].showreel-modal{background:transparent;-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px)}}[data-bv-modal] .showreel-modal-inner{max-width:none;width:100%;border-radius:16px;background:transparent}@media(min-width:1024px){[data-bv-modal] .showreel-modal-inner{border-radius:24px}}.bv-modal-stack{position:relative;width:93.75%;max-width:1152px;display:flex;flex-direction:column;align-items:center}@media(min-width:1800px){.bv-modal-stack{max-width:1280px}}@media(min-width:2100px){.bv-modal-stack{max-width:1536px}}/* Round 25 (Worker B): live's stack is max-w-6xl (1152px) | 3xl:max-w-7xl (1280px @>=1800px) | 4xl:max-w-9xl (1536px @>=2100px) — the replica was missing the 4xl step, so at >=2100px the panel stayed 1200px instead of live's 1440px. No effect at the 1920px check viewport (1280px stack, 1200px panel). [Round 29 Worker B: the Round 26 rule below is DELETED — live settles at 1200x675 centred (see ~/workspace/r29/verify/worker-b-blogmodal.md); the class-derived stack governs again.] */.bv-modal-panel-wrap{position:relative;width:93.75%}.bv-modal-controls{position:absolute;left:16px;right:16px;bottom:24px;z-index:30;display:flex;justify-content:space-between;align-items:center;margin-top:0;padding:0;pointer-events:none;opacity:1}.bv-cursor{position:fixed;left:0;top:0;width:96px;height:96px;margin:-48px 0 0 -48px;border-radius:999px;background:var(--lime);color:#010202;display:none;align-items:center;justify-content:center;pointer-events:none;z-index:200}.bv-cursor-on{display:flex}@media(max-width:1279px){.bv-cursor.bv-cursor-on{display:none}}/* Round 37 (Worker A): live green quote box (Craft quote block) + plain blockquote. Live quote box: lime rounded-2xl, quote-mark SVG absolute top-left (20px | 40px at lg, m-6 | m-10), quote text indent-14 (56px) | lg:indent-32 (128px), p-6 | lg:p-10, text-1xl (20px) | lg:text-3xl (30px) | xl:text-4xl (36px), leading-none, dark text; footer row with the quoted person's 36px | 48px image + name/role, and the white page-background notch bottom-right (w-24 | lg:w-40, pt-10 | lg:pt-14, -mt-8 | lg:mt-0). Live plain blockquote (figma): my-6, leading-tight, text-lg (18px) | lg:text-xl (20px), no border. */.post-quote{position:relative;background:var(--lime);border-radius:16px;margin-top:32px;overflow:hidden}.post-quote-mark{position:absolute;top:0;left:0;width:20px;height:20px;margin:24px;color:#1a1b1e}.post-quote-text{padding:24px;font-size:20px;line-height:1;text-indent:56px;letter-spacing:-0.025em;color:#1a1b1e}.post-quote-foot{display:flex;align-items:flex-end;justify-content:space-between}.post-quote-author{display:flex;align-items:flex-end;gap:8px;padding:0 24px 16px;flex:1 1 auto;min-width:0}.post-quote-author img{width:36px;height:36px;border-radius:6px;object-fit:cover;flex:0 0 auto}.post-quote-name{font-size:16px;line-height:1.25;color:#1a1b1e}.post-quote-role{font-size:12px;line-height:1.4;color:#5a5a5a;font-weight:300}.post-quote-attribution{padding:0 40px 16px;flex:1 1 auto;font-size:16px;line-height:1.4;color:#1a1b1e}.post-quote-notch{flex:0 0 auto;width:96px;padding-top:40px;margin-top:-32px;background:var(--bg);border-radius:16px 0 0 0}@media(min-width:1024px){.post-quote-mark{width:40px;height:40px;margin:40px}.post-quote-text{padding:40px;font-size:30px;text-indent:128px}.post-quote-author{gap:12px}.post-quote-author img{width:48px;height:48px;border-radius:8px}.post-quote-role{font-size:14px}.post-quote-notch{width:160px;padding-top:56px;margin-top:0}}@media(min-width:1280px){.post-quote-text{font-size:36px}}.post-blockquote{margin:24px 0;font-size:18px;line-height:1.25}@media(min-width:1024px){.post-blockquote{font-size:20px}}/* Round 39 (check 38, item 2): the sidebar 'Free Download!' promo card (brand-brief + hiring-a-branding-agency-2024 only) — live's lime card (hidden below lg, mt-4, 20px gap to Contents): close link absolute top-right 40x40 with the 12px X, eyebrow 14px/300, heading 20px | 24px @1280 | 30px @2100, dark gooey download button. */.post-promo{position:relative;display:none;width:100%;margin-top:16px;margin-bottom:20px;overflow:hidden;border-radius:16px;background:var(--lime)}@media(min-width:1024px){.post-promo{display:flex;flex-wrap:wrap}}.post-promo-text{flex:1;display:inline-flex;flex-wrap:wrap;align-items:center;padding:24px;min-width:0}.post-promo-eyebrow{font-weight:300;font-size:14px;margin-bottom:8px;width:100%}.post-promo-h{margin:0 0 20px;font-size:20px;line-height:1;letter-spacing:-.02em;font-weight:700;color:#010202;width:100%}@media(min-width:1280px){.post-promo-h{font-size:24px}}@media(min-width:2100px){.post-promo-h{font-size:30px}}.post-promo-close{position:absolute;top:0;right:0;width:40px;height:40px;display:flex;align-items:center;justify-content:center;color:inherit;z-index:1}.post-promo-close svg{width:12px;height:12px}/* Round 48 (Worker C, items 1a/1b): live article reading-progress bar + Contents scrollspy — fresh live HTML 2026-12-10 (live-benefits/trends/whyuse/social). Live progress: in the sticky left column, below the Contents box (first in the column on non-Contents articles), track w-full h-1 (4px) rounded-full bg-gray-50 (#f5f5f5) with fill .js-progress h-1 rounded-full bg-gray-600 (#010202) width 0%, hidden below lg; JS is GSAP ScrollTrigger on .js-content, start 'top top' end 'bottom bottom', fill width = progress*100%. The replica computes the same fraction from .post-article's rect (no GSAP here). Live scrollspy (buildToc): every Contents li is relative with a bar div (absolute top-0 -left-8 w-1 h-full bg-gray-600) and the active li gets translate-x-3 (+12px) + its link gets underline; the bar sits 12px left of the box (clipped by the box's overflow-hidden) while inactive and slides to exactly the box's left edge when active — that sliding bar IS the visible active indicator. Replica reproduces it verbatim: box overflow-hidden, li relative + 500ms transform, bar -32px, active +12px + underline. Round 49 (check 48, item 1): the active underline never rendered — the TOC link's inline text-decoration:none beat this stylesheet rule, and the 'underline' class has no definition without Tailwind. The inline none is removed (see the TOC link below); the none now lives here as .r48-toc-li a, .r48-toc-li a.underline makes live's class real, and the xl:hover underline is live's a class verbatim. */.r48-progress-wrap{display:none;width:100%}@media(min-width:1024px){.r48-progress-wrap{display:block}}.r48-progress-track{width:100%;height:4px;border-radius:999px;background:var(--panel)}.r48-progress-fill{height:4px;border-radius:999px;background:#010202;width:0%}[data-theme='dark'] .r48-progress-fill{background:var(--lime)}.r48-toc-li{position:relative;transition:transform .5s}.r48-toc-li.r48-toc-active{transform:translateX(12px)}.r48-toc-li.r48-toc-active a{text-decoration:underline}.r48-toc-li a{text-decoration:none}.r48-toc-li a.underline{text-decoration:underline}@media(min-width:1280px){.r48-toc-li a:hover{text-decoration:underline}}.r48-toc-bar{position:absolute;top:0;left:-32px;width:4px;height:100%;background:var(--text)}/* Round 51 (Worker A, check 50 item 1): live article paragraphs are leading-7 (28px) with mb-6 (24px) — Oldschool Grotesk 18px at 968px wide; the replica's were 29.7px/20px via the globals .sharing p leak (18px/1.65/mb20/max-width 860). Adopting live's 28/24 (width stays 860: Inter at live's 968 wraps fewer lines than Oldschool Grotesk at 968 — r50 measured -98px above benefits #4 — so the 860 width compensates for the font-metric difference; do NOT widen to 968, it flips y3000 to item 5 at 1920) moves the benefits anchor #4 from 3523.0 to 3501.7 at 1920 (live 3502.7) and 3488.6 to 3467.3 at 1860 (live 3468.4): benefits reads 2/3/9 @1920 and 2/5/9 @1860 like live, flip widths 1917 vs live 1915 (was 1880 vs 1915). Direct-child scope only, so table-cell paragraphs (exact 96/321/237/320 rows) and the author-bio paragraph (inline styles) are untouched. Do NOT also adopt live's h2 mb-3 (12px) or image-block mt-20 (80px) here: probed (probe51-cand.js, CAND-1/CAND-4) they net +76px on anchor #4 — the h2 mb saving collapses away where h2s are followed by figures, while the figure mt adds +48 each — because the replica's flat model has no live block wrappers. */.sharing .post-article>p{line-height:28px;margin-bottom:24px}/* Round 52 (Worker C, item 4): live's table block — the inner table sits in a mt-6/mb-6 wrapper (+48 on the outer block, 1016 -> 1064 = live) and the closing block carries mt-20 (+80 gap after the table). *//* R53 (check 52 §5 marginal): live wraps the inner table in its own .rounded-table div (1px border, mt-6/mb-6) — the margins live on the WRAPPER, not the table, and the inner table itself is borderless, landing at x582 w884 like live (was x580 w888). The old r52 rule put the margins on the table; moved to the wrapper (see the benefits body HTML). */.post-table .rounded-table{border:1px solid #f5f5f5;border-radius:24px;overflow:hidden;margin-top:24px;margin-bottom:24px}.post-table+p{margin-top:80px}/* Round 53 (Worker A, items T1/T2): trends only — live's article P's are 968px wide (js-content 1000px less xl:px-4), not the replica's 860px globals max-width; the 900-968px plateau wraps identically in Inter, so 968 is live's verbatim width (benefits keeps 860: its scrollspy curve depends on it). Non-Contents share rail: live's rail is 66px wide (32px circles + xl:px-4) with its right edge at the live row's right edge (1760 vs the replica row's 1744), so the circles sit at x1710; the replica rail was 70.3px wide (its 'Share' label renders 38.3px in Inter vs live's 34px in Oldschool Grotesk) at x1673.7 with circles at 1689.7. width:66px + margin-right:-16px lands the circles at 1710 (probe-verified); the label text overflows the 34px content box by 4.3px, invisibly (no rail background). Contents articles keep .post-share-rail--toc (untouched). */.sharing .post-article--trends>p{max-width:968px}.post-share-rail:not(.post-share-rail--toc){width:66px;margin-right:-16px}",
        }}
      />
      <section className="sharing">
        <div className="container post-layout">
          {/* Round 31 (item 5a): live repeats the read time under the
              hero on EVERY post — fresh live wrapped.html shows the
              clock + "5 min read" row as a SIBLING of the Contents box
              inside the sticky left column (progress bar + read time),
              not inside the Contents box. The replica gated the WHOLE
              aside on hasContents, so the 15 no-TOC posts (incl.
              PHP2Shell, "2 min read") showed the read time only in
              the hero eyebrow. The aside now renders whenever there is
              a read time to repeat; the Contents box itself stays
              gated on hasContents. Same row markup as before, so
              hasContents posts render byte-identically. NOTE: live's
              row also carries the reading-progress bar above it and is
              hidden below lg — neither is added here (the bar needs
              scroll JS; the visibility is a pre-existing deviation on
              hasContents posts too). Live must confirm the article
              x-position on PHP2Shell now matches. */}
          {(hasContents || readTime) && (
            <aside className="post-toc">
              {/* Round 30 (Worker D): the aside itself is sticky (see the
                  .post-toc rule above) — the old sticky style on this inner
                  div could never move, its parent being exactly its own
                  height. Plain wrapper now; Contents content unchanged. */}
              <div>
                {/* Round 39 (check 38, item 2): the "Free Download!"
                    promo card, first in the sticky column, on the two
                    posts whose live pages have it (see POST_PROMOS).
                    The close link is UNNAMED — no text, no accessible
                    name — exactly like live; it hides the card (live's
                    Alpine x-on:click.prevent="active = false"), wired
                    by the [data-promo-close] script below (delegated on
                    document, so it survives any re-render). */}
                {promo && (
                  <div className="post-promo">
                    <a href="#" className="post-promo-close" data-promo-close>
                      <svg viewBox="0 0 384 512" fill="currentColor" aria-hidden="true">
                        <path d={PROMO_CLOSE_X_PATH} />
                      </svg>
                    </a>
                    <div className="post-promo-text">
                      <div className="post-promo-eyebrow">Free Download!</div>
                      <h2 className="post-promo-h">{promo.heading}</h2>
                      <GooeyButton href={promo.href} dark target={promo.target}>
                        {promo.label}
                      </GooeyButton>
                    </div>
                    <script
                      dangerouslySetInnerHTML={{
                        __html: `(function(){if(window.__postPromoCloseWired)return;window.__postPromoCloseWired=true;document.addEventListener('click',function(e){var t=e.target&&e.target.closest?e.target.closest('[data-promo-close]'):null;if(!t)return;e.preventDefault();var card=t.closest('.post-promo');if(card)card.style.display='none';});})();`,
                      }}
                    />
                  </div>
                )}
                {hasContents && (
                <div style={{ background: "var(--panel)", borderRadius: 16, padding: 20, overflow: "hidden" }}>
                  <div style={{ fontSize: 14, color: "var(--muted)", marginBottom: 12 }}>Contents</div>
                  {/* Round 38: live's Contents links are BARE — no <nav> (or
                      any) wrapper element around them (fresh live HTML of
                      20-years-in-the-industry, 2026-12-10: the "Contents"
                      heading and the link list sit in plain divs inside the
                      sticky column; the links are JS-injected into a plain
                      div). The <nav> wrapper is removed; links, order and
                      the sticky top:112px on the .post-toc aside are unchanged. */}
                  {/* Round 48 (item 1b, pitch): live's TOC list metrics,
                      measured on rendered live 2026-12-10: link 16px with
                      leading-tight (1.25), li py-0.5 (2px) + mb-1 (4px) =
                      28px pitch, li 24px tall; the replica's 15px/1.4 + 10px
                      gap made the Contents box ~60px too tall, so the
                      progress track sat ~52px below live's y1249. */}
                  <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 0 }}>
                    {tocItems.map((t) => (
                      <li key={t.id} className="r48-toc-li" style={{ marginBottom: 4, paddingTop: 2, paddingBottom: 2, lineHeight: 1.25 }}>
                        {/* Round 48 (item 1b): live's scrollspy bar — absolute
                            top-0 -left-8 w-1 h-full bg-gray-600 on EVERY
                            Contents li; inactive it sits 12px left of the
                            box (clipped by the box's overflow-hidden) and
                            the active li's translate-x-3 slides it to the
                            box's left edge, visible. See the <style> above
                            and the scroll script below. */}
                        <div className="r48-toc-bar" />
                        {/* Round 49 (check 48, item 1a): NO inline
                            text-decoration here — the r48 inline none beat
                            the stylesheet active rule, so the active link
                            never underlined. The none lives in the <style>
                            above as .r48-toc-li a; the active underline
                            comes from .r48-toc-active a / a.underline. */}
                        <a href={`#${t.id}`} style={{ fontSize: 16, lineHeight: 1.25, color: "var(--text)" }}>
                          {t.text}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
                )}
                {/* Round 48 (item 1a): live's article reading-progress bar —
                    track + .js-progress fill, between the Contents box and
                    the read-time row (first in the sticky column on
                    non-Contents articles), hidden below lg. Live's sticky
                    column uses space-y-5 (20px) between the Contents box
                    and this wrapper; the read-time row's own marginTop:12
                    below reproduces live's mt-3 inside the wrapper. */}
                <div className="r48-progress-wrap" style={{ marginTop: hasContents ? 20 : 0 }}>
                  <div className="r48-progress-track">
                    <div className="r48-progress-fill js-progress" />
                  </div>
                </div>
                {readTime && (
                  <div style={{ marginTop: 12, display: "flex", justifyContent: "center", alignItems: "center", fontSize: 14, color: "var(--muted)" }}>
                    {CLOCK_ICON}
                    {readTime}
                  </div>
                )}
              </div>
            </aside>
          )}
          <div className={isTrends ? "post-article js-content post-article--trends" : "post-article js-content"}>
            {/* Live (wrapped.html): "Updated on 08 Dec 2026" is a grey pill
                at the TOP of the article column, below the hero image and
                level with the Contents sidebar — NOT under the title. One
                string, so React emits no <!-- --> separator and the space
                after "on" is always present. */}
            {post.updated && (
              <div style={{ width: "100%", marginBottom: 12 }}>
                <div
                  style={{
                    display: "inline-flex",
                    fontWeight: 300,
                    background: "var(--panel)",
                    borderRadius: 999,
                    padding: "4px 16px",
                    fontSize: 14,
                  }}
                >
                  {`Updated on ${post.updated}`}
                </div>
              </div>
            )}
            {/* Round 52 (Worker C, item 4): live's age pill is an outer
                w-full mb-10 (40px) div holding an inline-flex pill with
                px-4 py-1 (4px) at 16px/24px — 32px tall. The replica's
                single div was 14px with 6px padding (34.4px) and mb32.
                Adopting live's metrics moves every bannerYears article's
                anchors +5.6px; on benefits it is the compensation that
                lets the 14px captions land without moving anchor #4. */}
            {bannerYears != null && (
              <div
                style={{
                  display: "inline-flex",
                  borderRadius: 999,
                  background: "var(--panel)",
                  padding: "4px 16px",
                  marginBottom: 40,
                  fontSize: 16,
                  // NOTE: lineHeight MUST be the "24px" string — a bare
                  // number 24 is a unitless multiplier (24 x 16px = 384px
                  // tall pill) in React inline styles.
                  lineHeight: "24px",
                }}
              >
                {`Caution! This article is ${bannerYears} years old, and our opinions may have changed.`}
              </div>
            )}
            {/* Live: the body starts with text. The byline lives in the
                hero above; the author card is NOT repeated here — it sits
                at the END of the article (below). */}
            {bodyBlocks.map((b, i) => {
              // Round 43 (item 3b): a poster-carrying iframe block renders
              // its poster inside the CaseVideo panel — the standalone img
              // block right after it is the SAME poster image (live serves
              // it once, inside the video block), so skip it here to avoid
              // rendering the poster twice.
              if (b.tag === "img" && i > 0) {
                const prev = bodyBlocks[i - 1];
                if (prev.tag === "iframe" && prev.poster) {
                  return null;
                }
              }
              return renderBlock(b, i);
            })}
            {/* Live: the author card sits at the END of the article (byline
                + bio, copied verbatim), just before the Share rail — the
                body itself starts with text. */}
            {meta?.author && (
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: 24,
                  alignItems: "flex-start",
                  // Round 53 (Worker A, item T1): trends only — live's last
                  // section carries mb-20 (80px) and the author row has
                  // border-t + pt-10 (40px); the replica's author had a
                  // 48px top margin and no padding or border. Other
                  // articles keep 48px (their compensated heights depend
                  // on it — a global change would move benefits' cBot).
                  marginTop: isTrends ? 80 : 48,
                  paddingTop: isTrends ? 40 : 0,
                  borderTop: isTrends ? "1px solid var(--panel)" : undefined,
                }}
              >
                <a
                  href={authorHref(meta.author)}
                  className="testimonial-author"
                  style={{ textDecoration: "none", color: "inherit", flex: "0 0 auto" }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={meta.authorImg}
                    alt={blogAvatarAlt(meta.author, meta.authorImg)}
                    loading="lazy"
                    style={{ width: 56, height: 56, borderRadius: "50%", objectFit: "cover" }}
                  />
                  <div>
                    <span style={{ fontSize: 12, color: "var(--muted)" }}>Written by</span>
                    <strong style={{ display: "block" }}>{meta.author}</strong>
                    <span style={{ fontSize: 13, color: "var(--muted)" }}>{meta.authorRole}</span>
                  </div>
                </a>
                {AUTHOR_BIOS[meta.author] && (
                  <p style={{ flex: "1 1 280px", margin: 0, fontSize: 16, lineHeight: 1.75, fontWeight: 300 }}>{AUTHOR_BIOS[meta.author]}</p>
                )}
              </div>
            )}
          </div>
          {/* Live Share rail: sticky side rail (desktop only), "Share"
              label + four lime 32px icon circles — LinkedIn, Twitter,
              Facebook and the "Share on Email" copy-link button.
              R47 Worker B (item 3): Contents-sidebar articles get
              .post-share-rail--toc (no ml-auto, -16px margin — see the
              .post-share-rail rule above); non-Contents articles keep
              the plain class (ml-auto, rail at the row's right edge). */}
          <aside className={hasContents ? "post-share-rail post-share-rail--toc" : "post-share-rail"}>
            <div style={{ fontSize: 14, color: "var(--muted)", marginBottom: 8 }}>Share</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 6, alignItems: "flex-start" }}>
              {shareLinks.map((l) => (
                <a key={l.name} href={l.href} target="_blank" rel="noopener noreferrer" style={SHARE_CIRCLE}>
                  <span className="sr-only">{l.name}</span>
                  <svg width={14} height={14} viewBox={l.viewBox} fill="currentColor" aria-hidden="true">
                    <path d={l.path} />
                  </svg>
                </a>
              ))}
              {/* The live site's "Share on Email" is an <a href=""> LINK
                  (wrapped.html: href="" target="_blank" with
                  x-on:click.prevent="copyUrlToClipboard()"), not a
                  <button> — it copies the post URL and shows a "Copied!"
                  tooltip below. */}
              <span style={{ position: "relative", display: "inline-flex" }}>
                <a
                  href=""
                  target="_blank"
                  rel="noopener noreferrer"
                  id="share-copy-btn"
                  data-share-url={postUrl}
                  style={SHARE_CIRCLE}
                >
                  <span className="sr-only">Share on Email</span>
                  <svg width={14} height={14} viewBox="0 0 640 512" fill="currentColor" aria-hidden="true">
                    <path d={LINK_ICON_PATH} />
                  </svg>
                </a>
                <span
                  id="share-copied-tip"
                  style={{
                    position: "absolute",
                    bottom: 0,
                    left: "50%",
                    transform: "translate(-50%, 40px)",
                    paddingTop: 12,
                    fontSize: 12,
                    lineHeight: 1.2,
                    letterSpacing: "-0.01em",
                    whiteSpace: "nowrap",
                    opacity: 0,
                    transition: "opacity 0.3s, transform 0.3s",
                    pointerEvents: "none",
                  }}
                >
                  Copied!
                </span>
              </span>
            </div>
            <script
              dangerouslySetInnerHTML={{
                __html: `(function(){var b=document.getElementById('share-copy-btn');var t=document.getElementById('share-copied-tip');if(!b||!t)return;b.addEventListener('click',function(e){if(e)e.preventDefault();var u=b.getAttribute('data-share-url')||window.location.href;function done(){t.style.opacity='1';t.style.transform='translate(-50%, 24px)';setTimeout(function(){t.style.opacity='0';t.style.transform='translate(-50%, 40px)';},2000);}if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(u).then(done,function(){done();});}else{var ta=document.createElement('textarea');ta.value=u;document.body.appendChild(ta);ta.select();try{document.execCommand('copy');}catch(e){}document.body.removeChild(ta);done();}});})();`,
              }}
            />
          </aside>
        </div>
        {/* Round 48 (items 1a/1b): article reading-progress + Contents
            scrollspy, mirroring live's inline Alpine code (fresh live HTML
            2026-12-10). Progress: live's ScrollTrigger on .js-content,
            start 'top top' / end 'bottom bottom', fill width =
            progress*100% — the same fraction from .post-article's rect
            (no GSAP in the replica). Scrollspy: live's buildToc scroll
            handler marks the last heading whose PARENT top is above
            mid-viewport active (link underline + li translate-x-3).
            Round 49 (check 48, item 1b): the r48 script tested the h2's
            OWN top, but live's parent is the rich-text block div holding
            the h2 — its top sits 190–740px above the h2 (it holds the
            whole section: intro paragraphs + earlier h2s), so live
            activates earlier and the replica lagged at deep scrolls
            (y6000: replica item 8, live last item). The replica's h2s
            have no per-block wrappers (flat .post-article children), so
            anchorFor() reconstructs live's parent top: walk back from
            the h2 through its text-flow siblings (p/h2/h3/h4/h5/ul/ol/
            blockquote) to the first block of its group — the walk stops
            at a section boundary (figure/table/quote/video/iframe/pre or
            any other div), exactly where live's parent div starts. Two
            refinements, both verified against fresh live HTML 2026-12-10:
            (1) olh2 headings (why-we-use-shopify's numbered h2s) live
            inside a single-item li on live too, so live tests the li —
            anchor is the h2 itself; (2) a figure caption: live keeps it
            inside the image section, but the replica's extraction leaves
            it as a bare p right after the figure (benefits blocks 12/18)
            — a short unpunctuated p directly after a figure is skipped
            so the anchor is the group's first real paragraph. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){if(window.__r48PostScrollWired)return;window.__r48PostScrollWired=true;function anchorFor(h){if(h.parentNode&&h.parentNode.tagName==='LI')return h;var el=h,prev;while((prev=el.previousElementSibling)){var t=prev.tagName;if(t==='P'||t==='H2'||t==='H3'||t==='H4'||t==='H5'||t==='UL'||t==='OL'||t==='BLOCKQUOTE'){el=prev;}else{break;}}if(el.tagName==='P'){var b=el.previousElementSibling;if(b&&b.tagName==='FIGURE'){var tx=(el.textContent||'').replace(/\\s+/g,' ').trim();if(tx.length<80&&!/[.!?…]/.test(tx)){var nx=el.nextElementSibling;if(nx)el=nx;}}}return el;}function update(){var fill=document.querySelector('.js-progress');var art=document.querySelector('.post-article');if(art&&fill){var r=art.getBoundingClientRect();var top=r.top+window.scrollY;var bottom=r.bottom+window.scrollY;var den=(bottom-window.innerHeight)-top;var p=den>0?(window.scrollY-top)/den:(window.scrollY>=top?1:0);if(p<0)p=0;if(p>1)p=1;fill.style.width=(p*100)+'%';}var toc=document.querySelector('.post-toc ul');if(toc){var heads=document.querySelectorAll('.post-article h2');for(var i=0;i<heads.length;i++){var h=heads[i];if(anchorFor(h).getBoundingClientRect().top<window.innerHeight/2){var links=toc.querySelectorAll('a');for(var j=0;j<links.length;j++){links[j].classList.remove('underline');links[j].parentNode.classList.remove('r48-toc-active');}var cur=toc.querySelector('a[href="#'+h.id+'"]');if(cur){cur.classList.add('underline');cur.parentNode.classList.add('r48-toc-active');}}}}}window.addEventListener('scroll',update,{passive:true});window.addEventListener('resize',update);update();})();`,
          }}
        />
        {/* Wires every in-post video block (data-bv): overlay + "Play video"
            pill open the modal, modal Play/Pause + Mute/Unmute drive the
            modal video, the lime bar tracks progress, Escape/backdrop/
            video-click closes (there is no close link — see the video
            case). One script for all blocks on the page. Open/close
            behaviour is live's (wrapped.html setupModal): on open the
            video rewinds to 0 and plays WITH SOUND (muted retry if the
            browser blocks sound) and the page scroll locks; on close it
            pauses and the progress bar resets to 0%. The modal stays
            mounted with opacity-0 (see the video case) so its sr-only
            control labels stay in innerText. The in-page preview is
            NEVER paused or hidden while a modal is open (live's
            setupModal never touches it — round 19): it keeps playing
            behind the modal and shows through the transparent backdrop,
            exactly as on live. The open modal is raised above the other
            closed modals so its own Play/Pause + Mute links stay the
            topmost, clickable ones. R28 (Worker B): the open modal's
            z-index is 103 = live's .z-modal (r19/live-app.css), above
            the fixed header (.z-header = 102) — the old 101 left the
            header on top of the modal, so the panel's top strip (cut
            off at y-20) never received the mouse and the lime cursor
            hid there where live shows it. The #bv-cursor hides when
            the mouse leaves the panel (.bv-modal-panel-wrap
            mouseleave) and re-shows on re-enter, mirroring the
            CaseVideo/VimeoModal cursors. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){function q(s,r){return (r||document).querySelector(s);}function qa(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s));}function curEl(){return q('#bv-cursor');}function showCur(e){var c=curEl();if(!c)return;c.classList.add('bv-cursor-on');if(e&&e.clientX>0&&e.clientY>0){c.style.left=e.clientX+'px';c.style.top=e.clientY+'px';}}function hideCur(){var c=curEl();if(!c)return;c.classList.remove('bv-cursor-on');}document.addEventListener('mousemove',function(e){var c=curEl();if(c&&c.classList.contains('bv-cursor-on')){c.style.left=e.clientX+'px';c.style.top=e.clientY+'px';}});qa('[data-bv]').forEach(function(wrap){var id=wrap.getAttribute('data-bv');var modal=q('[data-bv-modal="'+id+'"]');var player=q('[data-bv-player="'+id+'"]');var playBtn=q('[data-bv-play="'+id+'"]');var muteBtn=q('[data-bv-mute="'+id+'"]');var playIcon=q('[data-bv-play-icon="'+id+'"]');var pauseIcon=q('[data-bv-pause-icon="'+id+'"]');var volOn=q('[data-bv-vol-on="'+id+'"]');var volOff=q('[data-bv-vol-off="'+id+'"]');var fill=q('[data-bv-progress="'+id+'"]');if(!modal||!player)return;function syncPlay(){var p=!player.paused;if(playIcon)playIcon.style.display=p?'none':'';if(pauseIcon)pauseIcon.style.display=p?'':'none';}function syncMute(){var m=player.muted;if(volOn)volOn.style.display=m?'none':'';if(volOff)volOff.style.display=m?'':'none';}function open(e){if(e)e.preventDefault();modal.style.display='flex';modal.style.opacity='1';modal.style.pointerEvents='auto';modal.style.zIndex='103';if(playBtn)playBtn.style.pointerEvents='auto';if(muteBtn)muteBtn.style.pointerEvents='auto';document.body.classList.add('overflow-hidden');player.currentTime=0;player.muted=false;syncMute();var pr=player.play();if(pr&&pr.catch){pr.catch(function(){player.muted=true;syncMute();player.play();});}syncPlay();showCur(e);}function close(){hideCur();player.pause();syncPlay();if(fill)fill.style.width='0%';document.body.classList.remove('overflow-hidden');modal.style.opacity='0';modal.style.pointerEvents='none';modal.style.zIndex='';if(playBtn)playBtn.style.pointerEvents='none';if(muteBtn)muteBtn.style.pointerEvents='none';}qa('[data-bv-open="'+id+'"]',wrap).forEach(function(b){b.addEventListener('click',open);});qa('[data-bv-close="'+id+'"]').forEach(function(c){c.addEventListener('click',function(e){if(e)e.preventDefault();close();});});modal.addEventListener('click',function(e){if(e.target===modal)close();});var panel=modal.querySelector('.bv-modal-panel-wrap');if(panel){panel.addEventListener('mouseleave',hideCur);panel.addEventListener('mouseenter',function(e){showCur(e);});}if(playBtn)playBtn.addEventListener('click',function(e){if(e)e.preventDefault();if(player.paused){player.play();}else{player.pause();}syncPlay();});if(muteBtn)muteBtn.addEventListener('click',function(e){if(e)e.preventDefault();player.muted=!player.muted;syncMute();});player.addEventListener('play',syncPlay);player.addEventListener('pause',syncPlay);player.addEventListener('timeupdate',function(){if(fill&&player.duration>0){fill.style.width=Math.round(player.currentTime/player.duration*100)+'%';}});document.addEventListener('keydown',function(e){if(e.key==='Escape')close();});});})();`,
          }}
        />
      </section>

      {relatedPosts.length > 0 && (
        <section className="related-section">
          <div className="related-outer">
            <div className="related-row">
              {/* R43-C (item 2): live's related section is a flex row —
                  a 4/16 heading column beside a 12/16 carousel column
                  (fresh live benefits HTML 2026-12-10, entriesBlog
                  block) — not a heading stacked above a full-width
                  scroller. The old stacked layout put live's first card
                  at x~616 and the replica's at x~177; the two-column
                  layout is what puts the replica's first card at x=616
                  too. The prev/next controls are the bottom row of the
                  left column on live (not below the cards, as the
                  round-41 comment had it). */}
              <div className="related-head">
                <div className="related-head-top">
                  <span className="section-label">
                    <span className="dot" /> The Blog
                  </span>
                  <h2 className="section-title">{RELATED_HEADINGS[slug] ?? "You might also like"}</h2>
                  <a href="/web-design-blog/" className="btn btn-primary">
                    View our Blog
                  </a>
                </div>
                <div className="related-nav">
                  <a href="#" id="related-prev" className="carousel-nav-btn" aria-label="Previous Slide">
                    <span className="sr-only">Previous Slide</span>
                    <svg width="14" height="16" viewBox="0 0 448 512" fill="currentColor" aria-hidden="true">
                      <path d="M25.4 278.6L2.7 256l22.6-22.6 144-144L192 66.7l45.2 45.3-22.6 22.6-89.4 89.4H448v64H125.3l89.4 89.4 22.5 22.6-45.2 45.3-22.6-22.6-144-144z" />
                    </svg>
                  </a>
                  <a href="#" id="related-next" className="carousel-nav-btn" aria-label="Next Slide">
                    <span className="sr-only">Next Slide</span>
                    <svg width="14" height="16" viewBox="0 0 448 512" fill="currentColor" aria-hidden="true">
                      <path d="M422.6 278.6l22.7-22.6-22.6-22.6-144-144L256 66.7 210.8 112l22.6 22.6 89.4 89.4H0v64h322.7l-89.4 89.4-22.5 22.6 45.2 45.3 22.6 22.6 144-144z" />
                    </svg>
                  </a>
                </div>
              </div>
              <div className="related-track">
            <div className="scroller" id="related-scroller">
              {relatedPosts.map((p) => (
                <a
                  key={p.slug}
                  href={`/web-design-blog/${p.slug}/`}
                  className="blog-card"
                  style={{ textDecoration: "none", color: "inherit" }}
                >
                  {p.image ? (
                    <div className="blog-card-media">
                      {/* Live card order (wrapped.html "You might also
                          like"): the AUTHOR image comes BEFORE the article
                          image in DOM order (author notch first, article
                          photo second). The notch is absolutely positioned,
                          so the swap changes no visuals. */}
                      {p.authorImg && (
                        <span className="blog-card-avatar-notch">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img className="blog-card-avatar" src={p.authorImg} alt={blogAvatarAlt(p.author, p.authorImg)} loading="lazy" />
                        </span>
                      )}
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img className="blog-card-photo" src={p.image} alt={blogImageAlt(p.slug, p.image)} loading="lazy" />
                    </div>
                  ) : (
                    <div className="blog-thumb" />
                  )}
                  <div className="blog-card-body">
                    {p.readTime && (
                      <div className="blog-card-read">
                        <span className="blog-card-dot" />
                        {p.readTime}
                      </div>
                    )}
                    {/* Live card titles are plain text inside the link, not
                        a heading — same 20px/700 styling as .blog-card h2,
                        kept inline since globals.css must not change. */}
                    <span style={{ display: "block", fontSize: 20, lineHeight: 1.25, letterSpacing: "-0.02em", fontWeight: 700, margin: "0 0 10px" }}>{p.title}</span>
                    {/* Round 42: live's related-card excerpts are CSS-clamped to 2 lines
                        (live wraps the <p> in a .line-clamp-2 div); the replica showed the
                        full text. Inline clamp here — globals.css is not touched. */}
                    {p.excerpt && (
                      <p style={{ display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>{p.excerpt}</p>
                    )}
                  </div>
                </a>
              ))}
              </div>
          </div>
          </div>
          </div>
            {/* R43-C: the scroll step is one card + the scroller's gap
                (live's slide pitch; the gap is 16/24/32px by breakpoint
                in globals.css), read from the computed style so the
                step stays exact if the gap changes. */}
            <script
              dangerouslySetInnerHTML={{
                __html: `(function(){var s=document.getElementById('related-scroller');var p=document.getElementById('related-prev');var n=document.getElementById('related-next');if(!s||!p||!n)return;function step(){var c=s.querySelector('.blog-card');var g=parseFloat(getComputedStyle(s).columnGap)||16;return c?c.getBoundingClientRect().width+g:336;}function upd(){var a=s.scrollLeft<=4;var b=s.scrollLeft+s.clientWidth>=s.scrollWidth-4;p.style.opacity=a?'0.3':'1';p.style.pointerEvents=a?'none':'auto';n.style.opacity=b?'0.3':'1';n.style.pointerEvents=b?'none':'auto';}p.addEventListener('click',function(e){e.preventDefault();s.scrollBy({left:-step(),behavior:'smooth'});});n.addEventListener('click',function(e){e.preventDefault();s.scrollBy({left:step(),behavior:'smooth'});});s.addEventListener('scroll',upd);upd();})();`,
              }}
            />
        </section>
      )}

      <PhotoStrip />

      {/* Live: the AI section carries only the four AI buttons — the five
          "MadeByShape" social links live in the footer only (verified
          2026-12-09 from fresh live post + index HTML). Do NOT render
          AiSocialLinks here. */}
      <section className="ai-section">
        <div className="container">
          <span className="ai-eyebrow">Don't believe the hype?</span>
          <h1>See what AI has<br /> to say about us</h1>
          <div className="ai-buttons">
            {AI_LINKS.map((l) => (
              <a key={l.name} href={l.href} target="_blank" rel="noopener noreferrer">
                {l.name}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Round 20: the live modal's green X "close" circle is the site's
          custom cursor (.js-cursor-drag — 96px lime circle with an xmark,
          shown at >=1280px) following the mouse; the replica has no
          custom cursor, so the live render's green X was missing. This
          modal-scoped follower reproduces it while a blog video modal is
          open (hidden otherwise, and below 1280px, as on live). It is
          pointer-events:none, so clicks still reach the video and the
          controls beneath it — clicking the video closes the modal, as
          on live. Toggled by the blog-video script below. */}
      <div id="bv-cursor" className="bv-cursor" aria-hidden="true">
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <path d="M6 6l16 16M22 6L6 22" stroke="#010202" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      </div>

    </>
  );
}
