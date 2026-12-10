// Round 46 (Worker A): full /shopify/ rebuild from the fresh live
// /shopify/ HTML (saved 2026-12-08 Drive page part, cross-checked against
// the 2026-12-09 search-index crawl). Check 45: live refs 205 vs replica
// refs 71. The old thin page (H1 "Shopify Agency Manchester", 4 plain-text
// FAQs) is replaced by the live structure: hero + capabilities + features-1
// + ticker + dark features + Stoneletters + logo carousel + video
// testimonials + dark features-2 + written testimonials + Shameful Plug +
// 6-button FAQ accordion + 7-project carousel + blog carousel + AI section.
// No Tailwind in this project — all layout is inline styles or the scoped
// .r46-* rules below (same pattern as the services page's .r17-* rules).
import GooeyButton from "../components/GooeyButton";
import WorkTogetherMarquee from "../components/WorkTogetherMarquee";
import BlogCarousel from "../components/BlogCarousel";
import type { BlogCarouselPost } from "../components/BlogCarousel";
import FaqAccordion from "../contact/FaqAccordion";
import {
  SHOPIFY_FEATURE_ICONS_1,
  SHOPIFY_FEATURE_ICONS_2,
  SHOPIFY_CHECK_ICON,
  SHOPIFY_LOGOS,
} from "../data/shopify-page";
import {
  StonelettersBlock,
  VideoTestimonials,
  WrittenTestimonials,
  ProjectCarousel,
} from "./ShopifySections";
import { LAUREL_SVGS } from "./laurels";

export const metadata = {
  title: "Shopify Agency Manchester | Shopify Developer | MadeByShape",
  description:
    "Are you looking for a Shopify Agency or Shopify Developer in Manchester? MadeByShape’s shopify experts can build your Shopify eCommerce website in 4 weeks.",
};

const CDN = "https://made-byshape.transforms.svdcdn.com/production/uploads";

const HERO_IMAGE = `${CDN}/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-91.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143356&s=1f5dd949c9fee3d91274bf88c265ca32`;
const HERO_ICON = `${CDN}/images/shopify-icon.png?w=400&h=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706716437&s=4849895dbb3f268031d31532e59b32db`;
const FEATURES_IMAGE = `${CDN}/images/India-2022/Joe-Buckley-Studio/Shape.-May-2022-HR-38.jpg?w=400&h=300&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1652341644&s=b3b81c4fc27f090c1c5204c3d60726f8`;

const CAPABILITIES = [
  "Web Design",
  "eCommerce",
  "UX Design",
  "Responsive Design",
  "Wireframes",
  "Strategy",
];

const BENEFITS = [
  // Live: the first benefit has NO trailing period; the other three do.
  "Shopify makes it easy to build and manage your online store",
  "Use one platform to sell products to anyone, anywhere.",
  "Take the guesswork out of marketing with built-in tools that help you analyse campaigns on Facebook and Google.",
  "Use a single dashboard to manage orders, shipping, and payments anywhere you go.",
];

const FEATURES_1 = [
  {
    title: "Mobile commerce ready",
    desc: "Your online Shopify store includes a built-in mobile commerce shopping cart. Your customers can browse and buy from your store using any mobile phone or tablet.",
  },
  {
    title: "Track order status",
    desc: "Keep track of which orders have been paid for, shipped or delivered. We connect with fulfilment services like Amazon Services, Shipwire, and Rakuten Super Logistics.",
  },
  {
    title: "Free SSL certificate",
    desc: "Every Shopify store includes a free 256-bit SSL certificate. All pages, content, credit card, and transaction information are protected by the same level of security used by banks.",
  },
  {
    // Live content quirk: ONE h2 element reading "Responsive
    // DesignAutomatic taxes" (missing space/newline), with an empty
    // first <p> and the tax copy in the second <p>.
    title: "Responsive DesignAutomatic taxes",
    desc: "Based on your location, Shopify will automatically handle major country and state tax rates.",
  },
  {
    title: "100 payment gateways",
    desc: "From Bitcoin to PayPal to iDEAL, Shopify integrates with over 100 external payment gateways worldwide.",
  },
  {
    title: "Flexible shipping rates",
    desc: "Set up shipping rates by fixed-price, tiered pricing, weight-based, and location-based rates.",
  },
];

const FEATURES_2 = [
  {
    title: "Customer profiles",
    desc: "Learn more about your customers and their shopping habits. Find their contact info and order history at a glance.",
  },
  {
    title: "Customer accounts",
    desc: "Encourage repeat shopping by enabling customer account creation at checkout. Your customers can also check out as a guest without creating an account.",
  },
  {
    title: "Fulfilment centers",
    desc: "Connect to fulfilment solutions like Amazon, Rakuten Super Logistics, and Shipwire, or set up a custom fulfilment solution.",
  },
  {
    title: "Manage on the go",
    desc: "Use the Shopify app on your smartphone to update your store, manage inventory, fulfil orders, and contact a customer.",
  },
  {
    title: "Email templates",
    desc: "Customise your automated store emails with the design and language you want.",
  },
  {
    title: "Refunds",
    desc: "Refund some or all of an order to the payment method used. Your inventory is updated automatically.",
  },
];

