// Shared data for the MadeByShape replica.
// Sources: madebyshape.co.uk homepage (local offline copy) and the live
// /work/ page, fetched 2026-12-08. Slugs are derived from project names
// (lowercase, dashes) following the site's own /work/<slug>/ pattern.

export type WorkProject = {
  slug: string;
  client: string;
  year: string;
  services: string[];
  tagline: string;
  media?: { type: "video" | "image"; src: string };
};

export const WORK_PROJECTS: WorkProject[] = [
  { slug: "gary-neville", client: "Gary Neville", year: "2023", services: ["Branding", "Website", "+ 1"], tagline: "Refreshing Gary Neville's digital presence", media: { type: "video", src: "https://servd-made-byshape.b-cdn.net/production/uploads/videos/gary-neville-thumbnail_2024-06-03-125526_bljp.mp4" } },
  { slug: "rise-at-seven", client: "Rise At Seven", year: "2025", services: ["Branding", "Website", "+ 1"], tagline: "Maturing a brand, without losing its bite" },
  { slug: "enabl", client: "Enabl", year: "2024", services: ["Branding", "Website", "+ 1"], tagline: "Reimagining the built environment" },
  { slug: "found", client: "Found", year: "2024", services: ["Branding", "Website"], tagline: "Live. Work. Experience." },
  { slug: "a-game", client: "A-Game", year: "2025", services: ["Shopify", "Website"], tagline: "Bring your A-Game" },
  { slug: "forma", client: "Forma", year: "2024", services: ["Branding", "Website", "+ 1"], tagline: "Bringing architectural ideas to life" },
  { slug: "releve-clothing", client: "Relevé Clothing", year: "2020", services: ["Branding", "Website", "+ 1"], tagline: "A new vision for a fashion store in Toronto." },
  { slug: "flashmasters", client: "Flashmasters", year: "2024", services: ["Website", "+ -1"], tagline: "A photography community built to inspire" },
  { slug: "ymu", client: "YMU", year: "2024", services: ["Website", "+ -1"], tagline: "Redefining a leading global talent group", media: { type: "video", src: "https://servd-made-byshape.b-cdn.net/production/uploads/videos/ymu-thumbnail.mp4" } },
  { slug: "nth-degree", client: "Nth Degree", year: "2024", services: ["Shopify", "Website"], tagline: "Furniture designed to the greatest extent", media: { type: "image", src: "/images/work/nth-degree.jpg" } },
  { slug: "sketch-studios", client: "Sketch Studios", year: "2024", services: ["Website", "SEO", "+ 1"], tagline: "A workplace consultancy creating inspiring environments", media: { type: "image", src: "/images/work/sketch-studios.jpg" } },
  { slug: "natterjack", client: "Natterjack", year: "2023", services: ["Branding", "Website", "+ 1"], tagline: "Overhauling a people-first marketing agency" },
  { slug: "sacha-lord", client: "Sacha Lord", year: "2024", services: ["Branding", "Website", "+ 1"], tagline: "Redefining Sacha Lord's visual narrative" },
  { slug: "mysa-skincare", client: "Mysa Skincare", year: "2020", services: ["Website", "Photography"], tagline: "Levelling up a natural skincare brand" },
  { slug: "studio-25", client: "Studio 25", year: "2021", services: ["Branding", "Website", "+ 1"], tagline: "Rebranding luxury dance facilities" },
  { slug: "monday-clicks", client: "Monday Clicks", year: "2023", services: ["Branding", "Website", "+ 1"], tagline: "Crafting an SEO identity with impact" },
  { slug: "stoneletters", client: "Stoneletters", year: "2022", services: ["Brand Repositioning", "Website", "+ 1"], tagline: "Reimagining a letter carving studio" },
  { slug: "this-is-digital", client: "This is Digital", year: "2022", services: ["Branding", "Website", "+ 1"], tagline: "Complete brand overhaul for a digital performance agency" },
  { slug: "millennium-care", client: "Millennium Care", year: "2023", services: ["Branding", "Website", "+ 1"], tagline: "Re-imagining the visual face of later life care" },
  { slug: "area", client: "Area", year: "2023", services: ["Website", "SEO"], tagline: "Showcasing a common passion for the workplace" },
  { slug: "sferacare", client: "SferaCare", year: "2024", services: ["Branding", "Website", "+ 1"], tagline: "Embrace the next chapter of life with SferaCare" },
  { slug: "three-little-words", client: "Three Little Words", year: "2021", services: ["Website", "+ -1"], tagline: "Creative website build for cocktail bar" },
  { slug: "k-os-visuals", client: "K.OS Visuals", year: "2024", services: ["Branding", "+ -1"], tagline: "Driving results through video content" },
  { slug: "michild", client: "MiChild", year: "2020", services: ["Branding", "Website", "+ 1"], tagline: "Creating an inspiring learning environment" },
  { slug: "inside-out-contracts", client: "Inside Out Contracts", year: "2020", services: ["Website", "SEO", "+ 1"], tagline: "A digital arm for a London based business" },
  { slug: "prestige-drinks", client: "Prestige Drinks", year: "2024", services: ["Website", "eCommerce"], tagline: "Crafting a personalised eCommerce experience" },
  { slug: "ssp-health", client: "SSP Health", year: "2024", services: ["Website", "Branding", "+ 1"], tagline: "Changing the face of GPs in the North West" },
  { slug: "hartington-hills", client: "Hartington Hills", year: "2024", services: ["Branding", "Website"], tagline: "Elevating your outdoor adventure" },
  { slug: "genesis-creative", client: "Genesis Creative", year: "2024", services: ["Branding", "Website"], tagline: "A design agency crafting bold brands" },
  { slug: "odolls-collection", client: "ODolls Collection", year: "2021", services: ["Branding", "Shopify", "+ -1"], tagline: "Shopify website for a fashion brand with global influences" },
  { slug: "idyll-home", client: "Idyll Home", year: "2021", services: ["Branding", "Shopify", "+ 1"], tagline: "A quick turnaround Shopify store" },
  { slug: "boys-by-girls", client: "Boys By Girls", year: "2020", services: ["Website", "+ -1"], tagline: "Stunning imagery, honest stories, dressed in this season's look" },
  { slug: "iet", client: "iET", year: "2021", services: ["Website", "SEO", "+ 1"], tagline: "Unique creative for a recruitment agency in Zurich" },
  { slug: "painters-world", client: "Painters World", year: "2020", services: ["Branding", "Website", "+ 1"], tagline: "Craft Commerce store for a family-run business" },
  { slug: "njorun-active", client: "Njorun Active", year: "2020", services: ["Branding", "Website"], tagline: "eCommerce for Womenswear fitness brand" },
  { slug: "charlie-horner", client: "Charlie Horner", year: "2020", services: ["Website", "+ -1"], tagline: "A Craft CMS website for a forward thinking interior designer" },
  { slug: "rosebud-preserves", client: "Rosebud Preserves", year: "2020", services: ["Website", "Support"], tagline: "A new approach for a 30 year old Yorkshire business" },
  { slug: "the-national-wedding-show", client: "The National Wedding Show", year: "2024", services: ["Branding", "Website", "+ 1"], tagline: "Redefining the ultimate wedding planning destination" },
  { slug: "pale-fox", client: "Pale Fox", year: "2020", services: ["Branding", "Shopify", "Website"], tagline: "Shopify store for prosecco brand" },
  { slug: "missie-swimwear", client: "Missie Swimwear", year: "2020", services: ["Branding", "Website", "+ 1"], tagline: "A new luxury swimwear brand that started with nothing" },
  { slug: "kent", client: "Kent", year: "2021", services: ["Website", "Support"], tagline: "New website for a global energy brand" },
  { slug: "loop-interiors", client: "Loop Interiors", year: "2024", services: ["Branding", "Website", "+ 1"], tagline: "Delivering dynamic workspaces" },
  { slug: "the-invisible-orthodontist", client: "The Invisible Orthodontist", year: "2021", services: ["Branding", "+ -1"], tagline: "Orthodontics doesn't have to be boring" },
  { slug: "skew-studio", client: "Skew Studio", year: "2022", services: ["Branding", "Website", "+ 1"], tagline: "Disrupting the brand licensing space" },
  { slug: "time", client: "Time", year: "2022", services: ["Branding", "Website", "+ 1"], tagline: "A fitness and nutrition start-up driven by science" },
  { slug: "go2", client: "Go2", year: "2024", services: ["Website", "SEO", "+ 1"], tagline: "Connecting teams across the world" },
  { slug: "nufox", client: "Nufox", year: "2022", services: ["Website"], tagline: "Website for a custom rubber extrusions manufacturer" },
];

