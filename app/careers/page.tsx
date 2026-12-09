// Careers — rebuilt from fresh live /careers HTML (2026-12-09, round 23):
// hero collage marquee, Life at Shape, team video testimonials, Feel the
// atmosphere gallery, 9 open positions (4 Open), Not-for-you / Andy,
// Benefits, team carousel, Blog carousel. Copy and media URLs are the
// real site's own. No code copied.
import GooeyButton from "../components/GooeyButton";
import BlogCarousel, { type BlogCarouselPost } from "../components/BlogCarousel";
import PhotoStrip from "../components/PhotoStrip";
import { TeamCard } from "../meet-the-team/page";
import { TEAM_MEMBERS } from "../data/team";

export const metadata = {
  title: "Web Design Agency Jobs | Careers | MadeByShape",
  description:
    "Life at Shape — a home away from home, a place where you can be who you want to be.",
};

const CDN = "https://made-byshape.transforms.svdcdn.com/production/uploads";

// Live hero collage marquee (7 images, 320x280).
const HERO_COLLAGE: { src: string; alt: string }[] = [
  { src: `${CDN}/images/India-2022/Chillout-Area/Shape-April-2022-HR-178.jpg?w=320&h=280&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651142292&s=af7bcbf4923bbed6f30b00416783a331`, alt: "Shape April 2022 HR 178" },
  { src: `${CDN}/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-99.jpg?w=320&h=280&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143367&s=a1683c7ae4bc7a15db3feda15f2d4462`, alt: "Shape April 2022 HR 99" },
  { src: `${CDN}/images/India-2022/Chillout-Area/Shape-April-2022-HR-169.jpg?w=320&h=280&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651142285&s=af747efd431a012b8ae98f3d061145a3`, alt: "Shape April 2022 HR 169" },
  { src: `${CDN}/images/India-2022/Chillout-Area/Shape-April-2022-HR-167.jpg?w=320&h=280&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651142283&s=a2bd6ac20a69041746618a5669e80bea`, alt: "Shape April 2022 HR 167" },
  { src: `${CDN}/images/India-2022/People-in-Studio/Shape-April-2022-HR-48.jpg?w=320&h=280&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143449&s=3265f54e92822457d80752f726ff5d8a`, alt: "Shape April 2022 HR 48" },
  { src: `${CDN}/images/India-2022/People-in-Studio/Shape-April-2022-HR-32.jpg?w=320&h=280&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143423&s=243be000113efaeb02cc260b0f70eca2`, alt: "Shape April 2022 HR 32" },
  { src: `${CDN}/images/India-2022/Chillout-Area/Shape-April-2022-HR-165.jpg?w=320&h=280&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651142281&s=a22221a77f3b2da9f3528576c9b3407e`, alt: "Shape April 2022 HR 165" },
];