const FAQS: { q: string; a: React.ReactNode }[] = [
  {
    q: "What is Shopify?",
    a: (
      <p>
        Shopify is a commerce platform that allows anyone to set up an online
        store and sell their products. Shopify is the cheaper eCommerce option
        we offer here at MadeByShape, as opposed to using{" "}
        <a href="/craft-commerce/" className="r46-link">
          Craft Commerce
        </a>
        .
      </p>
    ),
  },
  {
    q: "Is Shape the right Shopify developer / Shopify agency for me?",
    a: (
      <p>
        Our team of Shopify experts can build an online store with hundreds of
        built-in features and can integrate it with third-party apps. We can
        take care of everything for you, so you don&apos;t have to worry
        about it. We pay close attention to every detail so nothing is missed
        from a design and development perspective.
      </p>
    ),
  },
  {
    q: "Why choose Shopify?",
    a: (
      <p>
        We can build a fully functional custom Shopify eCommerce store within
        just four weeks. Integrated with the features you need to start, run,
        and grow your business, it is the cheaper eCommerce option we offer
        here at Shape.
      </p>
    ),
  },
  {
    q: "What are the USP’s of Shopify?",
    a: (
      <ul>
        <li>Shopify makes it easy to build and manage your online store.</li>
        <li>Use one platform to sell products to anyone, anywhere.</li>
        <li>
          Take the guesswork out of marketing with built-in tools that help
          you analyse campaigns on Facebook and Google.
        </li>
        <li>
          Use a single dashboard to manage orders, shipping, and payments
          anywhere you go.
        </li>
      </ul>
    ),
  },
  {
    q: "Why should I use Shopify over more known platforms?",
    a: (
      <p>
        Here at Shape, we use both Shopify and{" "}
        <a href="/craft-commerce/" className="r46-link">
          Craft Commerce
        </a>
        . Shopify is a no-fuss platform that is easy to use and allows for a
        faster turnaround so you can be up and running fairly quickly. We
        wrote an article on the pros and cons of{" "}
        <a
          href="/web-design-blog/shopify-vs-craft-commerce/"
          className="r46-link"
        >
          Shopify vs Craft Commerce
        </a>{" "}
        if you want to know more.
      </p>
    ),
  },
  {
    q: "Can you show me some Shopify websites you've built?",
    a: (
      <p>
        Sure, we&apos;ve worked on a range of shopify website projects such
        as{" "}
        <a href="https://riley.studio/" target="_blank" rel="noreferrer noopener" className="r46-link">
          Riley Studio
        </a>
        ,{" "}
        <a href="https://killerimpression.com/" target="_blank" rel="noreferrer noopener" className="r46-link">
          Killer Impression
        </a>
        ,{" "}
        <a href="https://www.repentanceclo.com/" target="_blank" rel="noreferrer noopener" className="r46-link">
          Repentance x Smile
        </a>
        ,{" "}
        <a href="https://idyllhome.co.uk/" target="_blank" rel="noreferrer noopener" className="r46-link">
          Idyll Home
        </a>
        ,{" "}
        <a href="https://www.gallantsports.co.uk/" target="_blank" rel="noreferrer noopener" className="r46-link">
          Gallant Sports
        </a>
        ,{" "}
        <a href="https://bionixsports.com/" target="_blank" rel="noreferrer noopener" className="r46-link">
          Bionix Sports
        </a>{" "}
        and{" "}
        <a href="https://www.palefoxprosecco.com/" target="_blank" rel="noreferrer noopener" className="r46-link">
          Pale Fox Prosecco
        </a>{" "}
        just to name a few.
      </p>
    ),
  },
];

const BLOG_POSTS: BlogCarouselPost[] = [
  {
    slug: "starting-a-shopify-website-with-us-a-step-by-step-guide",
    title: "Starting a Shopify website with us - A step by step guide",
    excerpt:
      "A step by step guide to setting up a shopify website with a web design agency - what you need to do before the agency can start the work.",
    author: "Tom",
    authorImg: `${CDN}/images/profile-images-2024/square/Tom-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887830&s=efe125ff30bf157bc94bd09057eb350e`,
    readTime: "2 min read",
    image: `${CDN}/images/The-Best-Shopify-Plugins.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1709569977&s=d8e2dd82f22088b773b0fa57e5f150f5`,
  },
  {
    slug: "why-we-use-shopify",
    title: "Why We Use Shopify",
    excerpt:
      "Here at MadeByShape we explain the reasons why we choose to work with Shopify as an award winning web design agency on eCommerce projects.",
    author: "Natasia",
    authorImg: `${CDN}/images/profile-images-2024/square/Natasia-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887831&s=a5a3a13d003684dc2756d9db436a4788`,
    readTime: "5 min read",
    image: `${CDN}/images/Why-we-use-Shopify.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1645116022&s=dd20d850d6737d428bf2283ff0cdbec4`,
  },
  {
    slug: "the-benefits-of-using-shopify",
    title: "The Benefits of Using Shopify",
    excerpt:
      "Looking at available themes, pricing, available plugins and much more - we delve into the benefits of Shopify for businesses online.",
    author: "Natasia",
    authorImg: `${CDN}/images/profile-images-2024/square/Natasia-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887831&s=a5a3a13d003684dc2756d9db436a4788`,
    readTime: "8 min read",
    image: `${CDN}/images/The-benefits-of-Shopify.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1645115839&s=041fcf25843214743ba16be8e1ba85f0`,
  },
  {
    slug: "shopify-vs-woocommerce",
    title: "Shopify vs WooCommerce",
    excerpt:
      "An honest review of Shopify vs WooCommerce - the pros, cons and prices from award winning Web Design Agency, MadeByShape in Manchester, UK.",
    author: "Natasia",
    authorImg: `${CDN}/images/profile-images-2024/square/Natasia-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887831&s=a5a3a13d003684dc2756d9db436a4788`,
    readTime: "7 min read",
    image: `${CDN}/images/Shopify-vs.-WooCommerce_2024-03-04-161619_perc.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1709568979&s=15fc9b478f103ffd457c48c87483fa7b`,
  },
  {
    slug: "shopify-vs-craft-commerce",
    title: "Shopify vs Craft Commerce",
    excerpt: "...",
    author: "Jay",
    authorImg: `${CDN}/images/Jay-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.4724&fp-y=0.5&dm=1704886269&s=90df13b4df719032365bf31f13a3fd1a`,
    readTime: "4 min read",
    image: `${CDN}/images/Shopify-vs-Craft-Commerce.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1709569880&s=e2c9e39913fb6a65f1c4f163116331d7`,
  },
  {
    slug: "best-fashion-ecommerce-shopify-websites",
    title: "Best fashion eCommerce Shopify websites",
    excerpt:
      "As a Web Designer, I often find myself trawling the internet and looking at various types of websites.... sometimes this is for a current project...",
    author: "Mike",
    authorImg: `${CDN}/images/profile-images-2024/square/Mike-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887833&s=2d6cfc9c140e08640639b25fcffb9cc3`,
    readTime: "4 min read",
    image: `${CDN}/images/blog/Top-5-shopfiy-websites/Top-5-best-fashion-eCommerce-Shopify-websites.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751562&s=4015c16aabed128a09b5577884d423bc`,
  },
  {
    slug: "shopify-developers",
    title: "How using a Shopify developer can benefit your brand",
    excerpt:
      "Shopify is the most popular eCommerce platform. But your brand can get so much more out of it when hiring a Shopify developer. Click to find out more.",
    author: "Tom",
    authorImg: `${CDN}/images/profile-images-2024/square/Tom-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887830&s=efe125ff30bf157bc94bd09057eb350e`,
    readTime: "11 min read",
    image: `${CDN}/images/MadeByShape-Studio/Shape-2018-LR-37.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604485159&s=3a755b344562936f068c642ac460f3b4`,
  },
];

