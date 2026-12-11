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
  // Named tag pills, exactly as the live /work/ page shows them.
  services: string[];
  // Mobile-only overflow pill, verbatim from the live page (e.g. "+ 1",
  // "+ -1" — the live site really does render "+ -1" for one-tag projects).
  overflow?: string;
  // Grey "New" badge shown in the tag row. Round 37 (check 36 items 8-9):
  // fresh live HTML 2026-12-09 shows NO "New" pill on ANY project card
  // (homepage, /work/, /work/archive/, and 4 MGS carousels) — the only
  // "New" on live is the footer-nav Work link. All badge entries were
  // therefore removed; the field stays so a future live change can re-add it.
  badge?: string;
  tagline: string;
  // Live alt text for the card image (filename-derived on the live site,
  // e.g. "This is digital LOW RES 1"). Defaults to the client name.
  media?: { type: "video" | "image"; src: string; poster?: string; alt?: string };
};

export const WORK_PROJECTS: WorkProject[] = [
  { slug: "gary-neville", client: "Gary Neville", year: "2023", services: ["Branding", "Website", "SEO"], overflow: "+ 1", tagline: "Refreshing Gary Neville's digital presence", media: { type: "video", src: "https://servd-made-byshape.b-cdn.net/production/uploads/videos/gary-neville-thumbnail_2024-06-03-125526_bljp.mp4", poster: "/card-gary-neville-poster.jpg" } },
  { slug: "rise-at-seven", client: "Rise At Seven", year: "2025", services: ["Branding", "Website", "SEO"], overflow: "+ 1", tagline: "Maturing a brand, without losing its bite", media: { type: "image", src: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/workImages/Rise-At-Seven/rise_at_seven_madebyshape.jpg?w=800&h=600&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1755685783&s=4c8816462ff5ce6f8076e8f7cc69ed19" , alt: "Rise at seven madebyshape"} },
  { slug: "enabl", client: "Enabl", year: "2024", services: ["Branding", "Website", "Content Writing"], overflow: "+ 1", tagline: "Reimagining the built environment", media: { type: "image", src: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/workImages/Enabl/Flyer.jpg?w=800&h=600&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1707131053&s=7861ca79805dedd16ef84369c4acd70a" , alt: "Flyer"} },
  { slug: "found", client: "Found", year: "2024", services: ["Branding", "Website"], tagline: "Live. Work. Experience.", media: { type: "video", src: "https://servd-made-byshape.b-cdn.net/production/uploads/videos/found-thumbnail.mp4", poster: "/card-found-poster.jpg" } },
  { slug: "a-game", client: "A-Game", year: "2025", services: ["Shopify", "Website"], tagline: "Bring your A-Game", media: { type: "video", src: "https://servd-made-byshape.b-cdn.net/production/uploads/videos/thumbnail.mp4", poster: "/card-a-game-poster.jpg" } },
  { slug: "forma", client: "Forma", year: "2024", services: ["Branding", "Website"], tagline: "Bringing architectural ideas to life", media: { type: "image", src: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/workImages/Forma/23011_TheOneAtelier_TOA_EyeLevel01_StreetCorner.jpg?w=800&h=600&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706702591&s=b85ca62e6a97d54f0e79306c08b547b5" , alt: "23011 The One Atelier TOA Eye Level01 Street Corner"} },
  { slug: "releve-clothing", client: "Relevé Clothing", year: "2020", services: ["Branding", "Website", "Shopify"], overflow: "+ 1", tagline: "A new vision for a fashion store in Toronto.", media: { type: "image", src: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Projects/Releve/releve-front.jpeg?w=800&h=600&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1625559861&s=98bd7634a1489d578c533ca7447edf40" , alt: "Releve front"} },
  { slug: "flashmasters", client: "Flashmasters", year: "2024", services: ["Website"], overflow: "+ -1", tagline: "A photography community built to inspire", media: { type: "image", src: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/workImages/Flashmasters/flashmasters-thumb.jpg?w=800&h=600&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1731341506&s=d17231b6bd57ccf64ddd2e7c24d41475" , alt: "Flashmasters thumb"} },
  { slug: "ymu", client: "YMU", year: "2024", services: ["Website"], overflow: "+ -1", tagline: "Redefining a leading global talent group", media: { type: "video", src: "https://servd-made-byshape.b-cdn.net/production/uploads/videos/ymu-thumbnail.mp4", poster: "/card-ymu-poster.jpg" } },
  { slug: "nth-degree", client: "Nth Degree", year: "2024", services: ["Shopify", "Website"], tagline: "Furniture designed to the greatest extent", media: { type: "image", src: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/workImages/Nth-Degree/Camera_6_Sun_loungers_Dining_set_Final_300dpi.jpg?w=800&h=600&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.2303&fp-y=0.6967&dm=1754560483&s=4a82e30e2ceb6bca6116379e9d72df5d" , alt: "Camera 6 Sun loungers Dining set Final 300dpi"} },
  { slug: "sketch-studios", client: "Sketch Studios", year: "2024", services: ["Website", "SEO", "Brand Repositioning"], overflow: "+ 1", tagline: "A workplace consultancy creating inspiring environments", media: { type: "image", src: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/sketch-website.jpg?w=800&h=600&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1707141871&s=8aada66e324d89bda82f3f617af21d0e" , alt: "Sketch website"} },
  { slug: "natterjack", client: "Natterjack", year: "2023", services: ["Branding", "Website"], tagline: "Overhauling a people-first marketing agency", media: { type: "image", src: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Projects/Natterjack/natterjack-thumbnail.jpg?w=800&h=600&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1674047547&s=2ffa724a83cf93b3802b436490142137" , alt: "Natterjack thumbnail"} },
  { slug: "sacha-lord", client: "Sacha Lord", year: "2024", services: ["Branding", "Website"], tagline: "Redefining Sacha Lord's visual narrative", media: { type: "image", src: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/workImages/Sacha-Lord/Phone-copy.jpg?w=800&h=600&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706708852&s=3cbb900b3659198b220b63d5bebf4811" , alt: "Phone copy"} },
  { slug: "mysa-skincare", client: "Mysa Skincare", year: "2020", services: ["Website", "Photography"], tagline: "Levelling up a natural skincare brand", media: { type: "image", src: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Projects/Mysa/Mysa-Hand-Wash.jpg?w=800&h=600&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1602837667&s=600dc476a6038c516b17eadc0f468bcb" , alt: "Mysa Hand Wash"} },
  { slug: "studio-25", client: "Studio 25", year: "2021", services: ["Branding", "Website", "Art Direction"], overflow: "+ 1", tagline: "Rebranding luxury dance facilities", media: { type: "image", src: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Projects/Studio-25/studio25-header.jpg?w=800&h=600&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1632321217&s=a435db94e8b2ab96e46cfeddc26193f9" , alt: "Studio25 header"} },
  { slug: "monday-clicks", client: "Monday Clicks", year: "2023", services: ["Branding", "Website"], tagline: "Crafting an SEO identity with impact", media: { type: "image", src: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Projects/Monday-Clicks/Thumbnail-Square-2.jpg?w=800&h=600&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1683035994&s=87c7136fa83e17615f921ba511fc96da" , alt: "Thumbnail Square 2"} },
  { slug: "stoneletters", client: "Stoneletters", year: "2022", services: ["Brand Repositioning", "Website", "SEO"], overflow: "+ 1", tagline: "Reimagining a letter carving studio", media: { type: "image", src: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Projects/Stoneletters/stoneletters-square-thumb-website.jpg?w=800&h=600&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1659618846&s=6afccfbf785e4eb50ec77cbf3542942a" , alt: "Stoneletters square thumb website"} },
  { slug: "this-is-digital", client: "This is Digital", year: "2022", services: ["Branding", "Website", "SEO"], overflow: "+ 1", tagline: "Complete brand overhaul for a digital performance agency", media: { type: "image", alt: "This is digital LOW RES 1", src: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Projects/This-is-Digital/This-is-digital-LOW-RES-1.jpg?w=800&h=600&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1641807231&s=565f2e4741347c6f4ff22645d03d562f" } },
  { slug: "millennium-care", client: "Millennium Care", year: "2023", services: ["Branding", "Website", "Art Direction"], overflow: "+ 1", tagline: "Re-imagining the visual face of later life care", media: { type: "image", src: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Projects/Millennium-Care/pexels-andrea-piacquadio-3768131.jpeg?w=800&h=600&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1673968782&s=6379992672118c1e5536cf7155ebfb8f" , alt: "Pexels andrea piacquadio 3768131"} },
  { slug: "area", client: "Area", year: "2023", services: ["Website", "SEO"], tagline: "Showcasing a common passion for the workplace", media: { type: "image", src: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Projects/Area/Area-Thumbnail1.jpg?w=800&h=600&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1675762779&s=9a8bc0885901e9cc637283e390cc6dc5" , alt: "Area Thumbnail1"} },
  { slug: "sferacare", client: "SferaCare", year: "2024", services: ["Branding", "Website", "Content Writing"], overflow: "+ 1", tagline: "Embrace the next chapter of life with SferaCare", media: { type: "image", src: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/workImages/Sfera-Care/Embroidered-logo.jpg?w=800&h=600&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706717148&s=0d64ce5d2c9a60aa708bdeacaf2adcb7" , alt: "Embroidered logo"} },
  { slug: "three-little-words", client: "Three Little Words", year: "2021", services: ["Website"], overflow: "+ -1", tagline: "Creative website build for cocktail bar", media: { type: "image", src: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Projects/Three-Little-Words/Three-little-words-lifestyle-4.jpeg?w=800&h=600&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1627477367&s=3ac19eb4f101c794cab9776e59954bd3" , alt: "Three little words lifestyle 4"} },
  { slug: "k.os-visuals", client: "K.OS Visuals", year: "2024", services: ["Branding"], overflow: "+ -1", tagline: "Driving results through video content", media: { type: "image", alt: "Kos thumb", src: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/workImages/KOS/kos-thumb.webp?w=800&h=600&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1733927344&s=80c2820fd6952598cbf7ae3e5fa84d5d" } },
  { slug: "michild", client: "MiChild", year: "2020", services: ["Branding", "Website", "SEO"], overflow: "+ 1", tagline: "Creating an inspiring learning environment", media: { type: "image", src: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Projects/MiChild/MiChild-3662648.jpg?w=800&h=600&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1606817406&s=60f05494b7d26f796feb71cb2b5395da" , alt: "Mi Child 3662648"} },
  { slug: "inside-out-contracts", client: "Inside Out Contracts", year: "2020", services: ["Website", "SEO", "Support"], overflow: "+ 1", tagline: "A digital arm for a London based business", media: { type: "image", src: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Projects/Inside-Out-Contracts/inside-out-contracts-madebyshape-thumb-2.jpg?w=800&h=600&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751657&s=cbd6e459df989be5faa990b1756185cc" , alt: "Inside out contracts madebyshape thumb 2"} },
  { slug: "prestige-drinks", client: "Prestige Drinks", year: "2024", services: ["Website", "eCommerce"], tagline: "Crafting a personalised eCommerce experience", media: { type: "image", src: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/workImages/Prestige-Drinks/Prestige-Header.jpg?w=800&h=600&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1712823824&s=9166f2ac8b8acfcfe20cfa617d020547" , alt: "Prestige Header"} },
  { slug: "ssp-health", client: "SSP Health", year: "2024", services: ["Website", "Branding", "Content Writing"], overflow: "+ 1", tagline: "Changing the face of GPs in the North West", media: { type: "image", src: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/workImages/SSP-Health/7-copy_2024-02-08-134801_fgvk.jpg?w=800&h=600&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1707400081&s=5b7cf195b9c0393f67c808a2b02a5635" , alt: "7 copy"} },
  { slug: "hartington-hills", client: "Hartington Hills", year: "2024", services: ["Branding", "Website"], tagline: "Elevating your outdoor adventure", media: { type: "image", src: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/workImages/Hartington-Hills/Mug.jpg?w=800&h=600&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1730978681&s=82bef4b4cde040b7923e06e3c9162f19" , alt: "Mug"} },
  { slug: "genesis-creative", client: "Genesis Creative", year: "2024", services: ["Branding", "Website"], tagline: "A design agency crafting bold brands", media: { type: "image", alt: "Bizcard", src: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/workImages/Genesis-Creative/bizcard.jpg?w=800&h=600&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1730973970&s=7bbc31569e615fbda1950f127fa02303" } },
  { slug: "odolls-collection", client: "ODolls Collection", year: "2021", services: ["Shopify"], overflow: "+ -1", tagline: "Shopify website for a fashion brand with global influences", media: { type: "image", src: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Projects/ODolls-Collection/odolls-madebyshaoe.jpeg?w=800&h=600&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5062&fp-y=0.2593&dm=1619102694&s=009a0f8b246fe7ef651aacf9a41850d5" , alt: "Odolls madebyshaoe"} },
  { slug: "idyll-home", client: "Idyll Home", year: "2021", services: ["Branding", "Shopify", "Website"], overflow: "+ 1", tagline: "A quick turnaround Shopify store", media: { type: "image", src: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Projects/Idyll-Home/LIFESTYLE_MODULE-MOUSSE.jpeg?w=800&h=600&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1619171556&s=30fe48c921fb034a9dfe88ab02b6c18a" , alt: "LIFESTYLE MODULE MOUSSE"} },
  { slug: "boys-by-girls", client: "Boys By Girls", year: "2020", services: ["Website"], overflow: "+ -1", tagline: "Stunning imagery, honest stories, dressed in this season’s look", media: { type: "image", src: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Projects/Boys-By-Girls/boys-by-girls-madebyshape-header-1.jpg?w=800&h=600&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751646&s=de78e07fe3e2c7e2bbc23f644eadb697" , alt: "Boys by girls madebyshape header 1"} },
  { slug: "iet", client: "iET", year: "2021", services: ["Website", "SEO", "Illustration"], overflow: "+ 1", tagline: "Unique creative for a recruitment agency in Zurich", media: { type: "image", src: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Projects/iET/Billboard.jpg?w=800&h=600&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1621853760&s=600c8d85cd8d9c2964f71e3188998aa4" , alt: "Billboard"} },
  { slug: "painters-world", client: "Painters World", year: "2020", services: ["Branding", "Website", "SEO"], overflow: "+ 1", tagline: "Craft Commerce store for a family-run business", media: { type: "image", src: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Projects/Painters-World/painters-world-lifestyle2.jpg?w=800&h=600&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1606754336&s=529b3af3c29fb750bc5fc53d81dcc32b" , alt: "Painters world lifestyle2"} },
  { slug: "njorun-active", client: "Njorun Active", year: "2020", services: ["Branding", "Website"], tagline: "eCommerce for Womenswear fitness brand", media: { type: "image", src: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Projects/Njorun-Active/Njorun-Active-MadeByShape-thumb.jpg?w=800&h=600&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751597&s=29b28a6529e05b31091e60ee79101db1" , alt: "Njorun Active Made By Shape thumb"} },
  { slug: "charlie-horner", client: "Charlie Horner", year: "2020", services: ["Website"], overflow: "+ -1", tagline: "A Craft CMS website for a forward thinking interior designer", media: { type: "video", src: "https://servd-made-byshape.b-cdn.net/production/uploads/videos/charlie-horner-thumbnail.mp4" } },
  { slug: "rosebud-preserves", client: "Rosebud Preserves", year: "2020", services: ["Website", "Support"], tagline: "A new approach for a 30 year old Yorkshire business", media: { type: "image", src: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Projects/Rosebud-Preserves/rosebud-preserves-madebyshape-thumb.jpg?w=800&h=600&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751636&s=95d5ba3a6584e2000eb276eac09b5173" , alt: "Rosebud preserves madebyshape thumb"} },
  { slug: "the-national-wedding-show", client: "The National Wedding Show", year: "2024", services: ["Branding"], overflow: "+ -1", tagline: "Redefining the ultimate wedding planning destination", media: { type: "image", src: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/workImages/National-Wedding-Show/Billboard.jpg?w=800&h=600&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1731325177&s=6df3c72ddce9efbf2a5999e3e2049d85" , alt: "Billboard"} },
  { slug: "pale-fox", client: "Pale Fox", year: "2020", services: ["Shopify", "Website"], tagline: "Shopify store for prosecco brand", media: { type: "image", src: "https://made-byshape.files.svdcdn.com/production/uploads/images/Projects/Pale-Fox/pale-fox_square.gif?dm=1652258851" , alt: "Pale fox square"} },
  { slug: "missie-swimwear", client: "Missie Swimwear", year: "2020", services: ["Branding", "Website", "Art Direction"], overflow: "+ 1", tagline: "A new luxury swimwear brand that started with nothing", media: { type: "image", src: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Projects/Missie/missie-thumb.jpg?w=800&h=600&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751623&s=6bd2cf6dc7719a37e0457a88bd091bbb" , alt: "Missie thumb"} },
  { slug: "kent", client: "Kent", year: "2021", services: ["Website", "Support"], tagline: "New website for a global energy brand", media: { type: "image", src: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Projects/Kent/Kent-Home-Purpose.jpeg?w=800&h=600&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1630489428&s=00d661a5932f177d3009a25bddc29396" , alt: "Kent Home Purpose"} },
  { slug: "loop-interiors", client: "Loop Interiors", year: "2024", services: ["Branding", "Website", "Content Writing"], overflow: "+ 1", tagline: "Delivering dynamic workspaces", media: { type: "image", alt: "Loop logo", src: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/workImages/Loop/Loop-logo.jpg?w=800&h=600&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1731055974&s=ac3549159a541f0e388284a07522bdcd" } },
  { slug: "the-invisible-orthodontist", client: "The Invisible Orthodontist", year: "2021", services: ["Branding"], overflow: "+ -1", tagline: "Orthodontics doesn't have to be boring", media: { type: "image", src: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Projects/The-Invisible-Orthodontist/image-lifestyle.jpg?w=800&h=600&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1611760542&s=0c5cda923fca3e44659a9618f8bf3ea6" , alt: "Image lifestyle"} },
  { slug: "skew-studio", client: "Skew Studio", year: "2022", services: ["Branding", "Website", "Support"], overflow: "+ 1", tagline: "Disrupting the brand licensing space", media: { type: "image", src: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Projects/Skew/Skew-Studio.jpg?w=800&h=600&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1652354141&s=98a80f5f2a9cadd211fea00d0072f23a" , alt: "Skew Studio"} },
  { slug: "time", client: "Time", year: "2023", services: ["Branding", "Website", "SEO"], overflow: "+ 1", tagline: "A fitness and nutrition start-up driven by science", media: { type: "image", src: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Projects/Time/Time-Thumbnail.jpg?w=800&h=600&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1674121789&s=4969ca934411eb0ef7f0f7468fcaeb36" , alt: "Time Thumbnail"} },
  { slug: "go2", client: "Go2", year: "2024", services: ["Website", "SEO", "Brand Repositioning"], overflow: "+ 1", tagline: "Connecting teams across the world", media: { type: "image", src: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/workImages/Go2/go2-thumbnail.jpg?w=800&h=600&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1707299057&s=06e843b8251c1a98f380a1d946f6f807" , alt: "Go2 thumbnail"} },
  { slug: "nufox", client: "Nufox", year: "2022", services: [], tagline: "Website for a custom rubber extrusions manufacturer", media: { type: "image", src: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Projects/NUfox/Thumbnail-Square.png?w=800&h=600&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1652793551&s=90b6546b6e3e24cf063a10746799e570" , alt: "Thumbnail Square"} },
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

// Archive-only projects (the live /work/ "Archive" filter, 19 projects).
// Same shape as WORK_PROJECTS; shown as cards when the Archive filter is
// active and included in category filters that list them.
export const ARCHIVE_PROJECTS: WorkProject[] = [
  { slug: "enibas", client: "Enibas", year: "2024", services: ["Website", "SEO", "Illustration"], overflow: "+ 1", tagline: "Contemporary jewellery handmade in Ireland", media: { type: "image", src: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/workImages/Enibas/enibas-website.jpg?w=800&h=600&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1707144175&s=cb0880aaf3acf2a202d3167c6ed3a9b2" , alt: "Enibas website" } },
  { slug: "riley-studio", client: "Riley Studio", year: "2020", services: ["Shopify", "Website"], tagline: "A sustainable fashion brand in London, UK", media: { type: "image", src: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Projects/Riley-Studio/riley-madebyshape-portrait-thumb.jpg?w=800&h=600&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751633&s=5ba4087c6f2c19d097afd59d8129c9e4" , alt: "Riley madebyshape portrait thumb" } },
  { slug: "heard", client: "Heard", year: "2024", services: ["Website", "Brand Repositioning", "Illustration"], overflow: "+ 1", tagline: "The home of healthy hearing", media: { type: "image", src: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/workImages/Heard/Billboard-min.jpg?w=800&h=600&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706881881&s=37df1febfebe28f902bfbba8d19e6158" , alt: "Billboard min" } },
  { slug: "olgam-life", client: "Olgam Life", year: "2023", services: ["Branding", "Website", "SEO"], overflow: "+ 1", tagline: "Disrupting the plasma donation space", media: { type: "video", src: "https://servd-made-byshape.b-cdn.net/production/uploads/videos/olgam-thumbnail.mp4" } },
  { slug: "alliance-city-living", client: "Alliance City Living", year: "2020", services: [], tagline: "A functional website for property business", media: { type: "image", src: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Projects/Alliance-City-Living/city-living-s.jpg?w=800&h=600&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751580&s=2e0deedd40589ceba4c37fe3f7bc5434" , alt: "City living s" } },
  { slug: "alliance-investments", client: "Alliance Investments", year: "2020", services: ["SEO", "Website"], tagline: "Implementing an SEO and website strategy for a property developer", media: { type: "image", src: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Projects/Alliance-Investments/alliance-investments-madebyshape-thumb.jpg?w=800&h=600&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751572&s=d14b7c86c13bc6dc37a860843832ef06" , alt: "Alliance investments madebyshape thumb" } },
  { slug: "manchester-confidential", client: "Manchester Confidential", year: "2020", services: ["Website", "SEO"], tagline: "A data driven website for Manchester's finest food guide", media: { type: "image", src: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Projects/ManCon/man-con-thumb-1.jpg?w=800&h=600&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751643&s=aa80a9ab79e8ece68be068ea42acad8d" , alt: "Man con thumb 1" } },
  { slug: "the-blonde-hedghehog", client: "The Blonde Hedghehog", year: "2020", services: ["Website"], overflow: "+ -1", tagline: "A boutique hotel with a punch", media: { type: "image", src: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Projects/Blonde-Hedgheog/blonde-hedgehog-thumb-4.jpg?w=800&h=600&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751646&s=27690de1fa46ae8745d1d1c402039189" , alt: "Blonde hedgehog thumb 4" } },
  { slug: "the-plough-at-lupton", client: "The Plough at Lupton", year: "2020", services: ["Website", "Content Creation"], tagline: "A proper website for a proper pub", media: { type: "image", src: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Projects/Plough-Inn-Lupton/plough-inn-lupton-madebyshape-header-1.jpg?w=800&h=600&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751625&s=05fa75ee6aa6c731fcc2f49d990cea43" , alt: "Plough inn lupton madebyshape header 1" } },
  { slug: "linkbuilder", client: "Linkbuilder", year: "2023", services: ["Website", "Illustration", "Pitch Decks"], overflow: "+ 1", tagline: "3D character design, Website and Brand Direction for Link Building Services Agency", media: { type: "image", src: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Projects/Linkbuilder/Thumbnail-Square.jpg?w=800&h=600&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1655883253&s=cfb8cb8f9e8a45df3f912aec99e85a72" , alt: "Thumbnail Square" } },
  { slug: "social-shepherd", client: "Social Shepherd", year: "2021", services: ["Website", "Branding", "SEO"], overflow: "+ 1", tagline: "Full Rebrand & Website for a results-driven Marketing Agency", media: { type: "image", src: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/workImages/Social-Shepherd/DSC01726-2.webp?w=800&h=600&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1707903886&s=bceca6b9a9bff3bf010ab17b1a1aa243" , alt: "DSC01726 2" } },
  { slug: "unpolished", client: "Unpolished", year: "2023", services: ["Shopify", "Website"], tagline: "A Shopify site with a modern rural aesthetic", media: { type: "image", src: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Projects/Unpolished/Thumbnail-Square.jpg?w=800&h=600&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1675160153&s=036bfd5a4a203ba053387039aa8551c8" , alt: "Thumbnail Square" } },
  { slug: "gee-hair", client: "Gee Hair", year: "2020", services: ["Website", "Craft Commerce"], tagline: "Craft Commerce site for a forward-thinking hair extension brand", media: { type: "image", src: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Projects/Gee-Hair/The-best-hair-extensions-uK-copy.jpg?w=800&h=600&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751644&s=12a425ac6a3096ae32070e7061f85fce" , alt: "The best hair extensions u K copy" } },
  { slug: "decor8-northern", client: "Decor8 Northern", year: "2020", services: ["Website", "Craft Commerce"], tagline: "The leading decorators’ merchants in the North West", media: { type: "image", src: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Projects/Decor8/decor8-header-1.jpg?w=800&h=600&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751640&s=c5bdb426a0ae51ca06a59e2c8083a0f6" , alt: "Decor8 header 1" } },
  { slug: "tw-services", client: "TW Services", year: "2020", services: ["SEO", "Website"], tagline: "New website and long term SEO strategy", media: { type: "image", src: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Projects/TW-Services/thanet-waste-41.jpg?w=800&h=600&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751631&s=614957cc9578d09b0d260026366cd805" , alt: "Thanet waste 41" } },
  { slug: "anna-eshwood", client: "Anna Eshwood", year: "2020", services: ["Website"], overflow: "+ -1", tagline: "A leading online hair academy", media: { type: "image", src: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Projects/Anna-Eshwood/anna-eshwood-thumb-1.jpg?w=800&h=600&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751570&s=8403146ceccb1eea8aeff7ab5d7528fb" , alt: "Anna eshwood thumb 1" } },
  { slug: "moude", client: "Moude", year: "2020", services: ["Branding", "Website"], tagline: "Streamlined brand for luxury new business", media: { type: "image", src: "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Work/Billboard.jpg?w=800&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706015870&s=264fa59bd8a33ebf38f24f6c08611909" , alt: "Moude new project black 2" } },
  { slug: "coandco", client: "co&co", year: "2020", services: ["Branding", "Website", "SEO"], overflow: "+ 1", tagline: "Digital overhaul for a straight-talking marketing agency", media: { type: "image", src: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/workImages/DSC00773.jpeg?w=800&h=600&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1728463017&s=9b396a056e89d6e63aa7861430ccdc5c" , alt: "DSC00773" } },
  { slug: "henry-jacques", client: "Henry Jacques", year: "2020", services: ["Website", "Craft Commerce"], tagline: "A creative website for a luxury perfume brand in Paris", media: { type: "image", src: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Projects/Henry-Jacques/henry-jacques-thumb.jpg?w=800&h=600&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751659&s=57d8597ca32c7098c311cec081e68477" , alt: "Henry jacques thumb" } },
  { slug: "shape-christmas", client: "Shape Christmas", year: "2020", services: ["Website", "SEO"], tagline: "An Interactive Digital Advent Calendar", media: { type: "image", src: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Projects/Shape-Christmas/shape-christmas-madebyshape-thumb.jpg?w=800&h=600&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751625&s=831511ea7021f68d73532fedc28838da" , alt: "Shape christmas madebyshape thumb" } },
];

// Live DOM order of every /work/<filter>/ page, fetched 2026-12-08.
// "TESTIMONIAL" marks the Fight Label (Sophie Whittam) testimonial
// interstitial; "TESTIMONIAL_APPLE" is Daniel Morrison / Apple,
// "TESTIMONIAL_RILEY" is Olivia Dowie / Riley Studio,
// "TESTIMONIAL_MICHILD" is Adam Sage / MiChild Nurseries and
// "TESTIMONIAL_STACY" is Stacy / Miller Metcalfe ("Shape understands the
// client's concept & turns ideas into a reality") — the live site shows a
// testimonial 2nd in the grid on ALL 12 filter pages. "STILL_HERE" is the
// "You're still here?!" interstitial, after the 10th grid cell (index 10)
// on b2c, property, ecommerce, b2b, agency and archive — i.e. on every
// grid with more than 10 cells. The seven short grids (fashion 9,
// fitness-sport 4, education 5, health 6, corporate 7, food-drink 7,
// shopify 7) have no 11th cell, so they have no tile. R50 Worker C:
// archive was the one long grid r44 missed — fresh live /work/archive/
// HTML 2026-12-10 proves the tile sits 11th there too (after Moude,
// before TW Services); the r44 audit listed only the five sector grids
// and archive's FILTER_ORDER entry never got the marker.
// R43 fold audit (fresh live HTML 2026-12-10, 2 loads each, all stable):
// fashion=RILEY, fitness-sport=MICHILD, education=APPLE, food-drink=MICHILD,
// b2c=TESTIMONIAL, property=MICHILD, ecommerce=RILEY, b2b=APPLE — and
// health, corporate, agency, shopify have NO testimonial tile at all.
// R44 CORRECTION: the R43 "NONE" entries were WRONG. Check 43 (live
// browser) found Stacy 2nd on all four, and fresh live HTML 2026-12-10
// (2 loads each, byte-identical) confirms it — the tile IS in the served
// HTML, so this was never a JS-injection question. The R43 audit only
// grepped for the four KNOWN testimonial names (Adam Sage / Olivia Dowie /
// Daniel Morrison / Sophie Whittam) and treated their absence as "no tile"
// — a closed search set that could never see a fifth testimonial. It also
// enumerated js-grid-item wrappers by project link, but the tile shares
// its wrapper with the FOLLOWING project card and has no link, so
// wrapper-level enumeration misses it too. METHOD (do not repeat the R43
// mistake): enumerate each wrapper's CHILDREN in DOM order — project link
// vs testimonial h2 vs still-here block — never grep for known names
// only. The 2026-12-08 sourcing had 11 of 12 wrong; do not restore it.
// R49 Worker B (item 2, 2026-12-10): sector testimonial assignments updated
// to FRESH live HTML (2026-12-10, 3 fetches per sector + check 48's live
// browser reads — all consistent within the session). Live's sector
// testimonial ROTATES on a slow cycle (hours-days), stable within a
// session: r15 live fashion = Sophie, r21/r23/r44 = Olivia, r47/r48/r49
// = Sophie again; the r44-era assignments below were live's then, but
// live has since rotated on 8 sectors. The replica is a static export —
// it cannot rotate — so it is re-pointed at live's CURRENT assignment
// (quotes are per-identity and unchanged; only the mapping moves):
// fashion Sophie(photo) / fitness-sport Daniel / education Adam / health
// Stacy / property Stacy / corporate Daniel / food-drink Adam / agency
// Stacy / ecommerce Stacy / b2b Daniel / b2c Olivia / shopify Daniel /
// archive Olivia. Refs impact: only the photo tile moves the count —
// fashion Olivia(no photo) -> Sophie(photo) = +1 (121 -> 122 = live),
// b2c Sophie(photo) -> Olivia(no photo) = -1 (143 -> 142 = live),
// archive likewise -1. The other five re-pointed sectors swap one
// no-photo tile for another (refs unchanged, name/quote corrected).
// NOTE: live rotates slowly, so a future check may catch live flipped
// again — if so, re-point at the fresh assignment; do NOT invent rotation.
export const FILTER_ORDER: Record<string, string[]> = {
  fashion: ["a-game", "TESTIMONIAL", "releve-clothing", "enibas", "odolls-collection", "njorun-active", "boys-by-girls", "riley-studio", "missie-swimwear"],
  "fitness-sport": ["time", "TESTIMONIAL_APPLE", "studio-25", "a-game"],
  education: ["flashmasters", "TESTIMONIAL_MICHILD", "heard", "michild", "sacha-lord"],
  health: ["heard", "TESTIMONIAL_STACY", "sferacare", "ssp-health", "millennium-care", "olgam-life"],
  property: ["sketch-studios", "TESTIMONIAL_STACY", "enabl", "forma", "found", "alliance-city-living", "charlie-horner", "area", "alliance-investments", "loop-interiors", "STILL_HERE", "inside-out-contracts"],
  corporate: ["sacha-lord", "TESTIMONIAL_APPLE", "forma", "nufox", "kent", "iet", "manchester-confidential"],
  "food-drink": ["three-little-words", "TESTIMONIAL_MICHILD", "the-blonde-hedghehog", "prestige-drinks", "pale-fox", "the-plough-at-lupton", "rosebud-preserves"],
  agency: ["rise-at-seven", "TESTIMONIAL_STACY", "forma", "monday-clicks", "genesis-creative", "k.os-visuals", "natterjack", "linkbuilder", "skew-studio", "this-is-digital", "STILL_HERE", "social-shepherd"],
  ecommerce: ["nth-degree", "TESTIMONIAL_STACY", "enibas", "a-game", "unpolished", "odolls-collection", "pale-fox", "idyll-home", "prestige-drinks", "painters-world", "STILL_HERE", "riley-studio", "gee-hair", "decor8-northern", "tw-services", "njorun-active", "anna-eshwood", "rosebud-preserves", "missie-swimwear", "moude"],
  b2b: ["sketch-studios", "TESTIMONIAL_APPLE", "forma", "ymu", "go2", "enabl", "this-is-digital", "gary-neville", "area", "skew-studio", "STILL_HERE", "the-invisible-orthodontist", "linkbuilder", "decor8-northern", "nufox", "painters-world", "anna-eshwood", "monday-clicks", "natterjack", "kent", "social-shepherd", "alliance-investments", "charlie-horner", "inside-out-contracts", "coandco"],
  b2c: ["unpolished", "TESTIMONIAL_RILEY", "stoneletters", "idyll-home", "hartington-hills", "the-national-wedding-show", "the-invisible-orthodontist", "painters-world", "mysa-skincare", "gee-hair", "STILL_HERE", "anna-eshwood", "henry-jacques", "decor8-northern", "tw-services", "moude"],
  shopify: ["odolls-collection", "TESTIMONIAL_APPLE", "idyll-home", "a-game", "pale-fox", "nth-degree", "unpolished"],
  archive: ["riley-studio", "TESTIMONIAL_RILEY", "enibas", "linkbuilder", "coandco", "decor8-northern", "alliance-investments", "anna-eshwood", "shape-christmas", "moude", "STILL_HERE", "tw-services", "henry-jacques", "the-plough-at-lupton", "gee-hair", "social-shepherd", "manchester-confidential", "unpolished", "the-blonde-hedghehog", "olgam-life", "heard"],
};

// Filter label -> URL slug used by the live /work/<filter>/ routes.
export const FILTER_SLUGS: Record<string, string> = {
  Fashion: "fashion",
  "Fitness & Sport": "fitness-sport",
  Education: "education",
  Health: "health",
  Property: "property",
  Corporate: "corporate",
  "Food & Drink": "food-drink",
  Agency: "agency",
  eCommerce: "ecommerce",
  B2B: "b2b",
  B2C: "b2c",
  Shopify: "shopify",
  Archive: "archive",
};

// "Sexy stuff we're working on right now" — the 7 images from the live
// /work/ page, in live order.
export const ARCHIVE_IMAGES: string[] = [
  "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Work/Billboard.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706015870&s=cbbcb63067f4acad00a5f090cf5dab54",
  "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Work/Homepage-1.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706016023&s=8fd3f67005f6a090df6e169c855e0eb6",
  "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Billboard-min.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706016463&s=2e20f3f523bdbc5ae31ff844699fb36d",
  "https://made-byshape.transforms.svdcdn.com/production/uploads/images/10_4-copy.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706018272&s=56d440a193d1f5960e01ca700ca7d700",
  "https://made-byshape.transforms.svdcdn.com/production/uploads/images/BusinessCards-min.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706016629&s=a00669578f7de6ec126ad977125ac12c",
  "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Homepage-2.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706018362&s=a6538e3f9749748bad20c5d5f036f4d4",
  "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Homepage.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706018141&s=fbfe4703b1bc00334342c2637f100193",
];


// Exact category membership from the live /work/<category>/ pages
// (main projects + archive-only projects, in live order). Counts match the
// live filter pills exactly.
export const CATEGORY_MEMBERSHIP: Record<string, string[]> = {
  "Fashion": ["a-game", "releve-clothing", "odolls-collection", "njorun-active", "boys-by-girls", "missie-swimwear", "enibas", "riley-studio"],
  "Fitness & Sport": ["time", "studio-25", "a-game"],
  "Education": ["flashmasters", "michild", "sacha-lord", "heard"],
  "Health": ["sferacare", "ssp-health", "millennium-care", "heard", "olgam-life"],
  "Property": ["sketch-studios", "enabl", "forma", "found", "charlie-horner", "area", "loop-interiors", "inside-out-contracts", "alliance-city-living", "alliance-investments"],
  "Corporate": ["sacha-lord", "forma", "nufox", "kent", "iet", "manchester-confidential"],
  "Food & Drink": ["three-little-words", "prestige-drinks", "pale-fox", "rosebud-preserves", "the-blonde-hedghehog", "the-plough-at-lupton"],
  "Agency": ["rise-at-seven", "forma", "monday-clicks", "genesis-creative", "k.os-visuals", "natterjack", "skew-studio", "this-is-digital", "linkbuilder", "social-shepherd"],
  "eCommerce": ["nth-degree", "a-game", "odolls-collection", "pale-fox", "idyll-home", "prestige-drinks", "painters-world", "njorun-active", "rosebud-preserves", "missie-swimwear", "enibas", "unpolished", "riley-studio", "gee-hair", "decor8-northern", "tw-services", "anna-eshwood", "moude"],
  "B2B": ["sketch-studios", "forma", "ymu", "go2", "enabl", "this-is-digital", "gary-neville", "area", "skew-studio", "the-invisible-orthodontist", "nufox", "painters-world", "monday-clicks", "natterjack", "kent", "charlie-horner", "inside-out-contracts", "linkbuilder", "decor8-northern", "anna-eshwood", "social-shepherd", "alliance-investments", "coandco"],
  "B2C": ["stoneletters", "idyll-home", "hartington-hills", "the-national-wedding-show", "the-invisible-orthodontist", "painters-world", "mysa-skincare", "unpolished", "gee-hair", "anna-eshwood", "henry-jacques", "decor8-northern", "tw-services", "moude"],
  "Shopify": ["odolls-collection", "idyll-home", "a-game", "pale-fox", "nth-degree", "unpolished"],
};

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
export const STONELETTERS_IMAGE = `${CDN}/images/Stoneletters-testimonial-large-image.jpg?w=1600&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1754560187&s=20b222f35571b106dc0d992a7dafa1bf`;
export const HANNAH_PHOTO = `${CDN}/images/Hannah-Wessel-Profile-image.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706092693&s=faf1949d42c584e5ae150f7d5f9986ef`;
export const GOOGLE_BADGE_WHITE = `${CDN}/images/Google-Review-Badge-White.png?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1730706461&s=e43683f309f37723bac836d7b338a1e3`;
export const MAILING_LIST_IMAGE = `${CDN}/images/mailing-list_2024-01-12-133559_zxft.png?w=1243&h=1238&q=100&auto=format&fit=crop&dm=1705066559&s=df04b4200d7e396951838bff005d9ba6`;

// Blog posts shown on the homepage, in live order, with real images and
// author avatars from the saved homepage HTML / live homepage.
export type BlogPost = { slug: string; title: string; readTime: string; excerpt: string; image: string; author: string; authorImg: string };
export const HOME_BLOG_POSTS: BlogPost[] = [
  { slug: "why-did-rise-at-seven-choose-madebyshape", title: "Why did Rise at Seven choose MadeByShape?", readTime: "2 min read", excerpt: "It always has a feel good factor when another agency instructs us to totally rebrand their business, create a new digital environment and ...", image: `${CDN}/images/Rise-x-Shape/risexshape-team.jpg?w=800&h=450&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1752042228&s=c11fd54554ab5b510f7d1512e6b88446`, author: "Andy", authorImg: ANDY_SQUARE },
  { slug: "our-culture-our-value-our-studio", title: "Our Culture, Our Value & Our Studio", readTime: "6 min read", excerpt: "In our own words, how important culture, values and studio environment is to us as a web design agency at MadeByShape", image: `${CDN}/images/MadeByShape-Studio/Shape-2018-LR-94.jpg?w=800&h=450&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604392524&s=4e92a49ab4b59c23bde2a3af3b4da237`, author: "Natasia", authorImg: NATASIA_SQUARE },
  { slug: "why-havent-we-upscaled-our-web-design-business", title: "Why haven’t we upscaled our web design agency?", readTime: "10 min read", excerpt: "Co-Founder of MadeByShape, Andy Golpys, explains why we haven't turned our digital agency of 10 staff into 30.", image: `${CDN}/images/MadeByShape-Studio/shape-office.jpg?w=800&h=450&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604318950&s=20e4ba34ff9ff066f86bda5e20d8538c`, author: "Andy", authorImg: ANDY_SQUARE },
  { slug: "why-our-studio-just-outside-of-manchester-works-for-us", title: "Why our studio outside of Manchester works for us", readTime: "4 min read", excerpt: "Hi, I'm Andy Golpys, Co-Founder here at MadeByShape.&nbsp;I started my web career 18 years ago as a freelancer, whilst at University. I pr...", image: `${CDN}/images/MadeByShape-Studio/Shape-2018-LR-15.jpg?w=800&h=450&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604484939&s=11dd8d8690ea9596b426127f54806bcb`, author: "Andy", authorImg: ANDY_SQUARE },
  { slug: "types-of-clients-we-want-to-work-with", title: "Types of clients we want to work with", readTime: "6 min read", excerpt: "Here at MadeByShape in Manchester, we want to creates website for nice people. Here's a list of the types of clients we want to work with.", image: `${CDN}/images/Natasia/DSC08632-low.jpg?w=800&h=450&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1625136300&s=6757f2e5dd5e8b4fc3f98c8f03f72dbc`, author: "Andy", authorImg: ANDY_SQUARE },
  { slug: "why-i-chose-to-work-for-a-small-design-agency", title: "Why I chose to work for a small design agency", readTime: "4 min read", excerpt: "The size of the business you work for should be well-considered when looking for a job in design.\u00a0Here's why I chose to work for a small design agency...", image: `${CDN}/images/Shape-Cards-011.jpg?w=800&h=450&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604417189&s=be141550ee3ac65b0d581aac5c2128e2`, author: "Ella", authorImg: ELLA_PHOTO },
];

// Avatar alt text on the live site is "{FirstName} Made By Shape" (e.g.
// "Andy Made By Shape", "Kerry Made By Shape") — first name only, even
// when the data holds a full name ("Kerry Hounslea"). Normalize so a name
// already ending in "Made By Shape" is not doubled.
export function blogAuthorAlt(author: string): string {
  if (!author) return "";
  if (author.endsWith("Made By Shape")) return author;
  return `${author.split(" ")[0]} Made By Shape`;
}

// Exact live excerpts for posts whose related-card excerpt is NOT their
// first body paragraph (the live card text, verified against the live
// related carousel). These posts are NOT homepage carousel entries, so
// they do not belong in HOME_BLOG_POSTS (which the homepage maps whole);
// relatedExcerpt() in [slug]/page.tsx consults this map first.
export const RELATED_EXCERPTS: Record<string, string> = {
  "shape-wrapped-2026-a-year-at-madebyshape":
    "Shape Wrapped 2026, our Spotify-inspired interactive website celebrating a year of web design, branding, digital projects and life at MadeByShape",
  "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing":
    "Here's how to build a creative career in the UK, from design to digital marketing. Explore transferable skills, career opportunities and job vacancies.",
  // Round 37: verbatim live related-card excerpts for the cards in the five
  // genuine 5-card related lists (workation, rise, upscaled, work-experience,
  // craft-commerce). Live's card excerpt is the article's opening text
  // truncated by Craft (not the meta description), so the first-paragraph
  // fallback in [slug]/page.tsx renders the wrong words for these five.
  // Stored exactly as live's card shows them, including Craft's truncation
  // markers (" ..." / "a...") and the spaceless "did.ArrivingWhen I a..."
  // run-on in the Alex Smith card.
  "shape-take-on-the-yorkshire-three-peaks-challenge-for-the-christie":
    "In the fast-paced world of deadlines and Zoom calls, it's easy to forget the power of teamwork beyond the office walls. But what if I told you on ...",
  "the-best-web-design-agencies-to-work-for-in-the-uk":
    "These impressive web design agencies are setting the blueprint for dynamic workplaces that understand the importance of employee satisfaction.",
  "joe-buckley-why-i-chose-shape":
    "I’m the newest addition to the team here at Shape,&nbsp;if you want to get to know me better, go and take a read of my profile. ...",
  "springboard-supplies-a-fresh-new-brand-identity-shopify-store":
    "MadeByShape has designed an engaging new visual identity for Springboard Supplies, combined with a seamless Shopify store created for its customers.",
  "alex-smith-my-time-working-on-placement-at-shape":
    "During my final year at University, I had the opportunity to spend a couple of weeks on placement at Shape, and I'm so glad I did.ArrivingWhen I a...",
  // Round 38: verbatim live related-card excerpts for the 15 newly built
  // articles. As in round 37, the first-paragraph fallback renders the
  // wrong words for every one of these: live's card excerpt is the meta
  // description (showcasing, best-branding-agencies, craft-cms-vs-wordpress,
  // abbie-johnson, craft-commerce-tutorial-video, craft-cms-3-server-
  // requirements, the-benefits) or the opening text truncated by Craft to
  // 146 chars + "..." (the-ethos, a-peek, everything-you-need, a-day-in-
  // the-life, the-differences, kirsty-meredith, best-fashion) — never the
  // replica fallback's 157 chars + "…". shopify-vs-craft-commerce's live
  // card excerpt is literally "...". Each value below was read from the
  // parent article's live carousel (all parents agree where a card appears
  // on more than one).
  "showcasing-what-we-can-do-branding-projects-before-and-after":
    "At Shape, we're quite proud of the work we create. We've put together some of our recent projects below so you can visually see what we can achieve.",
  "the-ethos-behind-madebyshape-the-core-values-that-shape-us":
    "At MadeByShape, our ethos is simple – We produce good work for good people. We believe that by focusing on creating a positive, collaborative expe...",
  "the-best-branding-agencies-for-small-businesses":
    "Looking for a branding agency to help your small business or start-up grow? We've compiled a list of the best in the business to help you make your pick.",
  "a-peek-into-madebyshapes-environment":
    "A good workplace environment is crucial because it sets the stage for happy employees, teamwork, and getting stuff done. It’s scientifically prove...",
  "everything-you-need-to-know-about-hiring-a-branding-agency-in-2024":
    "Introduction You’re here because you’re thinking of hiring a branding agency for your business. This is the first step on the road to success. You...",
  "craft-cms-vs-wordpress":
    "WordPress may be the world’s most popular CMS - but don’t count out Craft. From cost to customisation, we’re weighing up the pros and cons. Read more.",
  "a-day-in-the-life-of-a-digital-designer":
    "Day to day life can be quite hectic, fast paced, yet interesting.. I’m constantly juggling hobby and work life, along with other responsibilities ...",
  "the-differences-between-university-and-a-studio-environment":
    "Going from studying at University to working on various projects here in Shape’s design studio has definitely been a huge learning curve for me. S...",
  "kirsty-meredith-new-project-manager-at-madebyshape":
    "Hiya! I’m Kirsty and I’m the newest addition to the Shape team. I started my new role as Project Manager three short weeks ago and each day here a...",
  "abbie-johnson-worthwhile-work-experience":
    "Here at Shape we allow a number of students to visit our studio for work experience at certain times throughout the year. Here's a great little ar...",
  "craft-commerce-tutorial-video":
    "We've created a walkthrough tutorial video outlining how to use Craft Commerce and its many benefits.",
  "shopify-vs-craft-commerce":
    "...",
  "best-fashion-ecommerce-shopify-websites":
    "As a Web Designer, I often find myself trawling the internet and looking at various types of websites.... sometimes this is for a current project ...",
  "craft-cms-3-server-requirements":
    "Want to set up a server in Craft? Here's a post with everything you need to know about setting up a server in Craft and the Craft 3 Server Requirements.",
  "the-benefits-of-using-craft-cms":
    "The benefits of using Craft CMS, a flexible content management system (CMS) that allows you too easily manage website content.",
  "best-hotel-websites":
    "Have you ever struggled to find a place to stay when looking to take a trip somewhere, whether it be a long weekend trip somewhere far from home, ...",
  "craft-cms-tutorial-video":
    "A tutorial video walkthrough which explains what Craft CMS is, what it can do, and how to use it.",
  "do-you-need-to-be-on-all-social-media-channels":
    "We see so many clients, individuals, agencies, businesses include links to social media accounts that are full of outdated content, blank content,...",
  "henry-zyda-studio-placement":
    "As a soon to be graduate, going on placements is a great way to gain valuable knowledge, and experience. You learn how a studio works and all the ...",
  "how-to-avoid-web-design-cowboys":
    "It doesn't take much to find dozens of online agencies promising a completely bespoke website for under £100, industry prices vary from agency to ...",
  "inspirational-design-quotes-for-web-designers-and-graphic-designers":
    "Inspirational quotes are becoming more and more popular on social media these days, especially instagram. We take a look at some of our favourite ones.",
  "life-after-university-on-the-other-side-of-the-fence-working-at-shape":
    "Wednesday this week marked 3 months since I went full-time at Shape design studio after finishing 2 years at The University of Salford. Earlier la...",
  "new-shopify-ecommerce-website-for-riley-studio":
    "Did you know we can build Shopify websites? No, well you do now. We've recently launched a new Shopify eCommerce website for Riley Uggla (you migh...",
  "shopify-vs-woocommerce":
    "An honest review of Shopify vs WooCommerce - the pros, cons and prices from award winning Web Design Agency, MadeByShape in Manchester, UK.",
  "the-benefits-of-using-shopify":
    "Looking at available themes, pricing, available plugins and much more - we delve into the benefits of Shopify for businesses online.",
  "the-best-sites-for-web-design-inspiration":
    "In this article we are going to talk about some of the major web design inspiration sites we frequently use to keep our creative tanks filled.",
  "top-craft-cms-plugins":
    "One of the many things we love about Craft CMS is the community based around this framework. It is ever-growing, highly active and full of wonderf...",
  "typography-in-webdesign":
    "...",
  "we-love-craft-cms":
    "...",
  "web-development-trends-of-2023":
    "As we begin to close out the year, it's a good time to review changes and trends that have come about throughout the year within web development. ...",
  "20-content-marketing-strategies-for-better-results-in-2023":
    "Marketing mastermind Seth Godin calls content marketing ‘the only marketing left’ and he’s totally right, it’s unique, useful and an ideal techniq...",
  "8-tips-for-boosting-your-websites-performance":
    "In the modern era, websites can make or break the success of any venture or organization. Making a success of a website is potentially difficult, ...",
  "a-look-at-shopify":
    "Over the past month, I have been working on a project that required the conversion of&nbsp;a site over to Shopify. As the majority of our sites ar...",
  "how-important-is-content-strategy-in-business":
    "*Disclaimer- We promise not to preach the internet wide cliché ‘content is king’ at any point during this article, so enjoy! ...",
  "how-to-write-content-for-a-specific-target-audience":
    "Maybe you’re a start-up or possibly even an established business undergoing a rebrand, or perhaps you’ve just realised you need to up your marketi...",
  "library-hours-and-early-finishes-at-work":
    "I’ve been reading up on productivity, and how we can get the most out of our team members whilst keeping their morale high. Various techniques are...",
  "madebyshape-in-2019":
    "2018 was fantastic, the business keeps moving forward and we continue to improve as a team, grow as people and have the passion (and ability) to b...",
  "my-favourite-projects-of-2019":
    "2019 is sailing by, I honestly can’t believe we are half way though the year already… here are some of my favourite projects from the year so far.",
  "my-top-5-free-icon-websites":
    "We take a look at some of our favourite free icon websites which are used in the MadeByShape studio almost on a daily basis.",
  "shopify-developers":
    "Shopify is the most popular eCommerce platform. But your brand can get so much more out of it when hiring a Shopify developer. Click to find out more.",
  "sparitual-relationship":
    "SpaRitual Relationship SpaRitual and Shape have been working together for a short while now, and the relationship continues to go from strength to...",
  "starting-a-shopify-website-with-us-a-step-by-step-guide":
    "A step by step guide to setting up a shopify website with a web design agency - what you need to do before the agency can start the work.",
  "the-best-shopify-plugins":
    "We’ve covered Figma plugins and Craft CMS plugins before, but today I’m looking at our favourite Shopify plugins.",
  "the-psychology-behind-content":
    "Whatever marketing you’re creating, a tweet, blog or brochure, psychology plays a HUGE part in whether the audience read it, share it or act upon ...",
  "top-8-amazing-apps-for-college-students":
    "Every student in our time admittedly uses an innovative gadget in some way or the other. It could be for pure entertainment whereas others have de...",
  "web-design-trends-2017":
    "A grid, but not a gridNow we saw this towards the end of 2016 with more and more websites breaking the conventional grid system, abandoning the gr...",
  // Round 41: verbatim live related-card excerpt for "Why We Use Shopify"
  // (read from the the-benefits-of-using-shopify live carousel, 2026-12-10).
  // The first-paragraph fallback rendered the wrong words ("At MadeByShape,
  // no two projects are the same..."); live's card text is the article's
  // meta description, 139 chars, no truncation marker.
  "why-we-use-shopify":
    "Here at MadeByShape we explain the reasons why we choose to work with Shopify as an award winning web design agency on eCommerce projects.",
  "cool-websites-redesign":
    "Whenever I start a new project, I like to get a start point by looking for inspiration. Whether that be from past project I have done, client comp...",
  "events-to-attend-in-2019":
    "As a full service studio, we are constantly trying to evolve as individuals to build on our skill set to keep up with the latest trends and give o...",
  "festive-website":
    "Festive Website After various clients have requested for a festive twinkle on their websites until january, I started to research other sites that...",
  "green-screen":
    "Green Screen Shape were commissioned to produce a promo video for Active Synergy's Legacy Event Series. With concepts generated and developed by S...",
  "john-barone-website":
    "John Barone Website We'd like to share a site with you that Shape created in 2010. A nice little portfolio site for John Barone, a talented chap f...",
  "keeping-content-authors-happy-with-craft-cms-and-atomic-design":
    "Nowadays, content authors want to have the flexibility over their content. Whether this is where text &amp; images are positioned, how certain par...",
  "new-google-fonts-website":
    "Google Fonts is a very useful website for Graphic Designers, Web Designers, Illustrators, Creatives and Developers to visit when working on digita...",
  "simple-steps-to-improve-your-existing-website-without-redesign":
    "If you feel like your website needs a bit of an oomph adding to it but you don’t quite want the costs that come with that then we’ve put together ...",
  "the-evolution-of-web-pages":
    "Whether you’re a designer or developer we’re guessing you can still remember when websites took up to three minutes to load (we’re looking at you ...",
  "the-importance-of-healthy-eating-at-work":
    "...",
  "tom-pickering-why-i-love-working-at-madebyshape":
    "It was my Shape Anniversary in December last year. Happy Shape Anniversary to me! I have been here 8 years now. I really can’t believe it has been...",
  "website-design-manchester":
    "For those of you who don't know who we are, or what we do. Hopefully this little blog post will introduce our agency, and outline our most popular...",
  "what-is-a-cms-content-management-system":
    "“Content Management System” or “CMS” is one of those unfortunate phrases that has a slightly different definition depending on which industry you’...",
  "benefits-of-having-an-office-dog":
    "Not only are dogs great companions at home but more people are bringing their dogs to work and this creates great benefits to the workplace. Offic...",
  "cool-web-design-references":
    "Whenever I start a new project I like to search for references to give me inspiration to get me started. Here are some of my favourites sites recently...",
  "my-first-day-as-a-web-developer-at-madebyshape":
    "My first day at MadeByShape was amazing and so different from anywhere else. Being new I expected to do small development work like amending exist...",
  "new-shape-website":
    "New Shape Website We are proud to present to you our brand spanking new website. Over the past few months we have been working hard on developing ...",
  "why-i-asked-for-work-experience-after-5-years-in-the-industry":
    "...",
};

// Blog index page 1 (18 posts, live order, from the live blog index).
// Titles, authors, read times, card images and author avatars are the
// live values. The "Interviewing for an Email Marketing Role" post sits
// at position 14; "Proven Strategies..." and "Practical Ways..." are
// page-2 posts and are not on page 1.
export type BlogIndexPost = { slug: string; title: string; author: string; authorImg: string; image: string; readTime: string };
export const BLOG_INDEX_POSTS: BlogIndexPost[] = [
  { slug: "shape-wrapped-2026-a-year-at-madebyshape", title: "Shape Wrapped 2026: A Year at MadeByShape", author: "Kerry", authorImg: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Kerry-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887834&s=7d61d7b2d62392632757028ff68e1bdc", image: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Dublin-Xmas/IMG_1885.jpeg?w=800&h=450&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769602472&s=610492cbdcde8fcba691266ad03c3aeb", readTime: "5 min read" },
  { slug: "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing", title: "How to Build a Career in the Creative Industry: From Design to Digital Marketing", author: "Tom", authorImg: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Tom-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887830&s=efe125ff30bf157bc94bd09057eb350e", image: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-44.jpg?w=800&h=450&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143440&s=45ff327a2fffdd207719dda37e322370", readTime: "4 min read" },
  { slug: "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio", title: "How Luxury Travel Sites Sell a Harbour as Small as Bonifacio", author: "Mike", authorImg: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Mike-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887833&s=2d6cfc9c140e08640639b25fcffb9cc3", image: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-HR-115.jpg?w=800&h=450&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604333654&s=065db521ee45bd36ac4d49a6605da82a", readTime: "5 min read" },
  { slug: "selling-off-plan-online-is-a-branding-job-not-a-listings-job", title: "Selling Off Plan Online Is a Branding Job, Not a Listings Job", author: "Nick", authorImg: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Nick-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887829&s=37034fd9eec8db8e3b8fe951ac127ce4", image: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-188.jpg?w=800&h=450&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143459&s=f363c19995c471fa52eb133115fcfd51", readTime: "5 min read" },
  { slug: "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring", title: "Choosing a digital product design agency: 10 criteria to evaluate before hiring", author: "Jo", authorImg: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Jo-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887836&s=54f4f10120b232fed00a48967b08131f", image: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/madebyshape-team.png?w=800&h=450&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1663173906&s=0c9a752a7330a73d229017819e80d9f7", readTime: "9 min read" },
  { slug: "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe", title: "PHP2Shell: Critical PHP Vulnerabilities and Why Your Site Is Safe", author: "Tom", authorImg: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Tom-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887830&s=efe125ff30bf157bc94bd09057eb350e", image: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-157.jpg?w=800&h=450&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604333884&s=cacba89f93e4fbbdaeff1e04f5a5bd66", readTime: "2 min read" },
  { slug: "7-pre-launch-checks-for-websites-serving-customers-in-multiple-countries", title: "7 Pre-Launch Checks for Websites Serving Customers in Multiple Countries", author: "Mike", authorImg: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Mike-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887833&s=2d6cfc9c140e08640639b25fcffb9cc3", image: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-232.jpg?w=800&h=450&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143374&s=fa1e05bdb0ffe29229bbeb6049be29e8", readTime: "4 min read" },
  { slug: "the-day-we-nearly-let-a-coding-agent-push-to-live", title: "The Day We Nearly Let a Coding Agent Push to Live", author: "Jo", authorImg: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Jo-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887836&s=54f4f10120b232fed00a48967b08131f", image: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/ai-robot-hands.jpg?w=800&h=450&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1792657222&s=d0ff716602ce3e1589f41bd7e7e07db2", readTime: "5 min read" },
  { slug: "designing-an-itinerary-page-for-a-rhine-river-trip", title: "Designing an Itinerary Page for a Rhine River Trip", author: "Tom", authorImg: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Tom-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887830&s=efe125ff30bf157bc94bd09057eb350e", image: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-94.jpg?w=800&h=450&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604392524&s=4e92a49ab4b59c23bde2a3af3b4da237", readTime: "5 min read" },
  { slug: "how-small-businesses-can-align-seo-and-content-marketing-to-build-brand-visibility", title: "How Small Businesses Can Align SEO and Content Marketing to Build Brand Visibility", author: "Joe", authorImg: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Joe-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887835&s=904218bcb9e5773fa64f8c7fe6cb8b27", image: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Shape-Web-Design-Agency.jpg?w=800&h=450&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1662976055&s=6ade844dd7b0fca1fc581ab1451c6506", readTime: "7 min read" },
  { slug: "why-charity-donate-pages-shouldnt-leave-your-website", title: "Why Charity Donate Pages Shouldn’t Leave Your Website", author: "Tom", authorImg: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Tom-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887830&s=efe125ff30bf157bc94bd09057eb350e", image: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/man-staring-at-phone.jpg?w=800&h=450&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1792656639&s=8a1107934c5fbf7487a058f94fae3de5", readTime: "5 min read" },
  { slug: "testing-shopify-currency-switching-from-toronto-and-sydney", title: "Testing Shopify Currency Switching From Toronto and Sydney", author: "Nick", authorImg: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Nick-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887829&s=37034fd9eec8db8e3b8fe951ac127ce4", image: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/shopify-on-laptop.jpg?w=800&h=450&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1792656986&s=926c2d0b2abbf94f13af2f9dfcfbaa58", readTime: "5 min read" },
  { slug: "what-makes-a-good-website-12-things-we-look-for-as-web-designers", title: "What Makes a Good Website? 12 Things We Look for as Web Designers", author: "Kerry", authorImg: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Kerry-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887834&s=7d61d7b2d62392632757028ff68e1bdc", image: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-32.jpg?w=800&h=450&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143423&s=56a41baf64d6fde21cb8b6b2217001c5", readTime: "16 min read" },
  { slug: "interviewing-for-an-email-marketing-role-deliverability-questions-you-should-be-ready-to-answer", title: "Interviewing for an Email Marketing Role? Deliverability Questions You Should Be Ready to Answer", author: "Mike", authorImg: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Mike-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887833&s=2d6cfc9c140e08640639b25fcffb9cc3", image: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/email-marketing-thumb.jpg?w=800&h=450&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1796655611&s=2af48a87975de73bf7fafa690f2bce80", readTime: "4 min read" },
  { slug: "why-we-design-desktop-first-and-why-your-mobile-website-wont-suffer-because-of-it", title: "Why We Design Desktop First (And Why Your Mobile Website Won’t Suffer Because of It)", author: "Kerry", authorImg: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Kerry-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887834&s=7d61d7b2d62392632757028ff68e1bdc", image: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-211.jpg?w=800&h=450&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143493&s=ce6d4382b7d554cf68705c7412fc9363", readTime: "3 min read" },
  { slug: "the-most-important-steps-in-a-successful-ai-transformation", title: "The Most Important Steps in a Successful AI Transformation", author: "", authorImg: "", image: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-55.jpg?w=800&h=450&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143310&s=db552cea85b3705cd723ebc91d957b3c", readTime: "6 min read" },
  { slug: "how-to-choose-a-web-design-and-ux-agency-in-london", title: "How to Choose a Web Design and UX Agency in London", author: "", authorImg: "", image: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-232.jpg?w=800&h=450&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143374&s=fa1e05bdb0ffe29229bbeb6049be29e8", readTime: "4 min read" },
  { slug: "the-best-ai-tools-for-launching-a-new-business", title: "The Best AI Tools for Launching a New Business", author: "Mike", authorImg: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Mike-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887833&s=2d6cfc9c140e08640639b25fcffb9cc3", image: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/female-working-on-desktop.jpg?w=800&h=450&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1759237971&s=54df3e3384c00e22a0563f8698765ee3", readTime: "10 min read" },
];

export const BLOG_INDEX_TITLES: string[] = BLOG_INDEX_POSTS.map((p) => p.title);

export const BLOG_INDEX_AUTHORS: string[] = BLOG_INDEX_POSTS.map((p) => p.author || "—");

// Category membership of the 18 page-1 posts, from each live category's
// first page. A post can belong to several categories.
export const BLOG_CATEGORY_MEMBERSHIP: Record<string, string[]> = {
  "web-development": ["7-pre-launch-checks-for-websites-serving-customers-in-multiple-countries", "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio", "how-small-businesses-can-align-seo-and-content-marketing-to-build-brand-visibility", "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe", "shape-wrapped-2026-a-year-at-madebyshape", "testing-shopify-currency-switching-from-toronto-and-sydney", "the-day-we-nearly-let-a-coding-agent-push-to-live", "why-charity-donate-pages-shouldnt-leave-your-website", "why-we-design-desktop-first-and-why-your-mobile-website-wont-suffer-because-of-it"],
  "web-design": ["designing-an-itinerary-page-for-a-rhine-river-trip", "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing", "shape-wrapped-2026-a-year-at-madebyshape", "what-makes-a-good-website-12-things-we-look-for-as-web-designers", "why-we-design-desktop-first-and-why-your-mobile-website-wont-suffer-because-of-it"],
  "branding": ["choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring", "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing", "interviewing-for-an-email-marketing-role-deliverability-questions-you-should-be-ready-to-answer", "selling-off-plan-online-is-a-branding-job-not-a-listings-job", "shape-wrapped-2026-a-year-at-madebyshape", "the-best-ai-tools-for-launching-a-new-business"],
  "news-culture": ["how-to-choose-a-web-design-and-ux-agency-in-london", "the-most-important-steps-in-a-successful-ai-transformation"],
  "archive": [],
};

export const BLOG_CATEGORIES: { label: string; count: number }[] = [
  { label: "Explore all", count: 483 },
  { label: "Web Development", count: 135 },
  { label: "Web Design", count: 140 },
  { label: "Branding", count: 53 },
  { label: "News & Culture", count: 152 },
  { label: "Archive", count: 78 },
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