export const WORK_FILTERS: { label: string; count: number }[] = [
  { label: "Explore all", count: 47 },
  { label: "Fashion", count: 8 },
  { label: "Fitness & Sport", count: 3 },
  { label: "Education", count: 4 },
  { label: "Health", count: 5 },
  { label: "Property", count: 10 },
  { label: "Corporate", count: 6 },
  { label: "Food & Drink", count: 6 },
  { label: "Agency", count: 10 },
  { label: "eCommerce", count: 18 },
  { label: "B2B", count: 23 },
  { label: "B2C", count: 14 },
  { label: "Shopify", count: 6 },
  { label: "Archive", count: 19 },
];

// Homepage featured projects (in the order shown on madebyshape.co.uk)
export const HOME_WORK_SLUGS = ["gary-neville", "sketch-studios", "nth-degree", "ymu"];

// Services shown in the nav dropdown and the black Expertise section.
export type Service = { title: string; desc: string; href: string; tags: string[] };
export const SERVICES: Service[] = [
  { title: "Web Design", desc: "Deliver your business to a wider audience", href: "/web-design/", tags: ["Web Design", "UX", "Development"] },
  { title: "Craft CMS", desc: "The most reliable way to build a website", href: "/craft-cms/", tags: ["Craft CMS", "Content", "Support"] },
  { title: "Branding", desc: "Creating brands you're proud of", href: "/branding/", tags: ["Brand Identity", "Logo", "Guidelines"] },
  { title: "SEO", desc: "Get your brand seen online", href: "/search-engine-optimisation-manchester/", tags: ["Organic SEO", "Technical", "Content"] },
  { title: "Shopify", desc: "Custom Shopify store in 4 weeks", href: "/shopify/", tags: ["Shopify", "eCommerce", "4 weeks"] },
];