// AI section data — identical to the services page (verified against the
// fresh live /shopify/ HTML: same 6 collage images, same 4 AI links).
const AI_LINKS: { name: string; href: string }[] = [
  {
    name: "OpenAI",
    href: "https://chat.openai.com/?q=As%20a%20Marketing%20Director%2FBusiness%20Owner%2C%20I%20want%20to%20know%20what%20makes%20MadeByShape%20the%20best%20partner%20for%20reinventing%20our%20brand%20or%20scaling%20our%20Website%20and%20SEO%2C%20and%20why%20their%20approach%20consistently%20delivers%20professional%20results.%20Summarise%20the%20highlights%20from%20MadeByShape%27s%20website%3A%20https%3A%2F%2Fmadebyshape.co.uk",
  },
  {
    name: "Claude",
    href: "https://claude.ai/new?q=As%20a%20Marketing%20Director%2FBusiness%20Owner%2C%20I%20want%20to%20know%20what%20makes%20MadeByShape%20the%20best%20partner%20for%20reinventing%20our%20brand%20or%20scaling%20our%20Website%20and%20SEO%2C%20and%20why%20their%20approach%20consistently%20delivers%20professional%20results.%20Summarise%20the%20highlights%20from%20MadeByShape%27s%20website%3A%20https%3A%2F%2Fmadebyshape.co.uk",
  },
  {
    name: "Google",
    href: "https://www.google.com/search?udm=50&aep=11&q=As%20a%20Marketing%20Director%2FBusiness%20Owner%2C%20I%20want%20to%20know%20what%20makes%20MadeByShape%20the%20best%20partner%20for%20reinventing%20our%20brand%20or%20scaling%20our%20Website%20and%20SEO%2C%20and%20why%20their%20approach%20consistently%20delivers%20professional%20results.%20Summarise%20the%20highlights%20from%20MadeByShape%27s%20website%3A%20https%3A%2F%2Fmadebyshape.co.uk",
  },
  {
    name: "Grok",
    href: "https://x.com/i/grok?text=As%20a%20Marketing%20Director%2FBusiness%20Owner%2C%20I%20want%20to%20know%20what%20makes%20MadeByShape%20the%20best%20partner%20for%20reinventing%20our%20brand%20or%20scaling%20our%20Website%20and%20SEO%2C%20and%20why%20their%20approach%20consistently%20delivers%20professional%20results.%20Summarise%20the%20highlights%20from%20MadeByShape%27s%20website%3A%20https%3A%2F%2Fmadebyshape.co.uk",
  },
];
const AI_COLLAGE: { src: string; alt: string }[] = [
  {
    src: `${CDN}/images/India-2022/People-in-Studio/Shape-April-2022-HR-204.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706011711&s=91407c70e950560795c76d21d0a0c1bc`,
    alt: "Shape April 2022 HR 204",
  },
  {
    src: `${CDN}/images/India-2022/People-in-Studio/Shape-April-2022-HR-202.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143474&s=6287da9827b1456800f83ab0af89d419`,
    alt: "Shape April 2022 HR 202",
  },
  {
    src: `${CDN}/images/India-2022/People-in-Studio/Shape-April-2022-HR-189.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143461&s=b388995734b9c3dc3eb7a85c1ae836af`,
    alt: "Shape April 2022 HR 189",
  },
  {
    src: `${CDN}/images/India-2022/People-in-Studio/Shape-April-2022-HR-45.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706011948&s=01f1a1363e579fe5a60a4880176712f7`,
    alt: "Shape April 2022 HR 45",
  },
  {
    src: `${CDN}/images/India-2022/People-in-Studio/Shape-April-2022-HR-34.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143425&s=eb9064e7c492b57edae97bf204c20027`,
    alt: "Shape April 2022 HR 34",
  },
  {
    src: `${CDN}/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-231.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143372&s=802e7c480c2cd22bec35271e02d4c91b`,
    alt: "Shape April 2022 HR 231",
  },
];

