// Full case-study content for the 11 featured projects, fetched live from
// madebyshape.co.uk/work/<slug>/ on 2026-12-08. Copy and media URLs are
// the real site's own. No code copied.
const CDN = "https://made-byshape.transforms.svdcdn.com/production/uploads";

const AV = {
  ella: `${CDN}/images/Ella-MadeByShape.jpg?w=400&h=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704886333&s=ce9de567edaa6f19bb050b225410238e`,
  andy: `${CDN}/images/profile-images-2024/square/Andy-MadeByShape.jpg?w=400&h=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887838&s=a3727a6689993c73c4dd1f8906408096`,
  tom: `${CDN}/images/profile-images-2024/square/Tom-MadeByShape.jpg?w=400&h=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887830&s=b9b07ff245678b32418698f430a32140`,
  mike: `${CDN}/images/profile-images-2024/square/Mike-MadeByShape.jpg?w=400&h=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887833&s=d52f022312aa117fc4d3d899b4b3b4ea`,
  jo: `${CDN}/images/profile-images-2024/square/Jo-MadeByShape.jpg?w=400&h=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887836&s=0d2d837f9aad98838070ad4a6ecff6e0`,
  nick: `${CDN}/images/profile-images-2024/square/Nick-MadeByShape.jpg?w=400&h=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887829&s=a3c729ac77976a625a483f7642fcdc3b`,
  natasia: `${CDN}/images/profile-images-2024/square/Natasia-MadeByShape.jpg?w=400&h=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887831&s=f35bf13bbc7bb682624324009583ed8e`,
  joe: `${CDN}/images/profile-images-2024/square/Joe-MadeByShape.jpg?w=400&h=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887835&s=ad103af45b338c8452657f4d1feccd0b`,
  jason: `${CDN}/images/Jay-MadeByShape.jpg?w=400&h=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.4724&fp-y=0.5&dm=1704886269&s=479b46a6bc4929c3529500ff225a65e0`,
  kerry: `${CDN}/images/profile-images-2024/square/Kerry-MadeByShape.jpg?w=400&h=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887834&s=8456fbded9219b404e611e5075415a0f`,
};

export type CaseStudySection = {
  label: string;
  heading: string;
  text: string;
  // Live case pages split some section copy across two <p> elements
  // (Rise: Brand Identity + Website). text2 renders as the second <p>.
  text2?: string;
  images?: string[];
  // Live alt text per image, in the same order as images (fresh live
  // HTML 2026-12-09). Empty alt hides an image from the AX tree, which
  // is why the replica was short on refs on /work/rise-at-seven/.
  imageAlts?: string[];
};
export type CaseStudyDetail = {
  title: string;
  intro: string;
  visitLabel?: string;
  visitUrl?: string;
  client: string;
  industry: string;
  duration: string;
  team: { name: string; img: string; alt?: string }[];
  vimeo?: string;
  heroImage: string;
  // Live hero alt (filename-derived), e.g. Rise: "Category leaders rise
  // madebyshape". Defaults to the client name when absent.
  heroAlt?: string;
  sections: CaseStudySection[];
  gallery?: string[];
  // Tag pills shown on the live case page (may add a tag vs the work card,
  // e.g. Rise adds "Repositioning", Sketch adds "Content Writing").
  caseTags?: string[];
};

// "More good stuff / What next?" carousel items per case page, from the live
// site (2026-12-08). Slugs resolve against WORK_PROJECTS + ARCHIVE_PROJECTS.
export const MORE_GOOD_STUFF: Record<string, string[]> = {
  "gary-neville": ["this-is-digital", "monday-clicks", "area", "skew-studio"],
  "rise-at-seven": ["this-is-digital", "genesis-creative", "k.os-visuals", "ymu", "loop-interiors"],
  "enabl": ["forma", "sketch-studios", "area", "gary-neville", "time"],
  "found": ["forma", "sketch-studios", "area", "gary-neville", "time"],
  "a-game": ["nth-degree", "unpolished", "charlie-horner", "idyll-home", "releve-clothing"],
  "forma": ["natterjack", "iet", "gary-neville", "area", "monday-clicks"],
  "releve-clothing": ["njorun-active", "riley-studio", "mysa-skincare", "odolls-collection"],
  "flashmasters": ["enabl", "area", "forma", "gary-neville", "natterjack"],
  "ymu": ["enabl", "area", "forma", "gary-neville", "natterjack"],
  "nth-degree": ["unpolished", "charlie-horner", "idyll-home", "releve-clothing", "missie-swimwear"],
  "sketch-studios": ["area", "forma", "gary-neville", "natterjack", "sacha-lord"],
  // Live /work/natterjack/ "More good stuff" (fresh live HTML 2026-12-09):
  // Monday Clicks, Gary Neville, Area, Olgam Life, iET, Inside Out
  // Contracts, co&co — in that order.
  "natterjack": ["monday-clicks", "gary-neville", "area", "olgam-life", "iet", "inside-out-contracts", "coandco"],
};