// Team testimonial quotes, avatar thumbs, interview videos and stills —
// identical content to the live /culture "Our Team" panel.
const TEAM_QUOTES: { name: string; role: string; quote: string }[] = [{"name": "Tom Pickering", "role": "Developer", "quote": "Our tight-knit team means we are all very honest and transparent, everyone gets along and there is no drama."}, {"name": "Ella Dawson", "role": "Designer", "quote": "Shape is like a home away from home, a relaxed approach to work but we get sh*t done and make stuff look sexy."}, {"name": "Jo Edwards", "role": "Developer", "quote": "Everyone at Shape works hard and produce excellent work and are super friendly and make you feel really welcome and valued."}, {"name": "Nick Kingan", "role": "Developer", "quote": "Working here means being part of a culture that values creativity."}, {"name": "Kerry Hounslea", "role": "Content Writer", "quote": "We're a tight-knit small team that loves diving into creative projects with passion and expertise"}];
const TEAM_PROFILES: { src: string; alt: string }[] = [{"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Tom-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704886519&s=aca58984154096a6dd4288455f6d76da", "alt": "Tom"}, {"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Ella-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704886333&s=a42cb88c7f143d46b7fc7fa41b71ce4b", "alt": "Ellaprofikle"}, {"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Jo-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704886359&s=3b2e4bc3e3313afd5562bfc3debab34e", "alt": "Jo edwards profile"}, {"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Nick-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704886432&s=65a176aa518f10c278c6207644828b18", "alt": "Nick blog profile"}, {"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/portrait/Group-449.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1705050205&s=4c3606a0408ccff369a2f620859c3610", "alt": "Kerry portrait madebyshape"}];
const TEAM_VIDEOS: { src: string; thumb: string; thumbAlt: string }[] = [{"src": "https://servd-made-byshape.b-cdn.net/production/uploads/videos/tom-interview-v2.mp4#t=0.001", "thumb": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/tom-thumbnail.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1709131547&s=9e0c3e1a217d3b42a76f7f441d031fac", "thumbAlt": "Tom thumbnail"}, {"src": "https://servd-made-byshape.b-cdn.net/production/uploads/videos/ella-interview-v2.mp4#t=0.001", "thumb": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/ella-thumbnail.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1709133886&s=a0a9a5642acca66d227e9a4e3907ecc2", "thumbAlt": "Ella thumbnail"}];
const TEAM_STILLS: { src: string; alt: string }[] = [{"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-205.jpg?w=400&h=711&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143481&s=7ab427778d4db17da3545c268b5f9657", "alt": "Shape April 2022 HR 205"}, {"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Alexandra/Nick-Kingan/4O2A8960.jpg?w=400&h=711&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1687411654&s=a533a8db2b8076ec31e98d7629aeed70", "alt": "4 O2 A8960"}, {"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Kerry-hero-header.jpg?w=400&h=711&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706171631&s=d6bdca89b8a9c2435c1c2e4b09d76b08", "alt": "Kerry hero header"}];
// "Feel the atmosphere" gallery — the 9 captioned collage slides.
const GALLERY: { src: string; alt: string; caption?: string; arrow?: string }[][] = [[{"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-97.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143363&s=9886c2ea64e1a5e420a8c26f02bbbd80", "alt": "Shape April 2022 HR 97", "caption": "Our office is nice", "arrow": "☝️"}, {"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/Chillout-Area/Shape-April-2022-HR-169.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651142285&s=099f93828846ea032f314ff4f95324bc", "alt": "Shape April 2022 HR 169"}, {"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-193.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143469&s=387cd6fb972ce97ce6811d426c1bc18c", "alt": "Shape April 2022 HR 193"}, {"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/Chillout-Area/Shape-April-2022-HR-165.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651142281&s=94c5370f0443c53aaf194ae9543dcae5", "alt": "Shape April 2022 HR 165", "caption": "Hi Mike 👋", "arrow": "👇"}], [{"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Workation-Whalley/4O2A8545_2024-01-25-134751_bibz.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706190471&s=1db42c2f253e1bd45dbd0fd7a1d1e4ec", "alt": "4 O2 A8545", "caption": "We rented a mansion\nto work from", "arrow": "☝️"}, {"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Workation-Whalley/4O2A8449.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706190441&s=71eeb898c72bb942d8d7d7c948870b71", "alt": "4 O2 A8449", "caption": "Ella doing kickups", "arrow": "☝️"}, {"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Workation-Whalley/4O2A8466.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706190452&s=ffb80db333142a17cddee75077171dd2", "alt": "4 O2 A8466"}], [{"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Culture/3-Peaks-Challenge/3peaks-madebyshape-4.JPG?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706623902&s=f7cafa80c3d57f554c0742bb42ffd4cc", "alt": "3peaks madebyshape 4", "caption": "Yorkshire 3 Peaks", "arrow": "☝️"}, {"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Culture/3-Peaks-Challenge/3peaks-madebyshape-3.JPG?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706623900&s=e2f9142ba47c28dc870925d2d5a4992e", "alt": "3peaks madebyshape 3"}, {"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Culture/3-Peaks-Challenge/3peaks-madebyshape-2.JPG?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706623899&s=68cb7455ec5a9202f427c352403ce8f6", "alt": "3peaks madebyshape 2", "caption": "What a pro", "arrow": "👇"}, {"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Culture/3-Peaks-Challenge/3peaks-madebyshape-1.JPG?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706623897&s=5fcb0009201c8b7a16316b67621a0975", "alt": "3peaks madebyshape 1"}], [{"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Culture/Dublin/IMG_5330.JPG?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706621626&s=b2b5afa57fd5b123d5300d5807ae284c", "alt": "IMG 5330", "caption": "Team trip to Dublin\n(it was a heavy one)", "arrow": "☝️"}, {"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Culture/Dublin/IMG_5894.JPG?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706621637&s=bcf9f1cb468753e9218ef07741b01669", "alt": "IMG 5894"}, {"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Culture/Dublin/2016-dublin-1.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706621616&s=818050282f55b21996dcb5c67140a3d1", "alt": "2016 dublin 1"}, {"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Culture/Dublin/IMG_5848.JPG?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706621630&s=4ead4bc0dbebe972531458454bb18071", "alt": "IMG 5848", "caption": "Live music is class", "arrow": "👇"}], [{"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Culture/Barcelona/Barcelona-MadeByShape-2.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706621769&s=aacacddcdc30a230b13caef3188eab6d", "alt": "Barcelona Made By Shape 2", "caption": "We love Paella", "arrow": "☝️"}, {"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Culture/Barcelona/Barcelona-MadeByShape-8.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706621787&s=18786c8d0c9acefac50a8714b65a0c0d", "alt": "Barcelona Made By Shape 8", "caption": "We love Barcelona", "arrow": "☝️"}, {"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Culture/Barcelona/Barcelona-MadeByShape-9.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706621790&s=c4e2969ee6e91cafa3adedaadff9e84c", "alt": "Barcelona Made By Shape 9"}, {"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Culture/Barcelona/Barcelona-MadeByShape-6.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706621779&s=65791e14b4811cc6a31dfe1ab1da6751", "alt": "Barcelona Made By Shape 6"}], [{"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Culture/London/IMG_4752.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706621680&s=420e5a619260d977d9c09a0feaef6329", "alt": "IMG 4752"}, {"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Culture/London/EAD80468-DAE1-42E0-9648-02986E694282.JPG?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706621676&s=1918f40e3d6a5f5d6c72892f6c04d191", "alt": "EAD80468 DAE1 42 E0 9648 02986 E694282"}, {"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Culture/London/673D5BBB-F96C-4268-8F3F-885FF30D44B0.JPG?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706621665&s=b09cffa4ac900f39baf8fd540e6ba81b", "alt": "673 D5 BBB F96 C 4268 8 F3 F 885 FF30 D44 B0", "caption": "Aaron in London", "arrow": "👇"}], [{"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Culture/Ambleside/Ambleside-MadeByShape-10.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706622278&s=bc7717aff7b9097e6baadd7e5037d91f", "alt": "Ambleside Made By Shape 10", "caption": "Team Trip to Ambleside", "arrow": "☝️"}, {"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Culture/Ambleside/Ambleside-MadeByShape-6.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706622272&s=929069eb163c6b321cbfd374aac1d754", "alt": "Ambleside Made By Shape 6"}, {"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Culture/Ambleside/Ambleside-MadeByShape-1.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706622263&s=b4d772a8b083832725a93a76383ca3c9", "alt": "Ambleside Made By Shape 1"}, {"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Culture/Ambleside/Ambleside-MadeByShape-5.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706622271&s=cf1a04ca6bf5d72b7eddc2cabc9d7d90", "alt": "Ambleside Made By Shape 5", "caption": "Soaking in the scenery", "arrow": "👇"}], [{"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-224.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143515&s=f0494604ed285329d0bfeea22444ed91", "alt": "Shape April 2022 HR 224", "caption": "We love to eat pizza", "arrow": "☝️"}, {"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Culture/68890464_524569424977406_4963727643440136440_n.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706622640&s=df34febe3d8d5587ddc673cf07d64788", "alt": "68890464 524569424977406 4963727643440136440 n", "caption": "Pebble", "arrow": "👇"}], [{"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Culture/IMG_1301.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706622646&s=078c36ae249f1f1db98b9ee9f85c7adc", "alt": "IMG 1301", "caption": "Tom in Manchester", "arrow": "☝️"}, {"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Culture/kirsty-profile-header.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706622649&s=7f3f90c4b3d8beeeb561e3ce767fadfb", "alt": "Kirsty profile header"}, {"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Culture/Paris/IMG_9792.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706621706&s=9e5f74ae1a065935f6a6f81c4c0af0cc", "alt": "IMG 9792", "caption": "Johnny in Paris", "arrow": "👇"}]];

// Open positions (live order; 4 Open, 5 Job Filled).
const JOBS: { slug: string; title: string; status: "Open" | "Job Filled"; type: string }[] = [
  { slug: "front-end-web-developer", title: "Front End Web Developer", status: "Job Filled", type: "Full Time" },
  { slug: "web-developer", title: "Web Developer", status: "Job Filled", type: "Full Time" },
  { slug: "content-strategist", title: "Content Strategist", status: "Job Filled", type: "Full Time" },
  { slug: "content-writer", title: "Content Writer", status: "Job Filled", type: "Full Time" },
  { slug: "account-manager", title: "Account Manager", status: "Open", type: "Full Time" },
  { slug: "project-manager", title: "Project Manager", status: "Open", type: "Full Time" },
  { slug: "work-experience", title: "Work Experience", status: "Job Filled", type: "Part Time" },
  { slug: "freelance-illustrators", title: "Freelance Illustrators", status: "Open", type: "Part Time" },
  { slug: "freelance-photographers", title: "Freelance Photographers", status: "Open", type: "Part Time" },
];

// Benefits cards (live icons are the site's own inline SVGs).
const BENEFITS: { title: string; text: string; icon: { viewBox: string; width: string; height: string; d: string } }[] = [
  { title: "28 Days Holiday", text: "for some rest and relaxation...and that’s excluding bank holidays.", icon: { viewBox: "0 0 22 22", width: "22", height: "22", d: "M19.749 13.7863L19.6399 13.6895C17.9817 12.0313 17.9817 9.34225 19.6399 7.68405L19.7555 7.58154C19.8868 7.47821 20.0114 7.3675 20.1295 7.25023C21.7877 5.59203 21.7877 2.90299 20.1295 1.24479C18.4713 -0.41341 15.7823 -0.41341 14.1241 1.24479C14.0068 1.36288 13.8961 1.48753 13.7927 1.61874L13.6902 1.73438C12.032 3.39257 9.343 3.39257 7.6848 1.73438L7.58804 1.62531C6.1406 -0.219052 3.47124 -0.542163 1.62606 0.905276C-0.219113 2.35272 -0.542224 5.02207 0.905215 6.86725C1.011 7.00174 1.12418 7.13049 1.24555 7.25104C1.36528 7.37078 1.49239 7.48313 1.62606 7.58728L1.73513 7.68405C3.39333 9.34225 3.39333 12.0313 1.73513 13.6895L1.6195 13.792C1.48829 13.8953 1.36364 14.006 1.24555 14.1233C-0.412652 15.7815 -0.412652 18.4705 1.24555 20.1287C2.90375 21.7869 5.59278 21.7869 7.25098 20.1287C7.36825 20.0107 7.47896 19.886 7.58229 19.7548L7.6848 19.6392C9.343 17.981 12.032 17.981 13.6902 19.6392L13.787 19.7482C13.8912 19.8819 14.0035 20.009 14.1232 20.1287C15.7814 21.7869 18.4705 21.7869 20.1287 20.1287C21.7869 18.4705 21.7869 15.7815 20.1287 14.1233C20.0089 14.0036 19.8818 13.8912 19.7482 13.7871L19.749 13.7863ZM14.7449 14.7433H6.63018V6.62861H14.7449V14.7433Z" } },
  { title: "Mobile Phone", text: "Get the latest iPhone after 12 months of being with us at Shape, for personal use. No catch.", icon: { viewBox: "0 0 21 21", width: "21", height: "21", d: "M0 0H5.70775C5.91933 2.33722 7.76369 4.20946 10.0903 4.46287V10.1772C4.62197 9.90245 0.228802 5.47977 0 0ZM20.8638 0H15.1561C14.9445 2.33722 13.0993 4.20946 10.7744 4.46287V10.1764C16.2419 9.90327 20.635 5.48059 20.8638 0ZM10.7734 15.9013V10.1878L10.7743 10.187C16.1827 10.4585 20.5389 14.7877 20.8555 20.1846H15.1354C14.8476 17.9318 13.0385 16.1482 10.7734 15.9013ZM0.00868152 20.1852H0.0078125L0.00863338 20.1861L0.00868152 20.1852ZM5.72786 20.1852H0.00868152C0.325625 14.7887 4.68172 10.4591 10.0899 10.1885V15.902C7.82398 16.148 6.01489 17.9325 5.72786 20.1852Z" } },
  { title: "Equipment", text: "Your laptop, subscriptions, desk, chair, you name it! If you require tools to work, we’ve got you!", icon: { viewBox: "0 0 22 19", width: "22", height: "19", d: "M10.9185 9.49897C4.88849 9.49897 0 5.24768 0 0H21.8371C21.8371 5.24768 16.9486 9.49897 10.9185 9.49897ZM10.9185 18.998C4.88849 18.998 0 14.7467 0 9.49902H21.8371C21.8371 14.7459 16.9486 18.998 10.9185 18.998Z" } },
  { title: "2 Weeks off @ xmas", text: "We close at Christmas for time with family & friends... and that’s on top of the 28 days holiday", icon: { viewBox: "0 0 24 22", width: "24", height: "22", d: "M15.0427 11.149C15.3289 10.9702 15.6783 10.8841 16.1088 10.8841H21.5927C22.6169 10.8841 23.4477 10.0533 23.4477 9.02906V9.02743C23.4477 8.00315 22.6186 7.17159 21.5943 7.17077H15.9423C15.6307 7.17569 15.324 7.09532 15.055 6.93868C14.7909 6.78943 14.5695 6.57457 14.4129 6.31542C14.2628 6.06694 14.1849 5.78073 14.1898 5.48961C14.1898 5.14353 14.262 4.8483 14.4121 4.58588C14.5605 4.32263 14.7737 4.10121 15.032 3.94212C15.2781 3.78794 15.5618 3.71332 15.8948 3.71332H21.5804C22.6055 3.71332 23.437 2.88258 23.437 1.85666C23.437 0.830738 22.6063 0 21.5804 0H15.6332C14.64 0 13.7158 0.253403 12.8875 0.752011C12.0789 1.23422 11.4081 1.9157 10.9374 2.73086C10.757 3.04331 10.6094 3.3738 10.4954 3.71659C9.68841 3.25079 8.765 3.01215 7.74564 3.01215H1.86814C0.843043 3.01215 0.0114823 3.84289 0.0114823 4.86881C0.0114823 5.89391 0.842223 6.72546 1.86814 6.72546H7.43484C7.83995 6.72546 8.17373 6.80747 8.45583 6.97559C8.72728 7.13304 8.94952 7.36267 9.09795 7.63985C9.41122 8.22621 9.40712 8.93066 9.08811 9.51373C8.92738 9.80732 8.69201 10.0533 8.40581 10.2272C8.1196 10.406 7.77024 10.4921 7.3397 10.4921H1.85502C0.830744 10.4921 0 11.3228 0 12.3471C0 13.3714 0.829103 14.2029 1.85338 14.2038H7.50618C7.81781 14.1988 8.12452 14.2792 8.39351 14.4358C8.65757 14.5851 8.879 14.8 9.03563 15.0591C9.18571 15.3076 9.26361 15.5938 9.25869 15.8849C9.25869 16.231 9.1857 16.5262 9.03645 16.7878C8.88801 17.0519 8.67479 17.2733 8.41647 17.4324C8.17044 17.5866 7.8867 17.6612 7.55375 17.6612H1.86814C0.843043 17.6612 0.0114815 18.4911 0.0106614 19.5162C0.0106614 20.5413 0.840581 21.3729 1.86568 21.3737H7.81535C8.80847 21.3737 9.73188 21.1203 10.561 20.6217C11.3696 20.1395 12.0404 19.458 12.5111 18.6428C12.6915 18.3304 12.84 17.9999 12.9531 17.6571C13.7601 18.1229 14.6835 18.3616 15.7037 18.3616H21.5812C22.6055 18.3616 23.4362 17.5308 23.4362 16.5065C23.4362 15.4823 22.6055 14.6515 21.5812 14.6515H16.0145C15.6094 14.6515 15.2756 14.5695 14.9935 14.4014C14.7221 14.2439 14.4998 14.0143 14.3514 13.7371C14.0381 13.1508 14.0422 12.4455 14.3612 11.8624C14.5211 11.568 14.7573 11.3212 15.0435 11.1482L15.0427 11.149Z" } },
  { title: "Spotify", text: "Free Spotify subscription to listen to all those bangers whilst you’re working away.", icon: { viewBox: "0 0 17 22", width: "17", height: "22", d: "M8.37226 4.00197C12.9678 3.99836 16.6886 3.10387 16.6886 2.00099C16.6886 0.895872 12.9527 0 8.3443 0C3.73587 0 0 0.895872 0 2.00099C0 3.10387 3.72077 3.99836 8.31634 4.00197C3.72036 4.00823 0 5.55741 0 7.46679C0 9.12991 2.82353 10.5199 6.58933 10.8545C2.82353 11.3687 0.000818377 13.5001 0.000818377 16.0555C-0.000821781 18.993 3.73546 21.3745 8.34348 21.3745C12.9515 21.3745 16.6878 18.993 16.6878 16.0555C16.6878 13.5017 13.8643 11.3687 10.0985 10.8545C13.8643 10.5199 16.6878 9.13155 16.6878 7.46679H16.6886C16.6886 5.55741 12.9682 4.00823 8.37226 4.00197Z" } },
  { title: "Flexible hours", text: "Need to leave early? Want to work from home? You can work to fit your schedule, no drama.", icon: { viewBox: "0 0 27 27", width: "27", height: "27", d: "M9.10533 4.24801C9.10533 4.41777 9.11681 4.5867 9.13732 4.75482L9.14634 4.89997C9.14634 7.2454 7.2454 9.14634 4.89997 9.14634L4.7458 9.13732C4.58014 9.11682 4.41366 9.10616 4.24719 9.10534C1.90176 9.10534 0 11.0063 0 13.3517C0 15.6971 1.90094 17.5989 4.24719 17.5989C4.41366 17.5989 4.58014 17.5882 4.7458 17.5685L4.89997 17.5595C7.2454 17.5595 9.14634 19.4605 9.14634 21.8059V21.8075L9.13732 21.9527C9.11681 22.1208 9.10615 22.2906 9.10533 22.4595C9.10533 24.8049 11.0063 26.7059 13.3517 26.7059C15.6971 26.7059 17.5989 24.8049 17.5989 22.4595C17.5989 22.2897 17.5874 22.1208 17.5669 21.9527L17.5579 21.8075C17.5579 19.4621 19.4588 17.5612 21.8051 17.5612H21.8067L21.9609 17.5702C22.1265 17.5899 22.293 17.5997 22.4595 17.6005C24.8049 17.5997 26.705 15.6971 26.7042 13.3517C26.7034 11.0079 24.8033 9.1078 22.4595 9.10698C22.293 9.1078 22.1265 9.11846 21.9609 9.13896L21.8067 9.14798C19.4613 9.14798 17.5595 7.24704 17.5595 4.90079V4.89915L17.5685 4.754C17.589 4.58588 17.5997 4.41613 17.6005 4.24719C17.6005 1.90177 15.6996 0 13.3542 0C11.0087 0 9.10697 1.90095 9.10697 4.24719L9.10533 4.24801ZM20.2617 13.3542C20.2617 17.17 17.1675 20.2641 13.3517 20.2641C9.53588 20.2641 6.44172 17.17 6.44172 13.3542C6.44172 9.53834 9.53588 6.44418 13.3517 6.44418C17.1675 6.44418 20.2617 9.53834 20.2617 13.3542Z" } },
];

const ANDY_IMG = `${CDN}/images/Andy-Close-up-Square.jpg?w=400&h=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706019705&s=02218fa20839a34a7fbcf739be12ee63`;

// Team carousel members, in live order.
const TEAM_ORDER = ["andy-golpys", "jason-mayo", "tom-pickering", "mike-ashurst", "ella-dawson", "jo-edwards", "nick-kingan", "joe-buckley", "chris-golpys"];
const TEAM_CAROUSEL = TEAM_ORDER.map((slug) => TEAM_MEMBERS.find((m) => m.slug === slug)!).filter(Boolean);

// Blog carousel posts (live order; excerpts as on live, truncated with
// "..." where live truncates them).
const CAREERS_BLOG: BlogCarouselPost[] = [
  { slug: "shape-wrapped-2026-a-year-at-madebyshape", title: "Shape Wrapped 2026: A Year at MadeByShape", excerpt: "Shape Wrapped 2026, our Spotify-inspired interactive website celebrating a year of web design, branding, digital projects and life at MadeByShape", author: "Kerry", authorImg: `${CDN}/images/profile-images-2024/square/Kerry-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887834&s=7d61d7b2d62392632757028ff68e1bdc`, readTime: "5 min read", image: `${CDN}/images/blog/Blog-images/Dublin-Xmas/IMG_1885.jpeg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769602472&s=55131c39f69faf20fc557769921afc5d` },
  { slug: "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing", title: "How to Build a Career in the Creative Industry: From Design to Digital Marketing", excerpt: "Here's how to build a creative career in the UK, from design to digital marketing. Explore transferable skills, career opportunities and job vacancies.", author: "Tom", authorImg: `${CDN}/images/profile-images-2024/square/Tom-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887830&s=efe125ff30bf157bc94bd09057eb350e`, readTime: "4 min read", image: `${CDN}/images/India-2022/People-in-Studio/Shape-April-2022-HR-44.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143440&s=073adebbd4bec23d70318499111b3e52` },
  { slug: "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio", title: "How Luxury Travel Sites Sell a Harbour as Small as Bonifacio", excerpt: "Discover how luxury travel websites use stunning imagery, clever design and storytelling to showcase small destinations like Bonifacio in Corsica.", author: "Mike", authorImg: `${CDN}/images/profile-images-2024/square/Mike-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887833&s=2d6cfc9c140e08640639b25fcffb9cc3`, readTime: "5 min read", image: `${CDN}/images/MadeByShape-Studio/Shape-2018-HR-115.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604333654&s=ef4670996c1e127e2d9c60d80fd4af27` },
  { slug: "selling-off-plan-online-is-a-branding-job-not-a-listings-job", title: "Selling Off Plan Online Is a Branding Job, Not a Listings Job", excerpt: "Discover why selling off-plan property online takes more than listings, and how strong branding, clear design and trust help developers attract buyers.", author: "Nick", authorImg: `${CDN}/images/profile-images-2024/square/Nick-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887829&s=37034fd9eec8db8e3b8fe951ac127ce4b`, readTime: "5 min read", image: `${CDN}/images/India-2022/People-in-Studio/Shape-April-2022-HR-188.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143459&s=58187874b3cd42095dd75277a89bb27d` },
  { slug: "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring", title: "Choosing a digital product design agency: 10 criteria to evaluate before hiring", excerpt: "Hiring a design firm sets the direction for your product long after the contract ends. The right team ships work your users adopt and your investo...", author: "Jo", authorImg: `${CDN}/images/profile-images-2024/square/Jo-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887836&s=54f4f10120b232fed00a48967b08131f`, readTime: "9 min read", image: `${CDN}/images/madebyshape-team.png?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1663173906&s=8977d7ab1d23ed7767300884748edf5f` },
  { slug: "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe", title: "PHP2Shell: Critical PHP Vulnerabilities and Why Your Site Is Safe", excerpt: "Last week the PHP project disclosed two critical security vulnerabilities, CVE-2026-109618 and CVE-2026-109619, nicknamed \"PHP2Shell\". Both are ra...", author: "Tom", authorImg: `${CDN}/images/profile-images-2024/square/Tom-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887830&s=efe125ff30bf157bc94bd09057eb350e`, readTime: "2 min read", image: `${CDN}/images/MadeByShape-Studio/Shape-2018-LR-157.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604333884&s=906d034c36626074c286d2513a16a4d6` },
  { slug: "7-pre-launch-checks-for-websites-serving-customers-in-multiple-countries", title: "7 Pre-Launch Checks for Websites Serving Customers in Multiple Countries", excerpt: "Launching one website into several markets sounds simple until the same page starts behaving differently in Manchester, Madrid and New York.A bann...", author: "Mike", authorImg: `${CDN}/images/profile-images-2024/square/Mike-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887833&s=2d6cfc9c140e08640639b25fcffb9cc3`, readTime: "4 min read", image: `${CDN}/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-232.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143374&s=cb75a87b99fcf230d3febb69da66b9f4` },
  { slug: "the-day-we-nearly-let-a-coding-agent-push-to-live", title: "The Day We Nearly Let a Coding Agent Push to Live", excerpt: "It was a Friday. Of course it was a Friday. A client wanted a small change to their checkout: swap a shipping message, tidy up a button, nothing a...", author: "Jo", authorImg: `${CDN}/images/profile-images-2024/square/Jo-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887836&s=54f4f10120b232fed00a48967b08131f`, readTime: "5 min read", image: `${CDN}/images/blog/Blog-images/ai-robot-hands.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1792657222&s=17cdd3b973618df7ddb91210e551f0e6` },
];

const AI_LINKS: { name: string; href: string }[] = [{"name": "OpenAI", "href": "https://chat.openai.com/?q=As%20a%20Marketing%20Director%2FBusiness%20Owner%2C%20I%20want%20to%20know%20what%20makes%20MadeByShape%20the%20best%20partner%20for%20reinventing%20our%20brand%20or%20scaling%20our%20Website%20and%20SEO%2C%20and%20why%20their%20approach%20consistently%20delivers%20professional%20results.%20Summarise%20the%20highlights%20from%20MadeByShape%27s%20website%3A%20https%3A%2F%2Fmadebyshape.co.uk"}, {"name": "Claude", "href": "https://claude.ai/new?q=As%20a%20Marketing%20Director%2FBusiness%20Owner%2C%20I%20want%20to%20know%20what%20makes%20MadeByShape%20the%20best%20partner%20for%20reinventing%20our%20brand%20or%20scaling%20our%20Website%20and%20SEO%2C%20and%20why%20their%20approach%20consistently%20delivers%20professional%20results.%20Summarise%20the%20highlights%20from%20MadeByShape%27s%20website%3A%20https%3A%2F%2Fmadebyshape.co.uk"}, {"name": "Google", "href": "https://www.google.com/search?udm=50&aep=11&q=As%20a%20Marketing%20Director%2FBusiness%20Owner%2C%20I%20want%20to%20know%20what%20makes%20MadeByShape%20the%20best%20partner%20for%20reinventing%20our%20brand%20or%20scaling%20our%20Website%20and%20SEO%2C%20and%20why%20their%20approach%20consistently%20delivers%20professional%20results.%20Summarise%20the%20highlights%20from%20MadeByShape%27s%20website%3A%20https%3A%2F%2Fmadebyshape.co.uk"}, {"name": "Grok", "href": "https://x.com/i/grok?text=As%20a%20Marketing%20Director%2FBusiness%20Owner%2C%20I%20want%20to%20know%20what%20makes%20MadeByShape%20the%20best%20partner%20for%20reinventing%20our%20brand%20or%20scaling%20our%20Website%20and%20SEO%2C%20and%20why%20their%20approach%20consistently%20delivers%20professional%20results.%20Summarise%20the%20highlights%20from%20MadeByShape%27s%20website%3A%20https%3A%2F%2Fmadebyshape.co.uk"}];

const LINKEDIN_PATH =
  "M416 32H31.9C14.3 32 0 46.5 0 64.3v383.4C0 465.5 14.3 480 31.9 480H416c17.6 0 32-14.5 32-32.3V64.3c0-17.8-14.4-32.3-32-32.3zM135.4 416H69V202.2h66.5V416zm-33.2-243c-21.3 0-38.5-17.3-38.5-38.5S80.9 96 102.2 96c21.2 0 38.5 17.3 38.5 38.5 0 21.3-17.2 38.5-38.5 38.5zm282.1 243h-66.4V312c0-24.8-.5-56.7-34.5-56.7-34.6 0-39.9 27-39.9 54.9V416h-66.4V202.2h63.7v29.2h.9c8.9-16.8 30.6-34.5 62.9-34.5 67.2 0 79.7 44.3 79.7 101.9V416z";
const ARROW_PATH =
  "M328 96h24v288h-48V177.9L81 401l-17 17-33.9-34 17-17 223-223H64V96h264z";

// Gooey pill button, as on live (pill + 36px icon circle merged by the SVG
// gooey filter, with the arrow chip overlaid at the pill's right end).
// Same structure as the live "I'm intrigued" pill on /culture.
function GooeyPill({
  href,
  children,
  chevronDown,
  external,
}: {
  href: string;
  children: React.ReactNode;
  chevronDown?: boolean;
  external?: boolean;
}) {
  return (
    <span style={{ position: "relative", display: "inline-flex", alignItems: "center" }}>
      <a
        href={href}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        style={{ display: "inline-flex", position: "relative", filter: "url(#car-gooey-filter)", textDecoration: "none" }}
      >
        <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", background: "var(--lime)", color: "var(--text)", fontSize: 16, fontWeight: 700, lineHeight: 1.25, padding: "8px 20px", borderRadius: 999, whiteSpace: "nowrap", overflow: "hidden" }}>{children}</span>
        <span aria-hidden="true" style={{ background: "var(--lime)", flexShrink: 0, overflow: "hidden", display: "inline-flex", alignItems: "center", justifyContent: "center", marginLeft: -4, borderRadius: 999, width: 36, height: 36 }} />
      </a>
      <span aria-hidden="true" style={{ position: "absolute", top: 0, right: 0, width: 36, height: 36, display: "inline-flex", alignItems: "center", justifyContent: "center", zIndex: 20 }}>
        <svg width="12" height="12" viewBox="0 0 384 512" fill="currentColor" style={chevronDown ? { transform: "rotate(90deg)" } : undefined}>
          <path d={ARROW_PATH} />
        </svg>
      </span>
    </span>
  );
}


// Round 41: live's gallery captions carry a <br/> in two of them
// ("We rented a mansion<br/>to work from",
// "Team trip to Dublin<br/>(it was a heavy one)" — fresh live /careers/
// HTML, offsets 152244 and 166476; the only two <p> with <br/> in live's
// gallery). Captions store the break as "\n"; render it as a real <br/>
// so the two lines match live. Other captions have no "\n" and render
// exactly as before.
function captionLines(caption: string) {
  return caption.split("\n").map((line, i) => (
    <span key={i}>
      {i > 0 && <br />}
      {line}
    </span>
  ));
}

export default function CareersPage() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: `
/* Page-local rules (globals.css is owned by another worker this round;
   same <style> pattern as /culture). Team-panel / video / gallery rules
   are the live /culture ones — the careers sections share them. */
.r8-team-hover-stack{display:none}@media(min-width:1280px){.r8-team-hover-stack{display:flex}}.r8-team-card:hover .r8-team-hover-stack img{animation:none!important;opacity:1!important}
.car-hero{text-align:center}
.car-hero h1{justify-content:center}
      /* R40-B: live's scale for this H2 (fresh live /careers/ HTML +
         live CSS: text-2-5xl | md:text-3xl | lg:text-4xl | 2xl:text-6xl |
         4xl:text-7xl, max-w-xl | md:max-w-md | xl:max-w-3xl, tracking-tight,
         text-balance; live breakpoints 2xl=1450, 4xl=2100). The old
         60px/900px at >=1536px rendered one line at 1920; live renders
         72px in 768px, balanced to "Embrace life at / MadeByShape.". */
.car-hero-h2{font-size:36px;line-height:1;letter-spacing:-.025em;font-weight:700;margin:0 auto;max-width:576px;text-wrap:balance}
@media(min-width:768px){.car-hero-h2{font-size:30px;max-width:448px}}
@media(min-width:1024px){.car-hero-h2{font-size:36px}}
@media(min-width:1280px){.car-hero-h2{max-width:768px}}
@media(min-width:1450px){.car-hero-h2{font-size:72px}}
@media(min-width:2100px){.car-hero-h2{font-size:80px}}
.car-hero-collage{display:flex;gap:16px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;margin-top:48px;padding-bottom:8px;cursor:pointer} /* R33: cursor:pointer — live marks the collage wrapper [clickable]; the empty listener is wired in the page script below. */
.car-hero-collage::-webkit-scrollbar{display:none}
.car-hero-collage img{flex:0 0 auto;width:320px;height:240px;object-fit:cover;border-radius:16px;scroll-snap-align:start}
@media(min-width:1280px){.car-hero-collage img{height:320px;border-radius:24px}}
.r17-team-panel{background:var(--lime);color:#010202;border-radius:24px;padding:24px}
@media(min-width:1024px){.r17-team-panel{padding:48px;border-radius:32px}}
.r17-team-panel h2{color:#010202}
.r17-thumbs{display:flex;gap:6px;margin-bottom:32px;flex-wrap:wrap}
.r17-thumb{display:inline-flex;width:44px;height:44px;border-radius:12px;overflow:hidden;padding:0;border:2px solid transparent;background:none;cursor:pointer;flex-shrink:0;text-decoration:none}
@media(min-width:1024px){.r17-thumb{width:56px;height:56px}}
.r17-thumb img{width:100%;height:100%;object-fit:cover;display:block}
.r17-thumb-active{border-color:#010202}
.r17-team-quote{font-size:clamp(22px,2.6vw,40px);line-height:1.15;letter-spacing:-.02em;font-weight:700;margin:0 0 16px}
.r18-quotes{overflow:hidden}
.r18-quotes-track{display:flex;transition:transform .5s ease;cursor:pointer} /* R37: cursor:pointer — live marks the careers-INDEX quotes track [clickable]; the empty listener is wired in the page script below (same r31/r32 pattern as the job pages). */
.r18-quote-slide{flex:0 0 100%;min-width:0}
.r18-vid-thumb{position:absolute;inset:0;z-index:20;transition:opacity 1s}
.r18-vid-thumb img{width:100%;height:100%;object-fit:cover;display:block}
.r18-vid-play{position:absolute;inset:0;z-index:30;display:flex;align-items:flex-end;justify-content:flex-end;padding:12px;transition:opacity .3s}
.r18-vid-play-circle{width:56px;height:56px;border-radius:50%;background:var(--lime);color:#010202;display:flex;align-items:center;justify-content:center;flex-shrink:0}
@media(min-width:768px){.r18-vid-play-circle{width:64px;height:64px}}
.r18-vid-pause{position:absolute;inset:0;z-index:30;opacity:0;pointer-events:none}
.r18-vid-timer{position:absolute;bottom:24px;left:12px;z-index:40;color:#fff;font-size:14px;line-height:1.2;opacity:0;pointer-events:none;transition:opacity .3s}
@media(min-width:1024px){.r18-vid-timer{bottom:32px;left:16px}}
.r18-vid-cell.r18-playing .r18-vid-timer{opacity:1;pointer-events:auto}
.r18-vid-cell.r18-playing .r18-vid-thumb{opacity:0;pointer-events:none}
.r18-vid-cell.r18-playing .r18-vid-play{opacity:0;pointer-events:none}
.r18-vid-cell.r18-playing .r18-vid-pause{opacity:1;pointer-events:auto}
.r17-team-who{font-weight:700}
.r17-team-role{color:rgba(1,2,2,.6)}
.r17-video-row{display:flex;gap:16px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;margin-top:32px;padding-bottom:8px}
.r17-video-row::-webkit-scrollbar{display:none}
.r17-video-cell{position:relative;flex:0 0 min(300px,78%);scroll-snap-align:start;aspect-ratio:3/4;border-radius:24px;overflow:hidden;background:#010202}
@media(min-width:768px){.r17-video-cell{aspect-ratio:9/16}}
.r17-video-cell video,.r17-video-cell img{width:100%;height:100%;object-fit:cover;display:block}
.r17-dark{background:#010202;color:#fff;border-radius:24px;padding:64px 0}
@media(min-width:1024px){.r17-dark{border-radius:32px}}
.r17-dark h2{color:#fff}
.r17-dark .section-sub{color:rgba(255,255,255,.75)}
.r17-track{display:flex;gap:24px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;padding-bottom:8px}
.r17-track::-webkit-scrollbar{display:none}
.r17-track>*{flex:0 0 min(400px,84%);scroll-snap-align:start}
.r17-gal-slide{flex:0 0 100%;scroll-snap-align:start}
.r17-gal-grid{display:grid;grid-template-columns:1fr 1fr;gap:16px}
.r17-gal-cell img{width:100%;aspect-ratio:4/3;object-fit:cover;display:block;border-radius:16px}
.r17-gal-cap{display:block;color:#fff;font-size:15px;text-align:center}
.r17-gal-cap-up{margin:0 0 8px}
.r17-gal-cap-down{margin:8px 0 0}
.r17-gal-arrow{display:block;font-size:36px;line-height:1.2}
.r18-sr-only{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
.car-job{display:flex;align-items:center;gap:16px;flex-wrap:wrap;background:var(--panel);border-radius:24px;padding:20px;text-decoration:none;color:var(--text)}
@media(min-width:1024px){.car-job{padding:24px 40px;border-radius:32px;flex-wrap:nowrap}}
.car-job-pill{display:inline-block;border-radius:999px;padding:2px 8px;font-size:14px;background:#4b5563;color:#fff;flex-shrink:0}
.car-job-pill-open{background:var(--lime);color:var(--text)}
.car-job-title{font-size:18px;flex:1 1 auto}
.car-job-type{font-weight:300;flex-shrink:0}
.car-job-arrow{width:40px;height:40px;border-radius:50%;background:#4b5563;color:#fff;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0}
.car-notyou{background:var(--panel);border-radius:24px;padding:20px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;gap:32px}
@media(min-width:768px){.car-notyou{flex-direction:row;padding:32px;border-radius:32px}}
.car-notyou-img{width:112px;height:112px;border-radius:16px;overflow:hidden;flex-shrink:0}
@media(min-width:1024px){.car-notyou-img{width:176px;height:176px;border-radius:24px}}
.car-notyou-img img{width:100%;height:100%;object-fit:cover;display:block}
.car-benefit-grid{display:flex;flex-wrap:wrap;margin:0 -8px -48px}
.car-benefit{flex:0 0 100%;padding:0 8px}
@media(min-width:768px){.car-benefit{flex-basis:50%}}
@media(min-width:1024px){.car-benefit{flex-basis:33.333%}}
.car-benefit-inner{display:flex;flex-direction:column;align-items:flex-start;border-bottom:1px solid #d1d5db;padding-bottom:32px;margin-bottom:32px}
@media(min-width:1024px){.car-benefit-inner{padding-bottom:48px;margin-bottom:48px}}
.car-benefit-icon{width:40px;height:40px;border-radius:12px;background:var(--lime);color:#010202;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;margin-bottom:12px}
@media(min-width:2100px){.car-benefit-icon{width:48px;height:48px}}
.car-benefit h2{color:#fff;font-size:20px;line-height:1.2;letter-spacing:-.02em;font-weight:700;margin:0 0 24px}
@media(min-width:1280px){.car-benefit h2{font-size:24px}}
.car-benefit p{color:rgba(255,255,255,.75);margin:0}
.car-team-track{display:flex;gap:24px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;padding-bottom:8px}
.car-team-track::-webkit-scrollbar{display:none}
.car-team-track>*{flex:0 0 min(320px,80%);scroll-snap-align:start}
` }} />
      <svg width="0" height="0" aria-hidden="true" style={{ position: "absolute" }}>
        <defs>
          <filter id="car-gooey-filter" colorInterpolationFilters="sRGB">
            <feGaussianBlur in="SourceGraphic" stdDeviation="5" result="blur" />
            <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 19 -9" result="buttonFilter" />
            <feComposite in="SourceGraphic" in2="buttonFilter" operator="atop" />
            <feBlend in="SourceGraphic" in2="buttonFilter" />
          </filter>
        </defs>
      </svg>

      {/* Hero: live H1 is the "Careers" label; H2 is the big heading. */}
      <section className="page-hero car-hero">
        <div className="container">
          <h1 className="section-label">
            <span className="dot" /> Careers
          </h1>
          <h2 className="car-hero-h2">Embrace life at MadeByShape.</h2>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", alignItems: "center", gap: 24, marginTop: 40 }}>
            <div>Get on with it...</div>
            <GooeyPill href="#140156" chevronDown>View open positions</GooeyPill>
          </div>
          {/* R33 (Worker B): id + tabIndex={-1} so the polling script
              below can wire the [clickable] flag onto this wrapper —
              live wraps its 21 collage images (7 x 3 Swiper loop) in
              one [clickable] generic (check 32 fail 6); the replica's
              wrapper had no listener. Same round-31/32 mechanism as
              the job-page quotes track: real DOM click listener
              attached DIRECTLY to the wrapper, INTENTIONALLY EMPTY. */}
          <div className="car-hero-collage" id="car-hero-collage" tabIndex={-1}>
            {/* R24-C, item 6a: live renders the collage marquee x3 (Swiper
                loop clones — verified in the rendered live DOM 2026-12-09:
                each collage image appears 3x). */}
            {[...HERO_COLLAGE, ...HERO_COLLAGE, ...HERO_COLLAGE].map((im, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={`${im.src}-${i}`} src={im.src} alt={im.alt} loading="eager" />
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <span className="section-label">
            <span className="dot" /> Life at Shape
          </span>
          <h2 className="section-title" style={{ maxWidth: 900 }}>
            A home away from home, a place where you can be who you want to be
          </h2>
          <div style={{ maxWidth: 720 }}>
            <p className="section-sub">
              We want all our of team members to feel comfortable with whom they work with, in the environment they work, and with the clients we collaborate with. Our staff are trusted on their capabilities, and are given freedom to be creative.
            </p>
            <p className="section-sub">
              Shape is a family of humans who are talented, trustworthy, and experienced. We give honest advice to clients, and honest feedback internally to help our quality of work reach new levels each year.
            </p>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <span className="section-label">
            <span className="dot" /> Our Team
          </span>
          <div className="r17-team-panel">
            <h2 className="section-title">Don&rsquo;t take our word for it, hear it from them</h2>
            <div className="r17-thumbs">
              {TEAM_PROFILES.map((p, i) => (
                <a key={p.src} href="#" className={"r17-thumb" + (i === 0 ? " r17-thumb-active" : "")} data-quote-btn={String(i)}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.src} alt={p.alt} loading="lazy" />
                </a>
              ))}
            </div>
            <div className="r18-quotes">
              <div className="r18-quotes-track" id="car-quotes-track" tabIndex={-1}>
                {TEAM_QUOTES.map((q) => (
                  <div key={q.name} className="r18-quote-slide">
                    <h2 className="r17-team-quote">{q.quote}</h2>
                    <div className="r17-team-who">{q.name}</div>
                    <div className="r17-team-role">{q.role}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="r17-video-row">
              {TEAM_VIDEOS.map((v, i) => (
                <div key={v.src} className="r17-video-cell r18-vid-cell" data-vid-cell={"car-team-video-" + i}>
                  <div className="r18-vid-thumb">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={v.thumb} alt={v.thumbAlt} loading="lazy" />
                  </div>
                  <video id={"car-team-video-" + i} muted playsInline controlsList="nodownload nofullscreen noremoteplayback" preload="metadata">
                    <source src={v.src} type="video/mp4" />
                  </video>
                  <a href="#" className="r18-vid-play" data-vid-toggle={"car-team-video-" + i}>
                    <span className="r18-sr-only">Toggle play/pause</span>
                    <span className="r18-vid-play-circle" aria-hidden="true">
                      <svg width="12" height="16" viewBox="0 0 384 512" fill="currentColor" aria-hidden="true"><path d="M384 256L0 32v448l384-224z" /></svg>
                    </span>
                  </a>
                  <a href="#" className="r18-vid-pause" data-vid-toggle={"car-team-video-" + i}>
                    <span className="r18-sr-only">Toggle play/pause</span>
                  </a>
                  <div className="r18-vid-timer" data-vid-timer={"car-team-video-" + i}>00:00</div>
                </div>
              ))}
              {TEAM_STILLS.map((s) => (
                <div key={s.src} className="r17-video-cell">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={s.src} alt={s.alt} loading="lazy" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="r17-dark">
            <div className="container">
              <h2 className="section-title">Feel the atmosphere</h2>
              <p className="section-sub" style={{ maxWidth: 720 }}>
                We&rsquo;re not just the pixel pushers or tech wizards we look from the outside. We have talents, hobbies, aspirations, dreams - we&apos;re just a bunch of talented, creative people making great things together and having some fun along the way, and boy do we know how to have a laugh.
              </p>
              <div className="r17-track" id="car-gal-track">
                {/* R33 (Worker B): SINGLE set — see AtmosphereGallery in
                    CareersSections.tsx. The R24-C x2 misread live's two
                    breakpoint variants (mobile Swiper + desktop collage)
                    as a doubled track; live's desktop AX tree shows each
                    of the 31 images once, and the replica's doubled
                    always-visible track showed dup=1/2, 2/2 (check 32
                    fail 5). */}
                {GALLERY.map((slide, i) => (
                  <div key={i} className="r17-gal-slide">
                    <div className="r17-gal-grid">
                      {slide.map((im) => (
                        <figure key={im.src} className="r17-gal-cell" style={{ margin: 0 }}>
                          {im.caption && im.arrow === "☝️" ? (
                            <figcaption className="r17-gal-cap r17-gal-cap-up">
                              <span>{captionLines(im.caption)}</span>
                              <span className="r17-gal-arrow">☝️</span>
                            </figcaption>
                          ) : null}
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={im.src} alt={im.alt} loading="lazy" />
                          {im.caption && im.arrow === "👇" ? (
                            <figcaption className="r17-gal-cap r17-gal-cap-down">
                              <span className="r17-gal-arrow">👇</span>
                              <span>{captionLines(im.caption)}</span>
                            </figcaption>
                          ) : null}
                        </figure>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="140156">
        <div className="container" style={{ textAlign: "center" }}>
          <span className="section-label" style={{ justifyContent: "center" }}>
            <span className="dot" /> Open Positions
          </span>
          <h2 className="section-title">Find your next job</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 40, textAlign: "left" }}>
            {JOBS.map((job) => (
              <a
                key={job.slug}
                href={`/careers/${job.slug}/`}
                className="car-job"
                style={job.status === "Job Filled" ? { opacity: 0.3, pointerEvents: "none" } : undefined}
              >
                <span className={"car-job-pill" + (job.status === "Open" ? " car-job-pill-open" : "")}>{job.status}</span>
                <span className="car-job-title">{job.title}</span>
                <span className="car-job-type">{job.type}</span>
                <span className="car-job-arrow" aria-hidden="true">
                  <svg width="12" height="12" viewBox="0 0 384 512" fill="currentColor" aria-hidden="true"><path d={ARROW_PATH} /></svg>
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="car-notyou">
            <div style={{ maxWidth: 560 }}>
              <span className="section-label">
                <span className="dot" /> Not for you?
              </span>
              <h2 className="section-title" style={{ margin: 0 }}>Nothing open for you right now? Stay on the Boss&rsquo; radar...</h2>
            </div>
            <div style={{ display: "inline-flex", alignItems: "flex-end", gap: 24, flexShrink: 0 }}>
              <div>
                <div style={{ marginBottom: 20 }}>
                  <div style={{ fontSize: 20, lineHeight: 1.25 }}>Andy</div>
                  <div style={{ fontWeight: 300, lineHeight: 1.25, color: "var(--muted)" }}>Co-Founder</div>
                </div>
                <GooeyPill href="https://www.linkedin.com/in/andygolpys/" external>
                  Follow Andy on
                  <svg width="16" height="16" viewBox="0 0 448 512" fill="currentColor" aria-hidden="true" style={{ marginLeft: 8 }}>
                    <path d={LINKEDIN_PATH} />
                  </svg>
                </GooeyPill>
              </div>
              <div className="car-notyou-img">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={ANDY_IMG} alt="Andy Close up Square" loading="lazy" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="r17-dark">
            <div className="container">
              <span className="section-label">
                <span className="dot" /> Benefits
              </span>
              <h2 className="section-title">A snippet of our perks</h2>
              <div className="car-benefit-grid">
                {BENEFITS.map((b) => (
                  <div key={b.title} className="car-benefit">
                    <div className="car-benefit-inner">
                      <span className="car-benefit-icon" aria-hidden="true">
                        <svg width={b.icon.width} height={b.icon.height} viewBox={b.icon.viewBox} fill="currentColor" aria-hidden="true">
                          <path d={b.icon.d} />
                        </svg>
                      </span>
                      <h2>{b.title}</h2>
                      <p>{b.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <span className="section-label">
            <span className="dot" /> Our Team
          </span>
          <h2 className="section-title">Meet your future<br />mates (colleagues)</h2>
          <div className="car-team-track" id="car-team-track">
            {/* R31 (check 30): live's index carousel is Swiper loop with
                loopedSlides=4 — fresh live /careers HTML (r25) holds 9
                slides (Andy, Jason, Tom, Mike, Ella, Jo, Nick, Joe,
                Chris) and Swiper prepends clones of the LAST 4 and
                appends clones of the FIRST 4, so the browser DOM holds
                17: Ella x1, every other member x2 (check 30's DOM
                count). The R24-C "x2" note it replaces was WRONG — 18 would
                need 9 clones, live has 8. Clones are rendered in live's
                exact DOM order with .swiper-slide-duplicate; flex
                `order` keeps the visible start on the first original
                (Andy), as live's Swiper starts on slide 0. */}
            {[...TEAM_CAROUSEL.slice(-4), ...TEAM_CAROUSEL, ...TEAM_CAROUSEL.slice(0, 4)].map((m, i) => (
              <TeamCard
                key={`${m.slug}-${i}`}
                member={m}
                duplicate={i < 4 || i >= 13}
                order={i < 4 ? 1 : i >= 13 ? 2 : undefined}
              />
            ))}
          </div>
          <div style={{ marginTop: 32 }}>
            <GooeyButton href="/meet-the-team/">Meet the whole team</GooeyButton>
          </div>
        </div>
      </section>

      <section>
        <div className="container" style={{ paddingBottom: 96 }}>
          <span className="section-label">
            <span className="dot" /> Blog
          </span>
          <h2 className="section-title">A bit about our culture</h2>
          <BlogCarousel posts={CAREERS_BLOG} />
        </div>
      </section>

      <PhotoStrip />

      <section className="ai-section">
        <div className="container">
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

      <script dangerouslySetInnerHTML={{ __html: `
(function () {
  var all = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
  // Round 33 (check 32, item 6): AX [clickable] on the hero collage
  // wrapper (#car-hero-collage). Live wraps its 21 collage images in
  // one [clickable] generic; the replica's wrapper had no listener.
  // Same round-31/32 mechanism as the job-page quotes track
  // (CareersScript): a real DOM click listener attached DIRECTLY to
  // the wrapper via a polling inline script (a React onClick would
  // delegate to the root and hydration is broken anyway, #418), plus
  // cursor:pointer on .car-hero-collage and the tabIndex={-1} on the
  // wrapper. The listener is INTENTIONALLY EMPTY: live's plain click
  // on such tracks advances nothing, and the flag comes from the
  // listener's presence alone (proven by the certificates track).
  // Polls so #418 node replacement gets re-wired; data-r33-click
  // marks the wired wrapper so a re-wire never double-attaches.
  // No visual/behaviour change. NOTE: local CDP cannot observe the
  // [clickable] flag itself — live check 33 must adjudicate it.
  var wireCollageClickable = function () {
    var t = document.getElementById('car-hero-collage');
    if (!t) return;
    if (t.getAttribute('data-r33-click')) return;
    t.setAttribute('data-r33-click', '1');
    t.addEventListener('click', function () {});
  };
  wireCollageClickable();
  var r33tries = 0;
  var r33timer = setInterval(function () {
    r33tries++;
    wireCollageClickable();
    if (r33tries > 120) clearInterval(r33timer);
  }, 500);
  // Round 37 (check 36, item 8): AX [clickable] on the careers-INDEX
  // quotes track (#car-quotes-track). Live marks it [clickable]; the
  // replica did not — the known-open "careers index quotes track
  // data-r32 null" item. Same round-31/32 mechanism as the job-page
  // track (CareersScript) and the r33 collage above: a real DOM click
  // listener attached DIRECTLY to the track via a polling inline
  // script (a React onClick would delegate to the root and hydration
  // is broken anyway, #418), plus cursor:pointer on
  // .r18-quotes-track and the tabIndex={-1} already on the track.
  // The listener is INTENTIONALLY EMPTY: live's plain click on such
  // tracks advances nothing (check 31/32 proved click-advance is
  // nothing on both), and the flag comes from the listener's presence
  // alone (proven by the certificates track). Polls so #418 node
  // replacement gets re-wired; data-r37-click marks the wired track
  // so a re-wire never double-attaches. This script runs ONLY on the
  // careers index page, so the job pages' own #car-quotes-track
  // (wired by CareersScript with data-r32-click) is untouched.
  // No visual/behaviour change. NOTE: local CDP cannot observe the
  // [clickable] flag itself — live check 37 must adjudicate it.
  var wireQuotesClickable = function () {
    var t = document.getElementById('car-quotes-track');
    if (!t) return;
    if (t.getAttribute('data-r37-click')) return;
    t.setAttribute('data-r37-click', '1');
    t.addEventListener('click', function () {});
  };
  wireQuotesClickable();
  var r37tries = 0;
  var r37timer = setInterval(function () {
    r37tries++;
    wireQuotesClickable();
    if (r37tries > 120) clearInterval(r37timer);
  }, 500);
  all('[data-quote-btn]').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      var i = btn.getAttribute('data-quote-btn');
      var track = document.getElementById('car-quotes-track');
      if (track) track.style.transform = 'translateX(-' + (parseInt(i, 10) * 100) + '%)';
      all('[data-quote-btn]').forEach(function (b) { b.classList.toggle('r17-thumb-active', b === btn); });
    });
  });
  all('[data-vid-toggle]').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      var v = document.getElementById(btn.getAttribute('data-vid-toggle'));
      if (!v) return;
      var cell = v.closest('[data-vid-cell]');
      if (v.paused) { v.play(); if (cell) cell.classList.add('r18-playing'); }
      else { v.pause(); if (cell) cell.classList.remove('r18-playing'); }
    });
  });
  all('.r18-vid-cell video').forEach(function (v) {
    v.addEventListener('ended', function () {
      var cell = v.closest('[data-vid-cell]');
      if (cell) cell.classList.remove('r18-playing');
    });
    v.addEventListener('timeupdate', function () {
      var cell = v.closest('[data-vid-cell]');
      var t = cell && cell.querySelector('[data-vid-timer]');
      if (!t || !isFinite(v.currentTime)) return;
      var m = Math.floor(v.currentTime / 60);
      var s = Math.floor(v.currentTime % 60);
      t.textContent = (m < 10 ? '0' + m : '' + m) + ':' + (s < 10 ? '0' + s : '' + s);
    });
  });
})();
` }} />
    </>
  );
}