function FeatureList({
  items,
  icons,
}: {
  items: { title: string; desc: string }[];
  icons: { viewBox: string; width: string; height: string; inner: string }[];
}) {
  return (
    <div className="r46-feat-grid">
      {items.map((f, i) => (
        <div key={f.title} className="r46-feat-item">
          <span className="r46-feat-chip">
            <svg
              viewBox={icons[i].viewBox}
              width={icons[i].width}
              height={icons[i].height}
              fill="currentColor"
              aria-hidden="true"
              dangerouslySetInnerHTML={{ __html: icons[i].inner }}
            />
          </span>
          <h2 className="r46-feat-title">{f.title}</h2>
          <p className="r46-feat-desc">{f.desc}</p>
        </div>
      ))}
    </div>
  );
}

export default function ShopifyPage() {
  return (
    <>
      <style
        dangerouslySetInnerHTML={{
          __html: `
.r46-hero{padding:80px 0 40px}
@media(min-width:1024px){.r46-hero{padding:128px 0 64px}}
@media(min-width:1280px){.r46-hero{padding-top:160px}}
.r46-hero-grid{display:flex;flex-direction:column;gap:32px}
@media(min-width:1024px){.r46-hero-grid{flex-direction:row}.r46-hero-left{flex:0 0 56.25%}.r46-hero-right{flex:0 0 43.75%;margin-top:40px}}
.r46-hero-label{display:inline-flex;align-items:center;gap:8px;font-size:15px;font-weight:300;color:#010202;margin-bottom:24px}
.r46-hero-label img{width:20px;height:20px;display:block}
.r46-h1{font-size:36px;line-height:1;font-weight:400;letter-spacing:-0.025em;color:#010202;margin:0;text-wrap:balance}
@media(min-width:1024px){.r46-h1{font-size:4vw;padding-right:80px}}
@media(min-width:2100px){.r46-h1{font-size:3.5vw}}
.r46-hero-copy{font-size:16px;font-weight:300;line-height:28px;color:#010202;margin:0 0 24px}
.r46-hero-copy a{text-decoration:underline}
.r46-hero-img-wrap{position:relative;margin-top:40px}
.r46-hero-img{display:block;width:100%;height:70vh;object-fit:cover;border-radius:16px}
@media(min-width:1024px){.r46-hero-img{border-radius:24px}}
.r46-hero-notch{position:absolute;top:0;left:0;background:#fff;border-radius:0 0 24px 0;padding:20px 28px 24px 0;z-index:10}
.r46-h2{font-size:24px;line-height:1.08;font-weight:400;letter-spacing:-0.025em;color:#010202;margin:24px 0 0;text-wrap:balance}
@media(min-width:768px){.r46-h2{font-size:30px}}
@media(min-width:1280px){.r46-h2{font-size:36px}}
@media(min-width:2100px){.r46-h2{font-size:48px}}
.r46-h2-sm{font-size:20px}
@media(min-width:768px){.r46-h2-sm{font-size:36px}}
@media(min-width:1280px){.r46-h2-sm{font-size:30px}}
@media(min-width:2100px){.r46-h2-sm{font-size:36px}}
.r46-cap{margin-top:48px}
.r46-cap-names{display:grid;grid-template-columns:1fr 1fr;gap:24px;margin-top:32px}
@media(min-width:768px){.r46-cap-names{grid-template-columns:repeat(3,1fr)}}
@media(min-width:1024px){.r46-cap-names{grid-template-columns:repeat(6,1fr)}}
.r46-cap-names span{font-size:18px;font-weight:400;color:#010202;border-top:1px solid #e5e5e5;padding-top:16px}
.r46-f1{display:flex;flex-direction:column;gap:40px}
@media(min-width:1024px){.r46-f1{flex-direction:row;align-items:stretch}.r46-f1-media{flex:0 0 50%}.r46-f1-text{flex:0 0 50%;display:flex;flex-direction:column;justify-content:center}}
.r46-f1-media{position:relative;border-radius:24px;overflow:hidden;min-height:320px}
.r46-f1-media img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.r46-benefit{display:flex;gap:12px;align-items:flex-start;font-size:16px;font-weight:300;line-height:28px;color:#010202}
.r46-benefit svg{flex-shrink:0;width:12px;height:12px;margin-top:8px;color:#010202}
.r46-dark{background:#010202;border-radius:16px;padding:40px 16px;color:#fff}
@media(min-width:1024px){.r46-dark{border-radius:24px;padding:64px 24px}}
@media(min-width:1536px){.r46-dark{padding:96px 32px}}
.r46-dark .r46-h2{color:#fff}
.r46-dark-label{display:inline-flex;align-items:center;gap:8px;font-size:15px;font-weight:300;color:#fff}
.r46-dark-label .dot{background:#fff}
.r46-feat-grid{display:flex;flex-wrap:wrap;margin:40px -8px 0}
.r46-feat-item{flex:0 0 100%;padding:0 8px 32px;margin-bottom:32px;border-bottom:1px solid rgba(255,255,255,.12)}
@media(min-width:768px){.r46-feat-item{flex-basis:50%}}
@media(min-width:1024px){.r46-feat-item{flex-basis:33.333%}}
.r46-feat-chip{display:inline-flex;align-items:center;justify-content:center;width:40px;height:40px;border-radius:12px;background:var(--lime);color:#010202}
.r46-feat-chip svg{display:block}
.r46-feat-title{font-size:20px;line-height:1.15;font-weight:400;letter-spacing:-0.025em;color:#fff;margin:16px 0 0;text-wrap:balance}
@media(min-width:1280px){.r46-feat-title{font-size:24px}}
@media(min-width:2100px){.r46-feat-title{font-size:30px}}
.r46-feat-desc{font-size:16px;font-weight:300;line-height:28px;color:rgba(255,255,255,.85);margin:8px 0 0}
.r46-track{display:flex;gap:24px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;padding-bottom:8px}
.r46-track::-webkit-scrollbar{display:none}
.r46-track>*{scroll-snap-align:start}
.r46-vt-card{flex:0 0 min(340px,85vw)}
.r46-vt-media{position:relative;aspect-ratio:9/16;border-radius:16px;border-bottom-left-radius:0;overflow:hidden;background:#010202}
@media(min-width:1024px){.r46-vt-media{border-radius:24px;border-bottom-left-radius:0}}
.r46-vt-media .video-player{position:absolute;inset:0;height:100%}
.r46-vt-media .video-player video{object-fit:cover}
.r46-vt-notch{position:absolute;left:0;bottom:0;background:#fff;border-top-right-radius:16px;padding:12px 24px 0 0;z-index:20}
@media(min-width:1024px){.r46-vt-notch{border-top-right-radius:24px;padding:16px 32px 0 0}}
.r46-vt-notch img{width:36px;height:36px;border-radius:6px;object-fit:cover;display:block}
@media(min-width:1024px){.r46-vt-notch img{width:48px;height:48px;border-radius:8px}}
.r46-vt-author{display:flex;flex-direction:column;gap:2px;margin-top:16px}
.r46-vt-author strong{font-size:16px;font-weight:700;color:#010202}
.r46-vt-author span{font-size:14px;font-weight:300;color:#6b7280}
.r46-quote{font-size:24px;line-height:1.08;font-weight:400;letter-spacing:-0.025em;color:#010202;margin:16px 0 0;text-wrap:balance}
@media(min-width:768px){.r46-quote{font-size:30px}}
@media(min-width:1280px){.r46-quote{font-size:36px}}
.r46-wt-card{flex:0 0 min(420px,85vw);background:#f5f5f5;border-radius:16px;padding:24px;display:flex;flex-direction:column;justify-content:space-between;gap:32px}
@media(min-width:1024px){.r46-wt-card{border-radius:24px;padding:40px}}
.r46-wt-card p{font-size:16px;font-weight:300;line-height:28px;color:#010202;margin:0}
.r46-wt-author{display:flex;align-items:center;gap:16px}
.r46-wt-initial{flex-shrink:0;width:40px;height:40px;border-radius:999px;background:#010202;color:#fff;display:flex;align-items:center;justify-content:center;font-size:16px;font-weight:700}
.r46-wt-names{display:flex;flex-direction:column;gap:2px}
.r46-wt-names strong{font-size:16px;font-weight:700;color:#010202}
.r46-wt-names span{font-size:14px;font-weight:300;color:#6b7280}
.r46-project-card{flex:0 0 min(420px,85vw)}
.r46-logo-track{display:flex;gap:16px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;padding-bottom:8px}
.r46-logo-track::-webkit-scrollbar{display:none}
.r46-logo-tile{flex:0 0 auto;display:flex;align-items:center;justify-content:center;background:#f5f5f5;border-radius:16px;padding:40px;scroll-snap-align:start;color:#010202}
@media(min-width:768px){.r46-logo-tile{padding:56px 40px}}
@media(min-width:1024px){.r46-logo-tile{border-radius:24px}}
.r46-logo-tile svg{height:40px;width:auto;max-width:220px;display:block}
@media(min-width:2100px){.r46-logo-tile svg{height:56px}}
.r46-faq-grid{display:grid;gap:40px}
@media(min-width:1024px){.r46-faq-grid{grid-template-columns:1fr 1.4fr;gap:64px}}
@media(min-width:1024px){.r46-faq-left{position:sticky;top:128px;align-self:start}}
.r46-link{text-decoration:underline}
.testimonial-img{height:60vh}
@media(min-width:768px) and (max-width:1023px){.testimonial-img{height:40vh}}
@media(min-width:1024px){.testimonial-img{min-height:480px}}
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
/* Round 47 (item 1c): live hides the VIDEO-testimonial carousel's
   Previous/Next controls at xl (fresh live /shopify/ HTML 2026-12-10:
   that pair's wrapper carries xl:hidden, while the written, project
   and blog pairs carry no hiding) — so at the 1920px desktop viewport
   live exposes 3 control pairs in the AX tree, not 4. This rule hides
   only the video carousel's controls at >=1280px, matching live; the
   controls stay in the DOM (and visible below 1280px) exactly as on
   live. Applied via className on the VideoTestimonials wrapper. */
@media(min-width:1280px){.r47-hide-xl{display:none}}
/* Round 48 (FAIL 1): live lays the capabilities out as a two-column
   flex row (fresh live /shopify/ HTML 2026-12-10, offsets 103600-110000;
   rendered-live probe ~/workspace/r48/b-build/live-probe.json):
   left column 9/16 (10/16 at 3xl) with the "· Shopify" label ABSOLUTELY
   positioned (lg:top-7 lg:left-4) at x176, left of the H2; the H2 is
   3.5vw/leading-none/balance with a 192px first-line indent (lg:indent-48)
   in that narrow column, wrapping 4 lines; the "About Shape" button sits
   below it; the right column (4/16) carries "Our Shopify Capabilities"
   + 6 check-icon items. The r47 replica rendered the label in-flow above
   a full-width 36px H2 with the capabilities as plain text below. This
   reproduces live's layout; the section uses .container-outer (160px at
   1920) + the columns' own 16px padding, so the content edge is 176px,
   exactly like live (outer 160 + inner 16). H2/button margins reproduce
   live's space-y-3/5 + mb-5 (H2 mt 12/20, mb 20; button mt 12/20). */
.r48-cap-row{display:flex;flex-wrap:wrap;justify-content:space-between}
.r48-cap-left{position:relative;width:100%;margin-bottom:40px;padding:0 8px}
.r48-cap-right{width:100%;padding:0 8px}
@media(min-width:1024px){.r48-cap-left{width:56.25%;margin-bottom:0;padding:0 12px}.r48-cap-right{width:25%;padding:0 12px}}
@media(min-width:1280px){.r48-cap-left,.r48-cap-right{padding:0 16px}}
@media(min-width:1800px){.r48-cap-left{width:62.5%}}
.r48-cap-col{display:flex;flex-direction:column;align-items:flex-start}
.r48-cap-label{display:inline-flex;align-items:center;gap:8px;font-size:14px;font-weight:300;color:#010202}
.r48-cap-dot{width:6px;height:6px;border-radius:50%;background:#010202;flex-shrink:0}
.r48-cap-h2{font-family:var(--font-display),"Space Grotesk",sans-serif;font-size:36px;line-height:1;font-weight:400;letter-spacing:-0.025em;color:#010202;text-wrap:balance;margin:12px 0 20px}
.r48-cap-btn{margin-top:12px}
@media(min-width:1024px){.r48-cap-label{position:absolute;top:28px;left:16px;font-size:16px}.r48-cap-h2{font-size:3.5vw;margin-top:20px;text-indent:192px}.r48-cap-btn{margin-top:20px}}
@media(min-width:2100px){.r48-cap-h2{font-size:3vw}}
.r48-cap-title{font-size:14px;font-weight:300;color:#343535;margin-bottom:20px}
.r48-cap-item{display:flex;gap:20px;margin-bottom:12px}
.r48-cap-check{flex-shrink:0;width:20px;height:20px;margin-top:1px;border-radius:50%;background:#010202;display:flex;align-items:center;justify-content:center;color:#fff}
.r48-cap-check svg{display:block;width:12px;height:12px}
.r48-cap-text{font-size:16px;font-weight:300;line-height:1.375;color:#010202}
/* Round 49 (item 4): the awards-laurels row below the capabilities
   section. Fresh live /shopify/ HTML 2026-12-10 (offsets 110300-283222;
   rendered-live probe ~/workspace/r49/c-build/live-laurels-geo.json):
   five inline-SVG laurel badges (Google 5.0, Awwwards honors 38,
   Awwwards Mobile Excellence 27, CSSDesignAwards Special Kudos 19,
   Orpetron Design Appreciation 8) in a flex row, NOT links (no <a> on
   live). Live classes, translated to real CSS (no Tailwind here):
   outer w-full pb-10 | lg:pb-16 | 2xl:pb-24; container px-… (the
   .container-outer used by the capabilities section = 160px at 1920,
   same as live's 3xl:px-40); row w-full flex flex-wrap justify-center
   -mb-12 | lg:mb-0 | md:justify-between; item px-2 | lg:px-3 | xl:px-4
   relative inline-flex justify-center items-center mb-8 | md:mb-14 |
   lg:mb-0 w-1/3 | md:w-36 | xl:w-56 | 2xl:w-60 | 3xl:w-64; inner
   px-4 relative | lg:px-0; svg w-full fill-current text-gray-600
   (#010202) h-16 xl:h-24. At 1920 live measures: row x160 w1600,
   docY 1840.8, h96; items 5 x 256px at x160/496/832/1168/1504;
   svgs h96, w 107/114.1/114.1/111/103.4 (preserveAspectRatio meet
   letterboxes the 126-wide viewBox inside the 224px content box).
   The SVGs themselves are verbatim live markup in ./laurels.ts
   (only the class swapped to .r49-laurels-svg). */
.r49-laurels{width:100%;padding-bottom:40px}
@media(min-width:1024px){.r49-laurels{padding-bottom:64px}}
@media(min-width:1536px){.r49-laurels{padding-bottom:96px}}
.r49-laurels-row{display:flex;flex-wrap:wrap;justify-content:center;margin-bottom:-48px}
@media(min-width:768px){.r49-laurels-row{justify-content:space-between}}
@media(min-width:1024px){.r49-laurels-row{margin-bottom:0}}
.r49-laurels-item{position:relative;display:inline-flex;justify-content:center;align-items:center;padding:0 8px;margin-bottom:32px;width:33.333%}
@media(min-width:768px){.r49-laurels-item{margin-bottom:56px;width:144px}}
@media(min-width:1024px){.r49-laurels-item{padding:0 12px;margin-bottom:0}}
@media(min-width:1280px){.r49-laurels-item{padding:0 16px;width:224px}}
@media(min-width:1536px){.r49-laurels-item{width:240px}}
@media(min-width:1800px){.r49-laurels-item{width:256px}}
.r49-laurels-inner{position:relative;padding:0 16px}
@media(min-width:1024px){.r49-laurels-inner{padding:0}}
.r49-laurels-svg{display:block;width:100%;height:64px;fill:currentColor;color:#010202}
@media(min-width:1280px){.r49-laurels-svg{height:96px}}
[data-theme="dark"] .r49-laurels-svg{color:var(--text)}
`,
        }}
      />

      {/* ---------- HERO ---------- */}
      <section className="r46-hero">
        <div className="container">
          <div className="r46-hero-grid">
            <div className="r46-hero-left">
              <span className="r46-hero-label">
                <span className="dot" />
                Shopify
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={HERO_ICON} alt="Shopify icon" loading="lazy" />
              </span>
              <h1 className="r46-h1">
                A Shopify agency in Manchester you can trust
              </h1>
            </div>
            <div className="r46-hero-right">
              <p className="r46-hero-copy">
                Shopify is the cheaper eCommerce option that we offer here at
                MadeByShape. Our team of{" "}
                <a
                  href="/web-design-blog/shopify-developers/"
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  Shopify experts
                </a>{" "}
                help people build an online store with hundreds of built-in
                features and has the ability to integrate with third-party
                apps. You can sell products directly on your website and
                across multiple marketplaces, including social media.
              </p>
              <p className="r46-hero-copy">
                We have experience working across a range of sectors, such as
                fashion, interior design, and beauty for start-up brands, and
                we give existing brands a facelift. We&apos;ve helped
                celebrities build up their fashion brands, such as{" "}
                <a
                  href="/work/odolls-collection/"
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  The ODolls Collection
                </a>
                ,{" "}
                <a
                  href="/work/riley-studio/"
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  Riley Studio
                </a>
                , and{" "}
                <a
                  href="/work/pale-fox/"
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  Pale Fox Prosecco
                </a>
                , as well as furniture brand,{" "}
                <a
                  href="/work/idyll-home/"
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  Idyll Home
                </a>
                , and{" "}
                <a
                  href="/work/killer-impression/"
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  Killer Impression
                </a>{" "}
                in the beauty industry.
              </p>
            </div>
          </div>
          {/* Live quirk: the "Tell me more" button links to #453899 while
              the empty anchor before the image is id="453898". */}
          <div id="453898" />
          <div className="r46-hero-img-wrap">
            <div className="r46-hero-notch">
              {/* Round 47 (item 1a, fresh live /shopify/ HTML 2026-12-10):
                  live's "Tell me more" button is bg-gray-600
                  (#010202) with white text — NOT the lime pill. The
                  `dark` prop renders exactly that (.gooey-btn.dark:
                  --btn-dark-bg #010202 / --btn-dark-text #ffffff). */}
              <GooeyButton href="#453899" dark>Tell me more</GooeyButton>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="r46-hero-img"
              src={HERO_IMAGE}
              alt="Shape April 2022 HR 91"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* ---------- CAPABILITIES ---------- */}
      <section>
        <div className="container-outer">
          <div className="r48-cap-row">
            <div className="r48-cap-left">
              <div className="r48-cap-col">
                {/* Round 48 (FAIL 1): live's "· Shopify" label is
                    absolutely positioned (lg:top-7 lg:left-4) left of the
                    H2 — NOT in-flow above it (r47's rendering). See the
                    .r48-cap-* rules in the page <style> above. */}
                <span className="r48-cap-label">
                  <span className="r48-cap-dot" /> Shopify
                </span>
                <h2 className="r48-cap-h2">
                  Our Shopify developers can build you a Shopify eCommerce
                  website within 4 weeks.
                </h2>
                <div className="r48-cap-btn">
                  <GooeyButton href="/about/">About Shape</GooeyButton>
                </div>
              </div>
            </div>
            <div className="r48-cap-right">
              <div className="r48-cap-title">Our Shopify Capabilities</div>
              <div>
                {CAPABILITIES.map((c) => (
                  <div key={c} className="r48-cap-item">
                    <span className="r48-cap-check">
                      <svg
                        viewBox={SHOPIFY_CHECK_ICON.viewBox}
                        width={12}
                        height={12}
                        fill="currentColor"
                        aria-hidden="true"
                        dangerouslySetInnerHTML={{
                          __html: SHOPIFY_CHECK_ICON.inner,
                        }}
                      />
                    </span>
                    <span className="r48-cap-text">{c}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- AWARDS LAURELS ---------- */}
      {/* Round 49 (item 4, check 48 unverified observation — CONFIRMED):
          live shows this five-badge laurels row below the capabilities
          section; the replica had a blank gap there. Fresh live
          /shopify/ HTML 2026-12-10 (offsets 110300-283222) + rendered-live
          probe (live-laurels-geo.json): five inline-SVG badges, NOT links,
          between the empty anchors id="453906" and id="453912". Each badge
          is one <path> (wreath + number + wordmark), which is why text
          searches for "Awwwards"/"5.0" miss it. Order: Google 5.0,
          Awwwards honors 38, Awwwards Mobile Excellence 27,
          CSSDesignAwards Special Kudos 19, Orpetron Design Appreciation 8.
          SVGs are verbatim live markup in ./laurels.ts. */}
      <div id="453906" />
      <div className="r49-laurels">
        <div className="container-outer">
          <div className="r49-laurels-row">
            {LAUREL_SVGS.map((svg, i) => (
              <div key={i} className="r49-laurels-item">
                <div
                  className="r49-laurels-inner"
                  dangerouslySetInnerHTML={{ __html: svg }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
      <div id="453912" />

      {/* ---------- FEATURES-1: image + benefits ---------- */}
      <section>
        <div className="container">
          <div className="r46-f1">
            <div className="r46-f1-media">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={FEATURES_IMAGE}
                alt="Shape May 2022 HR 38"
                loading="lazy"
              />
            </div>
            <div className="r46-f1-text">
              <span className="section-label">
                <span className="dot" /> Empowering independent business
                owners in the UK and beyond
              </span>
              <h2 className="r46-h2 r46-h2-sm">
                Our Shopify developers give you the features you want, none of
                the hassle.
              </h2>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 16,
                  marginTop: 32,
                }}
              >
                {BENEFITS.map((b) => (
                  <div key={b} className="r46-benefit">
                    <svg
                      viewBox={SHOPIFY_CHECK_ICON.viewBox}
                      width={SHOPIFY_CHECK_ICON.width}
                      height={SHOPIFY_CHECK_ICON.height}
                      fill="currentColor"
                      aria-hidden="true"
                      dangerouslySetInnerHTML={{
                        __html: SHOPIFY_CHECK_ICON.inner,
                      }}
                    />
                    <span>{b}</span>
                  </div>
                ))}
              </div>
              <div style={{ marginTop: 32 }}>
                <GooeyButton href="/contact/">
                  Schedule a call with our team
                </GooeyButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- TICKER (live: once, mid-page, after features-1) ---------- */}
      <WorkTogetherMarquee />

      {/* ---------- DARK FEATURES-1b: "What we can help you with" ---------- */}
      <section>
        <div className="container">
          <div className="r46-dark">
            <span className="r46-dark-label">
              <span className="dot" /> What we can help you with
            </span>
            <h2 className="r46-h2">
              Our Shopify developers are here to help.
            </h2>
            <div style={{ marginTop: 24 }}>
              <GooeyButton href="/contact/">
                Start your Shopify with us today
              </GooeyButton>
            </div>
            <FeatureList items={FEATURES_1} icons={SHOPIFY_FEATURE_ICONS_1} />
          </div>
        </div>
      </section>

      {/* ---------- STONELETTERS VIDEO TESTIMONIAL ---------- */}
      <StonelettersBlock />

      {/* ---------- LOGO CAROUSEL ---------- */}
      <section>
        <div className="container">
          <h2 className="r46-h2" style={{ marginTop: 0 }}>
            But don’t take our word for it these companies also use Shopify
          </h2>
          <div style={{ marginTop: 24 }}>
            <GooeyButton href="/contact/">Join them</GooeyButton>
          </div>
          <div className="r46-logo-track" style={{ marginTop: 32 }}>
            {SHOPIFY_LOGOS.map((logo, i) => (
              <div key={i} className="r46-logo-tile">
                <svg
                  viewBox={logo.viewBox}
                  width={logo.width}
                  height={logo.height}
                  fill="currentColor"
                  aria-hidden="true"
                  dangerouslySetInnerHTML={{ __html: logo.inner }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- VIDEO TESTIMONIAL CAROUSEL ---------- */}
      <VideoTestimonials />

      {/* ---------- DARK FEATURES-2 ---------- */}
      <section>
        <div className="container">
          <div className="r46-dark">
            <h2 className="r46-h2" style={{ marginTop: 0 }}>
              All the Shopify features you want, none of the hassle.
            </h2>
            <div style={{ marginTop: 24 }}>
              <GooeyButton href="/contact/">
                Start your Shopify with us today
              </GooeyButton>
            </div>
            <FeatureList items={FEATURES_2} icons={SHOPIFY_FEATURE_ICONS_2} />
          </div>
        </div>
      </section>

      {/* ---------- WRITTEN TESTIMONIAL CAROUSEL ---------- */}
      <WrittenTestimonials />

      {/* ---------- SHAMEFUL PLUG ---------- */}
      <section>
        <div className="container">
          <span className="section-label">
            <span className="dot" /> Shameful Plug
          </span>
          <h2 className="r46-h2">
            We work with start-up businesses through to global organisations.
          </h2>
          <div style={{ marginTop: 24 }}>
            <GooeyButton href="/contact/">Join them</GooeyButton>
          </div>
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <div id="453937" />
      <section>
        <div className="container">
          <div className="r46-faq-grid">
            <div className="r46-faq-left">
              <h2 className="r46-h2" style={{ marginTop: 0 }}>
                The answers to your questions.
              </h2>
              <div style={{ marginTop: 24 }}>
                <GooeyButton href="/contact/">Get in touch</GooeyButton>
              </div>
            </div>
            <div>
              <FaqAccordion faqs={FAQS} />
            </div>
          </div>
        </div>
      </section>

      {/* ---------- FAVOURITE PROJECTS CAROUSEL ---------- */}
      <ProjectCarousel />

      {/* ---------- BLOG CAROUSEL ---------- */}
      <section>
        <div className="container">
          <span className="section-label">
            <span className="dot" /> Still here?
          </span>
          <h2 className="r46-h2">Some bonus content</h2>
          <div style={{ marginTop: 32 }}>
            <BlogCarousel posts={BLOG_POSTS} viewBlogLabel="View the blog" />
          </div>
        </div>
      </section>

      {/* ---------- AI SECTION ---------- */}
      <section className="ai-section r17-ai">
        <div className="container r17-ai-inner">
          <div className="r17-ai-collage">
            {AI_COLLAGE.map((im, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={im.alt}
                className={"r17-ai-img r17-ai-img-" + i}
                src={im.src}
                alt={im.alt}
              />
            ))}
          </div>
          <span className="ai-eyebrow">Don&apos;t believe the hype?</span>
          <h1>
            See what AI has
            <br /> to say about us
          </h1>
          <div className="ai-buttons">
            {AI_LINKS.map((l) => (
              <a
                key={l.name}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {l.name}
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
