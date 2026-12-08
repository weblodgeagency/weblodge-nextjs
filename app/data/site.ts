// Shared data for the MadeByShape replica.
// Sources: live madebyshape.co.uk pages (homepage, /work/, case studies,
// /web-design-blog/) fetched 2026-12-08, plus the saved homepage HTML in
// ~/workspace/user/files/madebyshape-co-uk.zip. All media URLs are the
// real site's own public CDN URLs (servd / transforms). Slugs follow the
// site's own /work/<slug>/ pattern.

const CDN = "https://made-byshape.transforms.svdcdn.com/production/uploads";
const SERVD = "https://servd-made-byshape.b-cdn.net/production/uploads";

export type WorkProject = {
  slug: string;
  client: string;
  year: string;
  services: string[];
  tagline: string;
  media?: { type: "video" | "image"; src: string };
};

export const WORK_PROJECTS: WorkProject[] = [
  { slug: "gary-neville", client: "Gary Neville", year: "2023", services: ["Branding", "Website", "SEO"], tagline: "Refreshing Gary Neville's digital presence", media: { type: "video", src: `${SERVD}/videos/gary-neville-thumbnail_2024-06-03-125526_bljp.mp4` } },
  { slug: "rise-at-seven", client: "Rise At Seven", year: "2025", services: ["Branding", "Website", "+ 1"], tagline: "Maturing a brand, without losing its bite", media: { type: "image", src: `${CDN}/images/workImages/Rise-At-Seven/category-leaders-rise-madebyshape.jpg?w=800&h=450&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1754573324&s=046419bb1bd1912ed2d612e88e2c96be` } },
  { slug: "enabl", client: "Enabl", year: "2024", services: ["Branding", "Website", "+ 1"], tagline: "Reimagining the built environment", media: { type: "image", src: `${CDN}/images/workImages/Enabl/Flyer.jpg?w=800&h=450&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1707131053&s=526a69f7fbc5400df80cfa74dc841b15` } },
  { slug: "found", client: "Found", year: "2024", services: ["Branding", "Website"], tagline: "Live. Work. Experience.", media: { type: "video", src: `${SERVD}/videos/found-thumbnail.mp4` } },
  { slug: "a-game", client: "A-Game", year: "2025", services: ["Shopify", "Website"], tagline: "Bring your A-Game", media: { type: "video", src: `${SERVD}/videos/thumbnail.mp4` } },
  { slug: "forma", client: "Forma", year: "2024", services: ["Branding", "Website"], tagline: "Bringing architectural ideas to life", media: { type: "image", src: `${CDN}/images/workImages/Forma/23011_TheOneAtelier_TOA_EyeLevel01_StreetCorner.jpg?w=800&h=450&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706702591&s=4fdefdcfc18976e6acc3585963dfbf90` } },
  { slug: "releve-clothing", client: "Relevé Clothing", year: "2020", services: ["Branding", "Website", "+ 1"], tagline: "A new vision for a fashion store in Toronto.", media: { type: "image", src: `${CDN}/images/Projects/Releve/releve-yoga2.jpg?w=800&h=450&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1605696258&s=5ddb1446d37cefc5537cff0b460212fd` } },
  { slug: "flashmasters", client: "Flashmasters", year: "2024", services: ["Website", "+ -1"], tagline: "A photography community built to inspire", media: { type: "image", src: `${CDN}/images/workImages/Flashmasters/flashmasters-header.jpg?w=800&h=450&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1731341858&s=de85de9c5c5da5d8181da86bea39c241` } },
  { slug: "ymu", client: "YMU", year: "2024", services: ["Website", "SEO"], tagline: "Redefining a leading global talent group", media: { type: "video", src: `${SERVD}/videos/ymu-thumbnail.mp4` } },
  { slug: "nth-degree", client: "Nth Degree", year: "2024", services: ["Shopify", "Website"], tagline: "Furniture designed to the greatest extent", media: { type: "image", src: `${CDN}/images/workImages/Nth-Degree/Camera_6_Sun_loungers_Dining_set_Final_300dpi.jpg?w=800&h=600&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.2303&fp-y=0.6967&dm=1754560483&s=4a82e30e2ceb6bca6116379e9d72df5d` } },
  { slug: "sketch-studios", client: "Sketch Studios", year: "2024", services: ["Website", "SEO", "Brand Repositioning"], tagline: "A workplace consultancy creating inspiring environments", media: { type: "image", src: `${CDN}/images/sketch-website.jpg?w=800&h=600&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1707141871&s=8aada66e324d89bda82f3f617af21d0e` } },
  { slug: "natterjack", client: "Natterjack", year: "2023", services: ["Branding", "Website"], tagline: "Overhauling a people-first marketing agency" },
  { slug: "sacha-lord", client: "Sacha Lord", year: "2024", services: ["Branding", "Website"], tagline: "Redefining Sacha Lord's visual narrative" },
  { slug: "mysa-skincare", client: "Mysa Skincare", year: "2020", services: ["Website", "Photography"], tagline: "Levelling up a natural skincare brand" },
  { slug: "studio-25", client: "Studio 25", year: "2021", services: ["Branding", "Website", "+ 1"], tagline: "Rebranding luxury dance facilities" },
  { slug: "monday-clicks", client: "Monday Clicks", year: "2023", services: ["Branding", "Website"], tagline: "Crafting an SEO identity with impact" },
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
  { slug: "charlie-horner", client: "Charlie Horner", year: "2020", services: ["Website", "+ -1"], tagline: "A Craft CMS website for a forward thinking interior designer", media: { type: "video", src: `${SERVD}/videos/charlie-horner-thumbnail.mp4` } },
  { slug: "rosebud-preserves", client: "Rosebud Preserves", year: "2020", services: ["Website", "Support"], tagline: "A new approach for a 30 year old Yorkshire business" },
  { slug: "the-national-wedding-show", client: "The National Wedding Show", year: "2024", services: ["Branding", "+ -1"], tagline: "Redefining the ultimate wedding planning destination" },
  { slug: "pale-fox", client: "Pale Fox", year: "2020", services: ["Branding", "Shopify", "Website"], tagline: "Shopify store for prosecco brand" },
  { slug: "missie-swimwear", client: "Missie Swimwear", year: "2020", services: ["Branding", "Website", "+ 1"], tagline: "A new luxury swimwear brand that started with nothing" },
  { slug: "kent", client: "Kent", year: "2021", services: ["Website", "Support"], tagline: "New website for a global energy brand" },
  { slug: "loop-interiors", client: "Loop Interiors", year: "2024", services: ["Branding", "Website", "+ 1"], tagline: "Delivering dynamic workspaces" },
  { slug: "the-invisible-orthodontist", client: "The Invisible Orthodontist", year: "2021", services: ["Branding", "+ -1"], tagline: "Orthodontics doesn't have to be boring" },
  { slug: "skew-studio", client: "Skew Studio", year: "2022", services: ["Branding", "Website", "+ 1"], tagline: "Disrupting the brand licensing space" },
  { slug: "time", client: "Time", year: "2023", services: ["Branding", "Website", "+ 1"], tagline: "A fitness and nutrition start-up driven by science" },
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

// "Sexy stuff we're working on right now" archive images, from the live
// /work/ page. The live crawl only exposed 5 of the 19 archive image URLs;
// the remaining 14 are not yet sourced (see report).
export const ARCHIVE_IMAGES: string[] = [
  `${CDN}/images-archive/Work/Billboard.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706015870&s=596895bd52732a5b8bb2b8f47063c514`,
  `${CDN}/images-archive/Work/Homepage-1.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706016023&s=dfdee65cbb1e876272b2977886bbc3ec`,
  `${CDN}/images/10_4-copy.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706018272&s=08b05824106f32708a7a2c2694a84ea6`,
  `${CDN}/images/BusinessCards-min.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706016629&s=fc524497bab15d3b8744df52b71d022c`,
  `${CDN}/images/Homepage.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706018141&s=fc5fa609bf536d7218f9a18d2a4180e4`,
];

// Homepage featured projects (in the order shown on madebyshape.co.uk)
export const HOME_WORK_SLUGS = ["gary-neville", "sketch-studios", "nth-degree", "ymu"];

// Services in the black Expertise section (real names, order, descriptions
// and images from the live homepage).
export type Service = { title: string; desc: string; href: string; tags: string[]; image: string };
export const SERVICES: Service[] = [
  { title: "Brand Identity", desc: "Creating brands you're proud of", href: "/branding/", tags: ["Brand Identity", "Logo", "Guidelines"], image: `${CDN}/images/Bag.jpg?w=400&h=300&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706197545&s=88001f584b104ea96b45343dc50965c0` },
  { title: "Websites", desc: "Deliver your business to a wider audience", href: "/web-design/", tags: ["Web Design", "UX", "Development"], image: `${CDN}/images/1.jpg?w=400&h=300&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706197600&s=a1108c799903ae1359717458b8161120` },
  { title: "SEO", desc: "Get your brand seen online", href: "/search-engine-optimisation-manchester/", tags: ["Organic SEO", "Technical", "Content"], image: `${CDN}/images/5.jpg?w=400&h=300&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706198020&s=28b8a15d782916de99050f012da25cb0` },
  { title: "Craft CMS", desc: "The most reliable way to build a website", href: "/craft-cms/", tags: ["Craft CMS", "Content", "Support"], image: `${CDN}/images/Phone-copy.jpg?w=400&h=300&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706197678&s=654ae790d2f74cac844446332a73aea7` },
  { title: "Shopify", desc: "Custom Shopify store in 4 weeks", href: "/shopify/", tags: ["Shopify", "eCommerce", "4 weeks"], image: `${CDN}/images/workImages/Artboard-1-copy-11-2@2x.jpg?w=400&h=300&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706198262&s=62857864cb56d06fe177397a4f1c74ca` },
];

// Shared media URLs.
export const ANDY_PHOTO = `${CDN}/images/India-2022/Individuals-Black-Wall/Shape-April-2022-HR-186.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143173&s=be043bcd94bb13283574b35d1df6ee93`;
export const ANDY_SQUARE = `${CDN}/images/profile-images-2024/square/Andy-MadeByShape.jpg?w=400&h=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887838&s=a3727a6689993c73c4dd1f8906408096`;
export const ELLA_PHOTO = `${CDN}/images/Ella-MadeByShape.jpg?w=400&h=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704886333&s=ce9de567edaa6f19bb050b225410238e`;
export const NATASIA_SQUARE = `${CDN}/images/profile-images-2024/square/Natasia-MadeByShape.jpg?w=400&h=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887831&s=f35bf13bbc7bb682624324009583ed8e`;
export const STONELETTERS_IMAGE = `${CDN}/images/Stoneletters-testimonial-large-image.jpg?w=800&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1754560187&s=fb42fc6639f5899d477520c797b63d79`;
export const HANNAH_PHOTO = `${CDN}/images/Hannah-Wessel-Profile-image.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706092693&s=faf1949d42c584e5ae150f7d5f9986ef`;
export const GOOGLE_BADGE_WHITE = `${CDN}/images/Google-Review-Badge-White.png?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1730706461&s=e43683f309f37723bac836d7b338a1e3`;
export const MAILING_LIST_IMAGE = `${CDN}/images/mailing-list_2024-01-12-133559_zxft.png?w=1243&h=1238&q=100&auto=format&fit=crop&dm=1705066559&s=df04b4200d7e396951838bff005d9ba6`;

// Blog posts shown on the homepage, in live order, with real images and
// author avatars from the saved homepage HTML / live homepage.
export type BlogPost = { slug: string; title: string; readTime: string; excerpt: string; image: string; author: string; authorImg: string };
export const HOME_BLOG_POSTS: BlogPost[] = [
  { slug: "why-did-rise-at-seven-choose-madebyshape", title: "Why did Rise at Seven choose MadeByShape?", readTime: "2 min read", excerpt: "It always has a feel good factor when another agency instructs us to totally rebrand their business, create a new digital environment and ...", image: `${CDN}/images/Rise-x-Shape/risexshape-team.jpg?w=800&h=450&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1752042228&s=c11fd54554ab5b510f7d1512e6b88446`, author: "Andy", authorImg: ANDY_SQUARE },
  { slug: "our-culture-our-value-our-studio", title: "Our Culture, Our Value & Our Studio", readTime: "6 min read", excerpt: "In our own words, how important culture, values and studio environment is to us as a web design agency at MadeByShape", image: `${CDN}/images/MadeByShape-Studio/Shape-2018-LR-94.jpg?w=800&h=450&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604392524&s=4e92a49ab4b59c23bde2a3af3b4da237`, author: "Natasia", authorImg: NATASIA_SQUARE },
  { slug: "why-havent-we-upscaled-our-web-design-business", title: "Why haven't we upscaled our web design agency?", readTime: "10 min read", excerpt: "Co-Founder of MadeByShape, Andy Golpys, explains why we haven't turned our digital agency of 10 staff into 30.", image: `${CDN}/images/MadeByShape-Studio/shape-office.jpg?w=800&h=450&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604318950&s=20e4ba34ff9ff066f86bda5e20d8538c`, author: "Andy", authorImg: ANDY_SQUARE },
  { slug: "why-our-studio-just-outside-of-manchester-works-for-us", title: "Why our studio outside of Manchester works for us", readTime: "4 min read", excerpt: "Hi, I'm Andy Golpys, Co-Founder here at MadeByShape. I started my web career 18 years ago as a freelancer, whilst at University. I pr...", image: `${CDN}/images/MadeByShape-Studio/Shape-2018-LR-15.jpg?w=800&h=450&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604484939&s=11dd8d8690ea9596b426127f54806bcb`, author: "Andy", authorImg: ANDY_SQUARE },
  { slug: "types-of-clients-we-want-to-work-with", title: "Types of clients we want to work with", readTime: "", excerpt: "Here at MadeByShape in Manchester, we want to creates website for nice people. Here's a list of the types of clients we want to work with.", image: `${CDN}/images/Natasia/DSC08632-low.jpg?w=800&h=450&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1625136300&s=6757f2e5dd5e8b4fc3f98c8f03f72dbc`, author: "Andy", authorImg: ANDY_SQUARE },
  { slug: "why-i-chose-to-work-for-a-small-design-agency", title: "Why I chose to work for a small design agency", readTime: "", excerpt: "The size of the business you work for should be well-considered when looking for a job in design. Here's why I chose to work for a small design agency...", image: `${CDN}/images/Shape-Cards-011.jpg?w=800&h=450&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604417189&s=be141550ee3ac65b0d581aac5c2128e2`, author: "Ella", authorImg: ELLA_PHOTO },
];

// Blog index (first 18 titles, in order, from the live blog index).
// Newest post first: "Shape Wrapped 2026: A Year at MadeByShape" by Kerry
// (live blog index, 2026-12-08).
export const BLOG_INDEX_TITLES: string[] = [
  "Shape Wrapped 2026: A Year at MadeByShape",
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

// Blog index authors, in the same order as BLOG_INDEX_TITLES (live blog index).
export const BLOG_INDEX_AUTHORS: string[] = [
  "Kerry", "Tom", "Mike", "Nick", "Jo", "Tom", "Mike", "Jo", "Tom", "Joe",
  "Tom", "Nick", "Kerry", "Mike", "Kerry", "—", "—", "Mike", "—",
];

export const BLOG_CATEGORIES: { label: string; count: number }[] = [
  { label: "Explore all", count: 483 },
  { label: "Web Design", count: 125 },
  { label: "Marketing", count: 100 },
  { label: "Branding", count: 59 },
  { label: "Digital", count: 53 },
  { label: "E-commerce", count: 38 },
  { label: "Studio Life", count: 37 },
  { label: "AI", count: 28 },
  { label: "Culture", count: 12 },
  { label: "Showreel", count: 5 },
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