export const CASE_STUDIES_FEATURED: Record<string, CaseStudyDetail> = {
  "gary-neville": {
    title: "Refreshing Gary Neville's digital presence",
    intro: "A new personal brand identity, bespoke site and build",
    visitLabel: "Visit Website",
    visitUrl: "https://garyneville.com",
    client: "Gary Neville",
    industry: "Personal Branding",
    duration: "12 Weeks",
    team: [
      { name: "Ella", img: AV.ella, alt: "Ellaprofikle" },
      { name: "Mike", img: AV.mike, alt: "Mike Made By Shape" },
      { name: "Jo", img: AV.jo, alt: "Jo Made By Shape" },
      { name: "Nick", img: AV.nick, alt: "Nick Made By Shape" },
      { name: "Andy", img: AV.andy, alt: "Andy Made By Shape" },
    ],
    vimeo: "937676679",
    heroImage: `${CDN}/images/Projects/Gary-Neville/GN-Loader.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1673882266&s=739658a8d63593d44b9225984d45ef60`,
    heroAlt: "GN Loader",
    sections: [
      { label: "", heading: "", text: "We were tasked to reimagine all aspects of the Gary Neville brand, from his personal brand identity through to carefully architectured site structure, design, and build. The website acts as an overview of all things Gary Neville, from business to broadcasting, to charity and public speaking.", images: [
        `${CDN}/images/Projects/Gary-Neville/gary-Neville-iphone.jpg?w=400&h=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1673877123&s=efd0f6cc48c27593e52e257066faaf1c`,
        `${CDN}/images/Projects/Gary-Neville/gary-Neville-business-cards.jpg?w=400&h=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1673877119&s=e5dec367dad918741b6feb8f57a8417d`,
        `${CDN}/images/Projects/Gary-Neville/Home-4.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1674038176&s=5a44ca8834e2a43d864cf13787376a21`,
      ] },
      { label: "Website", heading: "Exclusive yet progressive", text: "We created an exclusive yet progressive platform, evoking a sense of sophistication with storytelling at its core. Gary is a very busy man, with involvement in many areas - the new brand and website had to encompass everything Gary is and does.", images: [
        `${CDN}/images/Projects/Gary-Neville/gary-Neville-envelope.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1673877304&s=297cfd107bcf8ad8cd11bc30ad551fa0`,
        `${CDN}/images/Projects/Gary-Neville/gary-neville-ipad.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1673879756&s=5af7cb9c867ae5b097098f344556d39c`,
      ] },
      { label: "Logo", heading: "The heart of the brand", text: "Centering the brand logo mark at the heart of the brand, the brand identity uses an unapologetically bold responsive logomark and typography to convey its messaging.", images: [
        `${CDN}/images/Projects/Gary-Neville/gary-neville-logo.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1673881740&s=ff62b3fca17a484c0b23d612145df680`,
        `${CDN}/images/Projects/Gary-Neville/Gary-Neville-socials.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1673883297&s=e25febbe4c2203da8d8f8eed553a3299`,
      ] },
      { label: "Process", heading: "Carefully Curated Media", text: "With media being of utmost importance, we paired these snippets of Gary’s life with a classic yet contemporary typeface that aims to add a level of sophistication to the brand.", images: [
        `${CDN}/images/Projects/Gary-Neville/gary-Neville-hoodie.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1673880633&s=d91cf2715f4c20310f5572337bd483b0`,
        `${CDN}/images/Projects/Gary-Neville/gary-neville-relentless.jpg?w=400&h=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1673883331&s=f5dd0b3dd111a625df1da685415dbfda`,
        `${CDN}/images/Projects/Gary-Neville/gary_neville_016-1.jpg?w=400&h=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1673883481&s=aad96a80d4008e92c2b76b91cb3eba89`,
      ] },
    ],
  },
  "rise-at-seven": {
    title: "A more mature brand, without losing its bite",
    intro: "MadeByShape leads complete rebrand and website overhaul for global search marketing giant, Rise At Seven.",
    visitLabel: "Visit Website",
    visitUrl: "https://riseatseven.com",
    client: "Rise At Seven",
    industry: "Agency",
    duration: "16 Weeks",
    team: [
      { name: "Ella", img: AV.ella, alt: "Ellaprofikle" },
      { name: "Andy", img: AV.andy, alt: "Andy Made By Shape" },
      { name: "Tom", img: AV.tom, alt: "Tom Made By Shape" },
    ],
    vimeo: "1108090149",
    caseTags: ["Branding", "Website", "SEO", "Repositioning"],
    heroImage: `https://made-byshape.transforms.svdcdn.com/production/uploads/images/workImages/Rise-At-Seven/category-leaders-rise-madebyshape.jpg?w=1200&h=675&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1754573324&s=47b4d7b1f9ec6e27f585f6e455c2c79b`,
    heroAlt: "Category leaders rise madebyshape",
    sections: [
      { label: "", heading: "", text: "Rise at Seven have never been shy. They’ve built their reputation on being bold, noisy, and unapologetically different in the SEO world. But as the agency grew, its old branding and website started to feel stuck in the past. The challenge was to take that raw energy and shape it into something more mature. They wanted to mature, but still keep the spark, bite, and personality that makes Rise at Seven who they are.", images: [
        `https://made-byshape.transforms.svdcdn.com/production/uploads/images/workImages/Rise-At-Seven/stage-v3.2-min.jpg?w=800&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1755686849&s=d402adb40f20fc17ec3c04d15e97a0b1`,
        `https://made-byshape.transforms.svdcdn.com/production/uploads/images/workImages/Rise-At-Seven/Beanie-min.jpg?w=800&h=800&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1755686808&s=3390462bcc37ca71c751eea77d4968bb`,
        `https://made-byshape.transforms.svdcdn.com/production/uploads/images/workImages/Rise-At-Seven/Coffee-Sup-min.jpg?w=800&h=800&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1755686827&s=59628f6e19623b647a263f1f82dc1711`,
      ], imageAlts: ["Stage v3 2 min", "Beanie min", "Coffee Sup min"] },
      { label: "Brand Identity", heading: "Playful in the right places, serious when it needs to be", text: "We reimagined the brand identity to feel more refined, but never boring. Clean, confident typography and a tighter colour palette bring clarity and polish, while playful graphic devices and bold layouts make sure the personality doesn’t get lost.", text2: "The result is an identity that looks sharper and more considered, but still has that rebellious streak. It’s mature, but Rise at Seven didn't tone it down - they just levelled it up, big time.", images: [
        `https://made-byshape.transforms.svdcdn.com/production/uploads/images/workImages/Rise-At-Seven/Box-min.jpg?w=800&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1755686820&s=4624857119d8182cf653e6238e14dbd9`,
        `https://made-byshape.transforms.svdcdn.com/production/uploads/images/workImages/Rise-At-Seven/Socks-min.jpg?w=800&h=800&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1755686841&s=aea2f28485e917c1e33063f85beec2e7`,
        `https://made-byshape.transforms.svdcdn.com/production/uploads/images/workImages/Rise-At-Seven/linkedin-min.jpg?w=800&h=800&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1755686834&s=49a390d52b58a8bc2f4e36d197e5a37b`,
        `https://made-byshape.transforms.svdcdn.com/production/uploads/images/workImages/Rise-At-Seven/billboard-min.jpg?w=800&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1755686813&s=67eba3424fa9ce4f830413c327c5482f`,
      ], imageAlts: ["Box min", "Socks min", "Linkedin min", "Billboard min"] },
      { label: "Website", heading: "Not just a portfolio, but a statement", text: "Rise at Seven's old site was rigid, dated, and didn’t give the team any room to show off their personality or the scale of their work. We designed and built the new site to be flexible, dynamic, and responsive, with layouts and micro-interactions that let the content breathe, acting as a hub for anyone interacting with the brand.", text2: "We wanted the site to feel alive, but not overwhelming. It’s fast, responsive, and built around storytelling, turning the Rise at Seven brand into an experience that works just as well for a new client as it does for a potential hire.", images: [
        `https://made-byshape.transforms.svdcdn.com/production/uploads/images/workImages/Rise-At-Seven/rise_at_seven_madebyshape.jpg?w=800&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1755685783&s=70cdf8c22e7b4c67ad3d0e759c603fc5`,
        `https://made-byshape.transforms.svdcdn.com/production/uploads/images/workImages/Rise-At-Seven/rise_at_seven_madebyshape_desktop.jpg?w=800&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1755688805&s=fc057083b11b5887e388652a14111e96`,
        `https://made-byshape.transforms.svdcdn.com/production/uploads/images/workImages/Rise-At-Seven/687f4b20c7b74740770044.jpg?w=800&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1754572312&s=6528babf062e262548d5b9375fdc7ece`,
      ], imageAlts: ["Rise at seven madebyshape", "Rise at seven madebyshape desktop", "687f4b20c7b74740770044"] },
      { label: "Outcome", heading: "Moving with the business", text: "Put simply, Rise at Seven now has a brand and digital presence that matches their energy, expertise, and fearless ambition, ready for the next chapter. Cheers to Rise at Seven for partnering with us on this relaunch and trusting us to bring their vision to life.", images: [
        `https://made-byshape.transforms.svdcdn.com/production/uploads/images/workImages/Rise-At-Seven/Tram-min.jpg?w=800&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1755686853&s=8799ca38acda0284ada78d1bbdd6c4dd`,
        `https://made-byshape.transforms.svdcdn.com/production/uploads/images/workImages/Rise-At-Seven/0B5A7381.jpg?w=800&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1755686196&s=734e341682c35232f19ea78e9ee39e08`,
        `https://made-byshape.transforms.svdcdn.com/production/uploads/images/workImages/Rise-At-Seven/0B5A7337.jpg?w=800&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1755686186&s=56ff2668c8cdf437a0c9ba1b8b850ffb`,
        `https://made-byshape.transforms.svdcdn.com/production/uploads/images/workImages/Rise-At-Seven/0B5A7284.jpg?w=800&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1755686176&s=c36fda7d44a8b15f44c36d955b91ad13`,
        `https://made-byshape.transforms.svdcdn.com/production/uploads/images/workImages/Rise-At-Seven/0B5A7192.jpg?w=800&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1755686157&s=ac0754a337cf6f541b0236a7fe856387`,
        `https://made-byshape.transforms.svdcdn.com/production/uploads/images/workImages/Rise-At-Seven/0B5A6501.jpg?w=800&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1755686142&s=5dc311034bdf3dd314adc23fbfb09535`,
      ], imageAlts: ["Tram min", "0 B5 A7381", "0 B5 A7337", "0 B5 A7284", "0 B5 A7192", "0 B5 A6501"] },
    ],
  },
  "enabl": {
    title: "Reimagining the built environment",
    intro: "A new visual identity and website for a property planning, cost management, and project management consultancy",
    visitLabel: "Visit Live Site",
    visitUrl: "https://enabl.uk",
    client: "Enabl",
    industry: "Property",
    duration: "12 Weeks",
    team: [
      { name: "Ella", img: AV.ella, alt: "Ellaprofikle" },
      { name: "Jo", img: AV.jo, alt: "Jo Made By Shape" },
      { name: "Mike", img: AV.mike, alt: "Mike Made By Shape" },
      { name: "Natasia", img: AV.natasia, alt: "Natasia Made By Shape" },
    ],
    vimeo: "937657723",
    heroImage: `${CDN}/images/workImages/Enabl/Flyer.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1707131053&s=526a69f7fbc5400df80cfa74dc841b15`,
    heroAlt: "Flyer",
    sections: [
      { label: "", heading: "", text: "Enabl, founded in 2020, identified the need to strengthen its brand identity and website to reflect its core values of collaborative thinking and environmental responsibility. We teamed up with Enabl to support them on a full brand overhaul, website design & build, and content writing across the board.", images: [
        `${CDN}/images/workImages/Enabl/sketch-bag.jpg?w=400&h=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1707134085&s=183b7a5020f79052845e3deb2a7c8f5e`,
        `${CDN}/images/workImages/Enabl/042_Residential-Block_Front-View.jpg?w=400&h=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1707135914&s=6b5ddaa8cee36b1a20a014583657d4f9`,
      ] },
      { label: "Brand Identity", heading: "From concept to completion", text: "We aimed to modernise the brand to increase brand awareness, with a subtle nod to its previous logo. The new brand incorporates naturalistic colors with a muted palette, a soft yet individualistic typeface, and paired with a modern modular web design.", images: [
        `${CDN}/images/workImages/Enabl/Sign.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1707131056&s=49aca108893616523b29fd0cb4a8e9bd`,
        `${CDN}/images/workImages/Enabl/Rectangle-12.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1707134059&s=16bdb8bc760014b3acaa6afed3cbf835`,
        `${CDN}/images/workImages/Enabl/Rectangle-13.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1707134063&s=3c7112143d7277e881ffeaef2cc5224e`,
      ] },
      { label: "Extending the brand", heading: "Creating a cohesive visual narrative", text: "By redefining Enabl’s identity, and creating a cohesive visual narrative, we were able to successfully position them as a leader in the boutique property consultancy space. To expand on this, we aided Enabl with creating marketing materials that married the written content we created, aligning the visual identity and tone of voice with Enabl’s core values to attract like-minded clients and make a positive impact in the property industry.", images: [
        `${CDN}/images/workImages/Enabl/Billboard.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1707131049&s=1579cf8847378e252b02444a11244dfe`,
        `${CDN}/images/workImages/Enabl/392-CAM-10-e.jpg?w=400&h=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1707135955&s=37859e62571fd5ae28315e36638bb42c`,
      ] },
    ],
    gallery: [
      `${CDN}/images/workImages/Enabl/enabl-new.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1707134052&s=34e49eb981ad3a6335d8b595e688e32c`,
      `${CDN}/images/workImages/Enabl/enabl-old.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1707134055&s=240449978ce8ce4c2c658e903481ecb4`,
      `${CDN}/images/workImages/Enabl/CLIPPERS_QUAY_V12_FINAL_HIGH-RES.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1707136025&s=4da92fb31d06112bb70cae529b5a5652`,
    ],
  },
  "found": {
    title: "Live. Work. Experience.",
    intro: "Homes & commercial spaces where experience comes as standard",
    visitLabel: "Visit Live Site",
    visitUrl: "https://wearefound.co.uk",
    client: "Found",
    industry: "Property",
    duration: "12 Weeks",
    team: [
      { name: "Ella", img: AV.ella, alt: "Ellaprofikle" },
      { name: "Tom", img: AV.tom, alt: "Tom Made By Shape" },
      { name: "Jason", img: AV.jason, alt: "Jason" },
    ],
    vimeo: "1026923596",
    heroImage: `${CDN}/images/workImages/Found/billboard-2-min.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1730906150&s=bb5dd0fccc0b50b3899ae346472c124c`,
    heroAlt: "Billboard 2 min",
    sections: [
      { label: "", heading: "", text: "Found is the only 360-degree lifestyle operator across the residential and commercial market, bringing spaces to life where you can truly live, work, and play. With no prior branding or digital presence, Found presented us with a blank canvas, allowing for a completely fresh and tailored approach to building its identity and online presence.", images: [
        `${CDN}/images/workImages/Found/mag-2-min.jpg?w=400&h=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1730906195&s=67b2315b20a7d9a86010c4eb48f2aced`,
        `${CDN}/images/workImages/Found/Hat-Final-min.jpg?w=400&h=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1730906174&s=ba6dc218e6a1b6d695819fc2032ac529`,
      ] },
      { label: "Brand identity", heading: "Defining the brand", text: "Found needed a cohesive brand identity and digital infrastructure to establish its presence in a competitive market. Without existing assets, the challenge was to create a brand that reflected its unique positioning and holistic lifestyle offering, ensuring the brand resonated with both residential and commercial audiences, emphasising community-driven, modern living.", images: [
        `${CDN}/images/workImages/Found/billboard-3-min.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1730906153&s=6ae95e3a4000406fc5530183f7d3279c`,
        `${CDN}/images/workImages/Found/Rectangle-19.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1730971774&s=d554dfe1e2c5e0bff27af94e0e0358b1`,
      ] },
      { label: "A central hub", heading: "Unified digital presence", text: "The website and brand needed careful consideration for its two sub-brand offerings; Living & Spaces, which serves as a central hub for engagement and enquiries across both residential and commercial customers. The website also supports community-building efforts, fostering deeper connections with residents and commercial tenants alike through community events, brand activations, pop-ups and more.", images: [
        `${CDN}/images/workImages/Found/signage-2b-min.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1730906209&s=1032b660f1ab4bf14dd52719b8fa9352`,
        `${CDN}/images/workImages/Found/Shoppiong-bag-Final-min.jpg?w=400&h=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1730906201&s=c939c5864ab271e1c2c1d298a1b20dfe`,
        `${CDN}/images/workImages/Found/Business-card-Final-min.jpg?w=400&h=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1730906157&s=b011a6893140609afaf277e6f74ccf25`,
      ] },
      { label: "Cohesive approach", heading: "Establishing an identity", text: "The cohesive approach helped position Found as a key player in Manchester’s property and lifestyle market from its inception, developing a contemporary brand and crafting a brand story and messaging framework to articulate its vision as a lifestyle operator redefining urban living in Manchester.", images: [
        `${CDN}/images/workImages/Found/Coaster-2b-min.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1730906166&s=8052fa86972912888c03ed2cdfd51817`,
        `${CDN}/images/workImages/Found/bag-2c-min.jpg?w=400&h=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1730906134&s=a2d45999cb005453e48bd9218e88f071`,
      ] },
    ],
  },
  "a-game": {
    title: "Helping A-Game bring their A-Game online",
    intro: "A custom Shopify website for an athletic performance brand, built to stay in the game",
    visitLabel: "View Live Site",
    visitUrl: "https://uk.a-gameactive.com",
    client: "A-Game",
    industry: "eCommerce",
    duration: "4 Weeks",
    team: [
      { name: "Ella", img: AV.ella, alt: "Ellaprofikle" },
      { name: "Tom", img: AV.tom, alt: "Tom Made By Shape" },
    ],
    vimeo: "1111630892",
    heroImage: `${CDN}/images/workImages/A-Game/520836122_17913931782176367_7256826433665235821_n.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1755694759&s=e5bfc38d4991e7560cd306db8720a570`,
    heroAlt: "520836122 17913931782176367 7256826433665235821 n",
    sections: [
      { label: "", heading: "", text: "A-Game came to us wanting more than your average Shopify store. They needed a site that didn’t just sell products, but told their story and showed the personality behind the brand. Templates weren’t going to cut it, this was about a proper custom build, designed from the ground up with brand storytelling at its heart.", images: [
        `${CDN}/images/workImages/A-Game/a-game_mobile_madebyshape.jpg?w=400&h=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1755696006&s=d29e3fe66d02ff2d75cdb838a8c6e9dd`,
        `${CDN}/images/workImages/A-Game/Travel.jpeg?w=400&h=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1755693222&s=effd49632469a32b3cd17142d08ef97d`,
      ] },
      { label: "Flexibility", heading: "Custom Metafields & Metaobjects", text: "To give the client full flexibility over product content, we built custom metafields and metaobjects within Shopify. This allowed us to structure and display additional product data in a way that went beyond Shopify’s standard options. The result was a richer product experience for customers.", images: [
        `${CDN}/images/workImages/A-Game/a-game_madebyshape.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1755695748&s=04e2da98ca481f8f83a28ea5c4e5e75d`,
      ] },
      { label: "Global", heading: "Multi-Region Setup with Shopify Markets", text: "We configured Shopify Markets to handle geolocation and provide localised store experiences for the UK and US. This setup ensured that customers were automatically shown the correct regional store, complete with tailored content, pricing, and currency settings. By doing so, we delivered a seamless shopping experience no matter where the customer was browsing from.", images: [
        `${CDN}/images/workImages/A-Game/Basketball.jpeg?w=400&h=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1755693218&s=7a72d6ab3e02fd17118fe57b27e85288`,
      ] },
      { label: "Usability", heading: "Product Grouping & Variants", text: "To improve usability, we grouped separate products together and displayed them as variants under a single listing. This made navigation simpler for customers, whilst also showing all colour options within the product listing pages, helping customers to see a wider range of products.", images: [
        `${CDN}/images/workImages/A-Game/Yoga.jpeg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1755693224&s=4eb43ad4acac362ba011f138dad07346`,
        `${CDN}/images/workImages/A-Game/Womens_Tops.jpeg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1755693223&s=6e0c2cb5932e5753f21ec5568de6a986`,
        `${CDN}/images/workImages/A-Game/Running.jpeg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1755693221&s=a1ebe29137d79b1afbf70b68f5dbc853`,
        `${CDN}/images/workImages/A-Game/Gym.jpeg?w=800&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1755693220&s=a1dcda1b969b663e286cc2d0b410d3a9`,
        `${CDN}/images/workImages/A-Game/Boxing.jpeg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1755693219&s=a87972ce43894287f1968544fcd3a515`,
      ] },
    ],
  },
  "forma": {
    title: "Bringing architectural ideas to life",
    intro: "A complete brand overhaul for an architectural visualisation studio based in Genova, Italy.",
    visitLabel: "Visit live site",
    visitUrl: "https://for-ma.studio",
    client: "Forma Studio",
    industry: "Design",
    duration: "12 Weeks",
    team: [
      { name: "Ella", img: AV.ella, alt: "Ellaprofikle" },
      { name: "Jo", img: AV.jo, alt: "Jo Made By Shape" },
      { name: "Mike", img: AV.mike, alt: "Mike Made By Shape" },
    ],
    vimeo: "937668899",
    heroImage: `${CDN}/images/workImages/Forma/23011_TheOneAtelier_TOA_EyeLevel01_StreetCorner.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706702591&s=4fdefdcfc18976e6acc3585963dfbf90`,
    heroAlt: "23011 The One Atelier TOA Eye Level01 Street Corner",
    sections: [
      { label: "", heading: "", text: "Forma Studio is a cutting-edge architectural visualisation studio that has successfully carved a niche in the industry by transforming architectural concepts into compelling visual narratives. We were tasked to completely overhaul the brand, as well as designing and building a new website in Craft CMS.", images: [
        `${CDN}/images/workImages/Forma/billboard.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706695536&s=7c72983567f786de44cc5062d9fa0c55`,
        `${CDN}/images/workImages/Forma/FormaStudio10_info@for-ma.studio.jpg?w=400&h=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706702608&s=7ad02c78f5b0417532e4271f1dde788f`,
        `${CDN}/images/workImages/Forma/Forma-logo.jpg?w=400&h=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706703096&s=b552403fab7a0bd96fbf5b5a2c330a4f`,
      ] },
      { label: "What we did", heading: "Bridging the gap between imagination and reality", text: "The challenge was to establish Forma as a brand that not only delivered high-quality visuals but also conveyed the story behind each architectural creation. In an already saturated industry, we wanted to create an engaging brand that not only focused on technical accuracy but also emotional engagement." },
      { label: "Branding", heading: "A distinctive identity built to last", text: "Forma underwent a complete visual overhaul, adopting a modern and dynamic logo that represented both innovation and creativity. The colour palette was carefully chosen to stand out within a sea of competitors, with a subtle nod to the studio’s Italian roots.", images: [
        `${CDN}/images/workImages/Forma/BrandGuidelines-in-figma.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706695538&s=03dc9af281fb1c4727c06a4153afd8d4`,
        `${CDN}/images/workImages/Forma/Rectangle-3.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1712244519&s=90de84e41c05727b2082e7b854d2a4fd`,
      ] },
      { label: "The Website", heading: "A virtual showroom for Forma", text: "A user-friendly, visually appealing website became the virtual showroom for Forma. We wanted the work to be the primary focus of the site, whilst ensuring its navigation was user-friendly throughout.", images: [
        `${CDN}/images/workImages/Forma/forma-website.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706704360&s=f2d3f6fa09f150e59857cd4c1d47d86c`,
        `${CDN}/images/workImages/Forma/forma-business-card.jpg?w=400&h=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706703095&s=77940341cb97242f98d6437a961e1ba2`,
        `${CDN}/images/workImages/Forma/23011_TheOneAtelier_TOA_EyeLevel04_HillView.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706702598&s=fce9ecf2e639a27a3bacdf9db0763017`,
      ] },
    ],
  },
  "releve-clothing": {
    title: "A new vision for a fashion store in Toronto.",
    intro: "A sophisticated brand identity for a luxury women’s activewear store",
    client: "Relevé Clothing",
    industry: "Fashion",
    duration: "6 Weeks",
    team: [
      { name: "Andy", img: AV.andy, alt: "Andy Made By Shape" },
      { name: "Ella", img: AV.ella, alt: "Ellaprofikle" },
      { name: "Joe", img: AV.joe, alt: "Joe Made By Shape" },
    ],
    vimeo: "937720189",
    heroImage: `${CDN}/images/Projects/Releve/releve-yoga2.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1605696258&s=5ddb1446d37cefc5537cff0b460212fd`,
    heroAlt: "Releve yoga2",
    sections: [
      { label: "", heading: "", text: "To create an engaging brand identity for a luxury women’s active and loungewear store in the heart of Toronto. With a blend of minimalism and luxe, Relevé is a physical store carrying high-end athletic and loungewear labels, based on the premise of placing women at the centre stage. We were approached to create a new vision and brand identity which would stand for elegance and sophistication.", images: [
        `${CDN}/images/Projects/Releve/Shop-Facade.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1605697704&s=083e4c49ded7391348a0b2bbe39f5db1`,
        `${CDN}/images/Projects/Releve/releve-bag.jpg?w=400&h=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1605697899&s=4ff5e39b84a1029d39ab21dcc8b1cc8d`,
        `${CDN}/images/Projects/Releve/releve-yoga.jpg?w=400&h=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1605696069&s=f22819b94908a972f62adc80fc3f206b`,
      ] },
      { label: "Direction", heading: "Keeping it simple with a confident tone", text: "Equally premium and human, the identity needed to reflect the demographic of young confident women that speaks sophistication and strength in all communications. The minimalistic approach to the brand through the muted colour palette allows the products to take centre stage standing for femininity, sophistication, and quality.", images: [
        `${CDN}/images/Projects/Releve/releve-insta2.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1605695827&s=b9a1f37aff336de3fa0073939ff7010a`,
        `${CDN}/images/Projects/Releve/releve-insta3.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1605695828&s=e4f9fa2ad87875563244dd1fd1d538f4`,
        `${CDN}/images/Projects/Releve/releve-insta1.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1605695825&s=bd27eb3fbaf1f2997b09bee9f2907eae`,
        `${CDN}/images/Projects/Releve/releve-box.jpg?w=400&h=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1605698969&s=3a889a8eb1ba873c52cdec47e70562b9`,
        `${CDN}/images/Projects/Releve/releve-tissue.jpg?w=400&h=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1605698970&s=2562d0fb3212769c7683e78e4ed717bf`,
        `${CDN}/images/Projects/Releve/brochure.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1605699095&s=d6df465a664b7d85dc2e5e8750e15286`,
        `${CDN}/images/Projects/Releve/releve-front.jpeg?w=400&h=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1625559861&s=c55155f0d07dd533128552f85fa9c258`,
        `${CDN}/images/Projects/Releve/releve-model.jpeg?w=800&h=800&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1625561627&s=031ca5477736329cb0c23285e03f6abf`,
      ] },
    ],
  },
  "flashmasters": {
    title: "A photography community built to inspire",
    intro: "Educating, celebrating & inspiring the flash photography community",
    visitLabel: "View Live Site",
    visitUrl: "https://flashmasters.co",
    client: "Flashmasters",
    industry: "Photography",
    duration: "16 Weeks",
    team: [
      { name: "Tom", img: AV.tom, alt: "Tom Made By Shape" },
      { name: "Mike", img: AV.mike, alt: "Mike Made By Shape" },
      { name: "Ella", img: AV.ella, alt: "Ellaprofikle" },
      { name: "Joe", img: AV.joe, alt: "Joe Made By Shape" },
      { name: "Jason", img: AV.jason, alt: "Jason" },
    ],
    heroImage: `${CDN}/images/workImages/Flashmasters/flashmasters-header.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1731341858&s=de85de9c5c5da5d8181da86bea39c241`,
    heroAlt: "Flashmasters header",
    sections: [
      { label: "", heading: "", text: "Flash Masters is a welcoming, supportive, and inclusive community, working together to educate, inspire, and celebrate the best flash photography in the world through tutorials, classes, live streams, awards, and community events. Flashmasters approached us after a recent website transition which didn’t perform well or confidently position them as the leaders in the flash photography community.", images: [
        `${CDN}/images/workImages/Flashmasters/iPhone-portrait.jpg?w=400&h=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1731334741&s=523cc1c9bbb96b0fa77d341f023af982`,
        `${CDN}/images/workImages/Flashmasters/portrait.jpg?w=400&h=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1731336109&s=c6b2ef9b1ed061ff469aab55635a50a6`,
      ] },
      { label: "Awards", heading: "Streamlining judging processes", text: "Flashmasters was originally solely an awards platform for flash photography, which previously relied on a WordPress website with a cumbersome 20+ step process for judges to sort, group, resize, and watermark photos. We streamlined this by developing a dedicated Awards module in Craft CMS, enabling judges to vote directly within the platform while automating sorting, resizing, and watermarking.", images: [
        `${CDN}/images/workImages/Flashmasters/2-desktop.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1731340055&s=93a0fc6f0f88d3b2430b3d806c72bd1d`,
        `${CDN}/images/workImages/Flashmasters/1-desktop.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1731340005&s=f98c5f4736b40f08a1324c965e498aea`,
      ] },
      { label: "Custom video players", heading: "Education", text: "The key shift for Flashmasters was transitioning from being solely an awards platform to a community and education hub. To support this, we developed a custom video player for subscribers, enabling seamless course progression, video skipping, and automatic transitions. Logged-out users could access free content but were prompted to subscribe when encountering paid videos. This new approach led to a nearly threefold increase in sign-ups within the first three months after launch.", images: [
        `${CDN}/images/workImages/Flashmasters/9.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1731335717&s=b7294c1acd4d5369b212f50aaf53c2c3`,
        `${CDN}/images/workImages/Flashmasters/7.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1731335709&s=c39e0e871a5e0d575bf19e9f4f236a66`,
      ] },
      { label: "Subscriptions", heading: "Subscription based platform", text: "We also built a custom subscription setup, integrated with Stripe. Subscriptions grant users access to exclusive content, including tutorials, downloads, and documents. Subscribers can easily upgrade, downgrade, or cancel their subscriptions directly on the site, eliminating the need to contact Flashmasters for account changes." },
    ],
  },
  "ymu": {
    title: "Redefining a leading global talent group",
    intro: "Crafting a new digital experience for YMU",
    visitLabel: "View Live Site",
    visitUrl: "https://www.ymugroup.com",
    client: "YMU",
    industry: "Talent",
    duration: "8 Weeks",
    team: [
      { name: "Ella", img: AV.ella, alt: "Ellaprofikle" },
      { name: "Tom", img: AV.tom, alt: "Tom Made By Shape" },
    ],
    vimeo: "1062369080",
    heroImage: `${CDN}/images/workImages/YMU/AlexAdlerPhotography-40.webp?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1733922216&s=529c70ee152a66aeee48b75d9bf27733`,
    heroAlt: "Alex Adler Photography 40",
    sections: [
      { label: "", heading: "", text: "YMU came to us to transform their underperforming site. The existing website did not capture the essence of YMU’s innovative and future-facing approach to global talent. Elevating the tone, look and feel, and content of the site, we crafted a brand new and bespoke Craft CMS site that prioritised user experience, with intuitive navigation and a new site structure, allowing YMU to showcase their impressive global roster of talent to its full potential.", images: [
        `${CDN}/images/workImages/YMU/ymu-phone.jpg?w=400&h=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1730989240&s=ed060afa666585219aa31ba2765872b1`,
        `${CDN}/images/workImages/YMU/ANT-DECD_NEW.webp?w=400&h=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1730981814&s=9c8a6d54424aba5d41f1ef70a82d8164`,
      ] },
      { label: "SEO friendly", heading: "Showcasing the breadth of elite talent", text: "Through highly considered design and a robust future-proof site strategy with SEO in mind, we aimed to make the site clean, simple, yet engaging whilst through storytelling, we could showcase the breadth of the elite talent they work with as well as the unparalleled calibre of specialists and experts within the Group", images: [
        `${CDN}/images/workImages/YMU/1.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1730986470&s=5dd85231dc491303f3d4f66160ab39b2`,
        `${CDN}/images/workImages/YMU/2.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1730986475&s=d85f1d9f4336f3b9f19bee06c88dbfbd`,
        `${CDN}/images/workImages/YMU/3.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1730986479&s=64993bf2bec10f2d8428b30a64293e59`,
        `${CDN}/images/workImages/YMU/4.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1730986485&s=22f72eb30254b9a4b412f594002dca00`,
        `${CDN}/images/workImages/YMU/5.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1730986490&s=fc64631168c1db7659008b720324e3cc`,
        `${CDN}/images/workImages/YMU/6.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1730986495&s=d62d9d3cb10a9684765f7176c726817b`,
      ] },
      { label: "Diverse Talent", heading: "Showcasing YMU’s offerings", text: "YMU operates across multiple industries with diverse talent needs so the website needed to clearly articulate the variety of their services without overwhelming users. We utilised structured sections and clear, segmented pages to guide users intuitively through YMU’s offerings and talent showcases, which includes a filter and search functionality by industry, expertise, or region to improve discoverability.", images: [
        `${CDN}/images/workImages/YMU/5a.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1730986927&s=fd3c1f0836c999441f8463572fd602cf`,
        `${CDN}/images/workImages/YMU/4a.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1730986921&s=eeb10a1ba35c357c3e463ea9c613ac43`,
        `${CDN}/images/workImages/YMU/3a.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1730986918&s=de83bccfdfc36f21192040d56419c3e4`,
        `${CDN}/images/workImages/YMU/2a.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1730986914&s=a4ddbead8cf27776ed91d3d770d80dd4`,
        `${CDN}/images/workImages/YMU/Paris-Hilton.webp?w=400&h=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1730981873&s=c918eb904dd2c329b5bcbc6532f18b48`,
      ] },
      { label: "Robust", heading: "Future Proof", text: "Fully optimised for desktop, tablet, and mobile to ensure accessibility across devices, built using Craft, the robust CMS structure now allows YMU teams to easily update content and talent profiles. The website now serves as a central hub for YMU’s diverse audiences, with the flexibility to evolve alongside an ever growing global presence.", images: [
        `${CDN}/images/workImages/YMU/Untitled-1.webp?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1730981918&s=4fb3957d14f53a53abcb76562c6d8f40`,
        `${CDN}/images/workImages/YMU/THP_FLIGHT_STUDIO_27.webp?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1730981911&s=72fb1e40fb1fa24294a36d8106385ee1`,
        `${CDN}/images/workImages/YMU/REP-STACEY.webp?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1730981902&s=7d230a83b0506b08654844b3dc6e0f84`,
        `${CDN}/images/workImages/YMU/REP-EMILY.webp?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1730981891&s=8d7ef63f9211ce60780ed62baacd3814`,
        `${CDN}/images/workImages/YMU/REP-DANNY.webp?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1730981882&s=481fc5985b0c66725ef2d88bc31be751`,
      ] },
    ],
  },
  "nth-degree": {
    title: "Furniture designed to the greatest extent",
    intro: "A Shopify website for a luxury outdoor furniture brand",
    visitLabel: "View Live Site",
    visitUrl: "https://nthdegree.co.uk",
    client: "Nth Degree",
    industry: "eCommerce",
    duration: "4 Weeks",
    team: [
      { name: "Ella", img: AV.ella, alt: "Ellaprofikle" },
      { name: "Tom", img: AV.tom, alt: "Tom Made By Shape" },
    ],
    vimeo: "1060115892",
    heroImage: `${CDN}/images/workImages/Nth-Degree/Camera_6_Sun_loungers_Dining_set_Final_300dpi.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.2303&fp-y=0.6967&dm=1754560483&s=75f7763febdc0f2696bf6c6e505a3992`,
    heroAlt: "Camera 6 Sun loungers Dining set Final 300dpi",
    sections: [
      { label: "", heading: "", text: "Nth Degree needed a digital storefront that reflected the brand’s exclusivity and premium quality, differentiating them from mainstream competitors which confidently highlighted the craftsmanship, design philosophy, and sustainability practices behind the products.", images: [
        `${CDN}/images/workImages/Nth-Degree/nth-phone.jpg?w=400&h=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1730995553&s=c39c0faf54dd0cda6ee0e3fea967779c`,
        `${CDN}/images/workImages/Nth-Degree/2_Photoshop.jpg?w=400&h=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1730992689&s=9029e219336552ee0e3168cd61a0cf89`,
      ] },
      { label: "Design", heading: "Elegance and Simplicity", text: "The website needed to mirror the premium product library with imagery that highlighted the craftsmanship and aesthetic appeal of the furniture, paired with ample white space, along with a seamless navigation and shopping experience with added member-only benefits.", images: [
        `${CDN}/images/workImages/Nth-Degree/nth-laptop.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1730996645&s=9e44d47aa974b7d018aaf9089de7b190`,
        `${CDN}/images/workImages/Nth-Degree/N6-corner-sofa-214-coal-close-up1.jpg?w=400&h=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1730992841&s=d522c77560dd93c5a7bd8494948fdcd6`,
      ] },
      { label: "Development", heading: "Custom-built shopify site", text: "We custom-built the ability to order sample swatches utilising Shopifys native functionality and created a multitude of custom meta fields and meta-objects to create a truly unique experience for each of their products. On top of this, we integrated a variety of third-party Shopify plugins, adding functionality such as Wishlists, Memberships, Shipping Rates, and custom Email Templates.", images: [
        `${CDN}/images/workImages/Nth-Degree/Presentation.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1730992842&s=627bacb002760f76fa2302b48a12f569`,
        `${CDN}/images/workImages/Nth-Degree/N4Sunlounger_f9c52728-da68-4ce5-8ef2-ff02ddb97c90.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1730992797&s=bf1d7c70f366b05430bc91d8cd23599b`,
        `${CDN}/images/workImages/Nth-Degree/N2_LIGHT_LOUNGE_CHAIR_N2101.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1730992796&s=a0b170e57d41ecc34a192e257c7b5c83`,
      ] },
    ],
  },
  "sketch-studios": {
    title: "A workplace consultancy creating inspiring environments",
    intro: "Creating workplaces that embody their client’s values and aspirations through sustainable, transformative change",
    visitLabel: "View Live Site",
    visitUrl: "https://www.sketchstudios.co.uk",
    client: "Sketch Studios",
    industry: "Workplace",
    duration: "14 Weeks",
    team: [
      { name: "Natasia", img: AV.natasia, alt: "Natasia Made By Shape" },
      { name: "Joe", img: AV.joe, alt: "Joe Made By Shape" },
      { name: "Ella", img: AV.ella, alt: "Ellaprofikle" },
      { name: "Mike", img: AV.mike, alt: "Mike Made By Shape" },
    ],
    vimeo: "937665760",
    caseTags: ["Website", "SEO", "Brand Repositioning", "Content Writing"],
    heroImage: `${CDN}/images/workImages/Sketch/Sketch-Madebyshape.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1707127178&s=dada1d9f065e9fe47bac75b93389c1f6`,
    heroAlt: "Sketch Madebyshape",
    sections: [
      { label: "", heading: "", text: "Partnering with us on Brand Strategy, Content Writing, Web Design, and Development, the transformation aimed to reflect Sketch Studios’ innovative approach, enhance brand visibility, and create an interactive digital platform that showcases their expertise in crafting modern workspaces.", images: [
        `${CDN}/images/workImages/Sketch/sketch-bag.jpg?w=400&h=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1707129267&s=6e878dfc64c88bb5b964cc4dc20ee9e9`,
        `${CDN}/images/workImages/Sketch/TJX-Sketch-Studios-Marek-Sikora-Photography-SMALL-4.jpg?w=400&h=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1707129467&s=1cde61e6e8a5d0f12f08965bd5ebb614`,
      ] },
      { label: "Brand Repositioning", heading: "A visionary brand refresh", text: "Sketch underwent a visionary repositioning process. New and updated visual elements, including typography and colour palette, embraced a clean and contemporary aesthetic, symbolising innovation, flexibility, and the evolving nature of modern workspaces. The brand messaging strategy focused on communicating Sketch’s forward-thinking approach. Clear and concise language emphasised the consultancy’s commitment to designing workplaces that foster collaboration, adaptability, and employee well-being.", images: [
        `${CDN}/images/workImages/Sketch/Rectangle-11.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1707129242&s=051d72dc3894e31cd8a50484ee753b74`,
        `${CDN}/images/workImages/Sketch/Rectangle-12.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1707129248&s=d56f37d61aecef6365a0c3b4b64bd246`,
        `${CDN}/images/workImages/Sketch/sketch-billboard.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1707129271&s=b64e3904fd63af047958b32962c721eb`,
      ] },
      { label: "Design", heading: "The extraordinary in your workplace", text: "The existing brand and website did not capture the essence of Sketch’s innovative solutions in workplace design and consultancy. We crafted a bespoke Craft CMS site that prioritised user experience, with intuitive navigation and a clean yet engaging layout. Visitors could explore case studies, comprehensive services, and understand the transformative impact of the consultancy’s designs on various workplaces.", images: [
        `${CDN}/images/workImages/Sketch/Sketch-new.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1707129974&s=3a94896e7e4951598cf497ddbcb21a6b`,
        `${CDN}/images/workImages/Sketch/Sketch-old.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1707129977&s=7f9658abd83593d2e061caf43d0924aa`,
        `${CDN}/images/workImages/Sketch/sketch-flyer.jpg?w=400&h=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1707129275&s=e2a34e65ba48e57a8412485176e6a03b`,
        `${CDN}/images/workImages/Sketch/sketch-van.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1707129284&s=83393e2b8a8fbae4e81eed91bb5f5344`,
      ] },
    ],
  },
  // Live /work/natterjack/ (fresh live HTML 2026-12-09). No case video —
  // the only Vimeo iframe on the page is the header showreel modal.
  "natterjack": {
    title: "Overhauling a people-first marketing agency",
    intro: "Adding personality into a brand to represent their values",
    visitLabel: "View Live Site",
    visitUrl: "https://natterjackmarketing.co.uk/",
    client: "Natterjack",
    industry: "Marketing",
    duration: "10 Weeks",
    team: [
      { name: "Ella", img: AV.ella, alt: "Ellaprofikle" },
      { name: "Joe", img: AV.joe, alt: "Joe Made By Shape" },
      { name: "Tom", img: AV.tom, alt: "Tom Made By Shape" },
      { name: "Nick", img: AV.nick, alt: "Nick Made By Shape" },
      { name: "Andy", img: AV.andy, alt: "Andy Made By Shape" },
      { name: "Kerry", img: AV.kerry, alt: "Kerry Made By Shape" },
    ],
    heroImage: `${CDN}/images/Projects/Natterjack/Natterjack-Poster.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1674047613&s=e5416d1794a3fba2d116691555eba319`,
    heroAlt: "Natterjack Poster",
    sections: [
      { label: "", heading: "", text: "Brand Identity, Strategy, Tone of Voice, Website Design and Build for a Bold Marketing Agency. We worked closely with the Natterjack team to overhaul their brand, developing a new brand positioning and identity system, including a logo, typography, bold colour palette, supporting brand assets, robust brand guidelines, and a new website.", images: [
        `https://made-byshape.files.svdcdn.com/production/uploads/images/Projects/Natterjack/natterjack.gif?dm=1674049109`,
        `${CDN}/images/Projects/Natterjack/natterjack-iphone-1.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1674049070&s=df67bee5692dc00e5cc5e71de1fffc96`,
        `${CDN}/images/Projects/Natterjack/natterjack-bag.jpg?w=400&h=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1674047608&s=8dc2d77ffc57f84f9b49bce82ab751da`,
      ], imageAlts: ["Natterjack", "Natterjack iphone 1", "Natterjack bag"] },
      { label: "What we did", heading: "Creating a brand evolution", text: "Evolving as a company, we aimed to match Natterjack's strategic ambition and personality-driven team, which gave us a strong starting point for a bold visual and verbal identity. Built on a robust wordmark, we wanted the typography to lead the brand, hinting at the playful side of Natterjack, paired with a strong colour palette working in harmony together.", images: [
        `${CDN}/images/Projects/Natterjack/Homepage-new.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1674052760&s=45f58fd74b21090dd4b5127ed86dd21a`,
        `${CDN}/images/Projects/Natterjack/natterjack-ipad-5.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1674052664&s=1f834d06b1fbbf5d6a9b87c9a307e669`,
        `${CDN}/images/Projects/Natterjack/natterjack-ipad-4.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1674052660&s=c1c215df30941c1349701cd755fba8e7`,
        `${CDN}/images/Projects/Natterjack/natterjack-ipad-3.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1674052659&s=3fec3841018f1577b94c4ba824f90a12`,
        `${CDN}/images/Projects/Natterjack/natterjack-ipad-2.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1674052657&s=8e8dca6d97fc0286291804b382ef650c`,
        `${CDN}/images/Projects/Natterjack/natterjack-ipad-1.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1674052655&s=f8c44f71df61039a5213983e0d556e98`,
      ], imageAlts: ["Homepage new", "Natterjack ipad 5", "Natterjack ipad 4", "Natterjack ipad 3", "Natterjack ipad 2", "Natterjack ipad 1"] },
      { label: "Bespoke design", heading: "With hand-drawn elements", text: "A key part of the visual identity includes hand-drawn elements including squiggles, wording, and underlines. We wanted to capture human nature and personality to add emphasis and expression to copy. Mimicking short notes and scribbling down on paper, this is where the best ideas come from after all - over a brew of course.", images: [
        `${CDN}/images/Projects/Natterjack/Natterjack-Poster.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1674047613&s=2b4669d1e1459a72cce121f0baf52889`,
        `${CDN}/images/Projects/Natterjack/natterjack-iphone-2.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1674049823&s=8aad818d4bd70b060a0bb12c961b3cb5`,
        `${CDN}/images/Projects/Natterjack/natterjack-iphone-4.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1674049825&s=aa56288e78afa830b37b84d6fce7229d`,
        `${CDN}/images/Projects/Natterjack/natterjack-iphone-3.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1674049824&s=8db22586d1f4cd9d6f2f4f0bcf14641d1e9`,
        `${CDN}/images/Projects/Natterjack/natterjack-business-cards.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1674047612&s=d6a99b156887b7e56d172e5ece2d45d8`,
      ], imageAlts: ["Natterjack Poster", "Natterjack iphone 2", "Natterjack iphone 4", "Natterjack iphone 3", "Natterjack business cards"] },
    ],
  },
};