// Blog posts shown on the homepage (titles + read times as on the site).
export type BlogPost = { slug: string; title: string; readTime: string; excerpt: string };
export const HOME_BLOG_POSTS: BlogPost[] = [
  { slug: "why-did-rise-at-seven-choose-madebyshape", title: "Why did Rise at Seven choose MadeByShape?", readTime: "2 min read", excerpt: "It always has a feel good factor when another agency instructs us to totally rebrand their business, create a new digital environment and ..." },
  { slug: "our-culture-our-value-our-studio", title: "Our Culture, Our Value & Our Studio", readTime: "6 min read", excerpt: "In our own words, how important culture, values and studio environment is to us as a web design agency at MadeByShape" },
  { slug: "why-havent-we-upscaled-our-web-design-business", title: "Why haven't we upscaled our web design business?", readTime: "10 min read", excerpt: "Co-Founder of MadeByShape, Andy Golpys, explains why we haven't turned our digital agency of 10 staff into 30." },
  { slug: "why-our-studio-just-outside-of-manchester-works-for-us", title: "Why our studio just outside of Manchester works for us", readTime: "4 min read", excerpt: "Hi, I'm Andy Golpys, Co-Founder here at MadeByShape. I started my web career 18 years ago as a freelancer, whilst at University. I pr..." },
  { slug: "types-of-clients-we-want-to-work-with", title: "Types of clients we want to work with", readTime: "", excerpt: "Here at MadeByShape in Manchester, we want to creates website for nice people. Here's a list of the types of clients we want to work with." },
  { slug: "why-i-chose-to-work-for-a-small-design-agency", title: "Why I chose to work for a small design agency", readTime: "", excerpt: "The size of the business you work for should be well-considered when looking for a job in design. Here's why I chose to work for a small design agency..." },
];

// Blog index (first 18 titles, in order, from the live blog index).
export const BLOG_INDEX_TITLES: string[] = [
  "How to Build a Career in the Creative Industry: From Design to Digital Marketing",
  "How Luxury Travel Sites Sell a Harbour as Small as Bonifacio",
  "Selling Off Plan Online Is a Branding Job, Not a Listings Job",
  "Choosing a digital product design agency: 10 criteria to evaluate before hiring",
  "PHP2Shell: Critical PHP Vulnerabilities and Why Your Site Is Safe",
  "7 Pre-Launch Checks for Websites Serving Customers in Multiple Countries",
  "The Day We Nearly Let a Coding Agent Push to Live",
  "Designing an Itinerary Page for a Rhine River Trip",
  "How Small Businesses Can Align SEO and Content Marketing to Build Brand Visibility",
  "Why Charity Donate Pages Shouldn't Leave Your Website",
  "Testing Shopify Currency Switching From Toronto and Sydney",
  "What Makes a Good Website? 12 Things We Look for as Web Designers",
  "Why We Design Desktop First (And Why Your Mobile Website Won't Suffer Because of It)",
  "The Most Important Steps in a Successful AI Transformation",
  "How to Choose a Web Design and UX Agency in London",
  "The Best AI Tools for Launching a New Business",
  "Proven Strategies to Stay on Top of Google Search Rankings",
  "Practical Ways to Run a Remote-First Creative Studio",
];

export function slugifyTitle(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

// Full slug (no truncation) — matches madebyshape.co.uk blog URLs.
export function slugifyTitleFull(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
