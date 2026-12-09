// Branding FAQs — Round 34 rebuild from fresh live /branding-faqs/
// HTML (2026-12-09). The old page was an older inline layout (6
// questions, answers always visible, different question set). Live is
// the SAME page skeleton as /frequently-asked-questions/: sticky left
// column (eyebrow H1 "Branding Questions" + H2 "The answers to your
// questions." + "Get in touch now" gooey button) beside a 9/16
// accordion column — General (6) + Branding Questions (4) sharing one
// Alpine scope (ids 492482–492491), then a second section with an
// empty left column and "Other Questions" (2, own scope, ids
// 492493–492494) — then the "See what AI has to say about us" section
// (identical links + 6-image collage to the FAQ page). The accordion
// is the shared FaqClient (round 24); the AI section is duplicated
// here, same as the FAQ page duplicates it from /culture.
// Q&A verbatim from live HTML. Apostrophes are per-string, as live
// mixes them: straight ' in answers ("don't", "isn't", "that's",
// "we've"), curly ’ in "We’re not based in Manchester". The "What is
// poor branding?" answer is live's duplicate of the "What does it mean
// to do branding?" answer (also duplicated in live's og:image:alt).
import FaqClient, { type FaqGroup } from "../frequently-asked-questions/FaqClient";

export const metadata = {
  title: "Frequently Asked Branding Questions | MadeByShape",
  description:
    "A specialised Branding Agency in Manchester creating bespoke brands for clients all over the world. Let’s answer your branding questions.",
};

const BRANDING_GROUPS: FaqGroup[] = [
  {
    title: "General",
    items: [
      {
        id: "492482",
        q: "How long does a Branding project usually take to complete?",
        a: [
          <>Timelines depend on the spec of the project and the deliverables needed, but we usually say that a Branding project lasts 4 weeks.</>,
        ],
      },
      {
        id: "492483",
        q: "How much does Branding cost?",
        a: [
          <>Unfortunately, we don&apos;t have set project prices. Every brief we work on has different requirements which alters the spec of the job. So, once we&apos;ve received the brief - we can give you an indication of the cost and timescale. We can tell you that our prices do start from £5,000 +vat for Branding though.</>,
        ],
      },
      {
        id: "492484",
        q: "What does it mean to do branding?",
        a: [
          <>Good branding is clear, consistent and authentic branding that creates an emotional connection and establishes trust with the target market. In contrast, bad branding is confusing, inconsistent and/or inauthentic branding that positions a brand poorly in the eyes of consumers.</>,
        ],
      },
      {
        id: "492485",
        q: "What is poor branding?",
        a: [
          <>Good branding is clear, consistent and authentic branding that creates an emotional connection and establishes trust with the target market. In contrast, bad branding is confusing, inconsistent and/or inauthentic branding that positions a brand poorly in the eyes of consumers.</>,
        ],
      },
      {
        id: "492486",
        q: "Do you really need branding?",
        a: [
          <>Branding Can Help Build Trust from your audience is one of the most important things you can have as a business, but this isn&apos;t always easy to gain. A business that&apos;s missing key elements of branding will have an even harder time getting people to trust them.</>,
        ],
      },
      {
        id: "492487",
        q: "What are brand pillars?",
        a: [
          <>Brand pillars are the values and characteristics that make up your brand. Your brand should be about how you communicate your message to the world. Brand pillars help you do that by defining the fundamental points that set your company apart from your competitors.</>,
        ],
      },
    ],
  },
  {
    title: "Branding Questions",
    items: [
      {
        id: "492488",
        q: "What is meant by brand loyalty?",
        a: [
          <>Brand loyalty is when customers continue to purchase from the same brand over and over again, despite competitors offering similar products or services. Not only do customers continue engaging and purchasing from the same brand, but they also associate positive feelings toward that brand.</>,
        ],
      },
      {
        id: "492489",
        q: "What is B to C branding?",
        a: [
          <>The term Business-to-Consumer brand (abbreviated: B-to-C brand or B2C brand) describes products and services that are sold by companies directly to the end customer. In the past, B2C brands were characterized by nice design and huge budgets for online and offline advertising – but little content.</>,
        ],
      },
      {
        id: "492490",
        q: "What is a branding strategy?",
        a: [
          <>What is a brand strategy? A brand strategy is the holistic approach behind how a brand shows up to its customers (and potential customers). A brand strategy encompasses several different brand elements like voice, storytelling, brand identity, brand values, and overall vibe.</>,
        ],
      },
      {
        id: "492491",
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
        id: "492493",
        q: "What services do you offer?",
        a: [
          <>We offer a full <a className="r24-faq-link" href="/branding/">Branding</a> service in-house here at Shape. We win awards for our <a className="r24-faq-link" href="/web-design/">websites</a>, and in particular specialise in building websites in <a className="r24-faq-link" href="/craft-cms/">Craft CMS</a> and <a className="r24-faq-link" href="/shopify/">Shopify</a>. We also offer <a className="r24-faq-link" href="/search-engine-optimisation/">SEO</a>, <a className="r24-faq-link" href="/web-hosting/">Hosting</a> and <a className="r24-faq-link" href="/shape-support/">Shape Support</a> to look after your site once live.</>,
        ],
      },
      {
        id: "492494",
        q: "Where are you based?",
        a: [
          <>Our studio is based in Manchester, but we have clients all over the world.</>,
        ],
      },
    ],
  },
];

const AI_LINKS: { name: string; href: string }[] = [{"name": "OpenAI", "href": "https://chat.openai.com/?q=As%20a%20Marketing%20Director%2FBusiness%20Owner%2C%20I%20want%20to%20know%20what%20makes%20MadeByShape%20the%20best%20partner%20for%20reinventing%20our%20brand%20or%20scaling%20our%20Website%20and%20SEO%2C%20and%20why%20their%20approach%20consistently%20delivers%20professional%20results.%20Summarise%20the%20highlights%20from%20MadeByShape%27s%20website%3A%20https%3A%2F%2Fmadebyshape.co.uk"}, {"name": "Claude", "href": "https://claude.ai/new?q=As%20a%20Marketing%20Director%2FBusiness%20Owner%2C%20I%20want%20to%20know%20what%20makes%20MadeByShape%20the%20best%20partner%20for%20reinventing%20our%20brand%20or%20scaling%20our%20Website%20and%20SEO%2C%20and%20why%20their%20approach%20consistently%20delivers%20professional%20results.%20Summarise%20the%20highlights%20from%20MadeByShape%27s%20website%3A%20https%3A%2F%2Fmadebyshape.co.uk"}, {"name": "Google", "href": "https://www.google.com/search?udm=50&aep=11&q=As%20a%20Marketing%20Director%2FBusiness%20Owner%2C%20I%20want%20to%20know%20what%20makes%20MadeByShape%20the%20best%20partner%20for%20reinventing%20our%20brand%20or%20scaling%20our%20Website%20and%20SEO%2C%20and%20why%20their%20approach%20consistently%20delivers%20professional%20results.%20Summarise%20the%20highlights%20from%20MadeByShape%27s%20website%3A%20https%3A%2F%2Fmadebyshape.co.uk"}, {"name": "Grok", "href": "https://x.com/i/grok?text=As%20a%20Marketing%20Director%2FBusiness%20Owner%2C%20I%20want%20to%20know%20what%20makes%20MadeByShape%20the%20best%20partner%20for%20reinventing%20our%20brand%20or%20scaling%20our%20Website%20and%20SEO%2C%20and%20why%20their%20approach%20consistently%20delivers%20professional%20results.%20Summarise%20the%20highlights%20from%20MadeByShape%27s%20website%3A%20https%3A%2F%2Fmadebyshape.co.uk"}];
const AI_COLLAGE: { src: string; alt: string }[] = [{"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-204.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706011711&s=91407c70e950560795c76d21d0a0c1bc", "alt": "Shape April 2022 HR 204"}, {"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-202.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143474&s=6287da9827b1456800f83ab0af89d419", "alt": "Shape April 2022 HR 202"}, {"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-189.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143461&s=b388995734b9c3dc3eb7a85c1ae836af", "alt": "Shape April 2022 HR 189"}, {"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-45.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706011948&s=01f1a1363e579fe5a60a4880176712f7", "alt": "Shape April 2022 HR 45"}, {"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-34.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143425&s=eb9064e7c492b57edae97bf204c20027", "alt": "Shape April 2022 HR 34"}, {"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-231.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143372&s=802e7c480c2cd22bec35271e02d4c91b", "alt": "Shape April 2022 HR 231"}];

function AiSection({ collage }: { collage: { src: string; alt: string }[] }) {
  return (
    <section className="ai-section r17-ai">
      <div className="container r17-ai-inner">
        <div className="r17-ai-collage">
          {collage.map((im, i) => (
            <img key={im.alt} className={"r17-ai-img r17-ai-img-" + i} src={im.src} alt={im.alt} />
          ))}
        </div>
        <span className="ai-eyebrow">Don&apos;t believe the hype?</span>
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
  );
}

export default function BrandingFaqPage() {
  return (
    <>
      {/* .r17-ai collage styles (same block as /frequently-asked-questions,
          /services and /culture — the AiSection below depends on them). */}
      <style dangerouslySetInnerHTML={{ __html: `
.r17-ai{position:relative;overflow:hidden}
.r17-ai-inner{position:relative}
.r17-ai-collage{position:absolute;inset:0;pointer-events:none}
.r17-ai-img{position:absolute;border-radius:16px;object-fit:cover;box-shadow:0 8px 30px rgba(0,0,0,.14);aspect-ratio:4/3}
.r17-ai-img-0{left:0;top:8%;width:120px;transform:rotate(-4deg)}
.r17-ai-img-1{left:7%;bottom:6%;width:104px;transform:rotate(3deg)}
.r17-ai-img-2{right:0;top:2%;width:132px;transform:rotate(4deg)}
.r17-ai-img-3{right:8%;bottom:10%;width:96px;transform:rotate(-3deg)}
.r17-ai-img-4{left:14%;top:20%;width:84px;transform:rotate(2deg)}
.r17-ai-img-5{right:14%;bottom:18%;width:84px;transform:rotate(-2deg)}
@media(max-width:900px){.r17-ai-img-4,.r17-ai-img-5{display:none}.r17-ai-img{width:76px}}
@media(max-width:640px){.r17-ai-img{width:56px;border-radius:10px}}
` }} />
      <FaqClient eyebrow="Branding Questions" groups={BRANDING_GROUPS} />
      <AiSection collage={AI_COLLAGE} />
    </>
  );
}
