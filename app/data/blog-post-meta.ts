// Per-post metadata extracted from the LIVE madebyshape.co.uk post pages
// (2026-12-08): author byline, publish date, age-banner years, hero photo,
// related-article slugs and inline article images. heroImage is null where
// the live hero could not be isolated — the page then falls back to the
// post's blog-index image (the same image the live card uses).
export type BlogPostMeta = {
  author: string;
  authorRole: string;
  authorImg: string;
  datePublished: string;
  bannerYears: number | null;
  heroImage: string | null;
  related: string[];
  inlineImages: string[];
};

export const BLOG_POST_META: Record<string, BlogPostMeta> = {
  "7-pre-launch-checks-for-websites-serving-customers-in-multiple-countries": {
    author: "Mike Ashurst",
    authorRole: "Designer",
    authorImg: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Mike-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887833&s=2d6cfc9c140e08640639b25fcffb9cc3",
    datePublished: "2026-10-23T10:18:00+01:00",
    bannerYears: null,
    heroImage: null,
    related: ["shape-wrapped-2026-a-year-at-madebyshape", "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing", "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio", "selling-off-plan-online-is-a-branding-job-not-a-listings-job", "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring", "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"],
    inlineImages: ["https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-44.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143440&s=073adebbd4bec23d70318499111b3e52", "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-HR-115.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604333654&s=ef4670996c1e127e2d9c60d80fd4af27", "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-188.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143459&s=58187874b3cd42095dd75277a89bb27d", "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-157.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604333884&s=906d034c36626074c286d2513a16a4d6"],
  },
  "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring": {
    author: "Jo Edwards",
    authorRole: "Web Developer",
    authorImg: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Jo-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887836&s=54f4f10120b232fed00a48967b08131f",
    datePublished: "2026-11-04T11:06:00+00:00",
    bannerYears: null,
    heroImage: null,
    related: ["shape-wrapped-2026-a-year-at-madebyshape", "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing", "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio", "selling-off-plan-online-is-a-branding-job-not-a-listings-job", "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe", "7-pre-launch-checks-for-websites-serving-customers-in-multiple-countries"],
    inlineImages: ["https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-44.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143440&s=073adebbd4bec23d70318499111b3e52", "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-HR-115.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604333654&s=ef4670996c1e127e2d9c60d80fd4af27", "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-188.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143459&s=58187874b3cd42095dd75277a89bb27d", "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-157.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604333884&s=906d034c36626074c286d2513a16a4d6"],
  },
  "designing-an-itinerary-page-for-a-rhine-river-trip": {
    author: "Tom Pickering",
    authorRole: "Web Developer",
    authorImg: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Tom-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887830&s=efe125ff30bf157bc94bd09057eb350e",
    datePublished: "2026-10-21T00:00:00+01:00",
    bannerYears: null,
    heroImage: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-94.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604392524&s=26c29f877dd4bda1ba6b8ba0cd790794",
    related: ["shape-wrapped-2026-a-year-at-madebyshape", "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing", "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio", "selling-off-plan-online-is-a-branding-job-not-a-listings-job", "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring", "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"],
    inlineImages: ["https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Rhine-river-picture-with-water-surrounding.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1794911473&s=ea5c50bb9e041c6430e7b99a223b1684", "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-72.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706011788&s=16ac487a5898df372f52f40574ff03be", "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-222.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143511&s=c390c69d75455c1517b4deb86512370b", "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-48.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143449&s=e8baef7c87368691cf3174df92f45ae2"],
  },
  "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio": {
    author: "Mike Ashurst",
    authorRole: "Designer",
    authorImg: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Mike-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887833&s=2d6cfc9c140e08640639b25fcffb9cc3",
    datePublished: "2026-11-13T10:00:00+00:00",
    bannerYears: null,
    heroImage: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-HR-115.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604333654&s=14b1c0251b0a27466577c54aefe75ad0",
    related: ["shape-wrapped-2026-a-year-at-madebyshape", "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing", "selling-off-plan-online-is-a-branding-job-not-a-listings-job", "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring", "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe", "7-pre-launch-checks-for-websites-serving-customers-in-multiple-countries"],
    inlineImages: ["https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Bonifacio-harbour-filled-with-boats.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1794910929&s=2309c71a7f3ab28a92aaacd8fa798257", "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-194.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143471&s=252f2b5f8f7161dcb9e75edd6e06b397", "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-219.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143506&s=040aa0e7024027cbcac1abbcc1691c9c", "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-98.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706013023&s=734e42ec579a1bce70f94031475d7f28"],
  },
  "how-small-businesses-can-align-seo-and-content-marketing-to-build-brand-visibility": {
    author: "Joe Buckley",
    authorRole: "Web developer",
    authorImg: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Joe-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887835&s=904218bcb9e5773fa64f8c7fe6cb8b27",
    datePublished: "2026-10-14T10:56:00+01:00",
    bannerYears: null,
    heroImage: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Shape-Web-Design-Agency.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1662976055&s=3593aeb2ad5d40dd71f1369955a8e5fa",
    related: ["shape-wrapped-2026-a-year-at-madebyshape", "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing", "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio", "selling-off-plan-online-is-a-branding-job-not-a-listings-job", "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring", "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"],
    inlineImages: ["https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-44.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143440&s=073adebbd4bec23d70318499111b3e52", "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-HR-115.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604333654&s=ef4670996c1e127e2d9c60d80fd4af27", "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-188.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143459&s=58187874b3cd42095dd75277a89bb27d", "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-157.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604333884&s=906d034c36626074c286d2513a16a4d6"],
  },
  "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing": {
    author: "Tom Pickering",
    authorRole: "Web Developer",
    authorImg: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Tom-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887830&s=efe125ff30bf157bc94bd09057eb350e",
    datePublished: "2026-11-20T11:39:00+00:00",
    bannerYears: null,
    heroImage: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-44.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143440&s=e354bced957f086877c652fdb179b010",
    related: ["shape-wrapped-2026-a-year-at-madebyshape", "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio", "selling-off-plan-online-is-a-branding-job-not-a-listings-job", "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring", "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe", "7-pre-launch-checks-for-websites-serving-customers-in-multiple-countries"],
    inlineImages: ["https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/laptop-design-keyboard.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1795174651&s=0e0add786069dd8953d18088c8ac8d8a", "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-91.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143356&s=bc21c3c1996f8027d0a893ce33b98d3e", "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-221.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143509&s=663bbe1d3edd90a6b88594349989b0e2", "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-193.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143469&s=54162762f18ed6f43f78e19854b1deb9"],
  },
  "how-to-choose-a-web-design-and-ux-agency-in-london": {
    author: "Steph Farrow",
    authorRole: "Content Creator",
    authorImg: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/portrait/profile-placeholder.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887123&s=6e7145ddc30405cc18849a47d271420f",
    datePublished: "2026-08-26T09:15:00+01:00",
    bannerYears: null,
    heroImage: null,
    related: ["shape-wrapped-2026-a-year-at-madebyshape", "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing", "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio", "selling-off-plan-online-is-a-branding-job-not-a-listings-job", "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring", "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"],
    inlineImages: ["https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-212.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143494&s=f0816682ddf29b7114cc9c2857711724", "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-44.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143440&s=073adebbd4bec23d70318499111b3e52", "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-HR-115.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604333654&s=ef4670996c1e127e2d9c60d80fd4af27", "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-188.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143459&s=58187874b3cd42095dd75277a89bb27d"],
  },
  "our-culture-our-value-our-studio": {
    author: "Natasia Rubin",
    authorRole: "Content Writer",
    authorImg: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Natasia-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887831&s=a5a3a13d003684dc2756d9db436a4788",
    datePublished: "2021-06-15T09:51:00+01:00",
    bannerYears: 5,
    heroImage: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-94.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604392524&s=26c29f877dd4bda1ba6b8ba0cd790794",
    related: ["shape-wrapped-2026-a-year-at-madebyshape", "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing", "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio", "selling-off-plan-online-is-a-branding-job-not-a-listings-job", "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring", "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"],
    inlineImages: ["https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-166.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604333780&s=5132b4ddad7aea4ee861b9ea8fa5db46", "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-114.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604334343&s=bdbe9e227043a2f4a5b81f60d2c400b6", "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-44.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143440&s=073adebbd4bec23d70318499111b3e52", "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-HR-115.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604333654&s=ef4670996c1e127e2d9c60d80fd4af27"],
  },
  "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe": {
    author: "Tom Pickering",
    authorRole: "Web Developer",
    authorImg: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Tom-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887830&s=efe125ff30bf157bc94bd09057eb350e",
    datePublished: "2026-10-29T10:33:00+00:00",
    bannerYears: null,
    heroImage: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-157.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604333884&s=659ffda77733c8edbe5931a2ca230e5c",
    related: ["shape-wrapped-2026-a-year-at-madebyshape", "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing", "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio", "selling-off-plan-online-is-a-branding-job-not-a-listings-job", "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring", "7-pre-launch-checks-for-websites-serving-customers-in-multiple-countries"],
    inlineImages: ["https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-44.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143440&s=073adebbd4bec23d70318499111b3e52", "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-HR-115.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604333654&s=ef4670996c1e127e2d9c60d80fd4af27", "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-188.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143459&s=58187874b3cd42095dd75277a89bb27d", "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-232.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143374&s=cb75a87b99fcf230d3febb69da66b9f4"],
  },
  "practical-ways-to-run-a-remote-first-creative-studio": {
    author: "Mike Ashurst",
    authorRole: "Designer",
    authorImg: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Mike-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887833&s=2d6cfc9c140e08640639b25fcffb9cc3",
    datePublished: "2026-07-30T11:04:00+01:00",
    bannerYears: null,
    heroImage: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/Empty-Studio/Shape-April-2022-HR-24.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651142724&s=2fe7232a1c87a0d9c3051bd99247740e",
    related: ["shape-wrapped-2026-a-year-at-madebyshape", "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing", "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio", "selling-off-plan-online-is-a-branding-job-not-a-listings-job", "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring", "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"],
    inlineImages: ["https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/Empty-Studio/Shape-April-2022-HR-199.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651142742&s=92f21026cf88e83e7b46cd80eaa8be21", "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-193.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143469&s=54162762f18ed6f43f78e19854b1deb9", "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-32.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143423&s=8c08dbcc35cce5edfc2362b137da43f4", "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-91.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143356&s=bc21c3c1996f8027d0a893ce33b98d3e"],
  },
  "proven-strategies-to-stay-on-top-of-google-search-rankings": {
    author: "Steph Farrow",
    authorRole: "Content Creator",
    authorImg: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/portrait/profile-placeholder.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887123&s=6e7145ddc30405cc18849a47d271420f",
    datePublished: "2026-08-11T09:15:00+01:00",
    bannerYears: null,
    heroImage: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-75.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604392867&s=2704bb20c8ff4bd198386e2181c9c287",
    related: ["shape-wrapped-2026-a-year-at-madebyshape", "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing", "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio", "selling-off-plan-online-is-a-branding-job-not-a-listings-job", "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring", "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"],
    inlineImages: ["https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-95.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604392499&s=be5b83f26d0e4e400587360b87c64961", "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-44.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143440&s=073adebbd4bec23d70318499111b3e52", "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-HR-115.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604333654&s=ef4670996c1e127e2d9c60d80fd4af27", "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-188.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143459&s=58187874b3cd42095dd75277a89bb27d"],
  },
  "selling-off-plan-online-is-a-branding-job-not-a-listings-job": {
    author: "Nick Kingan",
    authorRole: "Web Developer",
    authorImg: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Nick-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887829&s=37034fd9eec8db8e3b8fe951ac127ce4",
    datePublished: "2026-11-06T10:00:00+00:00",
    bannerYears: null,
    heroImage: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-188.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143459&s=8df572dfc7c6f7ebf82d6d87ab43a25c",
    related: ["shape-wrapped-2026-a-year-at-madebyshape", "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing", "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio", "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring", "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe", "7-pre-launch-checks-for-websites-serving-customers-in-multiple-countries"],
    inlineImages: ["https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Burj-Khalifa-Dubai-skyline.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1794911980&s=6ab3f8b8d00c4f9f2555b71ae6c5738b", "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-82.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143343&s=413242a15409e97628668f2bea21a5c9", "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-58.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143312&s=9c2728518492c741a4bbbc4084c4c66c", "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-193.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143469&s=54162762f18ed6f43f78e19854b1deb9"],
  },
  "shape-wrapped-2026-a-year-at-madebyshape": {
    author: "Kerry Hounslea",
    authorRole: "Content Writer",
    authorImg: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Kerry-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887834&s=7d61d7b2d62392632757028ff68e1bdc",
    datePublished: "2026-12-07T10:00:00+00:00",
    bannerYears: null,
    heroImage: null,
    related: ["how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing", "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio", "selling-off-plan-online-is-a-branding-job-not-a-listings-job", "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring", "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe", "7-pre-launch-checks-for-websites-serving-customers-in-multiple-countries"],
    inlineImages: ["https://made-byshape.transforms.svdcdn.com/production/uploads/images/IMG_1843.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1796736593&s=485a667436a230fbbdd33ea5f942e49c", "https://made-byshape.transforms.svdcdn.com/production/uploads/images/IMG_1845.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1796736590&s=34a9a0f8045c8e32ccfccef84c76a59f", "https://made-byshape.transforms.svdcdn.com/production/uploads/images/IMG_1864.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1796736595&s=36a7ba39500a4b75ac5305e99d6c6b5d", "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/IMG_1827.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1796737781&s=7b2c8d84f935ed9fc7b3184ba1dc0bac"],
  },
  "testing-shopify-currency-switching-from-toronto-and-sydney": {
    author: "Nick Kingan",
    authorRole: "Web Developer",
    authorImg: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Nick-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887829&s=37034fd9eec8db8e3b8fe951ac127ce4",
    datePublished: "2026-10-02T10:00:00+01:00",
    bannerYears: null,
    heroImage: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/shopify-on-laptop.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1792656986&s=d67055043554dbba54ff575a4d7faefe",
    related: ["shape-wrapped-2026-a-year-at-madebyshape", "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing", "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio", "selling-off-plan-online-is-a-branding-job-not-a-listings-job", "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring", "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"],
    inlineImages: ["https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-44.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143440&s=073adebbd4bec23d70318499111b3e52", "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-HR-115.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604333654&s=ef4670996c1e127e2d9c60d80fd4af27", "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-188.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143459&s=58187874b3cd42095dd75277a89bb27d", "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-157.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604333884&s=906d034c36626074c286d2513a16a4d6"],
  },
  "the-best-ai-tools-for-launching-a-new-business": {
    author: "Mike Ashurst",
    authorRole: "Designer",
    authorImg: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Mike-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887833&s=2d6cfc9c140e08640639b25fcffb9cc3",
    datePublished: "2026-08-24T11:17:00+01:00",
    bannerYears: null,
    heroImage: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/female-working-on-desktop.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1759237971&s=3433754be8f30788ea1b51582e543e32",
    related: ["shape-wrapped-2026-a-year-at-madebyshape", "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing", "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio", "selling-off-plan-online-is-a-branding-job-not-a-listings-job", "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring", "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"],
    inlineImages: ["https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-44.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143440&s=073adebbd4bec23d70318499111b3e52", "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-HR-115.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604333654&s=ef4670996c1e127e2d9c60d80fd4af27", "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-188.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143459&s=58187874b3cd42095dd75277a89bb27d", "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-157.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604333884&s=906d034c36626074c286d2513a16a4d6"],
  },
  "the-day-we-nearly-let-a-coding-agent-push-to-live": {
    author: "Jo Edwards",
    authorRole: "Web Developer",
    authorImg: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Jo-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887836&s=54f4f10120b232fed00a48967b08131f",
    datePublished: "2026-10-22T09:39:00+01:00",
    bannerYears: null,
    heroImage: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/ai-robot-hands.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1792657222&s=3c22c1fadfffeab24df1354c12910eb3",
    related: ["shape-wrapped-2026-a-year-at-madebyshape", "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing", "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio", "selling-off-plan-online-is-a-branding-job-not-a-listings-job", "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring", "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"],
    inlineImages: ["https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-44.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143440&s=073adebbd4bec23d70318499111b3e52", "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-HR-115.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604333654&s=ef4670996c1e127e2d9c60d80fd4af27", "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-188.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143459&s=58187874b3cd42095dd75277a89bb27d", "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-157.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604333884&s=906d034c36626074c286d2513a16a4d6"],
  },
  "the-most-important-steps-in-a-successful-ai-transformation": {
    author: "Steph Farrow",
    authorRole: "Content Creator",
    authorImg: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/portrait/profile-placeholder.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887123&s=6e7145ddc30405cc18849a47d271420f",
    datePublished: "2026-08-26T09:15:00+01:00",
    bannerYears: null,
    heroImage: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-55.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143310&s=b9cb7f33113c0319cb6f5992b6f24aa0",
    related: ["shape-wrapped-2026-a-year-at-madebyshape", "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing", "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio", "selling-off-plan-online-is-a-branding-job-not-a-listings-job", "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring", "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"],
    inlineImages: ["https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-216.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143500&s=643a0c4088b9a7b8db157569eb2adc04", "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-44.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143440&s=073adebbd4bec23d70318499111b3e52", "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-HR-115.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604333654&s=ef4670996c1e127e2d9c60d80fd4af27", "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-188.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143459&s=58187874b3cd42095dd75277a89bb27d"],
  },
  "types-of-clients-we-want-to-work-with": {
    author: "Andy Golpys",
    authorRole: "Co-Founder",
    authorImg: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Andy-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887838&s=ae4d9ca6a39b5c1b2fab75687820c86f",
    datePublished: "2021-08-28T21:42:00+01:00",
    bannerYears: 5,
    heroImage: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Natasia/DSC08632-low.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1625136300&s=12bbc98f14567170b8563c33604fe278",
    related: ["shape-wrapped-2026-a-year-at-madebyshape", "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing", "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio", "selling-off-plan-online-is-a-branding-job-not-a-listings-job", "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring", "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"],
    inlineImages: ["https://made-byshape.transforms.svdcdn.com/production/uploads/images/Natasia/DSC08623-low.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1625136298&s=64a3d3ce407195afd8e04a19232bed0d", "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-44.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143440&s=073adebbd4bec23d70318499111b3e52", "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-HR-115.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604333654&s=ef4670996c1e127e2d9c60d80fd4af27", "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-188.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143459&s=58187874b3cd42095dd75277a89bb27d"],
  },
  "what-makes-a-good-website-12-things-we-look-for-as-web-designers": {
    author: "Kerry Hounslea",
    authorRole: "Content Writer",
    authorImg: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Kerry-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887834&s=7d61d7b2d62392632757028ff68e1bdc",
    datePublished: "2026-09-23T10:00:00+01:00",
    bannerYears: null,
    heroImage: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-32.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143423&s=bbc3048e1b224c0177142c8efc6fdd54",
    related: ["shape-wrapped-2026-a-year-at-madebyshape", "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing", "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio", "selling-off-plan-online-is-a-branding-job-not-a-listings-job", "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring", "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"],
    inlineImages: ["https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-98.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706013023&s=734e42ec579a1bce70f94031475d7f28", "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-191.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143465&s=acebef58805afe919f95af7d7540f5c5", "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Projects/Millennium-Care/website-new.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1674032396&s=c83ea4a962b91b68fa4d801eb899b71d", "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Projects/Millennium-Care/Website-old.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1674032381&s=123ef4ffd19569dfd452df4fe4143bba"],
  },
  "why-arent-there-more-female-web-developers": {
    author: "Andy Golpys",
    authorRole: "Co-Founder",
    authorImg: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Andy-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887838&s=ae4d9ca6a39b5c1b2fab75687820c86f",
    datePublished: "2017-07-13T09:48:00+01:00",
    bannerYears: 9,
    heroImage: "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/female-web-developer.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751695&s=c61e2d75f1f3300d1f67f1e987041bb2",
    related: ["shape-wrapped-2026-a-year-at-madebyshape", "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing", "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio", "selling-off-plan-online-is-a-branding-job-not-a-listings-job", "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring", "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"],
    inlineImages: ["https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-44.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143440&s=073adebbd4bec23d70318499111b3e52", "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-HR-115.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604333654&s=ef4670996c1e127e2d9c60d80fd4af27", "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-188.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143459&s=58187874b3cd42095dd75277a89bb27d", "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-157.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604333884&s=906d034c36626074c286d2513a16a4d6"],
  },
  "why-charity-donate-pages-shouldnt-leave-your-website": {
    author: "Tom Pickering",
    authorRole: "Web Developer",
    authorImg: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Tom-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887830&s=efe125ff30bf157bc94bd09057eb350e",
    datePublished: "2026-10-08T10:00:00+01:00",
    bannerYears: null,
    heroImage: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/man-staring-at-phone.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1792656639&s=eb20cf2085daadbe77afccfb14060695",
    related: ["shape-wrapped-2026-a-year-at-madebyshape", "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing", "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio", "selling-off-plan-online-is-a-branding-job-not-a-listings-job", "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring", "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"],
    inlineImages: ["https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-44.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143440&s=073adebbd4bec23d70318499111b3e52", "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-HR-115.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604333654&s=ef4670996c1e127e2d9c60d80fd4af27", "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-188.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143459&s=58187874b3cd42095dd75277a89bb27d", "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-157.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604333884&s=906d034c36626074c286d2513a16a4d6"],
  },
  "why-did-rise-at-seven-choose-madebyshape": {
    author: "Andy Golpys",
    authorRole: "Co-Founder",
    authorImg: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Andy-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887838&s=ae4d9ca6a39b5c1b2fab75687820c86f",
    datePublished: "2025-07-08T10:00:00+01:00",
    bannerYears: null,
    heroImage: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Rise-x-Shape/risexshape-team.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1752042228&s=5eff51fdd8af26ee9a9ebabe93fe1bc8",
    related: ["the-ethos-behind-madebyshape-the-core-values-that-shape-us", "the-best-branding-agencies-for-small-businesses", "a-peek-into-madebyshapes-environment", "shape-take-on-the-yorkshire-three-peaks-challenge-for-the-christie", "the-best-web-design-agencies-to-work-for-in-the-uk"],
    inlineImages: ["https://made-byshape.transforms.svdcdn.com/production/uploads/images/Rise-x-Shape/carrie-rose-thumb.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1752044442&s=616b3b6b88334e70d6a971e5cdb2699b", "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Rise-x-Shape/carrie-rosexandy-golpys-1.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1752045240&s=a134b180f28909f87afd6c50ab20260a", "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Rise-x-Shape/carrie-rosexandy-golpys-2.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1752045490&s=eb7ab5e600a4ff33b2682cb57a76ed22", "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-97.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143363&s=8ffaee57525a38fa980ee873f5f22d68"],
  },
  "why-ecommerce-is-the-future-of-retail": {
    author: "Jo Edwards",
    authorRole: "Web Developer",
    authorImg: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Jo-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887836&s=54f4f10120b232fed00a48967b08131f",
    datePublished: "2020-12-29T09:07:00+00:00",
    bannerYears: 6,
    heroImage: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/ipad-ecommerce.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1608194867&s=46a4b0b78f1ba83f7abc329be5851a14",
    related: ["shape-wrapped-2026-a-year-at-madebyshape", "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing", "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio", "selling-off-plan-online-is-a-branding-job-not-a-listings-job", "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring", "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"],
    inlineImages: ["https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/logos-stats.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1608215373&s=c5bb0148751ddfe3f204b19e16272cb0", "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/ecommerce-graph.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1608131529&s=b12a030f9b982ce9de6da03c61033b9e", "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/painters-world-graph.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1608221505&s=ebc2a10079b10db43e01a4f05e65834a", "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/mysa-graph.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1608222004&s=785fb022f637b8abc502c6b7a466d9ef"],
  },
  "why-every-agency-should-give-their-team-two-weeks-off-at-christmas": {
    author: "Kerry Hounslea",
    authorRole: "Content Writer",
    authorImg: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Kerry-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887834&s=7d61d7b2d62392632757028ff68e1bdc",
    datePublished: "2026-01-27T10:00:00+00:00",
    bannerYears: null,
    heroImage: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/4O2A1377_2026-01-27-112953_fzpd.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769513393&s=39b7c324af23f27c9eb4f0a19ea2d244",
    related: ["shape-wrapped-2026-a-year-at-madebyshape", "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing", "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio", "selling-off-plan-online-is-a-branding-job-not-a-listings-job", "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring", "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"],
    inlineImages: ["https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/4O2A1461.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769534310&s=d408a9193e7df03e3729975cdf4aef37", "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/4O2A1166.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769534329&s=f5c13333cb91fb0ccc9b7257b66c4164", "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Ella/IMG_8743.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769522431&s=6626deccfc1ec6232f24c210279fd03c", "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Christmas-2025/Ella/IMG_8870.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769522386&s=8a21056f54ad64044145bcd9cf966c7c"],
  },
  "why-havent-we-upscaled-our-web-design-business": {
    author: "Andy Golpys",
    authorRole: "Co-Founder",
    authorImg: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Andy-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887838&s=ae4d9ca6a39b5c1b2fab75687820c86f",
    datePublished: "2019-04-03T11:18:00+01:00",
    bannerYears: 8,
    heroImage: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-112.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604312568&s=d7567dde20c65b11d5e13bbad8062e02",
    related: ["everything-you-need-to-know-about-hiring-a-branding-agency-in-2024", "showcasing-what-we-can-do-branding-projects-before-and-after", "joe-buckley-why-i-chose-shape", "craft-cms-vs-wordpress", "springboard-supplies-a-fresh-new-brand-identity-shopify-store"],
    inlineImages: ["https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-106.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604312935&s=2d9f0fd68ca6a9a99492b3005d07cf76", "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-111.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604334374&s=1438fcd5eab13b4a35a61efbdba35c55", "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-124.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604313822&s=b3d4bc2577b412e19fc17d0ee0b6774e", "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Hiring-a-Branding-Agency-in-2023.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1709569211&s=c77f08fd7fbbe5542ac80320403b0c63"],
  },
  "why-i-asked-for-work-experience-after-5-years-in-the-industry": {
    author: "Jo Edwards",
    authorRole: "Web Developer",
    authorImg: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Jo-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887836&s=54f4f10120b232fed00a48967b08131f",
    datePublished: "2019-09-08T00:00:00+01:00",
    bannerYears: 7,
    heroImage: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/lifestyleImages/Joanne-Edwards.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751457&s=7af77e30de70799509fd55c9fe6e4598",
    related: ["a-day-in-the-life-of-a-digital-designer", "alex-smith-my-time-working-on-placement-at-shape", "the-differences-between-university-and-a-studio-environment", "kirsty-meredith-new-project-manager-at-madebyshape", "abbie-johnson-worthwhile-work-experience"],
    inlineImages: ["https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/A-day-in-the-life-of-a-Digital-Designer/Thumbnail.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751485&s=23b6e28ee72e348bfa2b352398d8ea0a", "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Blog/alexsmith-shape-header.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751879&s=ce7a7e5d9c8f93e69f83e6c58812957b", "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/kirsty-2.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751700&s=8026701ea1f07b60de221fb49fcf1808", "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Blog/Kirsty/Kirsty-Intro-Header.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597752064&s=bd04db960fcf5bba38c1bdf6299cf46e"],
  },
  "why-i-chose-to-work-for-a-small-design-agency": {
    author: "Ella Dawson",
    authorRole: "Brand Designer",
    authorImg: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Ella-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704886333&s=a42cb88c7f143d46b7fc7fa41b71ce4b",
    datePublished: "2020-09-30T14:59:00+01:00",
    bannerYears: 6,
    heroImage: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Ella-Small-Agency.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1652349998&s=e28ad0385d2e73df2ec5088cf47f21e3",
    related: ["shape-wrapped-2026-a-year-at-madebyshape", "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing", "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio", "selling-off-plan-online-is-a-branding-job-not-a-listings-job", "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring", "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"],
    inlineImages: ["https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-98.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706013023&s=734e42ec579a1bce70f94031475d7f28", "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/Empty-Studio/Shape-April-2022-HR-21.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651142717&s=99780699107be594d969570ebb85b49a", "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-77.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143335&s=45b06c4d8e5190497820e32b05c50666", "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/Empty-Studio/Shape-April-2022-HR-12.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706012481&s=0946d452ef61a73244f850d80a27f3e2"],
  },
  "why-i-enjoy-working-at-madebyshape": {
    author: "Mike Ashurst",
    authorRole: "Designer",
    authorImg: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Mike-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887833&s=2d6cfc9c140e08640639b25fcffb9cc3",
    datePublished: "2018-08-20T12:41:00+01:00",
    bannerYears: 8,
    heroImage: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-101.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604334520&s=cda149a3c1f3e7f84e35bc3be257f289",
    related: ["shape-wrapped-2026-a-year-at-madebyshape", "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing", "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio", "selling-off-plan-online-is-a-branding-job-not-a-listings-job", "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring", "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"],
    inlineImages: ["https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/InsideOut-1.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751703&s=04bba919c1e029c2451ac76540046f3a", "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/InsideOut-2.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751702&s=ccdd04ad9d7b3a27a1332660a2fb100f", "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/InsideOut-3.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751703&s=4ceb8db1f063b8015098eed6a4e36b43", "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Rachel-Bates-responsive.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751683&s=8ffb4d8e7cfe8628f484d359354d2fbc"],
  },
  "why-is-our-concept-conversion-rate-so-high": {
    author: "Andy Golpys",
    authorRole: "Co-Founder",
    authorImg: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Andy-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887838&s=ae4d9ca6a39b5c1b2fab75687820c86f",
    datePublished: "2017-03-28T12:57:00+01:00",
    bannerYears: 10,
    heroImage: null,
    related: ["shape-wrapped-2026-a-year-at-madebyshape", "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing", "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio", "selling-off-plan-online-is-a-branding-job-not-a-listings-job", "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring", "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"],
    inlineImages: ["https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-44.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143440&s=073adebbd4bec23d70318499111b3e52", "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-HR-115.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604333654&s=ef4670996c1e127e2d9c60d80fd4af27", "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-188.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143459&s=58187874b3cd42095dd75277a89bb27d", "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-157.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604333884&s=906d034c36626074c286d2513a16a4d6"],
  },
  "why-our-studio-just-outside-of-manchester-works-for-us": {
    author: "Andy Golpys",
    authorRole: "Co-Founder",
    authorImg: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Andy-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887838&s=ae4d9ca6a39b5c1b2fab75687820c86f",
    datePublished: "2017-12-06T11:54:00+00:00",
    bannerYears: 9,
    heroImage: "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/web-design-manchester-21.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604416875&s=7e6fc7fa192043ba449cbe9cac14981b",
    related: ["shape-wrapped-2026-a-year-at-madebyshape", "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing", "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio", "selling-off-plan-online-is-a-branding-job-not-a-listings-job", "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring", "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"],
    inlineImages: ["https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-128.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604334188&s=1861d3df9f055dd8f7de67d7597fc3d1", "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-100.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604333633&s=ac16665782a2e038a7845727e58f92ba", "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-171.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604333712&s=58842f155ab29193ce0dcf10dd219c38", "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-166.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604333780&s=5132b4ddad7aea4ee861b9ea8fa5db46"],
  },
  "why-we-design-desktop-first-and-why-your-mobile-website-wont-suffer-because-of-it": {
    author: "Kerry Hounslea",
    authorRole: "Content Writer",
    authorImg: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Kerry-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887834&s=7d61d7b2d62392632757028ff68e1bdc",
    datePublished: "2026-08-27T10:00:00+01:00",
    bannerYears: null,
    heroImage: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-211.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143493&s=f616bc5259d9074c991810d1a8a84695",
    related: ["shape-wrapped-2026-a-year-at-madebyshape", "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing", "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio", "selling-off-plan-online-is-a-branding-job-not-a-listings-job", "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring", "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"],
    inlineImages: ["https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-90.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143354&s=4544984d771f3f6f4a8f45ba970e0e25", "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-44.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143440&s=073adebbd4bec23d70318499111b3e52", "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-HR-115.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604333654&s=ef4670996c1e127e2d9c60d80fd4af27", "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-188.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143459&s=58187874b3cd42095dd75277a89bb27d"],
  },
  "why-we-love-craft-commerce": {
    author: "Jason Mayo",
    authorRole: "Co-Founder",
    authorImg: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Jay-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.4724&fp-y=0.5&dm=1704886269&s=90df13b4df719032365bf31f13a3fd1a",
    datePublished: "2016-10-04T10:02:00+01:00",
    bannerYears: 10,
    heroImage: "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Blog/blog-craft-commerce-header.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751897&s=3202e20cb1fbd8563d7dca9f1719aedc",
    related: ["craft-commerce-tutorial-video", "shopify-vs-craft-commerce", "best-fashion-ecommerce-shopify-websites", "craft-cms-3-server-requirements", "the-benefits-of-using-craft-cms"],
    inlineImages: ["https://made-byshape.transforms.svdcdn.com/production/uploads/images/Craft-Commerce-Walkthrough-Video-Thumbnail-2.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1625757482&s=ccc7193a587245c21228109b1cc6f3b3", "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Shopify-vs-Craft-Commerce.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1709569880&s=e2c9e39913fb6a65f1c4f163116331d7", "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Top-5-shopfiy-websites/Top-5-best-fashion-eCommerce-Shopify-websites.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751562&s=4015c16aabed128a09b5577884d423bc", "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Craft-CMS-3-Server-Requirements/Craft-CMS-3-Server-Requirements-Square.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1643881558&s=53169ab3aafb79c7d743b1e5a8c5b1d0"],
  },
  "why-we-love-dribbble": {
    author: "Mike Ashurst",
    authorRole: "Designer",
    authorImg: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Mike-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887833&s=2d6cfc9c140e08640639b25fcffb9cc3",
    datePublished: "2015-11-24T06:00:00+00:00",
    bannerYears: 11,
    heroImage: "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Blog/dribbble_header.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751894&s=ff3e4fbbf616d03bbd853d1858ecd5b9",
    related: ["shape-wrapped-2026-a-year-at-madebyshape", "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing", "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio", "selling-off-plan-online-is-a-branding-job-not-a-listings-job", "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring", "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"],
    inlineImages: ["https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-44.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143440&s=073adebbd4bec23d70318499111b3e52", "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-HR-115.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604333654&s=ef4670996c1e127e2d9c60d80fd4af27", "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-188.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143459&s=58187874b3cd42095dd75277a89bb27d", "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-157.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604333884&s=906d034c36626074c286d2513a16a4d6"],
  },
  "why-we-love-loom-video-recorder": {
    author: "Natasia Rubin",
    authorRole: "Content Writer",
    authorImg: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Natasia-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887831&s=a5a3a13d003684dc2756d9db436a4788",
    datePublished: "2022-02-15T12:44:00+00:00",
    bannerYears: 5,
    heroImage: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Why-we-love-loom.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1644933653&s=04c635c3698522699250437bc429d35b",
    related: ["shape-wrapped-2026-a-year-at-madebyshape", "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing", "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio", "selling-off-plan-online-is-a-branding-job-not-a-listings-job", "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring", "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"],
    inlineImages: ["https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-44.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143440&s=073adebbd4bec23d70318499111b3e52", "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-HR-115.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604333654&s=ef4670996c1e127e2d9c60d80fd4af27", "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-188.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143459&s=58187874b3cd42095dd75277a89bb27d", "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-157.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604333884&s=906d034c36626074c286d2513a16a4d6"],
  },
  "why-we-prefer-to-use-figma-instead-of-sketch": {
    author: "Mike Ashurst",
    authorRole: "Designer",
    authorImg: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Mike-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887833&s=2d6cfc9c140e08640639b25fcffb9cc3",
    datePublished: "2022-01-27T00:00:00+00:00",
    bannerYears: 5,
    heroImage: null,
    related: ["shape-wrapped-2026-a-year-at-madebyshape", "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing", "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio", "selling-off-plan-online-is-a-branding-job-not-a-listings-job", "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring", "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"],
    inlineImages: ["https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Why-we-prefer-to-use-Figma-instead-of-Sketch/Why-we-prefer-to-use-Figma-instead-of-Sketch-Hero.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1641915098&s=02cae394524c8fc7bd5c512fcf511ebd", "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-44.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143440&s=073adebbd4bec23d70318499111b3e52", "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-HR-115.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604333654&s=ef4670996c1e127e2d9c60d80fd4af27", "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-188.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143459&s=58187874b3cd42095dd75277a89bb27d"],
  },
  "why-we-use-shopify": {
    author: "Natasia Rubin",
    authorRole: "Content Writer",
    authorImg: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Natasia-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887831&s=a5a3a13d003684dc2756d9db436a4788",
    datePublished: "2022-02-17T14:48:00+00:00",
    bannerYears: 5,
    heroImage: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Why-we-use-Shopify.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1645116022&s=fa94ec291ba7251052b79d7a9971e9bd",
    related: ["shape-wrapped-2026-a-year-at-madebyshape", "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing", "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio", "selling-off-plan-online-is-a-branding-job-not-a-listings-job", "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring", "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"],
    inlineImages: ["https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-44.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143440&s=073adebbd4bec23d70318499111b3e52", "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-HR-115.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604333654&s=ef4670996c1e127e2d9c60d80fd4af27", "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-188.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143459&s=58187874b3cd42095dd75277a89bb27d", "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-157.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604333884&s=906d034c36626074c286d2513a16a4d6"],
  },
  "why-your-websites-logo-doesnt-need-to-be-bigger": {
    author: "Mike Ashurst",
    authorRole: "Designer",
    authorImg: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Mike-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887833&s=2d6cfc9c140e08640639b25fcffb9cc3",
    datePublished: "2020-03-30T16:00:00+01:00",
    bannerYears: 7,
    heroImage: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-221.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143509&s=0266afbd744d8e8a0cda2facd11b6ca4",
    related: ["shape-wrapped-2026-a-year-at-madebyshape", "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing", "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio", "selling-off-plan-online-is-a-branding-job-not-a-listings-job", "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring", "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"],
    inlineImages: ["https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-44.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143440&s=073adebbd4bec23d70318499111b3e52", "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-HR-115.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604333654&s=ef4670996c1e127e2d9c60d80fd4af27", "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-188.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143459&s=58187874b3cd42095dd75277a89bb27d", "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-157.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604333884&s=906d034c36626074c286d2513a16a4d6"],
  },
  "20-years-in-the-industry": {
    "author": "Andy Golpys",
    "authorRole": "Co-Founder",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Andy-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887838&s=ae4d9ca6a39b5c1b2fab75687820c86f",
    "datePublished": "2024-11-13T10:00:00+00:00",
    "bannerYears": null,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-32.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143423&s=bbc3048e1b224c0177142c8efc6fdd54",
    "related": [
      "shape-wrapped-2026-a-year-at-madebyshape",
      "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing",
      "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio",
      "selling-off-plan-online-is-a-branding-job-not-a-listings-job",
      "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring",
      "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"
    ],
    "inlineImages": [
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-97.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143363&s=bc3d04849c20c58f25b783efa87df968",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/Empty-Studio/Shape-April-2022-HR-24.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651142724&s=2a93afd93840f56bf60fe16cc2dfcecc",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-68.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143322&s=0b6b363a7001e368ad65b02b02d50ea4",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/Empty-Studio/Shape-April-2022-HR-201.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651142747&s=25a3502e3a39e26f4d3e7e3eb4ef234c"
    ]
  },
  "4-creative-ecommerce-websites": {
    "author": "Dipper",
    "authorRole": "Client Relations",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/portrait/Group-451.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1705050202&s=84a6edd6fadb1964e0d137c21b2aa2d5",
    "datePublished": "2016-06-19T23:28:00+01:00",
    "bannerYears": 10,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Blog/creative_ecommerce/creative-ecommerce-header-2.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597752091&s=13cbb42abfaf64be4224c2366bd0b26c",
    "related": [
      "shape-wrapped-2026-a-year-at-madebyshape",
      "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing",
      "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio",
      "selling-off-plan-online-is-a-branding-job-not-a-listings-job",
      "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring",
      "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"
    ],
    "inlineImages": [
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Screenshot-2021-07-09-at-13.11.48.png?w=3432&h=2198&q=100&auto=format&fit=crop&dm=1625833976&s=8252fa38dc0b8321459d402129502a81",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Screenshot-2021-07-09-at-13.36.18.png?w=3432&h=2198&q=100&auto=format&fit=crop&dm=1625834653&s=6f7f4bcb7e1993774a85327fffc11c58",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Screenshot-2021-07-09-at-13.59.56.png?w=3432&h=2198&q=100&auto=format&fit=crop&dm=1625835691&s=ac767998bcc414f2dc678885ed153b15",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Screenshot-2021-07-09-at-14.15.45.png?w=3432&h=2198&q=100&auto=format&fit=crop&dm=1625837430&s=4f23b8dca3347d34e3cd0a871fb0196f"
    ]
  },
  "5-of-the-most-inspiring-event-websites": {
    "author": "Dipper",
    "authorRole": "Client Relations",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/portrait/Group-451.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1705050202&s=84a6edd6fadb1964e0d137c21b2aa2d5",
    "datePublished": "2016-10-13T14:17:00+01:00",
    "bannerYears": 10,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Blog/event-websites/inspiring-event-websites.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597752046&s=2b4abd52aeca6b15584dace7f83b0df0",
    "related": [
      "shape-wrapped-2026-a-year-at-madebyshape",
      "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing",
      "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio",
      "selling-off-plan-online-is-a-branding-job-not-a-listings-job",
      "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring",
      "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"
    ],
    "inlineImages": [
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Screenshot-2021-07-09-at-09.37.31.png?w=3064&h=1820&q=100&auto=format&fit=crop&dm=1625819920&s=a250f89be4be946ecc1a15df5e17b1c7",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/mutek.jpeg?w=1800&h=1125&q=100&auto=format&fit=crop&dm=1625821719&s=85c2cf1564e99ac7984d868543d34e50",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Screenshot-2021-07-09-at-10.20.10.png?w=3068&h=1820&q=100&auto=format&fit=crop&dm=1625822433&s=c4d71456835b9281c73b947a59c210b5",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Screenshot-2021-07-09-at-11.46.03.png?w=3240&h=1840&q=100&auto=format&fit=crop&dm=1625827623&s=56684446cbc6bf4d40d855b71a16217d",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Screenshot-2021-07-09-at-12.02.33.png?w=3168&h=1790&q=100&auto=format&fit=crop&dm=1625828799&s=038280443be81f43d81345124e5a9fd2"
    ]
  },
  "6-months-at-shape-what-ive-learnt": {
    "author": "Ella Dawson",
    "authorRole": "Brand Designer",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Ella-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704886333&s=a42cb88c7f143d46b7fc7fa41b71ce4b",
    "datePublished": "2021-01-06T08:30:00+00:00",
    "bannerYears": 6,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Ella_Intro.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751380&s=a7c224ac1e2addf9dcadd506f20a01b3",
    "related": [
      "shape-wrapped-2026-a-year-at-madebyshape",
      "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing",
      "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio",
      "selling-off-plan-online-is-a-branding-job-not-a-listings-job",
      "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring",
      "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"
    ],
    "inlineImages": [
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Projects/coco/biz.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1603111893&s=27ebf1592336b267701ca050408f1763",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Projects/Njorun-Active/njorun_billboard.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751596&s=a07e095213d2a6434df97072c42531e0",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Projects/Releve/Shop-Facade.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1605697704&s=083e4c49ded7391348a0b2bbe39f5db1",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Projects/Best-Day-Ever/Best_Day_Ever_Stickers_Orange.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751572&s=60ee9965078742b3bf75fec22864d101",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Projects/Moude/moude-brochure.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751619&s=8d3a468f927e625786098d4039b9c490",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Projects/Missie/MISSIE.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751621&s=bd35d6ddf60bbc5990111e02ace60745",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Projects/Leading-Energy-Profile/business-card-logo.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1605718957&s=89ae9e648f0db8c9d96ee3fbda6e6259",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Projects/Painters-World/painters-world-billboard.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1606754335&s=859cd053e39128e5b34e60ef7b377015",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Projects/MiChild/Michild_Biz_Cards_1.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1608119114&s=6fcd7741238e2ba1f1c96f06461ade36"
    ]
  },
  "a-brief-look-into-our-making-an-awesome-website-routine": {
    "author": "Mark Hayes",
    "authorRole": "Search Engine Optimisation",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/portrait/profile-placeholder-male.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1705050411&s=9fe03e6fb9d0cbf138721035c935e08a",
    "datePublished": "2017-06-11T20:03:00+01:00",
    "bannerYears": 10,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/the-process-header.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751727&s=17cd481cb43e18b7f1a36f163ae544e5",
    "related": [
      "shape-wrapped-2026-a-year-at-madebyshape",
      "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing",
      "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio",
      "selling-off-plan-online-is-a-branding-job-not-a-listings-job",
      "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring",
      "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"
    ],
    "inlineImages": []
  },
  "alex-smith-my-time-working-on-placement-at-shape": {
    "author": "Mark Hayes",
    "authorRole": "Search Engine Optimisation",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/portrait/profile-placeholder-male.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1705050411&s=9fe03e6fb9d0cbf138721035c935e08a",
    "datePublished": "2018-08-29T12:41:00+01:00",
    "bannerYears": 8,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Blog/alexsmith-shape-header.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751879&s=9722db26585913fd9f34e84f881c7f2f",
    "related": [
      "shape-wrapped-2026-a-year-at-madebyshape",
      "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing",
      "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio",
      "selling-off-plan-online-is-a-branding-job-not-a-listings-job",
      "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring",
      "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"
    ],
    "inlineImages": [
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/alexsmith-shape.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751722&s=f60a8661f053350b8fde1050d455f59c"
    ]
  },
  "all-staff-get-england-world-cup-matches-off-work": {
    "author": "Andy Golpys",
    "authorRole": "Co-Founder",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Andy-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887838&s=ae4d9ca6a39b5c1b2fab75687820c86f",
    "datePublished": "2026-07-01T17:13:00+01:00",
    "bannerYears": null,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/IMG_9016.jpeg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1782976553&s=a4bef2b232c1d50710ed656af20dc12c",
    "related": [
      "shape-wrapped-2026-a-year-at-madebyshape",
      "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing",
      "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio",
      "selling-off-plan-online-is-a-branding-job-not-a-listings-job",
      "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring",
      "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"
    ],
    "inlineImages": [
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-112.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604312568&s=66d6195fe8106286a348a97bdab3c753",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/IMG_9020.jpeg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1782977847&s=ee78a76932f8f2e18c5c627c2df857c7"
    ]
  },
  "avoiding-tutorial-hell-real-world-dev-practice": {
    "author": "Jason Mayo",
    "authorRole": "Co-Founder",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Jay-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.4724&fp-y=0.5&dm=1704886269&s=90df13b4df719032365bf31f13a3fd1a",
    "datePublished": "2025-01-15T15:11:00+00:00",
    "bannerYears": null,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-222.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143511&s=db3239a8837fc3c088fc6999420933e6",
    "related": [
      "shape-wrapped-2026-a-year-at-madebyshape",
      "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing",
      "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio",
      "selling-off-plan-online-is-a-branding-job-not-a-listings-job",
      "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring",
      "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"
    ],
    "inlineImages": [
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-183.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706011889&s=09755cfbf304e391ea94298ab1f7924b"
    ]
  },
  "benefits-of-working-in-the-design-industry": {
    "author": "Andy Golpys",
    "authorRole": "Co-Founder",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Andy-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887838&s=ae4d9ca6a39b5c1b2fab75687820c86f",
    "datePublished": "2017-08-25T13:19:00+01:00",
    "bannerYears": 9,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Blog/madebyshape-design-manchester.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751859&s=23715b13634c6820517c858498330e2c",
    "related": [
      "shape-wrapped-2026-a-year-at-madebyshape",
      "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing",
      "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio",
      "selling-off-plan-online-is-a-branding-job-not-a-listings-job",
      "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring",
      "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"
    ],
    "inlineImages": [
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Shape-Studio-Nov-16-LR-14.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751686&s=194ad07dc642e13a8da223c5c6c6dcf3",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Shape-Studio-Nov-16-LR-25.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751686&s=5ccdecf2b0bff36092d32d41bb3335d9",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Shape-Studio-Nov-16-LR-41.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751686&s=fc7c5fb5f790aca495ece7170d3f66aa"
    ]
  },
  "best-sms-marketing-platform-for-ecommerce": {
    "author": "Andy Golpys",
    "authorRole": "Co-Founder",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Andy-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887838&s=ae4d9ca6a39b5c1b2fab75687820c86f",
    "datePublished": "2025-11-14T10:00:00+00:00",
    "bannerYears": null,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/man-sitting-on-bench-on-his-phone_2025-11-16-174824_hrlm.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1763315305&s=a284e22e9cc4679909ddbd8a4d7b1c0e",
    "related": [
      "shape-wrapped-2026-a-year-at-madebyshape",
      "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing",
      "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio",
      "selling-off-plan-online-is-a-branding-job-not-a-listings-job",
      "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring",
      "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"
    ],
    "inlineImages": [
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/woman-looking-at-smart-phone.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1763315311&s=8cef836fb1ae825437f57a6781f34374"
    ]
  },
  "best-websites-that-use-illustration-and-animation": {
    "author": "Ruby Jayne",
    "authorRole": "Design Intern",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/portrait/Group-456.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1705050201&s=35cd534b09250c1ad78bc230955db19c",
    "datePublished": "2017-02-07T01:21:00+00:00",
    "bannerYears": 10,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Best-websites-that-use-Illustration-and-Animation/Best-websites-that-use-Illustration-and-Animation-Square.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1652713243&s=4c6a4c003291c71e9ee1f6028f104675",
    "related": [
      "shape-wrapped-2026-a-year-at-madebyshape",
      "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing",
      "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio",
      "selling-off-plan-online-is-a-branding-job-not-a-listings-job",
      "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring",
      "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"
    ],
    "inlineImages": [
      "https://made-byshape.files.svdcdn.com/production/uploads/images/blog/Best-websites-that-use-Illustration-and-Animation/Chewchoo-Your-Dogs-Treat.gif?dm=1666350046",
      "https://made-byshape.files.svdcdn.com/production/uploads/images/blog/Best-websites-that-use-Illustration-and-Animation/The-Forgotten-Toys-Project.gif?dm=1666344108",
      "https://made-byshape.files.svdcdn.com/production/uploads/images/blog/ezgif.com-gif-maker.gif?dm=1603986115",
      "https://d6f6d0kpz0gyr.cloudfront.net/uploads/images/blog/illu-animation/Screen_Shot_2017-02-08_at_07.39.39.png",
      "https://made-byshape.files.svdcdn.com/production/uploads/images/blog/vertbase.gif?dm=1604401545",
      "https://made-byshape.files.svdcdn.com/production/uploads/images/blog/Lavva.gif?dm=1603987331",
      "https://made-byshape.files.svdcdn.com/production/uploads/images/blog/Best-websites-that-use-Illustration-and-Animation/Memoria-Basetis.gif?dm=1666344002",
      "https://made-byshape.files.svdcdn.com/production/uploads/images-archive/Blog/squadeasy.gif?dm=1605783180",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Blog/squadeasy-01.jpg?w=1200&h=740&q=100&auto=format&fit=crop&dm=1605783174&s=8ea70dc9ccacca3c3f32d45e5608ab5f",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Blog/goliath.png?w=1200&h=734&q=100&auto=format&fit=crop&dm=1605784305&s=30d6c874855b667b0836f4abd0c9e298",
      "https://made-byshape.files.svdcdn.com/production/uploads/images-archive/Blog/goliath.gif?dm=1605784333",
      "https://made-byshape.files.svdcdn.com/production/uploads/images/blog/Best-websites-that-use-Illustration-and-Animation/Vana.gif?dm=1666343881",
      "https://made-byshape.files.svdcdn.com/production/uploads/images/blog/future-living.gif?dm=1603987401",
      "https://d6f6d0kpz0gyr.cloudfront.net/uploads/images/blog/illu-animation/Screen_Shot_2017-02-08_at_07.45.19.png",
      "https://made-byshape.files.svdcdn.com/production/uploads/images-archive/Blog/paperplanes.gif?dm=1605718696",
      "https://made-byshape.files.svdcdn.com/production/uploads/images/blog/Best-websites-that-use-Illustration-and-Animation/Spotify-Astrology-Club.gif?dm=1666343642",
      "https://made-byshape.files.svdcdn.com/production/uploads/images-archive/Blog/sbs.gif?dm=1605718981",
      "https://d6f6d0kpz0gyr.cloudfront.net/uploads/images/blog/illu-animation/Screen_Shot_2017-02-08_at_07.49.07.png",
      "https://made-byshape.files.svdcdn.com/production/uploads/images/blog/Best-websites-that-use-Illustration-and-Animation/The-Coffee-Miners.gif?dm=1666350109",
      "https://made-byshape.files.svdcdn.com/production/uploads/images/blog/proudandpunch.gif?dm=1603987433",
      "https://made-byshape.files.svdcdn.com/production/uploads/images/blog/bycyklen.gif?dm=1603987472",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/bycyklen-2.png?w=3580&h=1732&q=100&auto=format&fit=crop&dm=1604400317&s=6f0c4eb7504e978fddc95fd2bce6f9af",
      "https://made-byshape.files.svdcdn.com/production/uploads/images/blog/Best-websites-that-use-Illustration-and-Animation/Dial-it-down.gif?dm=1666343324",
      "https://made-byshape.files.svdcdn.com/production/uploads/images/blog/wannathis.gif?dm=1603987498",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Kuklakit-3.png?w=3580&h=1732&q=100&auto=format&fit=crop&dm=1604330728&s=6a3ab5892bd8b381e4dfd086fdcb2ba5",
      "https://made-byshape.files.svdcdn.com/production/uploads/images-archive/Blog/bluereceipt.gif?dm=1605719216",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blue-Receipt-3.png?w=3580&h=1732&q=100&auto=format&fit=crop&dm=1604327300&s=fcbecc9cc99faae74a01208fb3563f65",
      "https://made-byshape.files.svdcdn.com/production/uploads/images-archive/Blog/stramline.gif?dm=1605775499",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Strealine-3.png?w=3580&h=1732&q=100&auto=format&fit=crop&dm=1604413595&s=4ad0e31185188601b2f545ad7f9c00e5",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Blog/tubikstudio-01.png?w=1200&h=732&q=100&auto=format&fit=crop&dm=1605785887&s=485a081e74838ae654aa7f79e6045726",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Cool-Web-Design-References/Retro-devices-3d-illustrations.jpg?w=2000&h=1121&q=100&auto=format&fit=crop&dm=1652774080&s=06da2d5c564f35b4ec2e3b9e47875f83",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Best-websites-that-use-Illustration-and-Animation/Panic-Studio.jpg?w=2000&h=1135&q=100&auto=format&fit=crop&dm=1652780058&s=39af9a9e8e3a7f75abd0fef39864948b",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Best-websites-that-use-Illustration-and-Animation/Wild-Fox-Squad-NFT.jpg?w=2000&h=1135&q=100&auto=format&fit=crop&dm=1652781107&s=58834c9aec17759fbc7ad811c9f352ad",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/b24787e7-e9f5-4e27-bd53-fd2d51b58ca3.png?w=2162&h=1135&q=100&auto=format&fit=crop&dm=1719408049&s=636c3de73ded43dfa37ea9d6fa781d59",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Best-websites-that-use-Illustration-and-Animation/mbs-hero-2022.jpg?w=2000&h=1139&q=100&auto=format&fit=crop&dm=1652778792&s=ec77ec8e4f672c755671edb6b09f7930",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Best-websites-that-use-Illustration-and-Animation/mbs-footer-2022.png?w=2000&h=995&q=100&auto=format&fit=crop&dm=1652778794&s=42ffa5a4dc442b150707aecd4eb5c2df"
    ]
  },
  "brand-brief-how-to-write-one-free-template": {
    "author": "Ella Dawson",
    "authorRole": "Brand Designer",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Ella-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704886333&s=a42cb88c7f143d46b7fc7fa41b71ce4b",
    "datePublished": "2022-03-02T08:43:00+00:00",
    "bannerYears": 5,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-105.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604334449&s=62c150456a46e7ec21d7ba71fbb71138",
    "related": [
      "shape-wrapped-2026-a-year-at-madebyshape",
      "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing",
      "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio",
      "selling-off-plan-online-is-a-branding-job-not-a-listings-job",
      "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring",
      "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"
    ],
    "inlineImages": [
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/MiChild.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1645624051&s=811ac4c6a0dff7a837962e891aae6999",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Repentance-x-Smile.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1645624175&s=86c0e76cb22b0dcad2c8390eb573c9f4",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Nordic-Moose.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1645624314&s=69b9bd4aad09b3d537918ef00f3a41f9",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Stoneletters.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1645624447&s=e9c55e442f7fd46b00477bdfa0f120a7",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/This-is-Digital.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1645624622&s=3d0aeb03d4a8c7e82cb08509c4c77106",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Releve.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1645623306&s=f62bbf25e2b3de7216b132cbbfe31c0c",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Studio-25.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1645624774&s=78ba5ae1322e692ff2b5dc6bd12be853",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/iET.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1645625036&s=b8c70fbb4193f3c639692439d4dee728",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Re.ver.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1645627363&s=a5f861eb05ca3b2f5403bc469216db44",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Njorun.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1645627592&s=838fb918bfbf969fe24d965ba4cc9491",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/The-invisible-orthodontist.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1645628317&s=d8aa48b4e146b422911f5b39305f1401",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/coco.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1645628510&s=57edc87e536054e55560ded683983c1d",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Social-Shepherd.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1645711530&s=d190c286e96720fe4999b2943f118899",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Logos-before-after-shape.jpg?w=1920&h=3932&q=100&auto=format&fit=crop&dm=1645710374&s=128e1940832f2d2d25d2bddb227741d3"
    ]
  },
  "career-as-a-female-web-developer": {
    "author": "Jo Edwards",
    "authorRole": "Web Developer",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Jo-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887836&s=54f4f10120b232fed00a48967b08131f",
    "datePublished": "2021-08-05T20:24:00+01:00",
    "bannerYears": 5,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/female-coding.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1628193890&s=0beb80c1cc84b7fba365f3a07a3ca6c5",
    "related": [
      "shape-wrapped-2026-a-year-at-madebyshape",
      "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing",
      "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio",
      "selling-off-plan-online-is-a-branding-job-not-a-listings-job",
      "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring",
      "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"
    ],
    "inlineImages": [
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/tlw-code.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1628195653&s=36069f7595cebf66d93994419565dc3e",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/tailwind-code.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1628196751&s=95bcaaf6cb8f3b72c1655f818fdc7f2f",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/codecademy.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1628194224&s=00fdb762cdd45780f0fef8d09a0103e0"
    ]
  },
  "charlie-seal-work-experience-at-madebyshape": {
    "author": "Ruby Jayne",
    "authorRole": "Design Intern",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/portrait/Group-456.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1705050201&s=35cd534b09250c1ad78bc230955db19c",
    "datePublished": "2023-03-15T08:55:00+00:00",
    "bannerYears": 4,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Charlie-Seal-Work-Experience/Charlie-Seal_-Work-Experience-Square.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1681204341&s=d5bdc3589c00675a878d246e92499e15",
    "related": [
      "shape-wrapped-2026-a-year-at-madebyshape",
      "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing",
      "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio",
      "selling-off-plan-online-is-a-branding-job-not-a-listings-job",
      "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring",
      "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"
    ],
    "inlineImages": [
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Charlie-Seal-Work-Experience/JUNO-JUICE-01-1.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1681205260&s=da80013c06c567655b15345e2ef8b3ef",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Charlie-Seal-Work-Experience/JUNO-JUICE-02.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1681205258&s=29b0da53126a2bbc45c39d78a80c01cf",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Charlie-Seal-Work-Experience/JUNO-JUICE-03.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1681205256&s=8f3a27aba7a484c91d7079c3ac286669",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Charlie-Seal-Work-Experience/Juno-logo-dev-1.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1681205254&s=e942fed5ddc1f4a8347369bbc071eccd",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Charlie-Seal-Work-Experience/Juno-logo-dev-2.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1681205262&s=72a568af85129b602e10b4984fbeb930",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Charlie-Seal-Work-Experience/Juno-Packaging-dev-1.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1681205265&s=1217d8fce2fc867854347771730f5a53",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Charlie-Seal-Work-Experience/Juno-Packaging-dev-5.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1681205273&s=c2f20ee5ce6b609134e2cbbbd6361197",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Charlie-Seal-Work-Experience/Juno-Packaging-dev-2.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1681205267&s=fdf7c5b9b97e159b386b903009a39de0",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Charlie-Seal-Work-Experience/Juno-Packaging-dev-3.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1681205269&s=fd1d40b4c767a928321ae1394b81781e",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Charlie-Seal-Work-Experience/Juno-Packaging-dev-4.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1681205271&s=52379612bd358e282a4fbb89742dcacf",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Charlie-Seal-Work-Experience/1.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1681201654&s=50d680a37bd76690b378d194531ee429",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Charlie-Seal-Work-Experience/1a.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1681201656&s=e711464c9238bfa86c171b912fd4094b",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Charlie-Seal-Work-Experience/2.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1681201658&s=a0a81979d89ab0226f346a6e47841929"
    ]
  },
  "chorlton-fireworks-two-years-later": {
    "author": "Ella Dawson",
    "authorRole": "Brand Designer",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Ella-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704886333&s=a42cb88c7f143d46b7fc7fa41b71ce4b",
    "datePublished": "2023-05-22T11:45:00+01:00",
    "bannerYears": 4,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Chorlton-Fireworks-logo.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1652438931&s=ab7e9ce36c74a46480c481907dceeacd",
    "related": [
      "shape-wrapped-2026-a-year-at-madebyshape",
      "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing",
      "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio",
      "selling-off-plan-online-is-a-branding-job-not-a-listings-job",
      "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring",
      "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"
    ],
    "inlineImages": [
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Chorlton-Fireworks-logo.jpg?w=1920&h=1080&q=100&auto=format&fit=crop&dm=1652439838&s=bc18a62cdf86d39802a145e0ae0755c0",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Logo-after.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1652439743&s=bf6e0d4d94a790713fab9ddd2a4cfb8c",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Logo-before.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1652439743&s=3bbbe7b3f2c8085a3119f5cb74a5ea45",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Logo-after.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1652439743&s=bf6e0d4d94a790713fab9ddd2a4cfb8c",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Chorlton-fireworks-website.jpg?w=1920&h=1080&q=100&auto=format&fit=crop&dm=1652440058&s=7a2838b2c4a8954b8c3879d8e96ba64d",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Organic-keywords_2023-05-23-150219_piep.jpg?w=1920&h=1080&q=100&auto=format&fit=crop&dm=1684854139&s=06665e98fc791afba1097c184b138b0a",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Referring-domains_2023-05-23-150243_vzws.jpg?w=1920&h=1080&q=100&auto=format&fit=crop&dm=1684854163&s=dfcab632637205fafbb2b053cfd00d25"
    ]
  },
  "craft-cms-vs-wordpress-a-comparative-study": {
    "author": "Joe Buckley",
    "authorRole": "Web developer",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Joe-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887835&s=904218bcb9e5773fa64f8c7fe6cb8b27",
    "datePublished": "2024-01-18T09:51:00+00:00",
    "bannerYears": null,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Shape-April-2022-HR-36.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651055885&s=328bae8addc96ae23fe21459d30b75f8",
    "related": [
      "shape-wrapped-2026-a-year-at-madebyshape",
      "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing",
      "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio",
      "selling-off-plan-online-is-a-branding-job-not-a-listings-job",
      "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring",
      "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"
    ],
    "inlineImages": [
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/How-long-does-it-take-to-build-a-website-Meta_2022-04-27-104438_xijx.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651056279&s=b86fdb3e5168773c4cb1a4fc4cce6386",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-100.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604333633&s=ac16665782a2e038a7845727e58f92ba",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Top-Tips-Setting-up-your-own-Branding-Portfolio-Website.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1664111197&s=2ccce62d93017695bc2de89ab7cff832"
    ]
  },
  "debugging-your-brain-a-developers-mindset-guide": {
    "author": "Jason Mayo",
    "authorRole": "Co-Founder",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Jay-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.4724&fp-y=0.5&dm=1704886269&s=90df13b4df719032365bf31f13a3fd1a",
    "datePublished": "2025-03-03T15:16:00+00:00",
    "bannerYears": null,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-188.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143459&s=8df572dfc7c6f7ebf82d6d87ab43a25c",
    "related": [
      "shape-wrapped-2026-a-year-at-madebyshape",
      "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing",
      "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio",
      "selling-off-plan-online-is-a-branding-job-not-a-listings-job",
      "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring",
      "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"
    ],
    "inlineImages": [
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/Empty-Studio/Shape-April-2022-HR-25.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651142726&s=d6335cba12e5d9ef06428b6cd3d43056",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-216.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143500&s=643a0c4088b9a7b8db157569eb2adc04"
    ]
  },
  "designing-research-portals-how-to-make-academic-content-more-accessible": {
    "author": "Jo Edwards",
    "authorRole": "Web Developer",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Jo-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887836&s=54f4f10120b232fed00a48967b08131f",
    "datePublished": "2025-05-05T15:25:00+01:00",
    "bannerYears": null,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/brooke-cagle-n1m25jvupEU-unsplash.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1755071009&s=a77d22ac9f12ce699ffb047885a54127",
    "related": [
      "shape-wrapped-2026-a-year-at-madebyshape",
      "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing",
      "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio",
      "selling-off-plan-online-is-a-branding-job-not-a-listings-job",
      "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring",
      "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"
    ],
    "inlineImages": [
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/dylan-ferreira-TT5HB9mF07U-unsplash.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1755071042&s=e69404fb8f64684c964a3b9f2d265aec"
    ]
  },
  "flexible-meetings-and-business-travel": {
    "author": "Dipper",
    "authorRole": "Client Relations",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/portrait/Group-451.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1705050202&s=84a6edd6fadb1964e0d137c21b2aa2d5",
    "datePublished": "2018-07-27T10:34:00+01:00",
    "bannerYears": 8,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Blog/sky-plane.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751870&s=093495ab35f8a72ae807a4ebe9869378",
    "related": [
      "shape-wrapped-2026-a-year-at-madebyshape",
      "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing",
      "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio",
      "selling-off-plan-online-is-a-branding-job-not-a-listings-job",
      "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring",
      "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"
    ],
    "inlineImages": [
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/guy-at-airport.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751704&s=f241e80657399998e333db30ae3342ea"
    ]
  },
  "google-chrome-now-has-a-new-built-in-ad-blocker": {
    "author": "Dipper",
    "authorRole": "Client Relations",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/portrait/Group-451.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1705050202&s=84a6edd6fadb1964e0d137c21b2aa2d5",
    "datePublished": "2018-03-19T11:03:00+00:00",
    "bannerYears": 9,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Blog/google-chrome-ad-blocker.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751894&s=afcb1eddba25cee2ba7a6847a830e4cd",
    "related": [
      "shape-wrapped-2026-a-year-at-madebyshape",
      "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing",
      "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio",
      "selling-off-plan-online-is-a-branding-job-not-a-listings-job",
      "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring",
      "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"
    ],
    "inlineImages": []
  },
  "googles-chrome-browser-will-mark-non-https-sites-as-not-secure-and-will-be-effective-from-july-2018": {
    "author": "Chris Golpys",
    "authorRole": "Accounts & Finance",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/portrait/Group-455.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1705050198&s=87c0f2e28809f10cfaca98fe5fe1f65e",
    "datePublished": "2018-02-12T02:30:00+00:00",
    "bannerYears": 9,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Blog/Google%E2%80%99s-Chrome-browser-will-mark-non-HTTPS-sites-as-%E2%80%98not-secure-and-will-be-effective-from-July-2018.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751889&s=6c738317244a99bbefe8a395430a6e47",
    "related": [
      "shape-wrapped-2026-a-year-at-madebyshape",
      "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing",
      "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio",
      "selling-off-plan-online-is-a-branding-job-not-a-listings-job",
      "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring",
      "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"
    ],
    "inlineImages": []
  },
  "how-a-data-integration-platform-eliminates-manual-reporting-chaos": {
    "author": "Jason Mayo",
    "authorRole": "Co-Founder",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Jay-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.4724&fp-y=0.5&dm=1704886269&s=90df13b4df719032365bf31f13a3fd1a",
    "datePublished": "2025-06-12T10:00:00+01:00",
    "bannerYears": null,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/chaos_testing.webp?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769511370&s=ca76a2969a02e4e2f1729d4379b0442d",
    "related": [
      "shape-wrapped-2026-a-year-at-madebyshape",
      "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing",
      "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio",
      "selling-off-plan-online-is-a-branding-job-not-a-listings-job",
      "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring",
      "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"
    ],
    "inlineImages": [
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/optimising-enterprise-data-management-with-virtual-data-rooms-img-2.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769511375&s=ff3e6366b60f77db744ca8eedcae4c4b"
    ]
  },
  "how-premium-haircare-brands-prove-a-claim-on-a-shopify-product-page": {
    "author": "Tom Pickering",
    "authorRole": "Web Developer",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Tom-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887830&s=efe125ff30bf157bc94bd09057eb350e",
    "datePublished": "2026-07-01T10:00:00+01:00",
    "bannerYears": null,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/woman-in-green-dress-hairspray.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1796208113&s=a674c142cc639147f492468a54d249e8",
    "related": [
      "shape-wrapped-2026-a-year-at-madebyshape",
      "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing",
      "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio",
      "selling-off-plan-online-is-a-branding-job-not-a-listings-job",
      "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring",
      "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"
    ],
    "inlineImages": [
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-51.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143455&s=190099c087a9c259276405db46bcca9d",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-216.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143500&s=643a0c4088b9a7b8db157569eb2adc04",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-34.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143425&s=65cadcb64f62781db71811e3e22e8f73",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-78.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143337&s=9966cafba3d092a06dea332931965945",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-222.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143511&s=c390c69d75455c1517b4deb86512370b"
    ]
  },
  "how-to-develop-your-brand-on-social-media-and-draw-in-your-audience": {
    "author": "Nick Kingan",
    "authorRole": "Web Developer",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Nick-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887829&s=37034fd9eec8db8e3b8fe951ac127ce4",
    "datePublished": "2025-02-14T10:00:00+00:00",
    "bannerYears": null,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/social-media.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1776778225&s=e510a7246ed3e8e8d5af52e1cf083779",
    "related": [
      "shape-wrapped-2026-a-year-at-madebyshape",
      "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing",
      "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio",
      "selling-off-plan-online-is-a-branding-job-not-a-listings-job",
      "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring",
      "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"
    ],
    "inlineImages": [
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/social-media-instagram.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1776778335&s=3711d67fce547de19485544d05d61276"
    ]
  },
  "how-to-migrate-your-website-from-magento-2-to-shopify": {
    "author": "Joe Buckley",
    "authorRole": "Web developer",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Joe-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887835&s=904218bcb9e5773fa64f8c7fe6cb8b27",
    "datePublished": "2022-07-21T08:08:00+01:00",
    "bannerYears": 4,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-191.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143465&s=480c1cf49a9bb7dd85a3336c8e584ab0",
    "related": [
      "shape-wrapped-2026-a-year-at-madebyshape",
      "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing",
      "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio",
      "selling-off-plan-online-is-a-branding-job-not-a-listings-job",
      "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring",
      "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"
    ],
    "inlineImages": [
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/shopify-price-plan.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1658364162&s=b8addb2e9746c6688a637946d3b79585",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/matrixify-price-plan.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1658364127&s=580e6b1645ef34ff43461eef131eddfd"
    ]
  },
  "how-to-modernize-university-websites-for-a-new-generation-of-students": {
    "author": "Jason Mayo",
    "authorRole": "Co-Founder",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Jay-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.4724&fp-y=0.5&dm=1704886269&s=90df13b4df719032365bf31f13a3fd1a",
    "datePublished": "2025-02-05T15:25:00+00:00",
    "bannerYears": null,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/priscilla-du-preez-XkKCui44iM0-unsplash-copy.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1750688654&s=1e24070e93d8328692636083817cc79b",
    "related": [
      "shape-wrapped-2026-a-year-at-madebyshape",
      "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing",
      "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio",
      "selling-off-plan-online-is-a-branding-job-not-a-listings-job",
      "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring",
      "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"
    ],
    "inlineImages": [
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/brooke-cagle-g1Kr4Ozfoac-unsplash.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1750688729&s=7411d84c8e1690f7e12bbead0a4e01ef"
    ]
  },
  "how-web-development-teams-test-websites-across-different-locations": {
    "author": "Mike Ashurst",
    "authorRole": "Designer",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Mike-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887833&s=2d6cfc9c140e08640639b25fcffb9cc3",
    "datePublished": "2026-07-16T11:04:00+01:00",
    "bannerYears": null,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-98.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706013023&s=41d502a38fda267c5ff0d1d2992d7ae7",
    "related": [
      "shape-wrapped-2026-a-year-at-madebyshape",
      "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing",
      "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio",
      "selling-off-plan-online-is-a-branding-job-not-a-listings-job",
      "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring",
      "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"
    ],
    "inlineImages": [
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-219.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143506&s=040aa0e7024027cbcac1abbcc1691c9c",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-195.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706011997&s=5384d7c507f94320b585e0f51108031d",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-216.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143500&s=643a0c4088b9a7b8db157569eb2adc04",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-34.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143425&s=65cadcb64f62781db71811e3e22e8f73",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-82.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143343&s=413242a15409e97628668f2bea21a5c9"
    ]
  },
  "inside-the-madebyshape-studio-interior": {
    "author": "Ruby Jayne",
    "authorRole": "Design Intern",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/portrait/Group-456.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1705050201&s=35cd534b09250c1ad78bc230955db19c",
    "datePublished": "2016-12-01T09:49:00+00:00",
    "bannerYears": 10,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/web-design-manchester-121.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604416646&s=da07574730c1222ec179805bc5d0bfa3",
    "related": [
      "shape-wrapped-2026-a-year-at-madebyshape",
      "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing",
      "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio",
      "selling-off-plan-online-is-a-branding-job-not-a-listings-job",
      "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring",
      "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"
    ],
    "inlineImages": [
      "https://d6f6d0kpz0gyr.cloudfront.net/uploads/images/blog/MadeByShape_Studio_Interior/web-design-manchester-121.jpg",
      "https://d6f6d0kpz0gyr.cloudfront.net/uploads/images/blog/MadeByShape_Studio_Interior/web-design-manchester-123.jpg",
      "https://d6f6d0kpz0gyr.cloudfront.net/uploads/images/blog/MadeByShape_Studio_Interior/web-design-manchester-129.jpg",
      "https://d6f6d0kpz0gyr.cloudfront.net/uploads/images/blog/MadeByShape_Studio_Interior/web-design-manchester-13.jpg",
      "https://d6f6d0kpz0gyr.cloudfront.net/uploads/images/blog/MadeByShape_Studio_Interior/web-design-manchester-104.jpg",
      "https://d6f6d0kpz0gyr.cloudfront.net/uploads/images/blog/MadeByShape_Studio_Interior/web-design-manchester-107.jpg",
      "https://d6f6d0kpz0gyr.cloudfront.net/uploads/images/blog/MadeByShape_Studio_Interior/web-design-manchester-110.jpg",
      "https://d6f6d0kpz0gyr.cloudfront.net/uploads/images/blog/MadeByShape_Studio_Interior/web-design-manchester-119.jpg",
      "https://d6f6d0kpz0gyr.cloudfront.net/uploads/images/blog/MadeByShape_Studio_Interior/web-design-manchester-131.jpg",
      "https://d6f6d0kpz0gyr.cloudfront.net/uploads/images/blog/MadeByShape_Studio_Interior/web-design-manchester-135.jpg",
      "https://d6f6d0kpz0gyr.cloudfront.net/uploads/images/blog/MadeByShape_Studio_Interior/web-design-manchester-139.jpg",
      "https://d6f6d0kpz0gyr.cloudfront.net/uploads/images/blog/MadeByShape_Studio_Interior/web-design-manchester-141.jpg",
      "https://d6f6d0kpz0gyr.cloudfront.net/uploads/images/blog/MadeByShape_Studio_Interior/web-design-manchester-148.jpg",
      "https://d6f6d0kpz0gyr.cloudfront.net/uploads/images/blog/MadeByShape_Studio_Interior/web-design-manchester-18.jpg",
      "https://d6f6d0kpz0gyr.cloudfront.net/uploads/images/blog/MadeByShape_Studio_Interior/web-design-manchester-21.jpg",
      "https://d6f6d0kpz0gyr.cloudfront.net/uploads/images/blog/MadeByShape_Studio_Interior/web-design-manchester-25.jpg",
      "https://d6f6d0kpz0gyr.cloudfront.net/uploads/images/blog/MadeByShape_Studio_Interior/web-design-manchester-30.jpg",
      "https://d6f6d0kpz0gyr.cloudfront.net/uploads/images/blog/MadeByShape_Studio_Interior/web-design-manchester-34.jpg",
      "https://d6f6d0kpz0gyr.cloudfront.net/uploads/images/blog/MadeByShape_Studio_Interior/web-design-manchester-38.jpg",
      "https://d6f6d0kpz0gyr.cloudfront.net/uploads/images/blog/MadeByShape_Studio_Interior/web-design-manchester-47.jpg",
      "https://d6f6d0kpz0gyr.cloudfront.net/uploads/images/blog/MadeByShape_Studio_Interior/web-design-manchester-48.jpg",
      "https://d6f6d0kpz0gyr.cloudfront.net/uploads/images/blog/MadeByShape_Studio_Interior/web-design-manchester-50.jpg",
      "https://d6f6d0kpz0gyr.cloudfront.net/uploads/images/blog/MadeByShape_Studio_Interior/web-design-manchester-53.jpg",
      "https://d6f6d0kpz0gyr.cloudfront.net/uploads/images/blog/MadeByShape_Studio_Interior/web-design-manchester-54.jpg",
      "https://d6f6d0kpz0gyr.cloudfront.net/uploads/images/blog/MadeByShape_Studio_Interior/web-design-manchester-57.jpg",
      "https://d6f6d0kpz0gyr.cloudfront.net/uploads/images/blog/MadeByShape_Studio_Interior/web-design-manchester-62.jpg",
      "https://d6f6d0kpz0gyr.cloudfront.net/uploads/images/blog/MadeByShape_Studio_Interior/web-design-manchester-69.jpg",
      "https://d6f6d0kpz0gyr.cloudfront.net/uploads/images/blog/MadeByShape_Studio_Interior/web-design-manchester-72.jpg",
      "https://d6f6d0kpz0gyr.cloudfront.net/uploads/images/blog/MadeByShape_Studio_Interior/web-design-manchester-74.jpg",
      "https://d6f6d0kpz0gyr.cloudfront.net/uploads/images/blog/MadeByShape_Studio_Interior/web-design-manchester-75.jpg",
      "https://d6f6d0kpz0gyr.cloudfront.net/uploads/images/blog/MadeByShape_Studio_Interior/web-design-manchester-78.jpg",
      "https://d6f6d0kpz0gyr.cloudfront.net/uploads/images/blog/MadeByShape_Studio_Interior/web-design-manchester-83.jpg",
      "https://d6f6d0kpz0gyr.cloudfront.net/uploads/images/blog/MadeByShape_Studio_Interior/web-design-manchester-88.jpg",
      "https://d6f6d0kpz0gyr.cloudfront.net/uploads/images/blog/MadeByShape_Studio_Interior/web-design-manchester-9.jpg",
      "https://d6f6d0kpz0gyr.cloudfront.net/uploads/images/blog/MadeByShape_Studio_Interior/web-design-manchester-92.jpg",
      "https://d6f6d0kpz0gyr.cloudfront.net/uploads/images/blog/MadeByShape_Studio_Interior/web-design-manchester-97.jpg",
      "https://d6f6d0kpz0gyr.cloudfront.net/uploads/images/blog/MadeByShape_Studio_Interior/web-design-studio-manchester.jpg"
    ]
  },
  "interview-tips-for-becoming-a-brand-designer": {
    "author": "Natasia Rubin",
    "authorRole": "Content Writer",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Natasia-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887831&s=a5a3a13d003684dc2756d9db436a4788",
    "datePublished": "2022-10-03T16:10:00+01:00",
    "bannerYears": 4,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Shape-April-2022-HR-7.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1658933214&s=b093a5d7bf1417233d014ce432d53e1d",
    "related": [
      "shape-wrapped-2026-a-year-at-madebyshape",
      "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing",
      "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio",
      "selling-off-plan-online-is-a-branding-job-not-a-listings-job",
      "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring",
      "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"
    ],
    "inlineImages": []
  },
  "interview-tips-for-becoming-a-web-designer": {
    "author": "Natasia Rubin",
    "authorRole": "Content Writer",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Natasia-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887831&s=a5a3a13d003684dc2756d9db436a4788",
    "datePublished": "2022-09-22T17:27:00+01:00",
    "bannerYears": 4,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/What-Qualifications-do-you-need-to-be-a-Web-Designer_2022-09-22-164016_tdth.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1663864817&s=5ef64fa8bda6e7ccfe0f115bb02430b6",
    "related": [
      "shape-wrapped-2026-a-year-at-madebyshape",
      "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing",
      "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio",
      "selling-off-plan-online-is-a-branding-job-not-a-listings-job",
      "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring",
      "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"
    ],
    "inlineImages": [
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-172.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604333690&s=86716d54bee43bfe5cd0b8d88001817a"
    ]
  },
  "interviewing-for-an-email-marketing-role-deliverability-questions-you-should-be-ready-to-answer": {
    "author": "Mike Ashurst",
    "authorRole": "Designer",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Mike-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887833&s=2d6cfc9c140e08640639b25fcffb9cc3",
    "datePublished": "2026-09-02T10:00:00+01:00",
    "bannerYears": null,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/email-marketing-thumb.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1796655611&s=285680c2c9b2b1d5dbfbf062a1510146",
    "related": [
      "shape-wrapped-2026-a-year-at-madebyshape",
      "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing",
      "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio",
      "selling-off-plan-online-is-a-branding-job-not-a-listings-job",
      "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring",
      "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"
    ],
    "inlineImages": [
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-91.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143356&s=bc21c3c1996f8027d0a893ce33b98d3e",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-32.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143423&s=8c08dbcc35cce5edfc2362b137da43f4",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-222.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143511&s=c390c69d75455c1517b4deb86512370b"
    ]
  },
  "is-it-coming-home-how-madebyshape-is-supporting-england-during-the-2026-world-cup": {
    "author": "Kerry Hounslea",
    "authorRole": "Content Writer",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Kerry-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887834&s=7d61d7b2d62392632757028ff68e1bdc",
    "datePublished": "2026-07-02T15:45:00+01:00",
    "bannerYears": null,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/IMG_9255.jpeg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1783002913&s=baed99747f5a4d74c57a2f9212caf7d4",
    "related": [
      "shape-wrapped-2026-a-year-at-madebyshape",
      "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing",
      "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio",
      "selling-off-plan-online-is-a-branding-job-not-a-listings-job",
      "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring",
      "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"
    ],
    "inlineImages": [
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Team-images/team-darts-night.jpeg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1778065025&s=abc6f80a12d6754d0892b7468208a657",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Team-images/Girls-darts-night.jpeg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1778065004&s=9c5733735d90e090a0c024ff158d063e",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/IMG_9256.jpeg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1783002923&s=ffff2e63e2bc0dca1c42529001d542e6",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/IMG_9248.jpeg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1783002894&s=99e5593fd9bab0cbfdc8dc98506d6826",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/IMG_9267.jpeg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1783002940&s=882916dab119425a1dcdd702e05f1dc9",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/IMG_9020.jpeg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1783002873&s=393ac367eb95b018a7854ca74078d636",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Team-images/IMG_1993.jpeg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1778062597&s=2236c7a3c8022203896db32ddb6a04ee",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/england.jpeg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1783003175&s=5d09b8819e261a61544bfa62dc701ff6",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Team-images/IMG_8746.JPG?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1778062604&s=4b7aafdc0cb7d78ac713453cd811ac49",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Team-images/4O2A1347.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1778062570&s=dc080a36f3eb3b535fa673cc63b2eba7",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Team-images/IMG_1968.jpeg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1778062573&s=eed725cf229d1ed1fc186bbcfef0e318"
    ]
  },
  "joe-buckley-why-i-chose-shape": {
    "author": "Joe Buckley",
    "authorRole": "Web developer",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Joe-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887835&s=904218bcb9e5773fa64f8c7fe6cb8b27",
    "datePublished": "2022-05-12T03:00:00+01:00",
    "bannerYears": 5,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/Joe-Buckley-Studio/Shape.-May-2022-HR-37.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1652341641&s=1697de68f6702e99183708270c2969d8",
    "related": [
      "shape-wrapped-2026-a-year-at-madebyshape",
      "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing",
      "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio",
      "selling-off-plan-online-is-a-branding-job-not-a-listings-job",
      "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring",
      "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"
    ],
    "inlineImages": [
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/Joe-Buckley-Studio/Shape.-May-2022-HR-36.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1652341638&s=a60542975980d03221bcb5dde2121f9f",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/Joe-Buckley-Studio/Shape.-May-2022-HR-6.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1652341624&s=296caf62f9b8a9716a9c11c0efe9354a"
    ]
  },
  "jos-end-of-year-review-2021": {
    "author": "Jo Edwards",
    "authorRole": "Web Developer",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Jo-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887836&s=54f4f10120b232fed00a48967b08131f",
    "datePublished": "2021-12-09T08:51:00+00:00",
    "bannerYears": 5,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/lifestyleImages/Joanne-Edwards.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751457&s=7af77e30de70799509fd55c9fe6e4598",
    "related": [
      "shape-wrapped-2026-a-year-at-madebyshape",
      "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing",
      "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio",
      "selling-off-plan-online-is-a-branding-job-not-a-listings-job",
      "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring",
      "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"
    ],
    "inlineImages": [
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/alpine-tailwind.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1639078347&s=4d743c7b4e911e66ebbda825381bfca6",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/studio25-screen-phone.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1639074459&s=4358425276b5029ea8c915db466d4210",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/threelittlewords-phones.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1639074897&s=37c810d658277b42030c0cb7aff49937",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/TSS-screen-phone.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1639075759&s=449ee05ded2acb29fc47ee51d5fddd74",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/TSS-phones.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1639083854&s=02934e2767ebd7e2a85a6e27e6a47a36",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/dot-all-2021.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1639079161&s=f62bec443d24b63063f2327e947efa6a"
    ]
  },
  "just-how-important-are-infographics-in-marketing": {
    "author": "Mark Hayes",
    "authorRole": "Search Engine Optimisation",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/portrait/profile-placeholder-male.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1705050411&s=9fe03e6fb9d0cbf138721035c935e08a",
    "datePublished": "2017-04-05T13:02:00+01:00",
    "bannerYears": 10,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Blog/infographic-in-marketing-header.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751857&s=f0731cbb087c9d051b4f1c43f40cf905",
    "related": [
      "shape-wrapped-2026-a-year-at-madebyshape",
      "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing",
      "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio",
      "selling-off-plan-online-is-a-branding-job-not-a-listings-job",
      "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring",
      "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"
    ],
    "inlineImages": []
  },
  "kirstie-gilleade-studio-placement": {
    "author": "Ruby Jayne",
    "authorRole": "Design Intern",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/portrait/Group-456.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1705050201&s=35cd534b09250c1ad78bc230955db19c",
    "datePublished": "2016-11-16T11:31:00+00:00",
    "bannerYears": 10,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Blog/kirstie-gilleade.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751861&s=edb5cfff54bc1bfd19eaab95b883e71d",
    "related": [
      "shape-wrapped-2026-a-year-at-madebyshape",
      "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing",
      "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio",
      "selling-off-plan-online-is-a-branding-job-not-a-listings-job",
      "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring",
      "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"
    ],
    "inlineImages": []
  },
  "meet-madebyshape-a-web-design-branding-agency-in-manchester": {
    "author": "Andy Golpys",
    "authorRole": "Co-Founder",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Andy-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887838&s=ae4d9ca6a39b5c1b2fab75687820c86f",
    "datePublished": "2026-05-06T11:33:00+01:00",
    "bannerYears": null,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-182.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143456&s=d83e606decd641645817dc3e1a72e6eb",
    "related": [
      "shape-wrapped-2026-a-year-at-madebyshape",
      "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing",
      "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio",
      "selling-off-plan-online-is-a-branding-job-not-a-listings-job",
      "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring",
      "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"
    ],
    "inlineImages": [
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Dublin-Xmas/IMG_1969.jpeg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769601702&s=b3cb15e681f147e4d1f44d63fdd695a8",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-97.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143363&s=bc3d04849c20c58f25b783efa87df968",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-32.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143423&s=8c08dbcc35cce5edfc2362b137da43f4",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Workation-Whalley/4O2A7975.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706190433&s=7634f90a91c54f4b61e8ab194bd357d1",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/Joe-Buckley-Studio/Shape.-May-2022-HR-36.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1652341638&s=a60542975980d03221bcb5dde2121f9f",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-50.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143453&s=d33fbf9649cccc334eda489fee3eb8f0",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-193.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143469&s=54162762f18ed6f43f78e19854b1deb9",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Team-images/team-sport.jpeg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1778063533&s=371e0e4542089d362d502ea4b7321441",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Team-images/IMG_1993.jpeg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1778062597&s=2236c7a3c8022203896db32ddb6a04ee",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Workation-Whalley/4O2A7948.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706190431&s=4a44160e2badea32a091c118c60231a1",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Team-images/team-get-together.jpeg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1778064414&s=32349c369fa83c55f8c6ab9945b2802d",
      "https://made-byshape.files.svdcdn.com/production/uploads/images/blog/Blog-images/Team-images/go-ape.gif?dm=1778063530",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Dublin-Xmas/IMG_1985-2.jpeg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769601712&s=d4c712aea77d0c999259d5664e78a636",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Team-images/Girls-darts-night.jpeg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1778065004&s=9c5733735d90e090a0c024ff158d063e",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Team-images/team-darts-night.jpeg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1778065025&s=abc6f80a12d6754d0892b7468208a657",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Dublin-Xmas/IMG_1965.jpeg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769601684&s=e7a5b060db4e7149cf1d7d3be5b07838",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Dublin-Xmas/IMG_1885.jpeg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769602472&s=ea2c211aa02c49be6f4c23ae6b083f88",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Team-images/4O2A1166.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1778062568&s=541bf9caea3ca4c3e0fa3fd0c658e888",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Workation-Whalley/4O2A8466.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706190452&s=9a9d1b0c318b8df23fcb3e82c8ebabc7",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Team-images/4O2A1347.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1778062570&s=dc080a36f3eb3b535fa673cc63b2eba7"
    ]
  },
  "njorun-active-website-goes-live": {
    "author": "Chris Golpys",
    "authorRole": "Accounts & Finance",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/portrait/Group-455.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1705050198&s=87c0f2e28809f10cfaca98fe5fe1f65e",
    "datePublished": "2018-01-15T13:19:00+00:00",
    "bannerYears": 9,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Work/lifestyle-njorun-2.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751806&s=ffbbff6ca7df141031ddd764d86f3b94",
    "related": [
      "shape-wrapped-2026-a-year-at-madebyshape",
      "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing",
      "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio",
      "selling-off-plan-online-is-a-branding-job-not-a-listings-job",
      "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring",
      "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"
    ],
    "inlineImages": [
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/03.1-NJorun-imac.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751713&s=cf68d1ba0514b89063a73faae51fdeea",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/03.2-NJorun-imac.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751714&s=a2efe75915eac8289d7f4fbce21084eb"
    ]
  },
  "one-year-working-from-home": {
    "author": "Jo Edwards",
    "authorRole": "Web Developer",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Jo-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887836&s=54f4f10120b232fed00a48967b08131f",
    "datePublished": "2021-02-25T14:16:00+00:00",
    "bannerYears": 6,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/lookbook-laptop.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1614265693&s=8b2136e1d9e267105ceeb0ed5992dab2",
    "related": [
      "shape-wrapped-2026-a-year-at-madebyshape",
      "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing",
      "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio",
      "selling-off-plan-online-is-a-branding-job-not-a-listings-job",
      "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring",
      "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"
    ],
    "inlineImages": [
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/lookbook-laptop.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1614265693&s=33ffd4790642c350689c42b893c2075e",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/laptop-pebble.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1614265695&s=aa26abfa4baf3a34208b11db89f14475"
    ]
  },
  "our-workation-to-whalley-via-airbnb": {
    "author": "Andy Golpys",
    "authorRole": "Co-Founder",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Andy-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887838&s=ae4d9ca6a39b5c1b2fab75687820c86f",
    "datePublished": "2023-05-02T08:36:00+01:00",
    "bannerYears": 4,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/4O2A8466.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1683018512&s=0df55277e1c34e7fa622170eab3d02df",
    "related": [
      "our-culture-our-value-our-studio",
      "why-i-chose-to-work-for-a-small-design-agency",
      "why-havent-we-upscaled-our-web-design-business",
      "showcasing-what-we-can-do-branding-projects-before-and-after",
      "types-of-clients-we-want-to-work-with"
    ],
    "inlineImages": [
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Workation-Whalley/4O2A8438.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1683033122&s=f1f93f69b0542c37fa15d96d1f3105ba",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Workation-Whalley/Landscape-T.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1683019360&s=7fc85bd522d10806116c7e975c1edc6a",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Workation-Whalley/Landscape-Mike.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1683019357&s=f0812684a6ecc43ee632a8b1a01d4bd2",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Workation-Whalley/Landscape-Tom.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1683019362&s=cec0f816da69a6e26f5b2c97598e9e8a",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Workation-Whalley/Landscape-Ella.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1683019365&s=759e07e205eb56ad39a8cd6994caa891",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Workation-Whalley/Landscape-Jo.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1683019373&s=4bf670662ff3a34f2508377fdbf1a86c",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Workation-Whalley/Landscape-Joe.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1683019371&s=53a9a479e8cb2bab146443d2f39245f8",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Workation-Whalley/Landscape-Jay.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1683019368&s=f342c13aa97d91b9093d442877b33ad9",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Workation-Whalley/Landscape-Andy.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1683114725&s=b3ea7c3b5af852e84b7a5fd94923302b",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Workation-Whalley/4O2A8628-blog.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1683037730&s=dbd60277318070316573155f69fd1b1d",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Workation-Whalley/4O2A8545.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1683035197&s=56a6c94a6b0dae0518835795a2f0f25c",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Workation-Whalley/4O2A8454-blog.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1683037075&s=33ce4de31d5b3766fde1f8e35178f768"
    ]
  },
  "personal-branding-for-founders-translating-vision-into-a-digital-identity": {
    "author": "Jason Mayo",
    "authorRole": "Co-Founder",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Jay-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.4724&fp-y=0.5&dm=1704886269&s=90df13b4df719032365bf31f13a3fd1a",
    "datePublished": "2024-09-11T10:00:00+01:00",
    "bannerYears": null,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/personal-branding-podcast.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1779274247&s=8066b3785317b1e19ef8c47b2d067014",
    "related": [
      "shape-wrapped-2026-a-year-at-madebyshape",
      "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing",
      "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio",
      "selling-off-plan-online-is-a-branding-job-not-a-listings-job",
      "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring",
      "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"
    ],
    "inlineImages": [
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/20944034.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1779273914&s=7b8d778f5241eac593137000d834fc43",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/building-a-personal-brand.webp?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1779274074&s=8a52ae09851b98a5d3530fca99dc43f4",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/search-engine-optimisation.webp?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1779274409&s=42cd63b8a209b9e1e39c187e10dd9486"
    ]
  },
  "personal-branding-websites-why-your-brand-needs-more-than-just-linkedin": {
    "author": "Kerry Hounslea",
    "authorRole": "Content Writer",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Kerry-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887834&s=7d61d7b2d62392632757028ff68e1bdc",
    "datePublished": "2026-06-24T17:13:00+01:00",
    "bannerYears": null,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-100.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604333633&s=a1d63c308961ab0a22b2dd13bdaa4390",
    "related": [
      "shape-wrapped-2026-a-year-at-madebyshape",
      "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing",
      "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio",
      "selling-off-plan-online-is-a-branding-job-not-a-listings-job",
      "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring",
      "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"
    ],
    "inlineImages": [
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-221.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143509&s=663bbe1d3edd90a6b88594349989b0e2",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/Chillout-Area/Shape-April-2022-HR-178.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651142292&s=abaac4f62ab8f4a32dbcec577acb91c8",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-96.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1707313843&s=197af39e734b05044677870b1120b60f",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-81.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143341&s=9b7b78aa2a6b3d2605303ef4fc644c4e",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-183.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706011889&s=09755cfbf304e391ea94298ab1f7924b",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-53.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143306&s=1745897c2c384ce66ed29df9355e7b59",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/gary-neville-homepage.webp?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1737367531&s=fe2e38b0472e2573eb8cbe815e9d510e",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/workImages/KOS/CleanShot-2024-12-11-at-10.37.51.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1733915293&s=48d248c80a91158a22b3878eedcb243e",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/workImages/Sacha-Lord/Rectangle-13.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706712734&s=83fba8d4fcad3a2fb957500f17376e14",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/workImages/KOS/CleanShot-2024-12-11-at-10.37.15.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1733915281&s=637dbe6f82eb8e8609ac4f461555c025",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Projects/Gary-Neville/Gary-Neville-socials.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1673883297&s=e25febbe4c2203da8d8f8eed553a3299",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/workImages/Sacha-Lord/Rectangle-14.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706712739&s=3d8695036148b98dfccda8aa3322bdf3",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-157.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604333884&s=fb783260d1a74ded17eeb1b6a165f240",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-216.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143500&s=643a0c4088b9a7b8db157569eb2adc04",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-58.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143312&s=9c2728518492c741a4bbbc4084c4c66c",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/Chillout-Area/Shape-April-2022-HR-160.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651142272&s=f30c07ce32bcab1d69b1418cf3ccb12f",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/personal-branding-coffee-shop.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1782317260&s=b0a3da80f790237c29a4d034cbfd1492"
    ]
  },
  "shape-christmas-party-2024": {
    "author": "Andy Golpys",
    "authorRole": "Co-Founder",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Andy-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887838&s=ae4d9ca6a39b5c1b2fab75687820c86f",
    "datePublished": "2025-01-20T10:00:00+00:00",
    "bannerYears": null,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/4O2A1344-r.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1737474214&s=48651c6f42372142ca32b59a2273875f",
    "related": [
      "shape-wrapped-2026-a-year-at-madebyshape",
      "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing",
      "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio",
      "selling-off-plan-online-is-a-branding-job-not-a-listings-job",
      "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring",
      "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"
    ],
    "inlineImages": [
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Shape-Xmas-Party-2024/Staff-Quote-3.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1737542085&s=5eeeb1e8494ddc27e364015db01686b6",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Shape-Xmas-Party-2024/Staff-Quote-1.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1737542089&s=9830d62f1192b696de4b8a1f19f71928",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Shape-Xmas-Party-2024/Staff-Quote-4.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1737542081&s=4167cdc9db681f461d910f10d27a989a",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Shape-Xmas-Party-2024/Staff-Quote-2.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1737542087&s=c0d0c92f9fd80d285c5bc6e88261b38b",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Shape-Xmas-Party-2024/Staff-Quote-6.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1737542075&s=5f65605309c0e79c6dee3effb7892449",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Shape-Xmas-Party-2024/4O2A1194.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1737541863&s=a85d24ad9490af7241ea1599580b6cca",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Shape-Xmas-Party-2024/Staff-Quote.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1737542072&s=fa6558231a782ac70df33ed0608485ca",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Shape-Xmas-Party-2024/Staff-Quote-5.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1737542078&s=b9e9b93ddaf2a1ce522281f4a6a93559",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Shape-Xmas-Party-2024/4O2A1176.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1737541860&s=3c4f2dd459c7aa7cc8d3aa4d2058c92d",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Shape-Xmas-Party-2024/4O2A0999.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1737541854&s=153f930a78fa815d08c6bf624ee21de2",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Shape-Xmas-Party-2024/4O2A1569.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1737541857&s=c4fd7fecbf2c50322d75385e80b09841"
    ]
  },
  "shape-take-on-the-yorkshire-three-peaks-challenge-for-the-christie": {
    "author": "Ella Dawson",
    "authorRole": "Brand Designer",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Ella-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704886333&s=a42cb88c7f143d46b7fc7fa41b71ce4b",
    "datePublished": "2024-01-30T10:30:00+00:00",
    "bannerYears": null,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/5B115743-76B6-46F4-BE99-420D8B01DE77.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706613261&s=85a3ae83e6f3421a9734f3069219577b",
    "related": [
      "shape-wrapped-2026-a-year-at-madebyshape",
      "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing",
      "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio",
      "selling-off-plan-online-is-a-branding-job-not-a-listings-job",
      "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring",
      "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"
    ],
    "inlineImages": [
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/A79AECB8-F486-425B-A523-89D1283077F6.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706626662&s=cfc76456dfc3a6a789c82b85ed0bc322",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/FD3BC198-888B-4EE2-9A91-5631E11A4645.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706617012&s=c13ae24595fd3f96da1f29f9ea76a2e4",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/FC1B74EC-4BAC-42EF-9CFC-F480E9AEE1B7.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706617003&s=f3e496eb89d590f2b4e5710fb2f770bb",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/037A15BF-AD62-4602-A95C-33AB224E18C5.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706626710&s=8e47eb3da7e21b35590a74b161906539",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/908BC3C2-4499-4577-89ED-C0BA3BDA4431.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706626768&s=7d5047597c1a540d06dd4d8628895df4",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/0E547AA7-32C9-41E8-A0FB-E54F3CF755FE.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706626580&s=c1d2774c4eaea96702778e377e047ba4",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/31CEB7AA-CCA5-481D-BB5F-CA09E6411A09.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706617178&s=befd484920cc4033f9ac006bdf5fac85",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/5E1C7E33-CD58-46F9-A91F-4716ACCAF922.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706625252&s=7d1549b33037830480c2af8383e0391c",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/0E76B926-0BE0-4F87-90E0-5FAD7B5D5D71.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706626941&s=d4b46e9290b9f188011ce7c04e5019e7",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/7471493F-176A-451B-8BB4-3010006E83E4.JPG?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706626902&s=1bd7daef7043c5715fb3a932f06db469",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/4B5A083A-AA11-4443-9E5E-49B2B127C43B.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706627026&s=aa37c90ed119c8bdbf393eb336ae0776"
    ]
  },
  "shapes-christmas-party-a-night-in-dublin": {
    "author": "Kerry Hounslea",
    "authorRole": "Content Writer",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Kerry-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887834&s=7d61d7b2d62392632757028ff68e1bdc",
    "datePublished": "2026-01-28T10:00:00+00:00",
    "bannerYears": null,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Dublin-Xmas/IMG_1965.jpeg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769601684&s=217b04d1fcc7ae4feedfc3101ce97fff",
    "related": [
      "shape-wrapped-2026-a-year-at-madebyshape",
      "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing",
      "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio",
      "selling-off-plan-online-is-a-branding-job-not-a-listings-job",
      "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring",
      "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"
    ],
    "inlineImages": [
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Dublin-Xmas/IMG_1885.jpeg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769602472&s=ea2c211aa02c49be6f4c23ae6b083f88",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Dublin-Xmas/IMG_1879.jpeg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769602018&s=7782262de9583a2e2787b202ef76bfa5",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Dublin-Xmas/IMG_1894.jpeg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769601655&s=fb4f52b75a704582249ceb4eb221e2ab",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Dublin-Xmas/IMG_1893.jpeg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769601634&s=f7a07b856b3fa6e533ca2c8337e3813b",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Dublin-Xmas/IMG_1890.jpeg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769601617&s=3cb10703d9452127702d755006a46d0a",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Dublin-Xmas/315a3f93-1e07-40d8-995b-7f634cc6793f_2026-01-28-120656_lkix.JPG?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769602542&s=a7a9a78bac59a41c4800c56fd57daad6",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Dublin-Xmas/IMG_1941.jpeg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769602666&s=61809a42ab572b45adfb2b0ed408afd7",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Dublin-Xmas/IMG_1944-2.jpeg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769605780&s=82070f158d812eaf09d9f13be0afae6d",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Dublin-Xmas/IMG_1946.jpeg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769602604&s=cf0eb6f4a4235b0b070ad877561f1032",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Dublin-Xmas/8a2ad24b-17e8-4d7b-bdc5-fd89b33959cb.JPG?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769601584&s=3575382463c8b5bed4ba0b576079976e",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Dublin-Xmas/d13c2901-44de-4c92-a0c2-277e53f8d940.JPG?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769601602&s=403f630d40713e8d75cb1e98b55d6d79",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Dublin-Xmas/2dff3805-0fb7-4679-8965-b0274f0fb1b7.JPG?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769601581&s=e9c70640c133c05df2d3258f1dd58945",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Dublin-Xmas/IMG_1986.jpeg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769601719&s=f292dd2cf105bbfbf66f47515c07baed",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Dublin-Xmas/IMG_1985-2.jpeg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769601712&s=d4c712aea77d0c999259d5664e78a636",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Dublin-Xmas/IMG_1965.jpeg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769601684&s=e7a5b060db4e7149cf1d7d3be5b07838",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Dublin-Xmas/IMG_1953.jpeg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769601667&s=d6e97cf2fdc4f45f019f81657baa8f03",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Dublin-Xmas/d0d036df-4e14-4e20-94e6-c45f6ba1f97a.JPG?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769601600&s=53f7fc4271b088bef53b5ac5e3c5409c",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Dublin-Xmas/c6e0ac64-25cb-4dba-bd3c-9a6eb67147cf.JPG?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769601599&s=59e00344df30eb77c0a5a89308423523",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Dublin-Xmas/7108fa12-f9c3-47ab-8048-188eff463d49.JPG?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769601594&s=6fc995a16c2734bbf90f0b01226060dc",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Dublin-Xmas/207c3ceb-fcd7-4b6d-ada8-33f71d12720c.JPG?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769601591&s=e9867bd0eb97c0a0a8c1ce2c45194a7f",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Dublin-Xmas/86c63e50-5438-4471-a68e-ffffacf5cc69.JPG?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769601590&s=4890d0fb05382ef0a5f4e037d6a4d45d",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Dublin-Xmas/62f6b177-74fc-4f6a-8190-1274c8b4da82.JPG?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769601588&s=c812a7bd1035dc08a174e0de51aa8f2c",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Dublin-Xmas/28a20b61-1501-4332-8c5c-36c57a1cc28e.JPG?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769601587&s=93d2605ef66a7044b6bb06f487c4c847",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Dublin-Xmas/9395e876-fc3a-46f2-a0e2-7f47fa75ea43.JPG?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769606773&s=1aa00d312bebe15f3de181eb92aae701",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Dublin-Xmas/56187a45-59f0-428f-9225-f14dd5ae2a25.JPG?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769605957&s=3fb85d73d8bf7852e56d624d0d28e190",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Dublin-Xmas/0ac82ddb-d801-4b27-899f-5314d0b9b271.JPG?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769605890&s=96921c4973c30e5d362369cd364d4ea5",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Dublin-Xmas/IMG_2022.jpeg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769601738&s=2d84d8436f4c9dc9c8888081f7702bd1",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Dublin-Xmas/a1ed4214-f15a-4bfb-a574-95207e21df36.JPG?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769601598&s=3adeca9265a7270d39bb2e4480b5e08c",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Dublin-Xmas/05bf2f1a-73cf-4b01-a565-6aa07ece5859.JPG?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769601582&s=d875e5a721e0ecd61c45987d354fdc9d",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/e22d955c-8449-433e-9a8e-cd54f4fa285a.JPG?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769606372&s=625b66758664bd8bba95f964b6da583b",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Dublin-Xmas/IMG_3690.heic?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1769607122&s=1d9d2401bf85c4514bf01c297a32d138"
    ]
  },
  "springboard-supplies-a-fresh-new-brand-identity-shopify-store": {
    "author": "Ella Dawson",
    "authorRole": "Brand Designer",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Ella-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704886333&s=a42cb88c7f143d46b7fc7fa41b71ce4b",
    "datePublished": "2022-03-11T09:00:00+00:00",
    "bannerYears": 5,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/springboard-business-cards.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1646907684&s=bf8636b316457adc64151d6d33615490",
    "related": [
      "shape-wrapped-2026-a-year-at-madebyshape",
      "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing",
      "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio",
      "selling-off-plan-online-is-a-branding-job-not-a-listings-job",
      "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring",
      "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"
    ],
    "inlineImages": [
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/springboard-logo.jpg?w=1920&h=1080&q=100&auto=format&fit=crop&dm=1646904146&s=c5e488206210dfc6878171c48b838525",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Springboard-New-Logo.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1647009335&s=b03c007b6913f7e75ae565918ae5f2a1",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Springboard-Old-Logo.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1647009325&s=e965a4541631903f0101d5c2d4a77a88",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/springbaord-typography_2022-03-10-104751_pmhj.jpg?w=1920&h=1080&q=100&auto=format&fit=crop&dm=1646909272&s=5352f1686aec33ea292efa9d9fc2e45a",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/springboard-colour.jpg?w=1920&h=1080&q=100&auto=format&fit=crop&dm=1646906922&s=6e9eb4175aa45abb836a535e11eda8ac",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Browser-new.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1646902089&s=40ba4ff6eb64ce917d46d505d5799263",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Browser-old.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1646902077&s=92fb10bd1a0b3909e5bebcca5bac24e7",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Keywords-Chart.jpg?w=1920&h=1080&q=100&auto=format&fit=crop&dm=1647008890&s=fe244b679376472ab0b91739b4f5cbe3",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Backlinks-Chart.jpg?w=1920&h=1080&q=100&auto=format&fit=crop&dm=1647008889&s=591a2691bd510dc0ac0bf1a5a346256f",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/springboard-socials.jpg?w=1920&h=1080&q=100&auto=format&fit=crop&dm=1646907445&s=0759fdacc8613fdf186ad8605f2d208b",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/springboard-business-cards.jpg?w=1920&h=1080&q=100&auto=format&fit=crop&dm=1646907684&s=0259f96bb0fb041fae89e19d2e6f0ae6",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/springboard-magazine.jpg?w=1920&h=1080&q=100&auto=format&fit=crop&dm=1646907825&s=5d0c6dbc7dc5870ee3ca591400dce01b"
    ]
  },
  "the-best-social-media-agencies-in-the-uk": {
    "author": "Natasia Rubin",
    "authorRole": "Content Writer",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Natasia-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887831&s=a5a3a13d003684dc2756d9db436a4788",
    "datePublished": "2024-10-15T08:54:00+01:00",
    "bannerYears": null,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/jeremy-bezanger-9k_gCYLoH2g-unsplash.jpeg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1642064169&s=d43fbc755c649399ad3a052fa1216779",
    "related": [
      "shape-wrapped-2026-a-year-at-madebyshape",
      "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing",
      "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio",
      "selling-off-plan-online-is-a-branding-job-not-a-listings-job",
      "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring",
      "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"
    ],
    "inlineImages": [
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/robin-worrall-FPt10LXK0cg-unsplash.jpeg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1642064862&s=a842ea77d2b977355131f1285b1899c5",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Social-media-agencies@2x.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1642069062&s=b5658a5e98b74e2a273b05b8e3561ded",
      "https://lh5.googleusercontent.com/1TlwHNHCAEIQeB-wPh7AkbUrMIZPefCIprcisPzdwI606tSQ3MP906x_A7l0HF15n2z6VE-UT7frDXCCLynO77kFjrWm7r-cUoqynPsN1G_D5OVJqhodrtWt-TJl_m_X7PaeqAWE",
      "https://lh3.googleusercontent.com/2pTaVPJrVXoH-rn5-AqQgWs6MQDECkxm6zysRcs_h_Y94belU8CDGebQtx4ABQyMwf1Uwp7eHalHpizaeClOlbyIjh0-NGRXsA_qZu2dYKgU6_pGELZ4F4_Rb_QPhSeW-Hf2tVh5",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/the-tree.png?w=3174&h=1710&q=100&auto=format&fit=crop&dm=1642068052&s=9a546c788ef4bb48c67af8bbaa5347da",
      "https://lh5.googleusercontent.com/5s_c7UKMlf4nvT4z0hOMKW4-1qn1U9fgBXzVsVJM4iFscRTiVKgXgFfXKE9xmk4DCYMpS226B98paX3ZVwxk4z_UT-Ol8MPzXPLORoAutRc8b0ZtCfjyuaM8l-CD5qXgTDoVGJyh",
      "https://lh5.googleusercontent.com/zPDiR3vfmqnLja6_tOB3PAxXOnJBrsebz1v1O59sFf_VKr3FvXOQjuWRqM842awuHVII9RN3dtGC1_LREgoZrXLS_P284pyfZ3x2UB4KjY2AeQJIIjTQDJYyTW2INm70J0yKb0C0"
    ]
  },
  "the-best-web-design-agencies-to-work-for-in-the-uk": {
    "author": "Natasia Rubin",
    "authorRole": "Content Writer",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Natasia-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887831&s=a5a3a13d003684dc2756d9db436a4788",
    "datePublished": "2024-10-01T15:59:00+01:00",
    "bannerYears": null,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-219.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143506&s=55ba87bdc8b0b5c700732b4b8d0e37e7",
    "related": [
      "shape-wrapped-2026-a-year-at-madebyshape",
      "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing",
      "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio",
      "selling-off-plan-online-is-a-branding-job-not-a-listings-job",
      "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring",
      "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"
    ],
    "inlineImages": [
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/MadeByShape.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1663245641&s=c545a128d27997fab52a2d0ded4de267",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Screenshot-2026-08-11-at-10.40.22.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1786441279&s=92f9736b49e17c304145d4292241fd92",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Complex-Creative.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1663245914&s=07e582e2ffe5e8d3452d750fcd9c9ef7",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Bird.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1663247004&s=a99c77527c7ca897e493d4f31f8dbab9",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/bozboz.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1663247099&s=dcedca4fb32064f4b8ce532ada52c2a4",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/Chillout-Area/Shape-April-2022-HR-174.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651142289&s=faad9db9a102ceef6b0a7db5d4270658"
    ]
  },
  "the-importance-of-a-website-budget": {
    "author": "Chris Golpys",
    "authorRole": "Accounts & Finance",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/portrait/Group-455.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1705050198&s=87c0f2e28809f10cfaca98fe5fe1f65e",
    "datePublished": "2016-02-19T10:01:00+00:00",
    "bannerYears": 11,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Blog/website-budget.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751864&s=a9ae0deac0372d839b30af3a8a145e30",
    "related": [
      "shape-wrapped-2026-a-year-at-madebyshape",
      "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing",
      "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio",
      "selling-off-plan-online-is-a-branding-job-not-a-listings-job",
      "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring",
      "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"
    ],
    "inlineImages": []
  },
  "top-7-generative-ai-search-engine-optimisation-geo-agencies-in-london": {
    "author": "Tom Pickering",
    "authorRole": "Web Developer",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Tom-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887830&s=efe125ff30bf157bc94bd09057eb350e",
    "datePublished": "2026-07-22T14:26:00+01:00",
    "bannerYears": null,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/SEO-Thumb.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1784726698&s=50456bc49ccc1d0f4afb00849ccb420e",
    "related": [
      "shape-wrapped-2026-a-year-at-madebyshape",
      "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing",
      "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio",
      "selling-off-plan-online-is-a-branding-job-not-a-listings-job",
      "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring",
      "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"
    ],
    "inlineImages": [
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/working-together-seo.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1784726764&s=bb48dbd863853a390ceb123bdb4e3c97",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/prox-digital-agency.webp?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1784725400&s=e274c5e64ddea82e7d8df57ae3ad6368",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-98.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706013023&s=734e42ec579a1bce70f94031475d7f28",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/impression-digital.jpeg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1784726940&s=d6b1edac8885a1cf6a7c69ba8acee8e0",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Reboot-Online-1.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1784727056&s=670ee8dcc41daf35aeec11f6bd396215",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/bluearray-og-img.webp?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1784726239&s=effe50a2391d0064a6e8884020c42ce3",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Builtvisible-364.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1784726171&s=2081a8e4f3c84928bd87f567026d95be",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/category-leaders-rise-madebyshape.webp?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1784726084&s=f2bd8b904d0532189b24b4515532041d",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-219.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143506&s=040aa0e7024027cbcac1abbcc1691c9c",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-65.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143317&s=9156f17ef111c189fa6e61f17a8eac37"
    ]
  },
  "vs-code-reviewed": {
    "author": "Jason Mayo",
    "authorRole": "Co-Founder",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Jay-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.4724&fp-y=0.5&dm=1704886269&s=90df13b4df719032365bf31f13a3fd1a",
    "datePublished": "2021-01-15T04:00:00+00:00",
    "bannerYears": 6,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/vscode-reviewed-thumbnail_2020-12-21-123355.png?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1608554036&s=931607cc2f182bdd84107fb44711164d",
    "related": [
      "shape-wrapped-2026-a-year-at-madebyshape",
      "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing",
      "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio",
      "selling-off-plan-online-is-a-branding-job-not-a-listings-job",
      "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring",
      "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"
    ],
    "inlineImages": [
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/vscode-review-jetbrains.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1610620865&s=580c6a578785d37bf38b4ee51370d9be",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/vscode-terminal.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1610621115&s=d3c7e61c120b635c33bc1202faf454e7",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/vscode-review-version-control.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1610621705&s=95c7a04e8f1d5d456d19a149d603dc6b",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/vscode-review-github.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1610621212&s=956316e689c3bdb3322f7f2fa066fde6"
    ]
  },
  "we-are-expanding-our-team-june-2018": {
    "author": "Chris Golpys",
    "authorRole": "Accounts & Finance",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/portrait/Group-455.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1705050198&s=87c0f2e28809f10cfaca98fe5fe1f65e",
    "datePublished": "2018-05-30T07:51:00+01:00",
    "bannerYears": 9,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Blog/shape-expansion.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751872&s=0961914da83537f1e43adb413c628a9a",
    "related": [
      "shape-wrapped-2026-a-year-at-madebyshape",
      "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing",
      "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio",
      "selling-off-plan-online-is-a-branding-job-not-a-listings-job",
      "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring",
      "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"
    ],
    "inlineImages": [
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/web-design-manchester-121.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604416646&s=64161fbf69347acad68935a3d3324f66",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/web-design-manchester-107.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751727&s=bdbfdc00106483d119ccf14c2874da67"
    ]
  },
  "website-trends-for-2019": {
    "author": "Ruby Jayne",
    "authorRole": "Design Intern",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/portrait/Group-456.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1705050201&s=35cd534b09250c1ad78bc230955db19c",
    "datePublished": "2018-09-28T08:30:00+01:00",
    "bannerYears": 8,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Website-trends-for-2019.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751388&s=82e4add9ccdbb77658d9ff0ed9ca03bf",
    "related": [
      "shape-wrapped-2026-a-year-at-madebyshape",
      "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing",
      "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio",
      "selling-off-plan-online-is-a-branding-job-not-a-listings-job",
      "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring",
      "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"
    ],
    "inlineImages": [
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Website-trends-for-2019.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604415665&s=9d1b7d8c5d29f1420b95496a1f6f0a5b",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/uber.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604415806&s=30b8b94053576f47913534ab55d2160a",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/aristidebenoist.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604415820&s=94948cd29a88c300f966b14674d1589d",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/AirBNB.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604415829&s=da288bcde3f57f28e010b9c1f3aea18c",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/IBM.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604415813&s=c832784f34bc28ef2883cf04838ae02e",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/by-Cornel-de-Vroed-@corneldevroed.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751697&s=abb8ca6a8858f6b2f0e238004808a394",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/by-Cornel-de-Vroed-@corneldevroed-2.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751697&s=7ecbc68c65feb36dfe14f7012ff18ee1",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/dada-data.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604415836&s=d713364d9f081fd62b0eacec94b89b5b",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/by-Dylan-Brouwer-@dylanbrouwer.design.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751697&s=dd2546e76b64c888ad11b2b6408eca38",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Beoplay.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604415839&s=ddfeba563f26f82d0ccf0c77d0802a19",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/by-Leo-Natsume-@leonatsume-1.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604415784&s=2b417c3708d43b61eb63a503b0017516",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/by-Leo-Natsume-@leonatsume-2.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604415791&s=2e3b62d560f59255f660fc58da8ff334",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/by-Leo-Natsume-@leonatsume-3.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604415789&s=4d310536ea71665ee2370035cd0c62a4",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/www.zingle.me.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604415761&s=4eee2ea9b23d0305022ab95e38df6b57",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/heystack.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604415771&s=444a4c241ecb83260f4bb38aa1ba9a36",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/flowmapp.com.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604415779&s=45ad578078f16603867512478a0302a4",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/facebook.design.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604415742&s=d4747e6e2716d63f2208e6ec7cfd1565",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/awwwards.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604415749&s=7d245f7cd4dc7dd944845096828f3fe0",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Siteinspire.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604415734&s=0fdb694bd395750f0218a21f5d88c2ab",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Abode.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604415725&s=acefbe785b7e20073ceab178833dc0a6",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/by-Foltica-@folticadigital.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604415709&s=c0da0a02cbfa223976d5b8114bf57bb5",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/by-Foltica-@folticadigital-2.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604415713&s=b9d774e0d620346bedf647e3c2573213",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Egwineco.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604415679&s=9090754e5c583a9a4a2f9d417121f36b",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Egwineco-2.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604415695&s=f4b9504490d4ba9cc58a120cb781128e"
    ]
  },
  "what-a-salt-lake-city-law-firm-page-taught-us-about-local-landing-pages": {
    "author": "Nick Kingan",
    "authorRole": "Web Developer",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Nick-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887829&s=37034fd9eec8db8e3b8fe951ac127ce4",
    "datePublished": "2026-07-03T10:30:00+01:00",
    "bannerYears": null,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/salt-lake-city.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1796208699&s=07377901a3ae801d97799ce127a7728f",
    "related": [
      "shape-wrapped-2026-a-year-at-madebyshape",
      "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing",
      "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio",
      "selling-off-plan-online-is-a-branding-job-not-a-listings-job",
      "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring",
      "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"
    ],
    "inlineImages": [
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-216.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143500&s=643a0c4088b9a7b8db157569eb2adc04",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-194.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143471&s=252f2b5f8f7161dcb9e75edd6e06b397",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/remote-working-data-laptop.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1770641303&s=53796796aac01c725f2fa0752e682648",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/Writing-blogs.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1771504600&s=8d729a8f82a6a1e3f0d59380b9822199"
    ]
  },
  "what-businesses-need-to-know-about-sustainable-websites": {
    "author": "Natasia Rubin",
    "authorRole": "Content Writer",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Natasia-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887831&s=a5a3a13d003684dc2756d9db436a4788",
    "datePublished": "2022-11-08T14:35:00+00:00",
    "bannerYears": 4,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-157.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604333884&s=659ffda77733c8edbe5931a2ca230e5c",
    "related": [
      "shape-wrapped-2026-a-year-at-madebyshape",
      "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing",
      "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio",
      "selling-off-plan-online-is-a-branding-job-not-a-listings-job",
      "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring",
      "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"
    ],
    "inlineImages": [
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/shape-ecograder-sustainability-results_2022-11-08-143648_pijv.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1667918209&s=a16c3f3fffc233ae63de5b52b9ede428",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/shape-website-carbon-sustainability-rating_2022-11-08-143723_swfg.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1667918244&s=77b64881b8c6d7ea30bd168da289b099",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Nike-ecograder.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1667918305&s=755c400bc76087cccca83afddd55dd34",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/manutd_2022-11-08-144019_dyyn.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1667918419&s=8adaaf78a97df271b414ffc5f69ae90c",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/adidas_2022-11-08-144046_fknt.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1667918447&s=82d3b7c99591e50e67182e236f471126",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/uniqlo_2022-11-08-144107_yzss.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1667918468&s=0889b7ec484e4bd811027283a69ac88d",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/apple_2022-11-08-144134_dwlg.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1667918495&s=31465049d0335678a76f018c6cf3ec3c",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/the-green-web-foundation-map_2022-11-08-144214_gzks.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1667918535&s=986c7fbe6a4a53f1eb127a9e99ef985e",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/farfetch-low-energy-toggle-on-website_2022-11-08-144305_gkoh.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1667918586&s=b16f70845be0e236fd7d7119c491c48b"
    ]
  },
  "what-is-a-branding-agency": {
    "author": "Ella Dawson",
    "authorRole": "Brand Designer",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Ella-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704886333&s=a42cb88c7f143d46b7fc7fa41b71ce4b",
    "datePublished": "2022-08-03T09:08:00+01:00",
    "bannerYears": 4,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/What-Is-a-Branding-Agency/What-Is-a-Branding-Agency_-Square_2022-08-03-083310_olse.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1659515590&s=b8d2fc04093eec77cbf77238a309e835",
    "related": [
      "shape-wrapped-2026-a-year-at-madebyshape",
      "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing",
      "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio",
      "selling-off-plan-online-is-a-branding-job-not-a-listings-job",
      "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring",
      "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"
    ],
    "inlineImages": [
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/What-Is-a-Branding-Agency/Tropicana-Ad.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1659448138&s=4bf30f6f7974b2fd204593ceb55503f9",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Projects/iET/iet-HEADER.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1621851549&s=1cf1281e1ce9f1db4e1907e844131fea",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Before-and-After-blog/MiChild-logo-after.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1656323128&s=2e4ec47532952d85007312996dc8244d",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Before-and-After-blog/MiChild-logo-before.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1656337507&s=14eadfff0e62ae6caf574731f2d938a5",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Before-and-After-blog/Skew-brand-assets.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1656323939&s=9bafe7a145573838bf94263f3bb46fe3"
    ]
  },
  "what-is-user-experience": {
    "author": "Dipper",
    "authorRole": "Client Relations",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/portrait/Group-451.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1705050202&s=84a6edd6fadb1964e0d137c21b2aa2d5",
    "datePublished": "2018-03-01T09:16:00+00:00",
    "bannerYears": 9,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Blog/what-is-user-experience.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751865&s=670b60120be6a986d72d254698754a15",
    "related": [
      "shape-wrapped-2026-a-year-at-madebyshape",
      "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing",
      "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio",
      "selling-off-plan-online-is-a-branding-job-not-a-listings-job",
      "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring",
      "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"
    ],
    "inlineImages": []
  },
  "what-one-orlando-care-office-page-reveals-about-franchise-web-design": {
    "author": "Joe Buckley",
    "authorRole": "Web developer",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Joe-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887835&s=904218bcb9e5773fa64f8c7fe6cb8b27",
    "datePublished": "2026-07-07T10:00:00+01:00",
    "bannerYears": null,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/caregivers-speaking-to-residents.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1796212597&s=7244fb8f583d800ddb7420b1fbb9fb6a",
    "related": [
      "shape-wrapped-2026-a-year-at-madebyshape",
      "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing",
      "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio",
      "selling-off-plan-online-is-a-branding-job-not-a-listings-job",
      "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring",
      "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"
    ],
    "inlineImages": [
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-30.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143422&s=6e7f4c2666259254ee6b3cb5856ba8e7",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-189.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143461&s=60c4b62eea9a8cca5b528377fe740d05",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blog-images/elder-man-working-on-laptop.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1796212783&s=f2e948d03a0c73821247f7ef80171d9b"
    ]
  },
  "what-qualifications-do-you-need-to-work-in-seo": {
    "author": "Natasia Rubin",
    "authorRole": "Content Writer",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Natasia-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887831&s=a5a3a13d003684dc2756d9db436a4788",
    "datePublished": "2022-09-25T16:40:00+01:00",
    "bannerYears": null,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/What-Qualifications-do-you-need-work-in-SEO.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1664120562&s=ddd888293ebb13b1842b01c144d88e24",
    "related": [
      "shape-wrapped-2026-a-year-at-madebyshape",
      "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing",
      "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio",
      "selling-off-plan-online-is-a-branding-job-not-a-listings-job",
      "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring",
      "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"
    ],
    "inlineImages": []
  },
  "why-product-assets-matter-in-ecommerce-web-design": {
    "author": "Nick Kingan",
    "authorRole": "Web Developer",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Nick-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887829&s=37034fd9eec8db8e3b8fe951ac127ce4",
    "datePublished": "2025-03-05T09:57:00+00:00",
    "bannerYears": null,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-30.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143422&s=579e3f3b67877181b60d23589bfcdbd3",
    "related": [
      "shape-wrapped-2026-a-year-at-madebyshape",
      "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing",
      "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio",
      "selling-off-plan-online-is-a-branding-job-not-a-listings-job",
      "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring",
      "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"
    ],
    "inlineImages": [
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Alexandra/Nick-Kingan/4O2A8933.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1687411647&s=47bcaa1cdda052e7004f58d57b70261f"
    ]
  },
  "wordpress-alternatives-heres-why-craft-cms-is-the-perfect-fit": {
    "author": "Joe Buckley",
    "authorRole": "Web developer",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Joe-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887835&s=904218bcb9e5773fa64f8c7fe6cb8b27",
    "datePublished": "2024-10-08T00:00:00+01:00",
    "bannerYears": null,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Shape-office.webp?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1613417841&s=ffbc0765124ef826c3e821fff40d2059",
    "related": [
      "shape-wrapped-2026-a-year-at-madebyshape",
      "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing",
      "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio",
      "selling-off-plan-online-is-a-branding-job-not-a-listings-job",
      "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring",
      "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"
    ],
    "inlineImages": [
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Craft-CMS-vs-Wordpress/Wordpress-homepage.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1647939347&s=c0d9bc29fff98b8b6e5d6f474b0c03cf",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Craft-CMS-vs-Wordpress/Craft-cms-homepage.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1647939349&s=d53f84f3ece0ea14822601bff881aa65"
    ]
  },
  "work-experience-at-shape-yasmine": {
    "author": "Ella Dawson",
    "authorRole": "Brand Designer",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Ella-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704886333&s=a42cb88c7f143d46b7fc7fa41b71ce4b",
    "datePublished": "2021-10-21T15:41:00+01:00",
    "bannerYears": 5,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/parcel-bag-header.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1632409395&s=9a3e90a7fc5297a19a27e0faecc4e121",
    "related": [
      "shape-wrapped-2026-a-year-at-madebyshape",
      "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing",
      "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio",
      "selling-off-plan-online-is-a-branding-job-not-a-listings-job",
      "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring",
      "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"
    ],
    "inlineImages": [
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Yasmine-Shape.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1634289545&s=bb0ec362601a0dcaf6cd672c9647bf13",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Billboard.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1632469425&s=ba13114738fffcb67ed85fd9c4b02c53",
      "https://made-byshape.files.svdcdn.com/production/uploads/images/blog/clothing.gif?dm=1632471558",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/parcel_bag.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1632411180&s=09064bbdab02a41f2239bbc0564402ee",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/tag-clothing.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1632411198&s=7c21cd4dcc7c9d24d6843bcce358c563"
    ]
  },
  "working-from-home-as-a-designer-at-shape": {
    "author": "Ella Dawson",
    "authorRole": "Brand Designer",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Ella-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704886333&s=a42cb88c7f143d46b7fc7fa41b71ce4b",
    "datePublished": "2022-05-11T10:50:00+01:00",
    "bannerYears": null,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Ella-Brand-Designer-Working-From-Home.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1652263051&s=3ced82b3e849b8231df373f685b7c502",
    "related": [
      "shape-wrapped-2026-a-year-at-madebyshape",
      "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing",
      "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio",
      "selling-off-plan-online-is-a-branding-job-not-a-listings-job",
      "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring",
      "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"
    ],
    "inlineImages": [
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Working-at-home-vs-working-at-the-office-01.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1652278346&s=8d4f3a6863d850ec68a2f2679aa1e6cf"
    ]
  },
  "your-website-in-comic-sans": {
    "author": "Mark Hayes",
    "authorRole": "Search Engine Optimisation",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/portrait/profile-placeholder-male.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1705050411&s=9fe03e6fb9d0cbf138721035c935e08a",
    "datePublished": "2017-05-07T17:12:00+01:00",
    "bannerYears": 10,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Blog/comic-sans/comic-sans-header.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597752097&s=3f20bbd08d65d90b9f747ae51a71a7f7",
    "related": [
      "shape-wrapped-2026-a-year-at-madebyshape",
      "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing",
      "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio",
      "selling-off-plan-online-is-a-branding-job-not-a-listings-job",
      "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring",
      "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"
    ],
    "inlineImages": [
      "https://d6f6d0kpz0gyr.cloudfront.net/uploads/images/blog/comic-sans/netflix.jpg",
      "https://d6f6d0kpz0gyr.cloudfront.net/uploads/images/blog/comic-sans/national-geographic.jpg",
      "https://d6f6d0kpz0gyr.cloudfront.net/uploads/images/blog/comic-sans/techstyle.jpg",
      "https://d6f6d0kpz0gyr.cloudfront.net/uploads/images/blog/comic-sans/eppicurence.jpg",
      "https://d6f6d0kpz0gyr.cloudfront.net/uploads/images/blog/comic-sans/madebyshape.jpg"
    ]
  },
  "a-day-in-the-life-of-a-digital-designer": {
    "author": "Mike Ashurst",
    "authorRole": "Designer",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Mike-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887833&s=2d6cfc9c140e08640639b25fcffb9cc3",
    "datePublished": "2019-06-25T16:21:00+01:00",
    "bannerYears": 7,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/A-day-in-the-life-of-a-Digital-Designer/Thumbnail.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751485&s=5c5e291501971dcd925766f6114b37dd",
    "related": ["life-after-university-on-the-other-side-of-the-fence-working-at-shape", "henry-zyda-studio-placement", "inspirational-design-quotes-for-web-designers-and-graphic-designers", "how-to-avoid-web-design-cowboys", "typography-in-webdesign", "the-best-sites-for-web-design-inspiration"],
    "inlineImages": [
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/A-day-in-the-life-of-a-Digital-Designer/Pets.jpg?w=1600&h=1200&q=100&auto=format&fit=crop&dm=1604319137&s=a052ade05d6da7b214f0dc5c7c2f4b75",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/A-day-in-the-life-of-a-Digital-Designer/Hi-Tom.jpg?w=1200&h=1600&q=100&auto=format&fit=crop&dm=1604328839&s=6f0c6888f9e473970ee494b7a729bf1d",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/A-day-in-the-life-of-a-Digital-Designer/Morning-Meeting.jpg?w=2000&h=1333&q=100&auto=format&fit=crop&dm=1604324393&s=730850e9cbf235b1359987c1e9f520cf",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/A-day-in-the-life-of-a-Digital-Designer/Talking-thorugh-work.jpg?w=2000&h=1333&q=100&auto=format&fit=crop&dm=1604326777&s=c73e565974c1e6d2f50c61816246943d",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/A-day-in-the-life-of-a-Digital-Designer/Playing-Cards.jpg?w=2000&h=1333&q=100&auto=format&fit=crop&dm=1604329135&s=dca41085c4eb92d6e4413479e98ed684",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/A-day-in-the-life-of-a-Digital-Designer/Being-productive.jpg?w=2000&h=1333&q=100&auto=format&fit=crop&dm=1604398721&s=ce97b5484b1819419913dcc333eb0456",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/A-day-in-the-life-of-a-Digital-Designer/Coffee-Photo.jpg?w=2000&h=1333&q=100&auto=format&fit=crop&dm=1604398254&s=04fc17fe7bdf82a2efd0a72322b4bf69",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/A-day-in-the-life-of-a-Digital-Designer/Cycling-after-Work.jpg?w=1600&h=1200&q=100&auto=format&fit=crop&dm=1604326245&s=ed6f30f04812ca03d528be1fa2b58044",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/A-day-in-the-life-of-a-Digital-Designer/Stuido-Shenanigans-2019.jpg?w=1600&h=1200&q=100&auto=format&fit=crop&dm=1604328497&s=93de2cbf3aaf2155983514283d19bb97",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/A-day-in-the-life-of-a-Digital-Designer/Dogs-in-the-studio.jpg?w=1200&h=1600&q=100&auto=format&fit=crop&dm=1604327055&s=ea8ed30abf0ad53a8e3e4a519dcc992e",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/A-day-in-the-life-of-a-Digital-Designer/Dinner-Time.jpg?w=1600&h=1200&q=100&auto=format&fit=crop&dm=1604326979&s=021bded830109962ee959c3a82754f57"
    ]
  },
  "a-peek-into-madebyshapes-environment": {
    "author": "Andy Golpys",
    "authorRole": "Co-Founder",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Andy-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887838&s=ae4d9ca6a39b5c1b2fab75687820c86f",
    "datePublished": "2024-01-30T08:30:00+00:00",
    "bannerYears": null,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/Empty-Studio/Shape-April-2022-HR-22.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651142719&s=c84a5eafd6ae40fb90a6ccff801094bb",
    "related": [
      "shape-wrapped-2026-a-year-at-madebyshape",
      "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing",
      "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio",
      "selling-off-plan-online-is-a-branding-job-not-a-listings-job",
      "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring",
      "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"
    ],
    "inlineImages": [
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-106.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604312935&s=2d9f0fd68ca6a9a99492b3005d07cf76",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/Empty-Studio/Shape-April-2022-HR-18.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651142707&s=ea2f9f9013b4c3c318f2648738ad25b1",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/Empty-Studio/Shape-April-2022-HR-12.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706012481&s=0946d452ef61a73244f850d80a27f3e2",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-96.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1707313843&s=197af39e734b05044677870b1120b60f",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/Individuals-Black-Wall/Shape-April-2022-HR-111.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143082&s=49e13dc49c745a23e92c2c10cf3c0b02",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/Joe-Buckley-Studio/Shape.-May-2022-HR-39.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1652341646&s=dcf910c138fead366c9efed1fcb8ac7d",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-227.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143520&s=3b52296601117b3ad62a2ad37050bac0",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Ella-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704886333&s=a42cb88c7f143d46b7fc7fa41b71ce4b",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/Chillout-Area/Shape-April-2022-HR-160.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651142272&s=f30c07ce32bcab1d69b1418cf3ccb12f",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-219.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143506&s=040aa0e7024027cbcac1abbcc1691c9c",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/portrait/Group-449.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1705050205&s=4c3606a0408ccff369a2f620859c3610"
    ]
  },
  "abbie-johnson-worthwhile-work-experience": {
    "author": "Andy Golpys",
    "authorRole": "Co-Founder",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Andy-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887838&s=ae4d9ca6a39b5c1b2fab75687820c86f",
    "datePublished": "2017-08-21T15:06:00+01:00",
    "bannerYears": 9,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Blog/abbie-johnson.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751882&s=183c7ea30fb36cf4b3a5f434db7d7196",
    "related": [
      "shape-wrapped-2026-a-year-at-madebyshape",
      "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing",
      "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio",
      "selling-off-plan-online-is-a-branding-job-not-a-listings-job",
      "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring",
      "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"
    ],
    "inlineImages": []
  },
  "best-fashion-ecommerce-shopify-websites": {
    "author": "Mike Ashurst",
    "authorRole": "Designer",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Mike-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887833&s=2d6cfc9c140e08640639b25fcffb9cc3",
    "datePublished": "2019-11-18T09:00:00+00:00",
    "bannerYears": 7,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Top-5-shopfiy-websites/Top-5-best-fashion-eCommerce-Shopify-websites.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751562&s=b3bf8c0f1499d72ab737f00d13d737ac",
    "related": ["new-shopify-ecommerce-website-for-riley-studio", "best-hotel-websites", "do-you-need-to-be-on-all-social-media-channels", "website-trends-for-2019", "web-development-trends-of-2023"],
    "inlineImages": [
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Best-Fashion-Sites-Cubittis.png?w=2500&h=1480&q=100&auto=format&fit=crop&dm=1641809253&s=fcba247cb597919b1b4ab8f40c42195e",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Best-Fashion-Sites-Foolish.png?w=2500&h=1480&q=100&auto=format&fit=crop&dm=1641809288&s=1019a6f2426c07d3e9a5353a222e1b87",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Best-Fashion-Sites-Dormeuil.png?w=2500&h=1480&q=100&auto=format&fit=crop&dm=1641809256&s=c43c9e0b6e9000acf05412dd4eab45e1",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Best-Fashion-Sites-Odolls.png?w=2500&h=1480&q=100&auto=format&fit=crop&dm=1641809282&s=bd2c53d3df9df36ab78e00137c14f812",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Best-Fashion-Sites-Mammut.png?w=2500&h=1480&q=100&auto=format&fit=crop&dm=1641809258&s=146d34f1f0a934dc2f2ba34e9b7bdbc4",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Best-Fashion-Sites-Releve.png?w=2500&h=1480&q=100&auto=format&fit=crop&dm=1641809278&s=fa5cafb79a21ebf6a5b41ccc87459cd1",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Best-Fashion-Sites-Mia.png?w=2500&h=1480&q=100&auto=format&fit=crop&dm=1641809265&s=c0b1961fc0eeb5df13354b04c36500bc",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Best-Fashion-Sites-Kalso.png?w=2500&h=1480&q=100&auto=format&fit=crop&dm=1641809262&s=ccf5647df553ef4e453cf1d21a424c38",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Best-Fashion-Sites-Gymshark.png?w=2500&h=1480&q=100&auto=format&fit=crop&dm=1641809248&s=19200ac327eab01228553d8dab34f344",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Top-5-shopfiy-websites/Millk.jpg?w=2830&h=1672&q=100&auto=format&fit=crop&dm=1604316784&s=83dac61a917d9ba749db06e27e668bbc",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Best-Fashion-Sites-Riley-Studio.png?w=2500&h=1480&q=100&auto=format&fit=crop&dm=1641809240&s=cc8db00b547469b9726f5e402622c125",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Top-5-shopfiy-websites/Taylor-Stitch.jpg?w=2830&h=1672&q=100&auto=format&fit=crop&dm=1604316795&s=b9cc6bcfa70a63716171fc1b3d80efe4",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Top-5-shopfiy-websites/Triangle-2.jpg?w=2830&h=1672&q=100&auto=format&fit=crop&dm=1604316293&s=b90d168a381363a49944d051d075017c"
    ]
  },
  "craft-cms-3-server-requirements": {
    "author": "Mike Ashurst",
    "authorRole": "Designer",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Mike-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887833&s=2d6cfc9c140e08640639b25fcffb9cc3",
    "datePublished": "2022-02-03T00:00:00+00:00",
    "bannerYears": 5,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Craft-CMS-3-Server-Requirements/Craft-CMS-3-Server-Requirements-Square.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1643881558&s=8543f69785573dd9733fa1b840139c18",
    "related": ["top-craft-cms-plugins", "craft-cms-tutorial-video", "we-love-craft-cms", "shopify-vs-craft-commerce", "craft-commerce-tutorial-video"],
    "inlineImages": [
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Craft-CMS-3-Server-Requirements/Required-PHP-Extensions.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1643896688&s=c6c56265e0e9b2cd3fc1b8f3dfb976d2",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Craft-CMS-3-Server-Requirements/Optional-PHP-Methods-and-Configurations.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1643896686&s=67218beeed3c58c7adda231ad0a74006",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Craft-CMS-3-Server-Requirements/Required-Database-User-Privileges.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1643896684&s=1130cdd315c6bb328ac3d3755d3aa2b7",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Craft-CMS-3-Server-Requirements/Control-Panel-Browser-Requirements.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1643896681&s=88bb381b1ab5d95d933b040556b901ba",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Craft-CMS-3-Server-Requirements/Other-things-to-bear-in-mind.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1643896680&s=55f436dae04ccebab53bb5544390f245"
    ]
  },
  "craft-cms-vs-wordpress": {
    "author": "Jo Molloy",
    "authorRole": "Account Manager",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Natasia-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887831&s=a5a3a13d003684dc2756d9db436a4788",
    "datePublished": "2022-03-22T08:00:00+00:00",
    "bannerYears": 5,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-221.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143509&s=0266afbd744d8e8a0cda2facd11b6ca4",
    "related": [
      "shape-wrapped-2026-a-year-at-madebyshape",
      "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing",
      "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio",
      "selling-off-plan-online-is-a-branding-job-not-a-listings-job",
      "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring",
      "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"
    ],
    "inlineImages": [
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Craft-CMS-vs-Wordpress/Wordpress-homepage.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1647939347&s=c0d9bc29fff98b8b6e5d6f474b0c03cf",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Craft-CMS-vs-Wordpress/Craft-cms-homepage.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1647939349&s=d53f84f3ece0ea14822601bff881aa65",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Craft-CMS-vs-Wordpress/Craft-cms-plugins.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1647940541&s=d37299ac4c3b21056367271e03055018",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Craft-CMS-vs-Wordpress/Craft-cms-security.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1647940978&s=d31b29b42645815a3faa8c15bf3ee16d",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Craft-CMS-vs-Wordpress/Craft-cms-vs-wordpress-cost.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1647941147&s=d800016b15cc583d8630f875eca2562f",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Craft-CMS-vs-Wordpress/Craft-cms-vs-wordpress-seo.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1647941250&s=5ab2bddcf4264e9c1e9c6e178b03f98f",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Craft-CMS-vs-Wordpress/Craft-cms-vs-wordpress-performance-and-speed.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1647941353&s=6fbf71e09592d583e428968be6db8d9c",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Craft-CMS-vs-Wordpress/Craft-cms-vs-wordpress-Accessibility.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1647941569&s=816ee143c1f93e1ff4b9866c1b2da028"
    ]
  },
  "craft-commerce-tutorial-video": {
    "author": "Tom Pickering",
    "authorRole": "Web Developer",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Tom-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887830&s=efe125ff30bf157bc94bd09057eb350e",
    "datePublished": "2021-07-08T16:00:00+01:00",
    "bannerYears": 5,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Craft-Commerce-Walkthrough-Video-Thumbnail-2.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1625757482&s=98afe81ddc47e656155a758123dd7c9e",
    "related": [
      "why-we-love-craft-commerce",
      "best-fashion-ecommerce-shopify-websites",
      "craft-cms-3-server-requirements",
      "the-benefits-of-using-craft-cms",
      "shopify-vs-craft-commerce"
    ],
    "inlineImages": [
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Screenshot-2021-07-08-at-16.03.03.png?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1625756602&s=f40644b7e16ab5bcb9f33b20905d066d",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Craft-CMS-Walkthrough/1-CC-Intro.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1625829482&s=faece62e3280c368254b08838d81326e",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Craft-CMS-Walkthrough/2-CC-Orders.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1625829481&s=52b6a4226755e69bbf9cc7bac59119fb",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Craft-CMS-Walkthrough/3-CC-Order-view.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1625829481&s=44295047e15fdd32b391b2d8a52d3c40",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Craft-CMS-Walkthrough/4-CC-Editing-Products.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1625829479&s=1e911af9efb216b9aa459867c1b83112",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Craft-CMS-Walkthrough/5-CC-Product.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1625829478&s=914472537d29f8050dbb7a2a33efa241",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Craft-CMS-Walkthrough/7-CC-Customers.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1625829487&s=16b32b493d95e668afafb4aafddba4b6",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Craft-CMS-Walkthrough/8-CC-Promotions.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1625829486&s=c4b86effd96f9e94da6f7a470d38c698",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Craft-CMS-Walkthrough/9-CC-Shipping.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1625829484&s=4e867a736a2a5ffd1cd60d98ed5e60a3",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Craft-CMS-Walkthrough/10-CC-Shipping-Detail.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1625829483&s=52ee67ac47e1f9bc4a733c86ad352142"
    ]
  },
  "everything-you-need-to-know-about-hiring-a-branding-agency-in-2024": {
    "author": "Natasia Rubin",
    "authorRole": "Content Writer",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Natasia-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887831&s=a5a3a13d003684dc2756d9db436a4788",
    "datePublished": "2022-07-12T16:07:00+01:00",
    "bannerYears": 4,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-97.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143363&s=9886c2ea64e1a5e420a8c26f02bbbd80",
    "related": [
      "shape-wrapped-2026-a-year-at-madebyshape",
      "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing",
      "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio",
      "selling-off-plan-online-is-a-branding-job-not-a-listings-job",
      "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring",
      "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"
    ],
    "inlineImages": [
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Springboard-New-Logo.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1647009335&s=b03c007b6913f7e75ae565918ae5f2a1",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Springboard-Old-Logo.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1647009325&s=e965a4541631903f0101d5c2d4a77a88",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Springboard-New-Logo.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1647009335&s=b03c007b6913f7e75ae565918ae5f2a1",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Slack-logo.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1655131661&s=c1a2a142e36e920c585a022275675a5a",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/MadeByShape-Venn-Diagram.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1656947513&s=fd6a5cc214b764cb2f15273b2a572374",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/MadeByShape-Gantt-Chart.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1656946449&s=41f21d539fd71cd8bfa768784520fa0e"
    ]
  },
  "kirsty-meredith-new-project-manager-at-madebyshape": {
    "author": "Andy Golpys",
    "authorRole": "Co-Founder",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Andy-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887838&s=ae4d9ca6a39b5c1b2fab75687820c86f",
    "datePublished": "2018-07-23T12:41:00+01:00",
    "bannerYears": 8,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Blog/Kirsty/Kirsty-Intro-Header.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597752064&s=0013651d488c4e9af5909a15de4284c1",
    "related": [
      "shape-wrapped-2026-a-year-at-madebyshape",
      "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing",
      "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio",
      "selling-off-plan-online-is-a-branding-job-not-a-listings-job",
      "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring",
      "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"
    ],
    "inlineImages": [
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/MG_7821.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751702&s=23ee9483df9217671a9fa0c80db97f24",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/MG_7680.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751703&s=86509b03819d900e9b662d6887eb4e79",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/MG_7773.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751703&s=af7935d280cad94085ee176bd74ebe40"
    ]
  },
  "shopify-vs-craft-commerce": {
    "author": "Jason Mayo",
    "authorRole": "Co-Founder",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Jay-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.4724&fp-y=0.5&dm=1704886269&s=90df13b4df719032365bf31f13a3fd1a",
    "datePublished": "2019-10-30T03:30:00+00:00",
    "bannerYears": 7,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/Joe-Buckley-Studio/Shape.-May-2022-HR-39.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1652341646&s=6b837ab67aec84c89f3470f5ca910265",
    "related": ["top-craft-cms-plugins", "we-love-craft-cms", "shopify-vs-woocommerce", "the-benefits-of-using-shopify", "best-fashion-ecommerce-shopify-websites"],
    "inlineImages": [
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/shopify-vs-commerce-header.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751437&s=671f02ae1e37f0d368af87b4ddbf2fc5",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/shopify-vs-commerce-native.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751437&s=a4b6c1049fc76d1b9d1d7161927630b4",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/shopify-vs-commerce-plugins.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751437&s=85ae0cdcdef6f58e617b26b67ff7a90e"
    ]
  },
  "showcasing-what-we-can-do-branding-projects-before-and-after": {
    "author": "Kerry Hounslea",
    "authorRole": "Content Writer",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Kerry-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887834&s=7d61d7b2d62392632757028ff68e1bdc",
    "datePublished": "2022-06-23T10:17:00+01:00",
    "bannerYears": 4,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Showcasing-what-we-can-do_-Before-and-After-Square.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1655976810&s=7cf518b73c4aeebabec00f55d18b2859",
    "related": [
      "shape-wrapped-2026-a-year-at-madebyshape",
      "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing",
      "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio",
      "selling-off-plan-online-is-a-branding-job-not-a-listings-job",
      "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring",
      "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"
    ],
    "inlineImages": [
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Before-and-After-blog/MiChild-logo-after.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1656323128&s=2e4ec47532952d85007312996dc8244d",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Before-and-After-blog/MiChild-logo-before.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1656337507&s=14eadfff0e62ae6caf574731f2d938a5",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Before-and-After-blog/MiChild-logo-after.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1656323128&s=2e4ec47532952d85007312996dc8244d",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Projects/MiChild/New-Site-MiChild.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1648196928&s=9525a8e66e1f23cf5a6f62f51f7e435c",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Projects/MiChild/Old-Site-MiChild.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1648196929&s=95f541ff190e38615970448cd69358f9",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Projects/MiChild/New-Site-MiChild.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1648196928&s=9525a8e66e1f23cf5a6f62f51f7e435c",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Before-and-After-blog/MiChild.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1656322591&s=f08892c256fad6b25a2124984d0e1527",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Projects/iET/iET-after.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1655978742&s=36920e11ee337985045352d555bbaac9",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Projects/iET/iET-before.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1655978745&s=a4ed121d582448db536106620952337c",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Projects/iET/iET-after.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1655978742&s=36920e11ee337985045352d555bbaac9",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Before-and-After-blog/iET.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1656322589&s=56b9ee14ce306733b22038976554651f",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Projects/Skew/Skew-After.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1652363292&s=f491c4920e1ad344cdd235a10e105266",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Projects/Skew/Skew-Before.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1652363293&s=8ea6f47bf595521d449c1bce4bc71df8",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Projects/Skew/Skew-After.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1652363292&s=f491c4920e1ad344cdd235a10e105266",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Before-and-After-blog/Skew-brand-assets.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1656323939&s=9bafe7a145573838bf94263f3bb46fe3",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Projects/Shevington-Vale/Shevinton-New.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1648030416&s=2f92dcc2c50e61139dab52c886a331e3",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Projects/Shevington-Vale/Shevington-Old.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1648030412&s=bd8f558464beac2ae96eff0e071773f5",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Projects/Shevington-Vale/Shevinton-New.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1648030416&s=2f92dcc2c50e61139dab52c886a331e3",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Before-and-After-blog/Shevington-Vale-brand-assets.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1656324119&s=c8e9c751c6d7593a454ee2719b2e2c4d",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Projects/Kent/Kent-after.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1655976210&s=aa24b200e743867295aa9c40c1e15dd4",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Projects/Kent/Kent-before.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1655976212&s=59628833d9b3551ccada5e7f31710e6c",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Projects/Kent/Kent-after.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1655976210&s=aa24b200e743867295aa9c40c1e15dd4",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Projects/TSS/Social-Shepherd-after.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1655976267&s=ec3c7722a9e13b7c65529d83726420e2",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Projects/TSS/Social-Shepherd-before.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1655976268&s=c9b36bde1953885673af44148c88dd47",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Projects/TSS/Social-Shepherd-after.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1655976267&s=ec3c7722a9e13b7c65529d83726420e2",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Before-and-After-blog/Social-Shepherd.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1656322603&s=0e671db1785331b64c5db1389d81cab5",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Projects/Studio-25/Studio25-after.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1655976331&s=7aff88cc49c6e70f44d43c46c40ae104",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Projects/Studio-25/Studio25-before.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1655976333&s=ad13acb3787cf3b5ff728d5368a2a8a1",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Projects/Studio-25/Studio25-after.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1655976331&s=7aff88cc49c6e70f44d43c46c40ae104",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Before-and-After-blog/Studio-25.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1656322608&s=9a57de7880de75d4d606836b5f97fe04",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Projects/Inside-Out-Contracts/InsideOut-after.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1655976374&s=8121cefb6ec9576f86ac2c0ab6dd9859",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Projects/Inside-Out-Contracts/InsideOut-before.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1655976376&s=ccf69a608262390b82176f859a5bab5b",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Projects/Inside-Out-Contracts/InsideOut-after.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1655976374&s=8121cefb6ec9576f86ac2c0ab6dd9859",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Before-and-After-blog/InsideOut-brand-assets.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1656324324&s=9ba8fb082b17af4c5af3533de0f8d9a5",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Projects/Mysa/Mysa-after.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1655976420&s=bfc39ec6fb33e5f2a29d6eff95fea1ad",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Projects/Mysa/Mysa-before.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1655976422&s=418469c847e85d533087e046e1224958",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Projects/Mysa/Mysa-after.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1655976420&s=bfc39ec6fb33e5f2a29d6eff95fea1ad",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Before-and-After-blog/Mysa-brand-assets.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1656324530&s=6a5f5fe8da7d18b82a5f4388d1c93d87",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Projects/REPENTANCE-x-SMILE/Repentance-after.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1655976477&s=c73773e940d12b00e1d70018ed374b3e",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Projects/REPENTANCE-x-SMILE/Repentance-before.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1656095398&s=0b54c55920868cbe45091bc4e4416f10",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Projects/REPENTANCE-x-SMILE/Repentance-after.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1655976477&s=c73773e940d12b00e1d70018ed374b3e",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Projects/Stoneletters/Stoneletters-after.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1655976515&s=0837324aa8e562fc618b87b84cad961e",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Projects/Stoneletters/Stoneletters-before.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1655976516&s=b5236bfe537d6f8ecaeca3cba920621b",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Projects/Stoneletters/Stoneletters-after.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1655976515&s=0837324aa8e562fc618b87b84cad961e",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Before-and-After-blog/Stoneletters.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1656322606&s=d68b46ab205ea796fee0ff2e37b46d84",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Before-and-After-blog/Springboard-logo-after.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1656319806&s=bef1bf569589d8d227b4ba8fefa04a26",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Before-and-After-blog/Springboard-logo-before.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1656337531&s=7d5217a5cf89bf803f837d899b33613a",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Before-and-After-blog/Springboard-logo-after.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1656319806&s=bef1bf569589d8d227b4ba8fefa04a26",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Before-and-After-blog/Springboard-brand-assets.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1656340805&s=69e1a3a565d92a9b4e4f0e9a19cc5067",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Before-and-After-blog/TiD-logo-after.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1656334859&s=68caff50c9caaed509419454b7388f88",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Before-and-After-blog/TiD-logo-before.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1656334871&s=ee73b85eb7ad2e5ccafe4ad236303043",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Before-and-After-blog/TiD-logo-after.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1656334859&s=68caff50c9caaed509419454b7388f88",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Before-and-After-blog/This-is-Digital.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1656322612&s=cf777ce8d304cb70e88686df6ffff5bf",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Before-and-After-blog/High-house-barn-logo-after.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1656334830&s=0244cec0efd18090a4290e54c58e6306",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Before-and-After-blog/High-house-barn-logo-before.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1656334840&s=6b2716201ee236c4aaa39ebac5e41dda",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Before-and-After-blog/High-house-barn-logo-after.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1656334830&s=0244cec0efd18090a4290e54c58e6306",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Before-and-After-blog/Idyll-homes-logo-after.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1656337609&s=fa8e111e122d7d459dc416f750595d89",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Before-and-After-blog/Idyll-homes-logo-before-2.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1656406653&s=d47a28b356502272e42a72e6fb552d8f",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Before-and-After-blog/Idyll-homes-logo-after.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1656337609&s=fa8e111e122d7d459dc416f750595d89",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Before-and-After-blog/Idyll-Homes-brand-assets.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1656324758&s=6ee0b89693656005f390fa9bbbbad7d6",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Before-and-After-blog/TIO-logo-after.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1656341353&s=26180f74f3dc6381e2768b329a1f2b13",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Before-and-After-blog/TIO-logo-before.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1656334873&s=6e7b02027f013d59395ca8a80e3ba32d",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Before-and-After-blog/TIO-logo-after.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1656341353&s=26180f74f3dc6381e2768b329a1f2b13",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Before-and-After-blog/The-invisible-orthodontist.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1656322610&s=dee026592f9cc98856668a7daf68043e",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Before-and-After-blog/Social-Shepherd.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1656322603&s=0e671db1785331b64c5db1389d81cab5",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Before-and-After-blog/Releve.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1656322598&s=ddc90ae910cb06175143103d17a0db54",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Before-and-After-blog/co_co.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1656322587&s=e81be52e033c6d1911df08788ebd5705",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Before-and-After-blog/Nordic-Moose.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1656322595&s=b50e297d827944fc91dde24e90f323fc",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Before-and-After-blog/Re.ver.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1656322597&s=0a65297d69872da6cef67df838264794",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Before-and-After-blog/Njorun.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1656322593&s=392aa15a16d74f7bca1bedb75a53817a"
    ]
  },
  "the-benefits-of-using-craft-cms": {
    "author": "Tom Pickering",
    "authorRole": "Web Developer",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Tom-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887830&s=efe125ff30bf157bc94bd09057eb350e",
    "datePublished": "2021-02-05T00:30:00+00:00",
    "bannerYears": 6,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/benefits-of-craft-thumb-red.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1612778903&s=df8a0391e3ee6941f00e241ad20cd49d",
    "related": ["craft-cms-tutorial-video", "we-love-craft-cms", "craft-cms-3-server-requirements", "shopify-vs-craft-commerce", "craft-commerce-tutorial-video", "top-craft-cms-plugins"],
    "inlineImages": [
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/craft-main.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1612349165&s=4a2978b88fc72f81c71c1ce2a771b968",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/craft-basics.png?w=1600&h=1415&q=100&auto=format&fit=crop&dm=1664289591&s=e5bd0e6d63ae9142c8881b5e4f87d5fd",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/shape-home-screenshot.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1623783712&s=94d413c8b32b9dca564900aba611a989",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/craft-image-editor.png?w=2000&h=1204&q=100&auto=format&fit=crop&dm=1612445524&s=ec72fe8999cce46dbaf7200108b7e9ed",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/craft-matrix.png?w=1600&h=1124&q=100&auto=format&fit=crop&dm=1612297833&s=90ddd9981496bd4f8cd0520db897e2ac",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/craft-cms-live.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1612267803&s=d5f62c7b04377ae8ec40b5e81e59755e",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/craft-cms-editing.png?w=1600&h=1124&q=100&auto=format&fit=crop&dm=1612294858&s=b5eaf3a4bfdbaff3d77d2c53e5b6756b",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/craft-plugin-store-copy_2021-02-03-103810.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1612348690&s=bb271696e9b2d4b75819829e5c7ef957",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/craft-plugin-store.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1612272025&s=a7896753994834dd57b415b10ac54a16",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/craft-config.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1612348958&s=a30ffd6a272813ab6049d450c5121790",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/craft-documentation.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1612352550&s=8e65b36bee5b53d6415824f78addc469"
    ]
  },
  "the-best-branding-agencies-for-small-businesses": {
    "author": "Kerry Hounslea",
    "authorRole": "Content Writer",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Kerry-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887834&s=7d61d7b2d62392632757028ff68e1bdc",
    "datePublished": "2024-10-09T16:26:00+01:00",
    "bannerYears": null,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Shape-April-2022-HR-14.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1658936921&s=339f9ff2ca79fa28d5c79c28b553c319",
    "related": [
      "shape-wrapped-2026-a-year-at-madebyshape",
      "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing",
      "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio",
      "selling-off-plan-online-is-a-branding-job-not-a-listings-job",
      "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring",
      "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"
    ],
    "inlineImages": [
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/iET.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1645625036&s=b8c70fbb4193f3c639692439d4dee728",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Shape-Releve-Clothing.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1663169665&s=a5410a2ee1573cf396a0b5d363b87dd1",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/ditto.jpeg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1663244118&s=10edcb6c2a3094d3d42704537814a851",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Thomas-Cookie-Co.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1663169805&s=6b2a82f924047592cb434aebb15b0c1d",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Screenshot-2024-05-28-at-07.55.13.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1716904950&s=f2a69e7837e9442487825ab927266fa4",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/brand-pursuit.jpeg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1663244934&s=117d388d2952880fde49e6a6a00147bb",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Studio-25.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1645624774&s=78ba5ae1322e692ff2b5dc6bd12be853"
    ]
  },
  "the-differences-between-university-and-a-studio-environment": {
    "author": "Kirsty Meredith",
    "authorRole": "Designer & Illustrator",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/portrait/profile-placeholder.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887123&s=6e7145ddc30405cc18849a47d271420f",
    "datePublished": "2018-08-22T10:27:00+01:00",
    "bannerYears": 8,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/kirsty-2.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751700&s=c786654b263d9a67e78424fd43da0f36",
    "related": [
      "shape-wrapped-2026-a-year-at-madebyshape",
      "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing",
      "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio",
      "selling-off-plan-online-is-a-branding-job-not-a-listings-job",
      "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring",
      "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"
    ],
    "inlineImages": [
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/MG_7792.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751702&s=fe132a939102dc33ecd43cba7088fec2",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/kirsty-1.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751701&s=54f33664261a41b9bebbe0d694c4431e"
    ]
  },
  "the-ethos-behind-madebyshape-the-core-values-that-shape-us": {
    "author": "Andy Golpys",
    "authorRole": "Co-Founder",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Andy-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887838&s=ae4d9ca6a39b5c1b2fab75687820c86f",
    "datePublished": "2024-01-30T08:30:00+00:00",
    "bannerYears": null,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-97.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143363&s=9886c2ea64e1a5e420a8c26f02bbbd80",
    "related": [
      "shape-wrapped-2026-a-year-at-madebyshape",
      "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing",
      "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio",
      "selling-off-plan-online-is-a-branding-job-not-a-listings-job",
      "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring",
      "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"
    ],
    "inlineImages": [
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-HR-115.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604333654&s=53a9381ff94e78a219ea16ecfd3ea022",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-112.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604312568&s=66d6195fe8106286a348a97bdab3c753"
    ]
  },
  "best-hotel-websites": {
    "author": "Mike Ashurst",
    "authorRole": "Designer",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Mike-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887833&s=2d6cfc9c140e08640639b25fcffb9cc3",
    "datePublished": "2019-10-15T00:00:00+01:00",
    "bannerYears": 7,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/blog-thumbs/best-hotel-websites-thumb.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751488&s=31c9006bb9481f56e4303e5a319350f8",
    "related": ["my-top-5-free-icon-websites", "best-fashion-ecommerce-shopify-websites", "top-8-amazing-apps-for-college-students", "typography-in-webdesign"],
    "inlineImages": [
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Once-in-a-lifetime.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1641983066&s=3b55f5a0269d30ac6db1313b2a5d00a9",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/ULTIMA-GSTAAD.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1641983069&s=d40e648728d93447da1aa050d9bd49d2",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Fuente-Real.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1641983061&s=49c6f87c1f4fbce9e23cab152fa9e6e6",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Lus%CC%8Ctica-Bay.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1641983065&s=cfb4ee25a3b5067e2d5238ef43efdc88",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/K11-ARTUS-Hotel-Residences.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1641983639&s=3bed7295e3feaa9b819c931177fbfb6a",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Caprocat.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1641983055&s=588ce95eb34b37d64b769c644c692556",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Airbnb.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1641983050&s=71ea5c2c96f64ff776b400a4baefd943",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Top-10-best-hotel-websites/Casa-Cook-1.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751566&s=5fbcc08cffab36619b82e1e033d75789",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Blonde-hedgehog.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1641983052&s=3bf969a3c943e86f17a687f30fdbac9a",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Harts-Head.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1641983063&s=3eb4fd1c4983eaffa340011e90a76154",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/11-Mirrors-Hotel.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1641983048&s=4915edb265a3fbf1f12b80a70295c57d",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/El-Moderne.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1641983059&s=3746bbbee2a02a2143a8e9ac44942c6a",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Top-10-best-hotel-websites/humbertpoyet-1.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751561&s=7b73fddfcadf72fb459430f24a4fff4f"
    ]
  },
  "craft-cms-tutorial-video": {
    "author": "Tom Pickering",
    "authorRole": "Web Developer",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Tom-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887830&s=efe125ff30bf157bc94bd09057eb350e",
    "datePublished": "2021-07-08T15:44:00+01:00",
    "bannerYears": 5,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Craft-CMS-Walkthough-Video-Thumbnail.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1625756296&s=3da8ce429b8607273c87409b463cf726",
    "related": [
      "top-craft-cms-plugins",
      "the-benefits-of-using-craft-cms",
      "our-culture-our-value-our-studio",
      "craft-cms-3-server-requirements",
      "shopify-vs-craft-commerce"
    ],
    "inlineImages": [
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Craft-CMS-Walkthrough/1-Dashboard.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1625824243&s=0cfdefbf8c1a7ac9069d3c8bbdf0dac7",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Craft-CMS-Walkthrough/2-Preview-mode.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1625824244&s=cfb890c0c6c3f8427df72f2faee96f94",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Craft-CMS-Walkthrough/3-How-a-website-is-made-up.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1625824245&s=74f36896af1745995bc4ff02d1bcdc5e",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Craft-CMS-Walkthrough/4.-Drafts.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1625824247&s=653287a5939e29045fa206e9b96f9f69",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Craft-CMS-Walkthrough/5-Globals.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1625824248&s=64f6e726592cf8bd8d91c0ae1e8516da",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Craft-CMS-Walkthrough/6-Categories.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1625824249&s=7d6b5e142119de0da7205a1f5bd627ff",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Craft-CMS-Walkthrough/7-Assets.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1625824249&s=d93a9377c784c61160f2e1018c3be4f1",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Craft-CMS-Walkthrough/8-Image-editor.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1625824251&s=b2a97aa137d8bb7f133d50624f3edac9",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Craft-CMS-Walkthrough/9-Plug-ins.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1625824252&s=e82edcffac091cc5c2611dc540cca432"
    ]
  },
  "do-you-need-to-be-on-all-social-media-channels": {
    "author": "Andy Golpys",
    "authorRole": "Co-Founder",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Andy-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887838&s=ae4d9ca6a39b5c1b2fab75687820c86f",
    "datePublished": "2019-04-24T10:11:00+01:00",
    "bannerYears": 8,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/insta-madebyshape.jpeg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751453&s=68dae30429684e56cccbce082b455cdb",
    "related": ["how-important-is-content-strategy-in-business", "library-hours-and-early-finishes-at-work", "best-fashion-ecommerce-shopify-websites", "the-psychology-behind-content", "how-to-write-content-for-a-specific-target-audience"],
    "inlineImages": [
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-166.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604333780&s=5132b4ddad7aea4ee861b9ea8fa5db46",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/insta-madebyshape.jpeg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751453&s=46c6b5560cef6dd03ebbe5c60ce99ad7"
    ]
  },
  "henry-zyda-studio-placement": {
    "author": "Mike Ashurst",
    "authorRole": "Designer",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Mike-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887833&s=2d6cfc9c140e08640639b25fcffb9cc3",
    "datePublished": "2016-04-12T12:52:00+01:00",
    "bannerYears": 11,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Blog/henry-zyda.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751875&s=6cee5a0ad1ba8e56f16357630f8724a8",
    "related": [
      "shape-wrapped-2026-a-year-at-madebyshape",
      "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing",
      "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio",
      "selling-off-plan-online-is-a-branding-job-not-a-listings-job",
      "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring",
      "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"
    ],
    "inlineImages": [
      "https://d6f6d0kpz0gyr.cloudfront.net/uploads/images/blog/12717113_1671615136459987_1828355761_n.jpg"
    ]
  },
  "how-to-avoid-web-design-cowboys": {
    "author": "Andy Golpys",
    "authorRole": "Co-Founder",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Andy-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887838&s=ae4d9ca6a39b5c1b2fab75687820c86f",
    "datePublished": "2016-07-25T06:48:00+01:00",
    "bannerYears": 10,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Blog/worboy-web-designer.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751863&s=226024f3d15f1a8ff52adf49488e033b",
    "related": [
      "shape-wrapped-2026-a-year-at-madebyshape",
      "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing",
      "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio",
      "selling-off-plan-online-is-a-branding-job-not-a-listings-job",
      "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring",
      "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"
    ],
    "inlineImages": [
      "https://d6f6d0kpz0gyr.cloudfront.net/uploads/images/blog/01-a-price-tells-you-nothing.jpg",
      "https://d6f6d0kpz0gyr.cloudfront.net/uploads/images/blog/02-business.jpg",
      "https://d6f6d0kpz0gyr.cloudfront.net/uploads/images/blog/portfolio.jpg",
      "https://d6f6d0kpz0gyr.cloudfront.net/uploads/images/blog/meet_them.jpg",
      "https://d6f6d0kpz0gyr.cloudfront.net/uploads/images/blog/locked_in.jpg"
    ]
  },
  "inspirational-design-quotes-for-web-designers-and-graphic-designers": {
    "author": "Andy Golpys",
    "authorRole": "Co-Founder",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Andy-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887838&s=ae4d9ca6a39b5c1b2fab75687820c86f",
    "datePublished": "2016-08-23T15:06:00+01:00",
    "bannerYears": 10,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Inspirational-design-quotes/Inspirational-design-quotes-for-web-designers-and-graphic-designers-Square.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1652697098&s=d26290cf35e826e851e9d47c90368e01",
    "related": [
      "shape-wrapped-2026-a-year-at-madebyshape",
      "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing",
      "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio",
      "selling-off-plan-online-is-a-branding-job-not-a-listings-job",
      "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring",
      "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"
    ],
    "inlineImages": [
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Inspirational-design-quotes/Frank-Chimero_2022-10-20-115632_qsif.jpg?w=1250&h=1000&q=100&auto=format&fit=crop&dm=1666266993&s=b6a9aedf87fd0a7b3019772974c1dd54",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Inspirational-design-quotes/Diana-Santos.jpg?w=1250&h=1000&q=100&auto=format&fit=crop&dm=1666266886&s=2c8aca6523f3ff7651f5e6f371dc8b9d",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Inspirational-design-quotes/Charles-Eames.jpg?w=1250&h=1000&q=100&auto=format&fit=crop&dm=1666266741&s=0361dd0f4aa58d991696d3f3f687fae0",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Inspirational-design-quotes/Matheus-Menezes.jpg?w=1250&h=1000&q=100&auto=format&fit=crop&dm=1666266214&s=761b17a2b5ad51fac8dbab95f8574f38",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Inspirational-design-quotes/Shawn-Johnson.jpg?w=1250&h=1000&q=100&auto=format&fit=crop&dm=1666265951&s=80e032b890fb4a16f275f59e83a29860",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Inspirational-design-quotes/Detria-Williamson.jpg?w=1250&h=1000&q=100&auto=format&fit=crop&dm=1666265641&s=ad47e6a06f5aab4cf63330adb5b99cef",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Inspirational-design-quotes/Mohamed-Saad.jpg?w=1250&h=1000&q=100&auto=format&fit=crop&dm=1666265478&s=204001f8fc65d80aedc8b6da7bf9eafb",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Inspirational-design-quotes/Leland-Dieno.jpg?w=1250&h=1000&q=100&auto=format&fit=crop&dm=1666265158&s=f8142895d4c313ee1f69a1869e1416c3",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Inspirational-design-quotes/Steve-Krug.jpg?w=1250&h=1000&q=100&auto=format&fit=crop&dm=1666264898&s=ffa1b3cfce7b74f25ccb86e705dd9dd4",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Inspirational-design-quotes/Milton-Glaser.jpg?w=2500&h=2000&q=100&auto=format&fit=crop&dm=1652696112&s=ae9ee808c997d017c8fffe99f955a1cb",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Inspirational-design-quotes/Paul-Rand.jpg?w=2500&h=2000&q=100&auto=format&fit=crop&dm=1652696125&s=177c3e294a027e494359ff878a399dda",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Inspirational-design-quotes/Paula-Scher.jpg?w=2500&h=2000&q=100&auto=format&fit=crop&dm=1652696128&s=e7687713cc132c043292830619dc587f",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Inspirational-design-quotes/Michael-Bierut.jpg?w=2500&h=2000&q=100&auto=format&fit=crop&dm=1652696110&s=45d277532abc2ef44997c04d26710d17",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Inspirational-design-quotes/Antoine-de-Saint-Exup%C3%A9ry.jpg?w=2500&h=2000&q=100&auto=format&fit=crop&dm=1652696093&s=15c9e6a0eed83382ee485edfeb1c41b1",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Inspirational-design-quotes/Neville-Brody.jpg?w=2500&h=2000&q=100&auto=format&fit=crop&dm=1652696114&s=8ef28e86a639e5b4f87a834523d482ea",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Inspirational-design-quotes/Joshua-Brewer.jpg?w=2500&h=2000&q=100&auto=format&fit=crop&dm=1652696106&s=9b2ca9fade7b87c05e59fb59c7e91fdc",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Inspirational-design-quotes/Saul-Bass.jpg?w=2500&h=2000&q=100&auto=format&fit=crop&dm=1652696132&s=4f4aa6b8c97417fc69460cc7345af782",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Inspirational-design-quotes/Frank-Chimero.jpg?w=2500&h=2000&q=100&auto=format&fit=crop&dm=1652696096&s=11cfd956a41e59fddadd3fc7fce508f1",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Inspirational-design-quotes/Lindon-Leader.jpg?w=2500&h=2000&q=100&auto=format&fit=crop&dm=1652696108&s=0377653af21e6c837f46b040ada0ee0d",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Inspirational-design-quotes/Jeffrey-Zeldman.jpg?w=2500&h=2000&q=100&auto=format&fit=crop&dm=1652696102&s=b55315e46a6b20c7a2fe7d02d536de0f",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Inspirational-design-quotes/Trish-Parr.jpg?w=2500&h=2000&q=100&auto=format&fit=crop&dm=1652696135&s=c373f890b6e864d60ffe23752c81b155",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Inspirational-design-quotes/Steve-Jobs.jpg?w=2500&h=2000&q=100&auto=format&fit=crop&dm=1652696134&s=c7d9add8848fde878ac916e9faec41d0",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Inspirational-design-quotes/Ralf-Speth.jpg?w=2500&h=2000&q=100&auto=format&fit=crop&dm=1652696130&s=30250cf6b5f9794a419b02e572999fca",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Inspirational-design-quotes/Irene-Etzkorn.jpg?w=2500&h=2000&q=100&auto=format&fit=crop&dm=1652696099&s=abe5dec122270bfed09bb0c8e2e0c0aa",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Inspirational-design-quotes/Paul-Cookson.jpg?w=2500&h=2000&q=100&auto=format&fit=crop&dm=1652696122&s=bd05354d86fadacf6791799b1579dcc0",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Inspirational-design-quotes/Paul-Arden.jpg?w=2500&h=2000&q=100&auto=format&fit=crop&dm=1652696116&s=000eaf932d5ed1dc99fda2f2ba1d6026",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Inspirational-design-quotes/Paul-Cookson-2.jpg?w=2500&h=2000&q=100&auto=format&fit=crop&dm=1652696118&s=46e63e785bf3b7b6340fa74b93fdea93",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Inspirational-design-quotes/Joe-Sparano.jpg?w=2500&h=2000&q=100&auto=format&fit=crop&dm=1652696104&s=f29bea3bf452b4262e4bbb48074fd170",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Inspirational-design-quotes/Paul-Cookson-3.jpg?w=2500&h=2000&q=100&auto=format&fit=crop&dm=1652696121&s=ea6027077de79653a4e35b7ee3b189e6",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Inspirational-design-quotes/Andy-Warhol.jpg?w=2500&h=2000&q=100&auto=format&fit=crop&dm=1652696091&s=dd6894a17a0a55d603b9b1677224e3b6"
    ]
  },
  "life-after-university-on-the-other-side-of-the-fence-working-at-shape": {
    "author": "Mike Ashurst",
    "authorRole": "Designer",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Mike-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887833&s=2d6cfc9c140e08640639b25fcffb9cc3",
    "datePublished": "2015-07-30T22:00:00+01:00",
    "bannerYears": 11,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Blog/mike-ashurst.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751841&s=2496b22f7b94239bc4752e487da8faff",
    "related": [
      "shape-wrapped-2026-a-year-at-madebyshape",
      "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing",
      "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio",
      "selling-off-plan-online-is-a-branding-job-not-a-listings-job",
      "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring",
      "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"
    ],
    "inlineImages": []
  },
  "new-shopify-ecommerce-website-for-riley-studio": {
    "author": "Andy Golpys",
    "authorRole": "Co-Founder",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Andy-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887838&s=ae4d9ca6a39b5c1b2fab75687820c86f",
    "datePublished": "2019-06-05T16:00:00+01:00",
    "bannerYears": 8,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/Joe-Buckley-Studio/Shape.-May-2022-HR-44.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1652341658&s=3e4d6e396438461373662f83b77718af",
    "related": ["4-creative-ecommerce-websites", "best-fashion-ecommerce-shopify-websites", "do-you-need-to-be-on-all-social-media-channels", "sparitual-relationship"],
    "inlineImages": [
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/riley-studio-browser.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1644419720&s=100f30b931b29250f9ef16f9332f4aca",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/riley-studio-logo.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1644420371&s=03861239d45af9d9e67f0f243a9d9bb5",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/riley-studio-ipad.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1644420081&s=31ca1c6ced5decfb4a43ac27037e49e3"
    ]
  },
  "shopify-vs-woocommerce": {
    "author": "Natasia Rubin",
    "authorRole": "Content Writer",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Natasia-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887831&s=a5a3a13d003684dc2756d9db436a4788",
    "datePublished": "2022-02-17T14:57:00+00:00",
    "bannerYears": 5,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-219.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143506&s=55ba87bdc8b0b5c700732b4b8d0e37e7",
    "related": [
      "shape-wrapped-2026-a-year-at-madebyshape",
      "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing",
      "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio",
      "selling-off-plan-online-is-a-branding-job-not-a-listings-job",
      "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring",
      "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"
    ],
    "inlineImages": [
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/woocommerce-plugins.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1645115190&s=2d6e6dd3110596299f3a8a4f6679a4b4"
    ]
  },
  "the-benefits-of-using-shopify": {
    "author": "Natasia Rubin",
    "authorRole": "Content Writer",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Natasia-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887831&s=a5a3a13d003684dc2756d9db436a4788",
    "datePublished": "2022-02-17T14:38:00+00:00",
    "bannerYears": 5,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/The-benefits-of-Shopify.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1645115839&s=6640b61e941abce15bb8ee29cb933012",
    "related": ["shopify-vs-woocommerce", "a-look-at-shopify", "the-best-shopify-plugins", "why-we-use-shopify", "shopify-vs-craft-commerce", "best-fashion-ecommerce-shopify-websites", "shopify-developers", "new-shopify-ecommerce-website-for-riley-studio", "starting-a-shopify-website-with-us-a-step-by-step-guide"],
    "inlineImages": [
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/shopify-app-store.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1645115855&s=63973eff593ab108fe3952c6c2ab30cb",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/shopify-themes-2.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1645115868&s=cb6bf446539cbff52b90089f02acab84",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/shopify-pricing.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1645115884&s=d82fc7bc5ba907230042cf8928a2b37c"
    ]
  },
  "the-best-sites-for-web-design-inspiration": {
    "author": "Mike Ashurst",
    "authorRole": "Designer",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Mike-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887833&s=2d6cfc9c140e08640639b25fcffb9cc3",
    "datePublished": "2016-04-18T08:53:00+01:00",
    "bannerYears": 11,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/web-design-inspo.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1730111570&s=aaeb6dd2dd6b3840dc5c99b6aad62983",
    "related": [
      "shape-wrapped-2026-a-year-at-madebyshape",
      "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing",
      "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio",
      "selling-off-plan-online-is-a-branding-job-not-a-listings-job",
      "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring",
      "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"
    ],
    "inlineImages": [
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Best-web-design-inspo-sites-Awwwards.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1641556806&s=ede8f8258149c52a48eda3437bac75b7",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Best-web-design-inspo-sites-SiteInspire.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1641556867&s=fdc77d790cc3452a311796e784579dab",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Best-web-design-inspo-sites-Godly.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1641556847&s=b9b169209ec9c7bb14c5a295d0f9dc83",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Best-web-design-inspo-sites-AdmireTheWeb.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1641556801&s=04a379c11d5ffe9c1a86bee9e96b3a27",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Best-web-design-inspo-sites-Dribbble.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1641556841&s=9b3b3dfff888dd5c4a8b8c803b35ff56",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Best-web-design-inspo-sites-Httpster.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1641556851&s=489e6e1d52c60828f0cfadb1592d99c6",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Best-web-design-inspo-sites-Instagram.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1641556855&s=5a9b8540753f4603af7a9d3c69d82994",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Best-web-design-inspo-sites-Best-Website-Gallery.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1641556833&s=55cedbf10b4c514ed635f98f6ce11e15",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Best-web-design-inspo-sites-Behance.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1641556811&s=410a8a63ee61891c0b96772b3c7aaea4",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Best-web-design-inspo-sites-Brutalist.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1641556838&s=15a45f2bdfaebafe28bdba7bdecfe133",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Best-web-design-inspo-sites-Pinterest.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1641556862&s=1f8d86963428c0effa16c77108c8c224",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Best-web-design-inspo-sites-Best-Product.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1641556823&s=c2767a2f68263f41c0c6f26bad5397e0",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Best-web-design-inspo-sites-Best-Agency.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1641556817&s=3e4065329f9620f40fb44c4ac15c17c7"
    ]
  },
  "top-craft-cms-plugins": {
    "author": "Tom Pickering",
    "authorRole": "Web Developer",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Tom-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887830&s=efe125ff30bf157bc94bd09057eb350e",
    "datePublished": "2019-09-17T16:21:00+01:00",
    "bannerYears": 7,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/top-craft-cms-plugins.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751392&s=d91a437192ee16838541d3ca0b4045fd",
    "related": [
      "craft-cms-tutorial-video",
      "we-love-craft-cms",
      "craft-cms-3-server-requirements",
      "the-benefits-of-using-craft-cms"
    ],
    "inlineImages": [
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/plugin-store.png?w=1800&h=1193&q=100&auto=format&fit=crop&dm=1604316641&s=b3ac5d3b8f36addb60742558f80019fd",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/colourit.png?w=1180&h=292&q=100&auto=format&fit=crop&dm=1604483301&s=e0740e9f2cce539dfd999ae3d9df7b18",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/spoon.jpg?w=1224&h=766&q=100&auto=format&fit=crop&dm=1604332260&s=2f295dbb2af9b78c544397e99af4ba3c",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/screenshot.jpg?w=3104&h=2340&q=100&auto=format&fit=crop&dm=1604323975&s=35bdfc3f6f79df6559eef2ec55078b3a"
    ]
  },
  "typography-in-webdesign": {
    "author": "Adam Ascroft",
    "authorRole": "Web Developer",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/portrait/profile-placeholder-male.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1705050411&s=9fe03e6fb9d0cbf138721035c935e08a",
    "datePublished": "2015-06-19T00:29:00+01:00",
    "bannerYears": 11,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/blog-type-1.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751708&s=927181eb2fa707871962e0efeb1917b0",
    "related": [
      "shape-wrapped-2026-a-year-at-madebyshape",
      "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing",
      "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio",
      "selling-off-plan-online-is-a-branding-job-not-a-listings-job",
      "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring",
      "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"
    ],
    "inlineImages": [
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/blog-type-2.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751708&s=215753cf215ba820a3f333c4201f27fa",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/blog-type-3.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751708&s=2c3f4455b2c736938379bdb1514f6f65",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/blog-type-4.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751708&s=ff3251485edc962e3bbf388cfcbfec84",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/blog-type-5.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751708&s=5143ae63b3a079172de2164a535c8b89",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/blog-type-6.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751708&s=47542402e9acb6f899038f0e39bcc553",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/blog-type-7.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751708&s=6140ab54834a0962a26d1267b0df26f6",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/blog-type-9.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751709&s=e46a232daf2ee4df35fe69bd52657541",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/blog-type-8.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751710&s=ae84a87b0c495f44b40bcd7af9fb4091"
    ]
  },
  "we-love-craft-cms": {
    "author": "Jason Mayo",
    "authorRole": "Co-Founder",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Jay-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.4724&fp-y=0.5&dm=1704886269&s=90df13b4df719032365bf31f13a3fd1a",
    "datePublished": "2015-10-11T12:52:00+01:00",
    "bannerYears": 11,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/we-love-craft-cms-thumb.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751442&s=1989e0839d2a3dc907d14c980b296eb5",
    "related": [
      "craft-cms-tutorial-video",
      "top-craft-cms-plugins",
      "the-benefits-of-using-craft-cms",
      "our-culture-our-value-our-studio",
      "shopify-vs-craft-commerce"
    ],
    "inlineImages": [
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/we-love-craft-cms-header.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751442&s=8043e3f7cca1a128148345ad27c0a385",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/we-love-craft-cms-responsive.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751442&s=ac0d24c4410e209dbb47ff10b32cda24",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/we-love-craft-cms-custom-fields.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751442&s=7ac278ba3f4b71ab0d06a04b15d8510b",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/we-love-craft-cms-matrix.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751442&s=43766a1130be7bc4bc808b4feb4d8a94",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/we-love-craft-cms-twig.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751442&s=ce20c49073c84f1602a8a0c8d6ae777c",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/we-love-craft-cms-image-editor.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751442&s=4f6cef42798e273819cfd1eb995b2a5b",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/we-love-craft-cms-live-preview.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751442&s=3bafceae3e15bca6a4c39e97397e14f6",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/we-love-craft-cms-meetup-manchester.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751442&s=e1b6a6f4d044b2e3e9e44548ddf9ff72"
    ]
  },
  "web-development-trends-of-2023": {
    "author": "Tom Pickering",
    "authorRole": "Web Developer",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Tom-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887830&s=efe125ff30bf157bc94bd09057eb350e",
    "datePublished": "2019-11-10T13:02:00+00:00",
    "bannerYears": 7,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/blog-thumbs/web-development-trends-2020-thumb.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751488&s=cd638cfc43d9d2835f52db4f29aca5bf",
    "related": ["website-trends-for-2019", "my-favourite-projects-of-2019", "web-design-trends-2017", "8-tips-for-boosting-your-websites-performance", "20-content-marketing-strategies-for-better-results-in-2023", "madebyshape-in-2019"],
    "inlineImages": [
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog-02.jpg?w=2830&h=1582&q=100&auto=format&fit=crop&dm=1597751371&s=7543e2ab885ab4bfe2383f85ab2627e1",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog-06.jpg?w=2830&h=1582&q=100&auto=format&fit=crop&dm=1604318201&s=fc17f0800115afdc82e525f7ee84f67a",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog-07.jpg?w=2830&h=1582&q=100&auto=format&fit=crop&dm=1604315062&s=4103bac254f0977b589333fabe8d32e6",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog-03.jpg?w=2830&h=1582&q=100&auto=format&fit=crop&dm=1604317232&s=c5e406723e0796f0f20386bbc511a3da",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog-052.jpg?w=2830&h=1582&q=100&auto=format&fit=crop&dm=1604326684&s=73f3b8d5197a17a916bfd8c93baee2fc",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog-042.jpg?w=2830&h=1582&q=100&auto=format&fit=crop&dm=1604326652&s=7e6ace48ed044b9813bcf0cf3b2203f0",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog-08.jpg?w=2830&h=1582&q=100&auto=format&fit=crop&dm=1604412762&s=c64005285ce86ce25095046a5d549870"
    ]
  },
  "20-content-marketing-strategies-for-better-results-in-2023": {
    "author": "Steph Farrow",
    "authorRole": "Content Creator",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/portrait/profile-placeholder.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887123&s=6e7145ddc30405cc18849a47d271420f",
    "datePublished": "2019-12-09T09:15:00+00:00",
    "bannerYears": null,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-75.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604392867&s=2704bb20c8ff4bd198386e2181c9c287",
    "related": ["the-psychology-behind-content", "how-important-is-content-strategy-in-business", "how-to-write-content-for-a-specific-target-audience", "do-you-need-to-be-on-all-social-media-channels", "keeping-content-authors-happy-with-craft-cms-and-atomic-design"],
    "inlineImages": [
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-95.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604392499&s=be5b83f26d0e4e400587360b87c64961"
    ]
  },
  "8-tips-for-boosting-your-websites-performance": {
    "author": "Kirsty Meredith",
    "authorRole": "Designer & Illustrator",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/portrait/profile-placeholder.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887123&s=6e7145ddc30405cc18849a47d271420f",
    "datePublished": "2019-02-26T13:07:00+00:00",
    "bannerYears": 8,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/8-Tips-For-Boosting-Your-Website%E2%80%99s-Performance.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751449&s=bdb3e77853e3ad8d289422e46987fb67",
    "related": ["website-design-manchester", "john-barone-website", "cool-websites-redesign", "website-trends-for-2019", "new-google-fonts-website"],
    "inlineImages": []
  },
  "a-look-at-shopify": {
    "author": "Tom Pickering",
    "authorRole": "Web Developer",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Tom-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887830&s=efe125ff30bf157bc94bd09057eb350e",
    "datePublished": "2016-02-26T14:39:00+00:00",
    "bannerYears": 11,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/shopify-blog.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751685&s=91c975d3cf89ba53d1f0c34b45e3576a",
    "related": [
      "shopify-vs-woocommerce",
      "the-best-shopify-plugins",
      "why-we-use-shopify",
      "the-benefits-of-using-shopify",
      "shopify-vs-craft-commerce"
    ],
    "inlineImages": []
  },
  "how-important-is-content-strategy-in-business": {
    "author": "Steph Farrow",
    "authorRole": "Content Creator",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/portrait/profile-placeholder.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887123&s=6e7145ddc30405cc18849a47d271420f",
    "datePublished": "2019-10-28T01:30:00+00:00",
    "bannerYears": null,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/blog-thumbs/important-content-strategy-thumb.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751488&s=e009d208a719cedb2e6424834d8b5cc9",
    "related": ["the-psychology-behind-content", "how-to-write-content-for-a-specific-target-audience", "20-content-marketing-strategies-for-better-results-in-2023", "what-is-a-cms-content-management-system", "keeping-content-authors-happy-with-craft-cms-and-atomic-design"],
    "inlineImages": [
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/woman-white-shirt-writing.jpeg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751443&s=15644b8f68167c09b2691a95b2a93830"
    ]
  },
  "how-to-write-content-for-a-specific-target-audience": {
    "author": "Steph Farrow",
    "authorRole": "Content Creator",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/portrait/profile-placeholder.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887123&s=6e7145ddc30405cc18849a47d271420f",
    "datePublished": "2019-09-30T10:24:00+01:00",
    "bannerYears": 7,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/how-to-write-content.jpeg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751394&s=22ffac94bbae7a96b48fcbb020395c45",
    "related": ["the-psychology-behind-content", "how-important-is-content-strategy-in-business", "20-content-marketing-strategies-for-better-results-in-2023", "keeping-content-authors-happy-with-craft-cms-and-atomic-design", "do-you-need-to-be-on-all-social-media-channels"],
    "inlineImages": [
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/how-to-write-content.jpeg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751394&s=2b6d83a36fe565030744f37956146613",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/trello-logo.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751389&s=47466f4b7f723fda43ce806383c2e738",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/innocent-logo.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751389&s=da620d6b5919e8879542acdf11e37697"
    ]
  },
  "library-hours-and-early-finishes-at-work": {
    "author": "Andy Golpys",
    "authorRole": "Co-Founder",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Andy-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887838&s=ae4d9ca6a39b5c1b2fab75687820c86f",
    "datePublished": "2019-09-12T13:10:00+01:00",
    "bannerYears": 7,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-4.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604484811&s=39d863716fb2c02601a308ae0e5e19c6",
    "related": ["why-havent-we-upscaled-our-web-design-business", "tom-pickering-why-i-love-working-at-madebyshape", "why-i-asked-for-work-experience-after-5-years-in-the-industry", "a-day-in-the-life-of-a-digital-designer", "why-i-enjoy-working-at-madebyshape"],
    "inlineImages": [
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-4.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604484811&s=9d9e053e06acc5e4777ab2aa06ee8397",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-166.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604333780&s=5132b4ddad7aea4ee861b9ea8fa5db46",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-25.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604485046&s=4699cf35f84624d56b8eae1ad63a6c65"
    ]
  },
  "madebyshape-in-2019": {
    "author": "Andy Golpys",
    "authorRole": "Co-Founder",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Andy-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887838&s=ae4d9ca6a39b5c1b2fab75687820c86f",
    "datePublished": "2019-01-04T13:26:00+00:00",
    "bannerYears": 8,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/hey-2019.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751452&s=86535c2121278ba8281ceced935f32bb",
    "related": ["my-favourite-projects-of-2019", "website-trends-for-2019", "events-to-attend-in-2019", "web-development-trends-of-2023", "do-you-need-to-be-on-all-social-media-channels"],
    "inlineImages": [
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Blog/hey-2019-long.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751858&s=23687053ff0ea87900f3ed20ba1fe1ca",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/350F2E50-0616-4FDA-BD2B-8CBCEBB02A8D.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751454&s=ae716ca4765dac64cd7505c3d7097da3",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/D56BE302-36A2-4B0C-82A9-286A2D4389C0.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751451&s=b0254da0d32a62ea23a408f67b577929",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/673D5BBB-F96C-4268-8F3F-885FF30D44B0.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751451&s=3fbe1a280c98c90167506398c9ddd983"
    ]
  },
  "my-favourite-projects-of-2019": {
    "author": "Mike Ashurst",
    "authorRole": "Designer",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Mike-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887833&s=2d6cfc9c140e08640639b25fcffb9cc3",
    "datePublished": "2019-06-17T00:00:00+01:00",
    "bannerYears": 7,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/My-favourite-projects-of-2019/My-favourite-projects-of-2019-Header.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751556&s=f3c6a01b5837daeb7b1fc805fedab6fc",
    "related": ["cool-websites-redesign", "website-trends-for-2019", "new-google-fonts-website", "website-design-manchester", "festive-website"],
    "inlineImages": [
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/My-favourite-projects-of-2019/RunForTheWorld-Mockup.jpg?w=1600&h=1266&q=100&auto=format&fit=crop&dm=1604416815&s=d8e840c2511c3805fa6f3ebe59dbf34e",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/My-favourite-projects-of-2019/RunForTheWorld-2.jpg?w=2000&h=1500&q=100&auto=format&fit=crop&dm=1604328324&s=f56980446ede825900e3d87131d2dd9e",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/My-favourite-projects-of-2019/Floor-Screeding-Specialists-1.jpg?w=1600&h=1266&q=100&auto=format&fit=crop&dm=1604417862&s=6738efa63af6af9c52f20dde145f8efa",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/My-favourite-projects-of-2019/Floor-Screeding-Specialists-2.jpg?w=2000&h=1500&q=100&auto=format&fit=crop&dm=1604328924&s=8344c502809b44ce9834b582dfe7550a",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/My-favourite-projects-of-2019/IASDR-1.jpg?w=1400&h=1108&q=100&auto=format&fit=crop&dm=1604420284&s=167650a4e5cab0d6b0a6982c33941426",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/My-favourite-projects-of-2019/IASDR-2.jpg?w=2000&h=1500&q=100&auto=format&fit=crop&dm=1604329041&s=cf86bad8a1fb0eb36118f6ca51c3716f",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/My-favourite-projects-of-2019/Funeral-Directors-1.jpg?w=1600&h=1266&q=100&auto=format&fit=crop&dm=1604327262&s=b36365d470543d6c8283c82e0c4dc551",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/My-favourite-projects-of-2019/Funeral-Directors-2.jpg?w=2000&h=1500&q=100&auto=format&fit=crop&dm=1604327276&s=757f5129b25a9948f2c1302af9d4c110",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/My-favourite-projects-of-2019/Hotel-1.jpg?w=2000&h=1500&q=100&auto=format&fit=crop&dm=1604328256&s=9a1dd202d27231e9c9d9a73a3cfbf677",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/My-favourite-projects-of-2019/River-Tours-1.jpg?w=1600&h=1266&q=100&auto=format&fit=crop&dm=1604419929&s=23a396928a4e3e73d0a1728582bcedc8",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/My-favourite-projects-of-2019/River-Tours-2.jpg?w=2000&h=1500&q=100&auto=format&fit=crop&dm=1604329775&s=a021aad4a03ee203f44e11a3d99ec71f",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/My-favourite-projects-of-2019/Mentor-1.jpg?w=1600&h=1266&q=100&auto=format&fit=crop&dm=1604419806&s=2b7b45993ba02b1933ee93fc2f2bcda4",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/My-favourite-projects-of-2019/Mentor-2.jpg?w=2000&h=1500&q=100&auto=format&fit=crop&dm=1604328550&s=322b142fc142de0b4facbdb7f6959fe8"
    ]
  },
  "my-top-5-free-icon-websites": {
    "author": "Mike Ashurst",
    "authorRole": "Designer",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Mike-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887833&s=2d6cfc9c140e08640639b25fcffb9cc3",
    "datePublished": "2017-06-02T10:41:00+01:00",
    "bannerYears": 10,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Top-5-icon-websites/My-Top-5-Free-Icon-Websites-Square.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1652708982&s=0266c3e3ea6152fc0e388df6aade5f0f",
    "related": [
      "shape-wrapped-2026-a-year-at-madebyshape",
      "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing",
      "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio",
      "selling-off-plan-online-is-a-branding-job-not-a-listings-job",
      "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring",
      "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"
    ],
    "inlineImages": [
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Top-5-icon-websites/Noun.jpg?w=2500&h=1480&q=100&auto=format&fit=crop&dm=1652706405&s=3ecf1dc2cf6a0d837cd88989565b112a",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Top-5-icon-websites/Flaticon.jpg?w=2500&h=1480&q=100&auto=format&fit=crop&dm=1652706399&s=5684526148265f08c43463cc3d83142d",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Top-5-icon-websites/Dribbble.jpg?w=2500&h=1480&q=100&auto=format&fit=crop&dm=1652706397&s=d2462b33cbb0559446d2a8690abd7454",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Top-5-icon-websites/Behance.jpg?w=2500&h=1480&q=100&auto=format&fit=crop&dm=1652706395&s=eda1b120af458cbfbe776eb694ddd397",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Top-5-icon-websites/Iconmonstr.jpg?w=2500&h=1480&q=100&auto=format&fit=crop&dm=1652706402&s=c5f2be7cbf5668a7646f2df55390c873",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Top-5-icon-websites/Icons8.jpg?w=2500&h=1480&q=100&auto=format&fit=crop&dm=1652706403&s=ce67ea0fafc364b412c8bc57b51fcdb4",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Top-5-icon-websites/vecteezy.jpg?w=2500&h=1480&q=100&auto=format&fit=crop&dm=1652706408&s=7b188a8ac74d358a70b7275051a6e3a1",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Top-5-icon-websites/Fontawesome.jpg?w=2500&h=1480&q=100&auto=format&fit=crop&dm=1652707103&s=f0be66bb36bbc4a9c7aa12cee0850d94",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Top-5-icon-websites/linearicons.jpg?w=2500&h=1480&q=100&auto=format&fit=crop&dm=1652706404&s=9ba587481997b51d12ea9d2bcdeb6aab",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Top-5-icon-websites/Streamline.jpg?w=2500&h=1480&q=100&auto=format&fit=crop&dm=1652706407&s=d7d8da33f3784d3673230418f27e2c8e"
    ]
  },
  "shopify-developers": {
    "author": "Tom Pickering",
    "authorRole": "Web Developer",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Tom-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887830&s=efe125ff30bf157bc94bd09057eb350e",
    "datePublished": "2022-02-01T16:05:00+00:00",
    "bannerYears": 5,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-37.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604485159&s=5f8f6aacf41c129a01a5d8cb3220073a",
    "related": [
      "shape-wrapped-2026-a-year-at-madebyshape",
      "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing",
      "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio",
      "selling-off-plan-online-is-a-branding-job-not-a-listings-job",
      "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring",
      "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"
    ],
    "inlineImages": [
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-37.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604485159&s=de410e12fb66bf7e8397ef4cb34845f3",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-166.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604333780&s=5132b4ddad7aea4ee861b9ea8fa5db46"
    ]
  },
  "sparitual-relationship": {
    "author": "Andy Golpys",
    "authorRole": "Co-Founder",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Andy-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887838&s=ae4d9ca6a39b5c1b2fab75687820c86f",
    "datePublished": "2010-11-03T02:00:00+00:00",
    "bannerYears": 16,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Blog_Archive/Home_MenuDropdown.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751923&s=33f0f27b5f774d68b45ce353f79915d9",
    "related": [
      "shape-wrapped-2026-a-year-at-madebyshape",
      "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing",
      "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio",
      "selling-off-plan-online-is-a-branding-job-not-a-listings-job",
      "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring",
      "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"
    ],
    "inlineImages": []
  },
  "starting-a-shopify-website-with-us-a-step-by-step-guide": {
    "author": "Tom Pickering",
    "authorRole": "Web Developer",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Tom-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887830&s=efe125ff30bf157bc94bd09057eb350e",
    "datePublished": "2021-02-19T14:37:00+00:00",
    "bannerYears": null,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/shopify-ecommerce.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751385&s=ee0eb93c0d0abc73cd5e41299bcd945f",
    "related": [
      "shape-wrapped-2026-a-year-at-madebyshape",
      "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing",
      "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio",
      "selling-off-plan-online-is-a-branding-job-not-a-listings-job",
      "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring",
      "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"
    ],
    "inlineImages": []
  },
  "the-best-shopify-plugins": {
    "author": "Natasia Rubin",
    "authorRole": "Content Writer",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Natasia-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887831&s=a5a3a13d003684dc2756d9db436a4788",
    "datePublished": "2022-02-17T14:51:00+00:00",
    "bannerYears": 5,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-34.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143425&s=eb9064e7c492b57edae97bf204c20027",
    "related": [
      "shape-wrapped-2026-a-year-at-madebyshape",
      "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing",
      "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio",
      "selling-off-plan-online-is-a-branding-job-not-a-listings-job",
      "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring",
      "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"
    ],
    "inlineImages": []
  },
  "the-psychology-behind-content": {
    "author": "Steph Farrow",
    "authorRole": "Content Creator",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/portrait/profile-placeholder.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887123&s=6e7145ddc30405cc18849a47d271420f",
    "datePublished": "2020-01-02T09:44:00+00:00",
    "bannerYears": 7,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/blog-thumbs/psychology-behind-content-thumb.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751488&s=edbb011b86837a1ab1f51bb7182da420",
    "related": ["tom-pickering-why-i-love-working-at-madebyshape", "the-importance-of-healthy-eating-at-work", "the-evolution-of-web-pages", "simple-steps-to-improve-your-existing-website-without-redesign", "how-important-is-content-strategy-in-business"],
    "inlineImages": []
  },
  "top-8-amazing-apps-for-college-students": {
    "author": "Tom Pickering",
    "authorRole": "Web Developer",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Tom-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887830&s=efe125ff30bf157bc94bd09057eb350e",
    "datePublished": "2018-01-29T11:24:00+00:00",
    "bannerYears": 9,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Blog/Amazing-Apps-for-College-Students.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751879&s=033fe1a4adb92794e141cec3aaffcbeb",
    "related": [
      "shape-wrapped-2026-a-year-at-madebyshape",
      "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing",
      "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio",
      "selling-off-plan-online-is-a-branding-job-not-a-listings-job",
      "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring",
      "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"
    ],
    "inlineImages": []
  },
  "web-design-trends-2017": {
    "author": "Adam Ascroft",
    "authorRole": "Web Developer",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/portrait/profile-placeholder-male.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1705050411&s=9fe03e6fb9d0cbf138721035c935e08a",
    "datePublished": "2017-03-19T20:16:00+00:00",
    "bannerYears": 10,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/trend-2017.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751729&s=5d87e83d4357e50d63b74a3b63aa6e81",
    "related": [
      "shape-wrapped-2026-a-year-at-madebyshape",
      "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing",
      "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio",
      "selling-off-plan-online-is-a-branding-job-not-a-listings-job",
      "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring",
      "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"
    ],
    "inlineImages": [
      "https://d6f6d0kpz0gyr.cloudfront.net/uploads/images/blog/2017/Screen_Shot_2017-03-20_at_00.05.20.png",
      "https://d6f6d0kpz0gyr.cloudfront.net/uploads/images/blog/2017/Screen_Shot_2017-03-19_at_23.48.39.png",
      "https://d6f6d0kpz0gyr.cloudfront.net/uploads/images/blog/2017/Screen_Shot_2017-03-19_at_23.51.00.png",
      "https://d6f6d0kpz0gyr.cloudfront.net/uploads/images/blog/2017/Screen_Shot_2017-03-20_at_00.00.08.png"
    ]
  },
  "cool-websites-redesign": {
    "author": "Mike Ashurst",
    "authorRole": "Designer",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Mike-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887833&s=2d6cfc9c140e08640639b25fcffb9cc3",
    "datePublished": "2016-09-19T07:00:00+01:00",
    "bannerYears": 10,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Blog/website-redesigns/01-bestsite-redesigns.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597752059&s=513ce3f78c8dd2da5bfcd781e299bd73",
    "related": [
      "shape-wrapped-2026-a-year-at-madebyshape",
      "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing",
      "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio",
      "selling-off-plan-online-is-a-branding-job-not-a-listings-job",
      "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring",
      "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"
    ],
    "inlineImages": [
      "https://d6f6d0kpz0gyr.cloudfront.net/uploads/images/blog/website-redesigns/01-vans.jpg",
      "https://d6f6d0kpz0gyr.cloudfront.net/uploads/images/blog/website-redesigns/02-ebay.jpg",
      "https://d6f6d0kpz0gyr.cloudfront.net/uploads/images/blog/website-redesigns/03-Craigslist.jpg",
      "https://d6f6d0kpz0gyr.cloudfront.net/uploads/images/blog/website-redesigns/04-twitter.jpg",
      "https://d6f6d0kpz0gyr.cloudfront.net/uploads/images/blog/website-redesigns/05-Google.jpg",
      "https://d6f6d0kpz0gyr.cloudfront.net/uploads/images/blog/website-redesigns/06-youtube.jpg",
      "https://d6f6d0kpz0gyr.cloudfront.net/uploads/images/blog/website-redesigns/07-NYTimes.jpg",
      "https://d6f6d0kpz0gyr.cloudfront.net/uploads/images/blog/website-redesigns/08-paypal.jpg"
    ]
  },
  "events-to-attend-in-2019": {
    "author": "Mike Ashurst",
    "authorRole": "Designer",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Mike-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887833&s=2d6cfc9c140e08640639b25fcffb9cc3",
    "datePublished": "2019-01-21T08:00:00+00:00",
    "bannerYears": 8,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Events-to-attend-in-2019-header.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751449&s=6b149e6ac3489e3b2b92f8c722fd25c2",
    "related": [
      "madebyshape-in-2019",
      "website-trends-for-2019",
      "my-favourite-projects-of-2019",
      "a-day-in-the-life-of-a-digital-designer"
    ],
    "inlineImages": [
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Digital-Thinking-Conference.jpg?w=1494&h=994&q=100&auto=format&fit=crop&dm=1604419838&s=a14fe8e3b060d51723a953e0851798dd",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/02.jpg?w=1494&h=994&q=100&auto=format&fit=crop&dm=1604318120&s=b554688f85314dd8b70aa69c1496f28c",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Design-March-2019.jpg?w=1494&h=994&q=100&auto=format&fit=crop&dm=1604420454&s=ef440cb0c47bcfcdb1266cbb93089243",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Visual-Design-Fundamentals.jpg?w=1494&h=994&q=100&auto=format&fit=crop&dm=1604415943&s=944d0a1c1a7a2847c0f540ec5d44e745",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/up-front-2019.jpg?w=800&h=399&q=100&auto=format&fit=crop&dm=1604413083&s=861c55e0bc8ec5d3d219951964e1b5d8",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Digital-User-Experience-Research-Methods.jpg?w=1494&h=994&q=100&auto=format&fit=crop&dm=1604330584&s=1cf81ef092d90f679b7f54e17b29a77c",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Agile-Manc.jpg?w=1494&h=994&q=100&auto=format&fit=crop&dm=1604482677&s=5964d495a77d63b4a0f0340114ae7ada",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/2019-social-media-trends.jpg?w=1494&h=994&q=100&auto=format&fit=crop&dm=1597751454&s=3de8706822e3c9d8eb64cd7475d88615",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Craft-CMS-London.jpg?w=1221&h=686&q=100&auto=format&fit=crop&dm=1604317484&s=83b8c79d377cd2344e14ab4da8b4d244"
    ]
  },
  "festive-website": {
    "author": "Andy Golpys",
    "authorRole": "Co-Founder",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Andy-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887838&s=ae4d9ca6a39b5c1b2fab75687820c86f",
    "datePublished": "2010-12-15T07:29:00+00:00",
    "bannerYears": 16,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Blog_Archive/Picture_1.png?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1600090117&s=30e86bf1afda9e996f338f6751576351",
    "related": [
      "shape-wrapped-2026-a-year-at-madebyshape",
      "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing",
      "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio",
      "selling-off-plan-online-is-a-branding-job-not-a-listings-job",
      "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring",
      "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"
    ],
    "inlineImages": []
  },
  "green-screen": {
    "author": "Aaron Boothby",
    "authorRole": "Videographer",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/portrait/profile-placeholder-male.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1705050411&s=9fe03e6fb9d0cbf138721035c935e08a",
    "datePublished": "2010-12-14T23:29:00+00:00",
    "bannerYears": 16,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Blog_Archive/IMG_1703.JPG?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751774&s=69f33278e084c25a9ae182b4a5a5309b",
    "related": [
      "shape-wrapped-2026-a-year-at-madebyshape",
      "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing",
      "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio",
      "selling-off-plan-online-is-a-branding-job-not-a-listings-job",
      "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring",
      "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"
    ],
    "inlineImages": []
  },
  "john-barone-website": {
    "author": "Andy Golpys",
    "authorRole": "Co-Founder",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Andy-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887838&s=ae4d9ca6a39b5c1b2fab75687820c86f",
    "datePublished": "2011-02-25T02:21:00+00:00",
    "bannerYears": 16,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Blog_Archive/Picture_18.png?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751761&s=3dd9edb5a4acfecfd09dc3e51dfc8b1a",
    "related": [
      "shape-wrapped-2026-a-year-at-madebyshape",
      "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing",
      "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio",
      "selling-off-plan-online-is-a-branding-job-not-a-listings-job",
      "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring",
      "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"
    ],
    "inlineImages": []
  },
  "keeping-content-authors-happy-with-craft-cms-and-atomic-design": {
    "author": "Jason Mayo",
    "authorRole": "Co-Founder",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Jay-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.4724&fp-y=0.5&dm=1704886269&s=90df13b4df719032365bf31f13a3fd1a",
    "datePublished": "2019-07-08T12:02:00+01:00",
    "bannerYears": 7,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/atomic-design-craft-cms-twig-component.png?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751447&s=2b39547baad1525c992250fefcac129a",
    "related": [
      "the-psychology-behind-content",
      "how-important-is-content-strategy-in-business",
      "20-content-marketing-strategies-for-better-results-in-2023",
      "how-to-write-content-for-a-specific-target-audience",
      "what-is-a-cms-content-management-system"
    ],
    "inlineImages": [
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/atomic-design-craft-cms-modules.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751447&s=0f34d36c8078168eed856c7ff5776b55",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/atomic-design-craft-cms-sketch.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751443&s=a1744413a08c2052b805911225a44818",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/atomic-design-craft-cms-components.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751447&s=760e24ae7eb6ac044669e070a5c124e7",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/atomic-design-craft-cms-twig-component.png?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751447&s=6801e9453c734dd3df21242c78478ee4"
    ]
  },
  "new-google-fonts-website": {
    "author": "Andy Golpys",
    "authorRole": "Co-Founder",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Andy-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887838&s=ae4d9ca6a39b5c1b2fab75687820c86f",
    "datePublished": "2016-06-16T08:23:00+01:00",
    "bannerYears": 10,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Blog/google_fonts/google-fonts-new-website.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597752027&s=da6bc9096cd6fd23d3b6d088acd4e4d6",
    "related": [
      "shape-wrapped-2026-a-year-at-madebyshape",
      "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing",
      "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio",
      "selling-off-plan-online-is-a-branding-job-not-a-listings-job",
      "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring",
      "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"
    ],
    "inlineImages": [
      "https://d6f6d0kpz0gyr.cloudfront.net/uploads/images/blog/google_fonts/google_fonts_new_website_image_1.png",
      "https://d6f6d0kpz0gyr.cloudfront.net/uploads/images/blog/google_fonts/google_fonts_new_website_image_2.png",
      "https://d6f6d0kpz0gyr.cloudfront.net/uploads/images/blog/google_fonts/google_fonts_new_website_image_3.png",
      "https://d6f6d0kpz0gyr.cloudfront.net/uploads/images/blog/google_fonts/google_fonts_new_website_image_4.png",
      "https://d6f6d0kpz0gyr.cloudfront.net/uploads/images/blog/google_fonts/google_fonts_new_website_image_5.png",
      "https://d6f6d0kpz0gyr.cloudfront.net/uploads/images/blog/google_fonts/google_fonts_new_website_image_6.png",
      "https://d6f6d0kpz0gyr.cloudfront.net/uploads/images/blog/google_fonts/google_fonts_new_website_image_7.png",
      "https://d6f6d0kpz0gyr.cloudfront.net/uploads/images/blog/google_fonts/google_fonts_new_website_image_8.png",
      "https://d6f6d0kpz0gyr.cloudfront.net/uploads/images/blog/google_fonts/google_fonts_new_website_image_9.png",
      "https://d6f6d0kpz0gyr.cloudfront.net/uploads/images/blog/google_fonts/google_fonts_new_website_image_10.png",
      "https://d6f6d0kpz0gyr.cloudfront.net/uploads/images/blog/google_fonts/google_fonts_new_website_image_11.png",
      "https://d6f6d0kpz0gyr.cloudfront.net/uploads/images/blog/google_fonts/google_fonts_new_website_image_12.png",
      "https://d6f6d0kpz0gyr.cloudfront.net/uploads/images/blog/google_fonts/google_fonts_new_website_image_13.png"
    ]
  },
  "simple-steps-to-improve-your-existing-website-without-redesign": {
    "author": "Abbie Johnson",
    "authorRole": "Content Creator",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/portrait/profile-placeholder.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887123&s=6e7145ddc30405cc18849a47d271420f",
    "datePublished": "2018-06-04T03:30:00+01:00",
    "bannerYears": 9,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Blog/tips-to-improve-yourwebiste-for-free.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751875&s=8159be6090b4083fb0ebb95402e586ce",
    "related": [
      "shape-wrapped-2026-a-year-at-madebyshape",
      "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing",
      "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio",
      "selling-off-plan-online-is-a-branding-job-not-a-listings-job",
      "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring",
      "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"
    ],
    "inlineImages": []
  },
  "the-evolution-of-web-pages": {
    "author": "Steph Farrow",
    "authorRole": "Content Creator",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/portrait/profile-placeholder.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887123&s=6e7145ddc30405cc18849a47d271420f",
    "datePublished": "2019-09-22T16:26:00+01:00",
    "bannerYears": 7,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/old-imac.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751367&s=ddb6ad77b3ab57e0cc8bee2e04a348ce",
    "related": ["website-trends-for-2019", "cool-web-design-references", "cool-websites-redesign", "new-shape-website", "new-google-fonts-website", "typography-in-webdesign"],
    "inlineImages": [
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Evolution-of-Web-pages/First-Ever-Website.png?w=3390&h=1828&q=100&auto=format&fit=crop&dm=1604417090&s=3b3b31aa391e2a0f8926c4bb89e1cd09",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Evolution-of-Web-pages/Apple%E2%80%99s-site-from-1998.png?w=1238&h=1696&q=100&auto=format&fit=crop&dm=1604398751&s=d0996d0651ca7d8db3c52fdb3f596162",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Evolution-of-Web-pages/Apple-looked-like-during-the-mid-noughties.png?w=3388&h=1692&q=100&auto=format&fit=crop&dm=1604316330&s=22dfe13e64a78830f1034d541b3e383c",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Evolution-of-Web-pages/Apple.jpg?w=1800&h=1193&q=100&auto=format&fit=crop&dm=1604329014&s=2eebaa51959b89a966ccf61fe3fc73f6",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Evolution-of-Web-pages/Pinterest.jpg?w=1800&h=1193&q=100&auto=format&fit=crop&dm=1597751626&s=88dc1a7a9f54c561f47683d30476e596",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Evolution-of-Web-pages/Ebay.jpg?w=1800&h=1193&q=100&auto=format&fit=crop&dm=1604413115&s=d2e4da723075f4a1687ae8c119907f04",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Evolution-of-Web-pages/LinkedIn.jpg?w=1800&h=1193&q=100&auto=format&fit=crop&dm=1604401057&s=600bd2001e96acf27ee4193a194a1048",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Evolution-of-Web-pages/Youtube.jpg?w=1800&h=1193&q=100&auto=format&fit=crop&dm=1597751634&s=f448a01f0a20da43429c5b3993f428d1",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Evolution-of-Web-pages/Twitter.jpg?w=1800&h=1193&q=100&auto=format&fit=crop&dm=1597751638&s=e2d44c32a484a0cb799729884dfb875f"
    ]
  },
  "the-importance-of-healthy-eating-at-work": {
    "author": "Steph Farrow",
    "authorRole": "Content Creator",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/portrait/profile-placeholder.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887123&s=6e7145ddc30405cc18849a47d271420f",
    "datePublished": "2019-11-22T13:31:00+00:00",
    "bannerYears": 7,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/blog-thumbs/healthy-eating-at-work-thumb.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751488&s=7feecf45fb47cd5a784b16ce57e83b2a",
    "related": ["my-first-day-as-a-web-developer-at-madebyshape", "a-day-in-the-life-of-a-digital-designer", "tom-pickering-why-i-love-working-at-madebyshape", "library-hours-and-early-finishes-at-work", "why-i-asked-for-work-experience-after-5-years-in-the-industry"],
    "inlineImages": [
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/The-Importance-of-Healthy-Eating-at-Work-2.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751438&s=017a0c3ec7d71e99d52b2ffc8664bd45"
    ]
  },
  "tom-pickering-why-i-love-working-at-madebyshape": {
    "author": "Tom Pickering",
    "authorRole": "Web Developer",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Tom-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887830&s=efe125ff30bf157bc94bd09057eb350e",
    "datePublished": "2020-01-19T17:53:00+00:00",
    "bannerYears": 7,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/blog-thumbs/Tom-working-at-shape.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751488&s=4043f3af53f85ca9eaf13f7783acb80d",
    "related": ["the-psychology-behind-content", "benefits-of-having-an-office-dog", "20-content-marketing-strategies-for-better-results-in-2023", "my-first-day-as-a-web-developer-at-madebyshape", "the-importance-of-healthy-eating-at-work"],
    "inlineImages": [
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-106.jpg?w=3000&h=2000&q=100&auto=format&fit=crop&dm=1604312935&s=1b12af7dbd5bc2e55e30b3e65622ca61",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/imgonline-com-ua-twotoone-0rauJezYhTu2dRPj.jpg?w=2376&h=1600&q=100&auto=format&fit=crop&dm=1604318817&s=9b06b32ae512211069c6c584a6165d1c"
    ]
  },
  "website-design-manchester": {
    "author": "Andy Golpys",
    "authorRole": "Co-Founder",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Andy-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887838&s=ae4d9ca6a39b5c1b2fab75687820c86f",
    "datePublished": "2012-09-22T08:10:00+01:00",
    "bannerYears": 14,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Blog_Archive/street-league-iPad.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751829&s=3753b0302c105bf4d1e4eed34ea0815e",
    "related": [
      "shape-wrapped-2026-a-year-at-madebyshape",
      "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing",
      "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio",
      "selling-off-plan-online-is-a-branding-job-not-a-listings-job",
      "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring",
      "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"
    ],
    "inlineImages": []
  },
  "what-is-a-cms-content-management-system": {
    "author": "Andy Golpys",
    "authorRole": "Co-Founder",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Andy-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887838&s=ae4d9ca6a39b5c1b2fab75687820c86f",
    "datePublished": "2015-09-03T10:29:00+01:00",
    "bannerYears": 11,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Blog/what-cms.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751865&s=0b5a8f4960f2447c4429c5611b8c5591",
    "related": [
      "shape-wrapped-2026-a-year-at-madebyshape",
      "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing",
      "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio",
      "selling-off-plan-online-is-a-branding-job-not-a-listings-job",
      "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring",
      "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"
    ],
    "inlineImages": []
  },
  "benefits-of-having-an-office-dog": {
    "author": "Jo Edwards",
    "authorRole": "Web Developer",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Jo-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887836&s=54f4f10120b232fed00a48967b08131f",
    "datePublished": "2019-12-17T14:12:00+00:00",
    "bannerYears": 7,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/pebble_shape2.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751436&s=2b475e166f6c56728641912e399dacec",
    "related": ["the-differences-between-university-and-a-studio-environment", "why-i-asked-for-work-experience-after-5-years-in-the-industry", "library-hours-and-early-finishes-at-work", "do-you-want-some-work-experience-here-at-shape", "benefits-of-working-in-the-design-industry"],
    "inlineImages": [
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/pebble_shape2.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751436&s=d56ccc9275dff65f1859a31851a0d1f8",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/client-dogs.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751451&s=687c5d5f375f4a67c257a05e680634b4"
    ]
  },
  "cool-web-design-references": {
    "author": "Mike Ashurst",
    "authorRole": "Designer",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Mike-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887833&s=2d6cfc9c140e08640639b25fcffb9cc3",
    "datePublished": "2016-10-18T07:00:00+01:00",
    "bannerYears": 10,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Cool-Web-Design-References/Cool-Web-Design-References-Square.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1652711264&s=c55a54dd45b9af10abf96435f0f63646",
    "related": [
      "shape-wrapped-2026-a-year-at-madebyshape",
      "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing",
      "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio",
      "selling-off-plan-online-is-a-branding-job-not-a-listings-job",
      "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring",
      "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"
    ],
    "inlineImages": [
      "https://d6f6d0kpz0gyr.cloudfront.net/uploads/images/blog/October_references/nav-01.jpg",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Cool-Web-Design-References/Flutter.jpg?w=2000&h=1128&q=100&auto=format&fit=crop&dm=1652773090&s=d5dda72b13afb39c4fce19c78d922ec5",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Cool-Web-Design-References/Webflow-Redis-Agency.jpg?w=2000&h=1128&q=100&auto=format&fit=crop&dm=1652773403&s=cd64ed99201cc48a5058c460f138dd72",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Cool-Web-Design-References/Halo.jpg?w=2000&h=1140&q=100&auto=format&fit=crop&dm=1652773731&s=f4eaf3eb68e45039a9a17d516b79571e",
      "https://d6f6d0kpz0gyr.cloudfront.net/uploads/images/blog/October_references/nav-02.jpg",
      "https://d6f6d0kpz0gyr.cloudfront.net/uploads/images/blog/October_references/nav-03.png",
      "https://d6f6d0kpz0gyr.cloudfront.net/uploads/images/blog/October_references/nav-03.1.png",
      "https://d6f6d0kpz0gyr.cloudfront.net/uploads/images/blog/October_references/nav-04.jpg",
      "https://d6f6d0kpz0gyr.cloudfront.net/uploads/images/blog/October_references/nav-05.jpg",
      "https://d6f6d0kpz0gyr.cloudfront.net/uploads/images/blog/October_references/Nav-06.png",
      "https://d6f6d0kpz0gyr.cloudfront.net/uploads/images/blog/October_references/hero-01.png",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Cool-Web-Design-References/Dr.-Dabber-Experience.jpg?w=2000&h=1111&q=100&auto=format&fit=crop&dm=1652774381&s=d016d9159759b0f759c030e9277f18ee",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Cool-Web-Design-References/New-York-City-Times.jpg?w=2000&h=1140&q=100&auto=format&fit=crop&dm=1652773890&s=457c9f7c49890d4d22ba062d2c8e555a",
      "https://d6f6d0kpz0gyr.cloudfront.net/uploads/images/blog/October_references/hero-02.png",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Cool-Web-Design-References/Retro-devices-3d-illustrations.jpg?w=2000&h=1121&q=100&auto=format&fit=crop&dm=1652774080&s=06da2d5c564f35b4ec2e3b9e47875f83",
      "https://d6f6d0kpz0gyr.cloudfront.net/uploads/images/blog/October_references/hero-03.png",
      "https://d6f6d0kpz0gyr.cloudfront.net/uploads/images/blog/October_references/Hero-04.png",
      "https://d6f6d0kpz0gyr.cloudfront.net/uploads/images/blog/October_references/Screen_Shot_2016-10-18_at_07.35.03.png",
      "https://d6f6d0kpz0gyr.cloudfront.net/uploads/images/blog/October_references/Hero-05.jpg",
      "https://d6f6d0kpz0gyr.cloudfront.net/uploads/images/blog/October_references/01-Coolors.jpg",
      "https://d6f6d0kpz0gyr.cloudfront.net/uploads/images/blog/October_references/02-Adobe_Color_CC.jpg",
      "https://d6f6d0kpz0gyr.cloudfront.net/uploads/images/blog/October_references/03-Colour_Lovers.jpg",
      "https://d6f6d0kpz0gyr.cloudfront.net/uploads/images/blog/October_references/04-Color_Hunt.jpg",
      "https://d6f6d0kpz0gyr.cloudfront.net/uploads/images/blog/October_references/05-Color_by_Hailpixel.jpg",
      "https://d6f6d0kpz0gyr.cloudfront.net/uploads/images/blog/October_references/footer-01.png",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Cool-Web-Design-References/Dr.-Dabber-Experience-Footer.jpg?w=2000&h=1137&q=100&auto=format&fit=crop&dm=1652774577&s=3b3b01bbd3ab2379836bacf9348e383d",
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Cool-Web-Design-References/Chef-Antoine-Lours.jpg?w=2000&h=1137&q=100&auto=format&fit=crop&dm=1652776079&s=a08e7df0f4dd2ceff458a942f4002560",
      "https://d6f6d0kpz0gyr.cloudfront.net/uploads/images/blog/October_references/footer-02.jpg",
      "https://d6f6d0kpz0gyr.cloudfront.net/uploads/images/blog/October_references/footer-03.jpg",
      "https://d6f6d0kpz0gyr.cloudfront.net/uploads/images/blog/October_references/footer-04.jpg",
      "https://d6f6d0kpz0gyr.cloudfront.net/uploads/images/blog/October_references/footer-05.jpg"
    ]
  },
  "my-first-day-as-a-web-developer-at-madebyshape": {
    "author": "Jo Edwards",
    "authorRole": "Web Developer",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Jo-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887836&s=54f4f10120b232fed00a48967b08131f",
    "datePublished": "2019-12-03T00:00:00+00:00",
    "bannerYears": 7,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/jo-first-day.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751438&s=ee5a02a162cd94ba59c4ceae9426e0a5",
    "related": [
      "why-i-asked-for-work-experience-after-5-years-in-the-industry",
      "tom-pickering-why-i-love-working-at-madebyshape",
      "why-i-enjoy-working-at-madebyshape",
      "benefits-of-working-in-the-design-industry",
      "alex-smith-my-time-working-on-placement-at-shape"
    ],
    "inlineImages": [
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/jo-first-day.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751438&s=d7c3849d963d67dcfd7ec43e1cfdf7ca"
    ]
  },
  "new-shape-website": {
    "author": "Andy Golpys",
    "authorRole": "Co-Founder",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Andy-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887838&s=ae4d9ca6a39b5c1b2fab75687820c86f",
    "datePublished": "2012-06-21T08:23:00+01:00",
    "bannerYears": 14,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Blog_Archive/shapenew-website-5.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751818&s=632371082ea904b247b7a16552f61b86",
    "related": [
      "shape-wrapped-2026-a-year-at-madebyshape",
      "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing",
      "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio",
      "selling-off-plan-online-is-a-branding-job-not-a-listings-job",
      "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring",
      "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"
    ],
    "inlineImages": []
  },
  "do-you-want-some-work-experience-here-at-shape": {
    "author": "Andy Golpys",
    "authorRole": "Co-Founder",
    "authorImg": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Andy-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887838&s=ae4d9ca6a39b5c1b2fab75687820c86f",
    "datePublished": "2016-09-01T07:18:00+01:00",
    "bannerYears": 10,
    "heroImage": "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Blog/digital-marketing-work-experience.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751890&s=e84d164d5e8e63a731b66c6c0ee765d2",
    "related": [
      "shape-wrapped-2026-a-year-at-madebyshape",
      "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing",
      "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio",
      "selling-off-plan-online-is-a-branding-job-not-a-listings-job",
      "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring",
      "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe"
    ],
    "inlineImages": [
      "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/04-shape-christmas.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751714&s=2b149bc493e21ea49eb91db9e14008a0"
    ]
  }
};

// Author bios, copied verbatim from the live post pages (2026-12-09):
// the bio paragraph shown beside the byline above the article body.
// Keyed by author name; every author in BLOG_POST_META is covered.
export const AUTHOR_BIOS: Record<string, string> = {
"Abbie Johnson": "Initially I got in touch with Shape about work experience from which I then was asked to join the team.",
  "Andy Golpys": "Co-Founder of MadeByShape. Most of my blogs are about business related aspects, not just web design.",
  "Chris Golpys": "I handle the accounts and finances here at MadeByShape.",
  "Dipper": "I’m Dipper, Client Relations at Shape - I'm a miniature bull terrier. I love cuddles and going on long walks.",
  "Ella Dawson": "Hiya, I'm Ella. Brand designer and serial burrito consumer at MadeByShape. My blogs are mainly about design-related things.",
  "Jason Mayo": "I’m Jason, Co-Founder, Lead Developer, and full-time human to Sully (My pooch) When he’s not walking me, I’m off cycling or trying not to break something during DIY.",
  "Jo Edwards": "I'm Jo, a Web Developer at Shape - I love baking, gardening and I am obsessed with Bull Terriers.",
  // Round 38: ex-staff author of craft-cms-vs-wordpress (live byline "Jo
  // Molloy / Account Manager", bio from the live author box; her byline
  // anchor has an empty href — see authorHref in [slug]/page.tsx).
  "Jo Molloy": "Account Manager and chocoholic at Shape.",
  "Joe Buckley": "Web Developer at Shape – if I’m not watching football with a pint in hand, I’m building Craft CMS websites with my dog Dave (who mostly ‘helps’ by stealing my seat).",
  "Kerry Hounslea": "I'm Kerry. Content Writer at Shape – if you don't find me at my desk, I'm probably on holiday again 🌎✈️",
  // Round 38: author of the-differences-between-university-and-a-studio-
  // environment (live byline "Kirsty Meredith / Designer & Illustrator",
  // bio from the live author box; straight apostrophes, as live serves).
  "Kirsty Meredith": "Hi I'm Kirsty! If I'm not working, I'm travelling the world.",
  "Mark Hayes": "I live just outside of Manchester but I wasn't born here. I do love the city though.",
  "Mike Ashurst": "Hiya, I'm Mike - Web designer at Shape. My articles usually consist of design related stuff.",
  "Natasia Rubin": "Hello, I'm Natasia, and I'm a content writer for Shape.",
  "Nick Kingan": "Hi, I’m Nick. Developer at MadeByShape. When I’m not building bad ass websites you’ll usually find me wrestling with my daughter, fixing my house up or clangin’ n bangin’ at the gym!",
  "Steph Farrow": "Helloooooo. I am the content writer and strategist for Shape. Oh, and I also love dogs.",
  "Tom Pickering": "I'm Tom, a Web Developer at Shape - when I'm not making slick Craft CMS or Shopify websites, I'm usually feeding my sourdough starter or baking a loaf.",
};

// Live alt text of each blog card's post photo, extracted from the live
// blog index pages (p1-p27) on 2026-12-09. Keyed by post slug. The live
// card carries two <img> elements: the author avatar (alt "<Name> Made By
// Shape") and the post photo with this alt text.
export const BLOG_IMAGE_ALTS: Record<string, string> = {
  "11-year-reflection-2021-review-and-what-to-expect-in-2022": "DSC08743 low",
  "12-best-wordpress-alternatives-and-competitors": "12 Best Word Press Alternatives and Competitors Square",
  "12-essential-tips-for-creating-the-perfect-design-portfolio": "Designer looks at work variants on a large wall",
  "2-years-at-madebyshape-from-pub-life-to-agency-life": "Andy Kerry",
  "20-content-marketing-strategies-for-better-results-in-2023": "20 content marketing strategies thumb",
  "20-years-in-the-industry": "20 years in the industry",
  "3-important-web-design-factors": "3 1",
  "3-london-restaurant-sites-we-love-and-why": "Favourite Mcr Restaurants",
  "4-creative-ecommerce-websites": "Creative Ecommerce Header 2",
  "5-day-placement-in-the-studio": "Placementaugust",
  "5-most-effective-pricing-strategies-to-boost-conversion-rates": "Boost Conversions",
  "5-of-the-most-inspiring-event-websites": "Inspiring Event Websites",
  "5-reasons-why-you-need-to-update-your-website": "5 Reasons Why You Need To Update Your Website",
  "5-simple-steps-to-creating-your-businesses-brand-style-guide": "5 Simple Steps to Creating Your Businesses Brand Style Guide",
  "5-sites-that-use-photography-amazingly": "Resoponsive Web Design Manchester Header",
  "5-things-you-should-know-about-gdpr": "5 Things You Should Know About Gdpr",
  "50-best-free-fonts-for-designers-in-2026": "50 Best Free Fonts for Designers in 2024",
  "6-months-at-shape-what-ive-learnt": "6 months at shape",
  "7-pre-launch-checks-for-websites-serving-customers-in-multiple-countries": "Shape April 2022 HR 232",
  "7-tools-that-make-me-a-better-content-writer": "DSC08703 low",
  "8-reasons-why-you-should-choose-madebyshape": "8 reasons why you should choose Made By Shape",
  "8-tips-for-boosting-your-websites-performance": "8-Tips-For-Boosting-Your-Websites-Performance",
  "8mm-video-app-for-iphone": "8Mm Vintage Camera",
  "a-brief-look-into-our-making-an-awesome-website-routine": "The Process Header",
  "a-day-in-the-life-of-a-digital-designer": "Thumbnail",
  "a-day-in-the-mountains": "Mountaind Heading",
  "a-few-of-my-favourite-resources-for-website-development": "Blog Hero",
  "a-few-thoughts-on-juventus-brand-new-identity": "Juventus New Badge",
  "a-look-at-shopify": "Shopify Blog",
  "a-peek-into-madebyshapes-environment": "Shape April 2022 HR 22",
  "abbie-johnson-worthwhile-work-experience": "Abbie Johnson",
  "adidas-and-nike-sportswear-jersey-design-concepts-by-emilio-sansolini": "Emilio Sansolini Preview",
  "adobe-illustrator-review": "Adobe illustrator reviewed",
  "adobe-project-comet-vs-sketch": "Blog Project Comet Header",
  "advice-for-design-students-before-graduating": "Student Graduate",
  "advice-on-building-your-own-website": "Shape April 2022 HR 37",
  "alex-smith-my-time-working-on-placement-at-shape": "Alexsmith Shape Header",
  "all-staff-get-england-world-cup-matches-off-work": "IMG 9016",
  "amazing-google-fonts-for-headers-titles": "Type Blog Header",
  "andy-golpys-right-aligned-events-video-conversation": "Shape May 2022 HR 20 andy",
  "andys-end-of-year-review-2016": "A photo from inside the airport of a Ryanair plane",
  "andys-end-of-year-review-2018": "Andy Year Review 18",
  "andys-year-review-2012": "Shape 2012 Andy",
  "andys-year-review-2013": "Andy Year Review 2013 1",
  "apple-like-us": "Shining Apple Logo 759135",
  "are-we-allowed-to-use-emojis-in-business-emails": "Emojis In Business Emails",
  "aspects-of-business-im-going-to-continue-after-covid-19": "27 A0073 andy web blog shape",
  "avoiding-tutorial-hell-real-world-dev-practice": "Shape April 2022 HR 222",
  "benefits-of-having-an-office-dog": "Pebble shape2",
  "benefits-of-working-in-the-design-industry": "Madebyshape Design Manchester",
  "best-brand-designers-in-manchester": "best brand designers in manchester",
  "best-branding-agencies-in-manchester": "Best Branding Agencies in Manchester",
  "best-domain-name-providers-uk": "Best Domain Name Providers UK",
  "best-fashion-ecommerce-shopify-websites": "Top 5 best fashion e Commerce Shopify websites",
  "best-hotel-websites": "Best hotel websites thumb",
  "best-resources-for-web-designers": "Best Resources for Web Designers Square",
  "best-shopify-agency-manchester": "Best Shopify Agency Manchester",
  "best-sites-of-august": "August Banner",
  "best-sites-of-june": "June Heading",
  "best-sites-of-may": "Blog Heading",
  "best-sites-of-october": "October Heading",
  "best-sms-marketing-platform-for-ecommerce": "Man sitting on bench on his phone",
  "best-spooky-halloween-websites": "Halloween 2020",
  "best-video-editing-automation-tools-every-modern-marketer-should-know": "Professional woman typing her laptop modern relaxing workspace",
  "best-website-hosting-companies-in-the-uk": "Best Website Hosting Companies in the UK",
  "best-websites-that-use-illustration-and-animation": "Best websites that use Illustration and Animation Square",
  "big-brands-back-in-the-day": "Bigbrands",
  "blab-13-navigating-website-ux-podcast": "Andy marketing blabs podcast 2023",
  "boosting-performance-with-craft-cmss-eager-loading-feature": "Shape April 2022 HR 39",
  "bootstrap-what-is-it-and-why-should-you-care": "Bootstrap Header",
  "boys-by-girls-website": "Ipadgraphic 15",
  "brand-brief-how-to-write-one-free-template": "Close up of the team going over a brief",
  "branding-sources-of-inspiration": "Branding inspiration",
  "british-cycling-on-the-rise": "Bradley Wiggins",
  "build-buy-or-outsource-a-decision-tree-that-ends-in-outcomes": "Female working on desktop",
  "building-an-accessible-website-with-craft-cms": "Shape April 2022 HR 49",
  "building-the-dashboard-designing-web-interfaces-for-smart-device-data": "Shape April 2022 HR 90",
  "butterfield-architecture-commission-madebyshape-to-revamp-online-presence": "Claude Rd 8",
  "career-as-a-female-web-developer": "Shape 2018 LR 75",
  "celebrating-13-years-the-agency": "Celebrating 13 years the agency thumb",
  "celebrities-that-understand-the-importance-of-design": "Celebrities that understand design copy",
  "challenge-yourself": "Challenge 1",
  "charlie-seal-work-experience-at-madebyshape": "Charlie Seal Work Experience Square",
  "choosing-a-digital-product-design-agency-10-criteria-to-evaluate-before-hiring": "Madebyshape team",
  "choosing-the-right-web-design-agency-for-you": "Web Design Agency 1",
  "chorlton-fireworks-two-years-later": "Chorlton Fireworks logo",
  "chris-au-studio-placement": "Chrisau 1",
  "christmas-jumper-ideas-for-2016-and-where-to-buy-xmas-jumpers-online": "Christmas Jumper",
  "christmas-tv-adverts-2018": "John L 2018",
  "chrome-extensions-for-web-designers-and-developers": "Chrome Extensions for Web Designers and Developers",
  "client-communication-every-client-is-different": "Shape April 2022 HR 97",
  "co-working-diaries-colony-one-manchester": "Colony kitchen view",
  "convert-svgs-from-image-to-code-jquery": "Blog Svg Convert Header",
  "cool-web-design-references": "Cool Web Design References Square",
  "cool-websites-redesign": "01 Bestsite Redesigns",
  "craft-cms-3-beta": "Craft Cms Beta 3 Header",
  "craft-cms-3-server-requirements": "Craft CMS 3 Server Requirements Square",
  "craft-cms-4-server-requirements": "Tom The Process Behind Building a Website",
  "craft-cms-and-php-exploring-the-core": "Shape April 2022 HR 214",
  "craft-cms-at-shape": "Blog Craft Cms At Shape Header",
  "craft-cms-commerce-the-ultimate-solution-for-your-online-store": "Shape May 2022 HR 20 andy",
  "craft-cms-plugin-development-a-comprehensive-tutorial": "Shape April 2022 HR 100",
  "craft-cms-plugin-points": "Craft Cms Plugin Points Header",
  "craft-cms-questions-what-you-need-to-know": "Craft cms questions",
  "craft-cms-some-statistics-you-might-want-to-know": "Shape April 2022 HR 193",
  "craft-cms-tutorial-video": "Craft CMS Walkthough Video Thumbnail",
  "craft-cms-vs-wordpress": "Craft CMS vs Word Press weighing up the pros and cons",
  "craft-cms-vs-wordpress-a-comparative-study": "Shape April 2022 HR 36",
  "craft-commerce-tutorial-video": "Craft Commerce Walkthrough Video Thumbnail 2",
  "crafting-a-blog-with-craft-cms-a-step-by-step-guide": "Shape April 2022 HR 37",
  "creating-a-multilingual-site-with-craft-cms": "Shape April 2022 HR 210",
  "creative-cup-2012": "Cup Entry 2011 1",
  "creative-cup-2013": "Creative Cup 2013 1",
  "creative-cup-2016": "Creative cup 2016 logo on background",
  "creative-cup-success": "5777508425 1965Dd10B9 Z",
  "debugging-your-brain-a-developers-mindset-guide": "Shape April 2022 HR 188",
  "design-trends-to-dominate-2023": "Design trends",
  "designing-an-itinerary-page-for-a-rhine-river-trip": "Close up of the MadeByShape team looking at wireframes",
  "designing-for-one-conversion-what-a-dallas-flooring-site-gets-right": "Man lay on the floor working",
  "designing-research-portals-how-to-make-academic-content-more-accessible": "Brooke cagle n1m25jvup EU unsplash",
  "dna-first-event": "Dsc 0590",
  "do-you-need-studio-experience": "You3",
  "do-you-need-to-be-on-all-social-media-channels": "Insta madebyshape",
  "do-you-want-some-work-experience-here-at-shape": "Digital Marketing Work Experience",
  "dot-all-2018": "Dot All Thumb",
  "dreamland": "Aaa1",
  "dribbble-madebyshape": "Dribbble Shape 1",
  "ecommerce-seo-absolutely-everything-you-need-to-know": "Everything you need to know about e Commerce SEO",
  "ecommerce-websites-explained": "Person buying online with a debit card",
  "ella-dawson-new-brand-designer-at-madebyshape": "Ella Intro",
  "emerging-talent": "Thedrum2",
  "euro-2024-kit-prices-ranked-englands-shirt-among-the-priciest-but-can-we-win-it": "England fan euros",
  "events-to-attend-in-2019": "Events To Attend In 2019 Header",
  "everything-you-need-to-know-about-hiring-a-branding-agency-in-2024": "Hiring a Branding Agency in 2023",
  "exploring-craft-cmss-section-types-channels-structures-and-singles": "Shape May 2022 HR 17",
  "fake-john-lewis-christmas-advert-2016": "Fake John Lewis Xmas Advet 2016",
  "festive-website": "Picture 1",
  "fi-ramayana": "Ramayana1",
  "figma-plugins-to-boost-your-design-workflow": "20 Figma plugins thumbnail",
  "finding-a-tattoo-artist-online-with-a-decent-website": "Finding Tattoo Artist Online",
  "finding-the-right-digital-agency-for-you": "Agency Blog X2",
  "fireplace-3d-renders": "3D Render Visual",
  "first-thoughts-of-training-peaks": "Training Peaks",
  "flexible-meetings-and-business-travel": "Sky Plane",
  "free-stock-photos-to-use-in-web-design-concepts": "Tom busy working on his laptop",
  "free-template-document-for-your-branding-and-website-project": "Free Template for Web Design Branding Project",
  "freelance-front-end-web-developer-needed": "Freelance Front End Web Developer Needed",
  "freelance-vs-agency-what-businesses-should-consider-when-hiring-web-designers": "Shape April 2022 HR 98",
  "from-bespoke-sass-framework-to-zurb-foundation-6": "Blog Bespoke Foundation Header",
  "from-design-student-to-digital-agency-director": "Shape Studio Nov 16 Lr 121",
  "getting-into-shape-the-healthiest-career-move": "Getting into Shape The Healthiest Career Move",
  "gifs-by-shape": "Gifs By Shape Header",
  "gold-foil-business-cards-from-moo": "Moo Foil Cards",
  "good-design-is-good-business": "Good Design",
  "good-words": "Alegra",
  "google-chrome-now-has-a-new-built-in-ad-blocker": "Google Chrome Ad Blocker",
  "googles-chrome-browser-will-mark-non-https-sites-as-not-secure-and-will-be-effective-from-july-2018": "Google’S Chrome Browser Will Mark Non Https Sites As ‘Not Secure And Will Be Effective From July 2018",
  "gopro-app-review": "Gopro Review Header",
  "graduating-during-a-global-pandemic": "Graduating thumbnail",
  "green-screen": "Img 1703",
  "harnessing-craft-cmss-image-and-asset-handling-capabilities": "Shape April 2022 HR 55",
  "henry-zyda-studio-placement": "Henry Zyda",
  "heres-why-typography-is-so-important-for-your-website": "Typography Header",
  "how-a-data-integration-platform-eliminates-manual-reporting-chaos": "Chaos testing",
  "how-do-i-choose-a-brand-design-agency": "Shape April 2022 HR 32",
  "how-do-i-choose-a-web-design-agency": "Shape April 2022 HR 14",
  "how-do-web-design-agencies-work": "Made By Shape 2",
  "how-essays-differ-in-spanish-and-english-writing-styles": "Writing content",
  "how-important-is-content-strategy-in-business": "Important content strategy thumb",
  "how-important-is-your-workspace-to-creativity-productivity": "A bicycle against the feature wall in the MadeByShape studio",
  "how-long-does-it-take-to-build-a-website": "How long does it take to build a website Square",
  "how-luxury-travel-sites-sell-a-harbour-as-small-as-bonifacio": "Mike smiles during a meeting at MadeByShape",
  "how-many-brand-design-agencies-are-there-in-the-uk": "How Many Brand Design Agencies are there in the UK",
  "how-many-web-design-agencies-are-there-in-the-uk": "Shape April 2022 HR 32",
  "how-much-does-a-website-cost": "How much does a website cost madebyshape",
  "how-netflix-and-chill-became-an-urban-term": "Netflix Chill",
  "how-not-having-a-mobile-friendly-site-hurts-your-business": "Shape mobile hand",
  "how-often-should-you-update-your-blog": "How Often Should You Update Your Blog",
  "how-premium-haircare-brands-prove-a-claim-on-a-shopify-product-page": "Woman in green dress hairspray",
  "how-small-businesses-can-align-seo-and-content-marketing-to-build-brand-visibility": "Shape Web Design Agency",
  "how-to-avoid-web-design-cowboys": "Worboy Web Designer",
  "how-to-build-a-career-in-the-creative-industry-from-design-to-digital-marketing": "Shape April 2022 HR 44",
  "how-to-choose-a-web-design-and-ux-agency-in-london": "Shape April 2022 HR 232",
  "how-to-clear-cache-in-your-browser": "How to clear cache in your browser made by shape",
  "how-to-create-a-high-converting-website-landing-page": "How to create a high converting website landing page Square",
  "how-to-create-a-killer-cta-beyond-the-button-colour": "Cta",
  "how-to-create-a-killer-web-design-brief-free-template": "Killer web design brief",
  "how-to-develop-your-brand-on-social-media-and-draw-in-your-audience": "Social media",
  "how-to-get-work-experience-at-a-web-design-agency": "Work experience tips",
  "how-to-migrate-your-website-from-magento-2-to-shopify": "How to migrate your website from Magento 2 to Shopify",
  "how-to-modernize-university-websites-for-a-new-generation-of-students": "Priscilla du preez Xk K Cui44i M0 unsplash copy",
  "how-to-securely-collaborate-on-digital-projects-with-remote-clients": "Remote working call online",
  "how-to-start-your-own-branding-agency": "How to Start Your Own Branding Agency Square",
  "how-to-write-content-for-a-specific-target-audience": "How to write content",
  "how-we-are-dealing-with-the-coronavirus": "Handwash",
  "how-we-built-its-a-shape-christmas": "Blog Shape Christmas Header",
  "how-we-built-its-a-shape-christmas-2016": "Xmas Blog",
  "how-we-recruit-individuals-here-at-madebyshape": "Andy Golpys smiling whilst playing cards with the MadebyShape team",
  "how-web-development-teams-test-websites-across-different-locations": "Shape April 2022 HR 98",
  "illustrator-needed-asap": "Illustratorneeded1",
  "improving-user-management-with-craft-cmss-permissions-system": "Shape April 2022 HR 175",
  "inside-out-contracts-review": "Inside Out 1",
  "inside-the-madebyshape-studio-interior": "The team go through a project with Mike",
  "inspirational-design-quotes-for-web-designers-and-graphic-designers": "Inspirational design quotes for web designers and graphic designers Square",
  "integrating-apis-with-headless-craft-cms": "Shape April 2022 HR 202",
  "interview-tips-for-becoming-a-brand-designer": "Shape April 2022 HR 7",
  "interview-tips-for-becoming-a-web-designer": "What Qualifications do you need to be a Web Designer",
  "interviewing-for-an-email-marketing-role-deliverability-questions-you-should-be-ready-to-answer": "Email marketing thumb",
  "introducing-craft-cms-5-server-requirements-and-setup-guide": "Introducing Craft CMS 5 Server Requirements and Setup Guide",
  "introducing-our-team": "Our Team Header",
  "iphone-4-in-white": "White Iphone Hero 20110425",
  "is-it-coming-home-how-madebyshape-is-supporting-england-during-the-2026-world-cup": "IMG 9255",
  "is-there-enough-emphasis-in-high-schools-as-to-how-attractive-the-design-industry-could-be-to-work-in": "Highschool Websitedesign",
  "is-web-design-a-good-career": "Shape April 2022 HR 212",
  "its-a-shape-christmas": "Shapexmas1",
  "its-a-shape-christmas-digital-advent-calendar": "Shape Xmas",
  "jamies-year-review-2012": "Jamie Highlights 2012",
  "january-2018-my-recent-design-work": "Blog Header References Jan 18",
  "jason-cowan-london": "Cowan1",
  "jason-mayo-10-years-of-being-a-co-founder": "Jason 10 years",
  "jasons-end-of-year-review-2018": "Jason End Of Year Review 2018 Thumbnail",
  "jasons-year-review-2012": "Jasons Year Review 2012",
  "jb-consultancy": "Picture 34",
  "jenson-button-drives-in-manchester-and-signs-for-shape": "Jenson Button 1",
  "jo-edwards-working-from-home": "Jo desk",
  "jo-molloy-why-i-joined-shape": "Jo Molloy Why I joined shape",
  "joe-buckley-why-i-chose-shape": "Shape May 2022 HR 37",
  "john-barone-website": "Picture 18",
  "john-lewis": "Screen1",
  "jos-end-of-year-review-2021": "Joanne Edwards",
  "jos-first-childrens-picture-book-about-pebble": "Jos first childrens picture book about Pebble",
  "just-how-important-are-infographics-in-marketing": "Infographic In Marketing Header",
  "keep-your-website-brief-away-from-marketing-agencies": "Keep Your Website Brief Away From Marketing Agencies",
  "keeping-content-authors-happy-with-craft-cms-and-atomic-design": "Atomic design craft cms twig component",
  "key-insights-web-design-agency-statistics-and-trends": "Shape April 2022 HR 98",
  "key-takeaways-from-dot-all-2023-in-barcelona": "DOT ALL BARCELONA 2023 2",
  "kirstie-gilleade-studio-placement": "Kirstie Gilleade",
  "kirsty-meredith-new-project-manager-at-madebyshape": "Kirsty Intro Header",
  "large-websites-and-performance-in-craft-cms": "Blog Craft Cms Performance",
  "latest-web-design-technologies-of-2023": "Shape April 2022 HR 195",
  "laura-louisa-betts": "Laura Andy India",
  "legacy-systems-explained-definition-risks-and-common-examples": "Professional woman typing her laptop modern relaxing workspace",
  "library-hours-and-early-finishes-at-work": "MadeByShape meeting room shot",
  "life-after-university-on-the-other-side-of-the-fence-working-at-shape": "Mike Ashurst",
  "llandudno-triathlon": "Llandudno Blog",
  "localising-your-craft-cms-website-a-step-by-step-guide": "Shape April 2022 HR 188",
  "looking-to-get-started-in-web-development": "Developer Header",
  "luke-ratcliffe-work-placement": "Lukeblog",
  "made-by-sheep": "Madebysheep Aprilfool",
  "madebyshape-in-2019": "Hey 2019",
  "madebyshape-sponsor-hindsford-football-club": "Madebyshape Sponsors Hindsford Fc",
  "making-the-most-of-craft-cms-plugins": "Shape April 2022 HR 45",
  "manchester-to-blackpool": "35046 10150212813500084 838770083 13545053 7233962 N",
  "manchester-to-blackpool-done": "Shape Manc 3",
  "mastering-craft-cms-live-preview-a-step-by-step-guide": "Killer web design brief",
  "media-city-launch-event": "Media City Launch 1",
  "meet-madebyshape-a-web-design-branding-agency-in-manchester": "Shape April 2022 HR 182",
  "melissa-yates-studio-placement": "Mel Yates 1",
  "migrating-from-wordpress-to-craft-cms": "Migrating wordpress to craft cms",
  "mike-ashurst-working-from-home": "Working from home header",
  "mikes-end-of-year-review-2018-1": "Mike smiles during a meeting at MadeByShape",
  "my-experience-of-a-sales-training-course": "Total Excellence Sales Course Madebyshape",
  "my-favourite-projects-of-2019": "My favourite projects of 2019 Header",
  "my-first-day-as-a-web-developer-at-madebyshape": "Jo first day",
  "my-top-5-free-icon-websites": "My Top 5 Free Icon Websites Square",
  "navigating-the-craft-cms-control-panel-a-users-guide": "Shape April 2022 HR 219",
  "new-business-cards": "Cards 1",
  "new-client-the-plough-at-lupton": "The Plough Header",
  "new-google-fonts-website": "Google Fonts New Website",
  "new-leeds-united-football-crest-receives-criticism-after-launch": "Leeds United Launch New Crest",
  "new-projects-july-2012": "Newprojectupdate1",
  "new-shape-website": "Shapenew Website 5",
  "new-shopify-ecommerce-website-for-riley-studio": "New Shopify e Commerce website for Riley Studio",
  "new-studio-new-home": "185593 257586247594284 128076510545259 1033612 6701457 N",
  "new-team-member-tom-pickering": "Tom New 1",
  "newspaper-coverage": "Photo3",
  "njorun-active-website-goes-live": "Lifestyle Njorun 2",
  "noramble-a-brand-new-website": "Noramble website Meta",
  "o2-arena-now-o3-in-tribute-of-drakes-london-gig": "O2-rebrand",
  "one-page-checkout-vs-multi-page-checkout": "One Page Checkout Header",
  "one-year-working-from-home": "Lookbook laptop",
  "our-culture-our-value-our-studio": "Close up of the MadeByShape team looking at wireframes",
  "our-digital-predictions-for-2018": "Kids 2018 Shape",
  "our-favourite-craft-cms-2-plugins": "Craft Cms Plugins Blog",
  "our-favourite-craft-cms-3-plugins": "Favourite Craft Cms 3 Plugins Thumbnail",
  "our-workation-to-whalley-via-airbnb": "4 O2 A8466",
  "personal-branding-for-founders-translating-vision-into-a-digital-identity": "Personal branding podcast",
  "personal-branding-websites-why-your-brand-needs-more-than-just-linkedin": "Andy sketching ideas during a meeting",
  "peter-saville-launches-his-umbro-modern-england-menswear-collection-at-harv": "201126Story Kit",
  "php2shell-critical-php-vulnerabilities-and-why-your-site-is-safe": "Close up of Jason typing",
  "place-branding-what-is-it-and-why-should-you-know": "Place branding",
  "polished-liverpool": "Polished1",
  "positivity-rubs-off-on-your-team-members": "Mike smiles as Tom questions a wireframe",
  "practical-ways-to-run-a-remote-first-creative-studio": "Shape April 2022 HR 24",
  "project-blackberry-a-calendar-of-tales": "Calendar Of Tales Blog 5",
  "proven-strategies-to-stay-on-top-of-google-search-rankings": "20 content marketing strategies thumb",
  "qa-with-co-founder-jason-mayo": "Dsc 0108",
  "rachel-joseph-xmas-card": "Rachelxmas1",
  "reasons-not-to-use-wordpress": "Wordpress Development",
  "remote-work-experience-during-lockdown": "Mia thumb",
  "salesforce-and-microsoft-teams-integration-turn-crm-signals-into-action": "Shape April 2022 HR 38",
  "salford-uni-carnival": "Slafordunicarnival1",
  "samantha-dell-studio-placement": "Sam Dell",
  "sandman-triathlon-report": "Img 1076 Thin",
  "scott-dootson-studio-placement": "Scott Dootson Blog 1",
  "secret-salford-show": "Sss3",
  "selling-off-plan-online-is-a-branding-job-not-a-listings-job": "Shape April 2022 HR 188",
  "september-october-design-digital-events-in-manchester": "Sept Oct Design Events Header",
  "september-preview": "Sept4",
  "shape-christmas-party-2024": "4 O2 A1344 r",
  "shape-featured-in-net-magazine": "Net Magazine 233 1",
  "shape-take-on-the-yorkshire-three-peaks-challenge-for-the-christie": "5 B115743 76 B6 46 F4 BE99 420 D8 B01 DE77",
  "shape-v-bliss-football-match": "Dsc 0036",
  "shape-wrapped-2026-a-year-at-madebyshape": "IMG 1885",
  "shapes-christmas-party-a-night-in-dublin": "IMG 1965",
  "shapes-of-support-mental-health-in-our-workspace": "Shape April 2022 HR 175",
  "shaping-bonds-inside-madebyshapes-memorable-team-getaways": "4 O2 A8545",
  "shopify-developers": "Close up of a quote in the studio",
  "shopify-vs-craft-commerce": "Shopify vs Craft Commerce",
  "shopify-vs-woocommerce": "Shopify vs Woo Commerce",
  "showcasing-what-we-can-do-branding-projects-before-and-after": "Showcasing what we can do Before and After Square",
  "simon-austerberry": "My Logo",
  "simple-steps-to-improve-your-existing-website-without-redesign": "Tips To Improve Yourwebiste For Free",
  "site-launch-printlab": "Printlab Header",
  "sketch-vs-adobe-photoshop": "Sketch vs Adobe Photoshop",
  "slack-communication-on-steroids": "Blog Slackapp",
  "slinky-the-saviour-of-html-email-templates": "Slinky Hero",
  "small-and-large-web-design-agencies-the-difference": "Shape April 2022 HR 175",
  "spa303-launch-party": "Press1 Ihobson 4",
  "sparitual-relationship": "Home Menudropdown",
  "sponsor": "2Men1Milliosnblog1",
  "spotify-box": "5415988155 D097129901 Z",
  "springboard-supplies-a-fresh-new-brand-identity-shopify-store": "Springboard business cards",
  "starting-a-shopify-website-with-us-a-step-by-step-guide": "The Best Shopify Plugins",
  "statistics-facts-and-figures-about-the-power-of-branding-for-business": "Madebyshape team",
  "steve-jobs": "Imac 16",
  "streamlining-front-end-development-with-craft-cms-and-vue-js": "Shape May 2022 HR 32",
  "studio-environment-2012": "Shpaefeb 3",
  "studio-experience-august-2012": "Shpaefeb 68Blog",
  "studio-update-our-working-environment": "27 A7538andy rc",
  "tailwind-css-reviewed": "Tailwind thumb",
  "tallulah-phillips-my-first-month-at-madebyshape": "4 O2 A1781 low",
  "telegram-setup-guide-2026-how-to-configure-privacy-connectivity-and-backups-properly": "Shape April 2022 HR 34",
  "testing-shopify-currency-switching-from-toronto-and-sydney": "Shopify on laptop",
  "the-basics-of-html5-canvas": "Canvas Header",
  "the-beginners-guide-to-twig-in-craft-cms": "Twig alt 2 1",
  "the-benefits-of-using-craft-cms": "Benefits of craft thumb red",
  "the-benefits-of-using-shopify": "The benefits of Shopify",
  "the-best-404-page-designs": "The best 404 page designs Tall",
  "the-best-ai-tools-for-launching-a-new-business": "Female working on desktop",
  "the-best-branding-agencies-for-small-businesses": "Shape April 2022 HR 14",
  "the-best-branding-agencies-to-work-for-in-the-uk": "Andy sketching ideas during a meeting",
  "the-best-branding-software-for-beginners-and-amateurs": "Shape April 2022 HR 175",
  "the-best-creative-advice-for-new-designers": "The best creative advice for new designers",
  "the-best-external-hard-drives": "Harddrive",
  "the-best-shopify-plugins": "The Best Shopify Plugins",
  "the-best-sites-for-web-design-inspiration": "Best Sites for Web Design Inspiration",
  "the-best-social-media-agencies-in-the-uk": "Jeremy bezanger 9k g CY Lo H2g unsplash",
  "the-best-web-design-agencies-to-work-for-in-the-uk": "Shape April 2022 HR 219",
  "the-day-we-nearly-let-a-coding-agent-push-to-live": "Ai robot hands",
  "the-differences-between-university-and-a-studio-environment": "Kirsty 2",
  "the-ethos-behind-madebyshape-the-core-values-that-shape-us": "Shape April 2022 HR 97",
  "the-evolution-of-web-pages": "Old imac",
  "the-importance-of-a-website-budget": "Website Budget",
  "the-importance-of-data-storage-in-digital-marketing-strategies": "Austin poon JO S6ew Bq Ak unsplash",
  "the-importance-of-healthy-eating-at-work": "Healthy eating at work thumb",
  "the-most-important-steps-in-a-successful-ai-transformation": "Shape April 2022 HR 55",
  "the-plough-at-lupton-review": "The Plough 1",
  "the-power-of-web-design-essential-statistics-and-insights": "Shape April 2022 HR 34",
  "the-process-behind-building-a-website": "Tom The Process Behind Building a Website",
  "the-production-office": "Po3",
  "the-pros-and-cons-of-choosing-a-small-design-agency": "Andy sketching ideas during a meeting",
  "the-psychology-behind-content": "Psychology behind content thumb",
  "the-role-of-a-web-designer": "Shape The Role of a Web Designer",
  "the-role-of-a-web-developer": "Tom Role of a Web Developer",
  "the-speed-of-your-website-is-incredibly-important-and-heres-why": "Website Speed",
  "the-talk-of-manchester-awards-2015": "The Talk",
  "tom-pickering-studio-placement": "Tom1D",
  "tom-pickering-why-i-love-working-at-madebyshape": "Tom working at shape",
  "toms-2015-year-review": "Blog Review Header 1",
  "toms-end-of-year-review-2018": "Tom in the MadeByShape meeting room",
  "toms-year-review-2013": "Pure Klothing Main",
  "tony-le-britton": "15",
  "top-5-websites-of-november": "Blog Header",
  "top-7-generative-ai-search-engine-optimisation-geo-agencies-in-london": "SEO Thumb",
  "top-8-amazing-apps-for-college-students": "Amazing Apps For College Students",
  "top-craft-cms-plugins": "Top craft cms plugins",
  "top-tips-buying-website-hosting": "Top Tips Buying Website Hosting",
  "top-tips-buying-your-domain-name": "Top Tips Buying Your Domain Name",
  "top-tips-setting-up-your-own-branding-portfolio-website": "Shape April 2022 HR 225",
  "train-xhale-reviewed": "Trainxale Blog",
  "trello-saviour-of-post-it-notes": "Trello Header",
  "tutors": "Blackbooktype",
  "types-of-clients-we-want-to-work-with": "DSC08632 low",
  "typography-in-webdesign": "Blog Type 1",
  "uk-payment-gateways-comparison-explained": "Uk Payment Gateways Comparison Explained Thumbnail",
  "understanding-colour-in-design-rgb-cmyk-pantone-hex-colours": "Colour madebyshape",
  "united-champions-19": "Unitedchampions8",
  "unleash-your-creativity-with-matrix-fields-in-craft-cms-the-ultimate-guide": "Emile perron xr VDYZR Gdw4 unsplash 1",
  "unveiling-the-shopify-sucess-story-a-statistical-analysis-of-a-global-ecommerce-giant": "Shape Web Design Agency",
  "utilising-craft-cmss-element-types-for-custom-development": "Shape May 2022 HR 40",
  "vencuro-relationship": "Image 1",
  "virtual-data-rooms-for-startups-everything-you-need-to-know": "Staff members technology",
  "vs-code-reviewed": "Vscode reviewed thumbnail",
  "wanna-join-our-team": "Helping Hand",
  "we-are-expanding-our-team-june-2018": "Shape Expansion",
  "we-are-one": "Shape One Year Old 1",
  "we-love-craft-cms": "We Love Craft Cms Thumb",
  "we-love-jquery": "Photo 1429051883746 Afd9D56Fbdaf2",
  "web-applications-we-use-at-shape": "Blog Web Applications Header",
  "web-design-agency-roles-explained": "Andy sketching ideas during a meeting",
  "web-design-trends-2017": "Trend 2017",
  "web-development-trends-of-2023": "Web development trends 2020 thumb",
  "web-fonts-alternative-typeface-options": "Font Alternatives thumbnail",
  "website-design-manchester": "Street League Ipad",
  "website-launch-the-big-horse-shop": "A lone horse stands in a field",
  "website-trends-for-2019": "Website Trends For 2019",
  "websites-im-working-on": "Websites I Am Working On In Wigan",
  "welcome-2011": "2011",
  "what-a-salt-lake-city-law-firm-page-taught-us-about-local-landing-pages": "Salt lake city",
  "what-businesses-need-to-know-about-sustainable-websites": "Close up of Jason typing",
  "what-can-we-wear-in-business-meetings": "Andy Made By Shape 22 Of 28 Top",
  "what-is-a-branding-agency": "What Is a Branding Agency Square",
  "what-is-a-cms-content-management-system": "What Cms",
  "what-is-a-personal-branding-agency": "Shape May 2022 HR 32",
  "what-is-a-web-design-agency": "Shape Web Design Agency",
  "what-is-seo-search-engine-optimisation": "What is seo",
  "what-is-user-experience": "What Is User Experience",
  "what-is-webflow": "Webflow blog thumbnail",
  "what-ive-been-up-to-april-2021": "What Ive been up to April 2021 Thumbnail",
  "what-ive-been-up-to-recently-august-2020": "Close up of mikes hand busy at work",
  "what-ive-been-up-to-this-month-april-2017": "Blog Header References",
  "what-ive-been-up-to-this-month-august-2017": "Blog Header References August",
  "what-ive-been-up-to-this-month-july": "July Been Upto Header",
  "what-makes-a-good-website-12-things-we-look-for-as-web-designers": "Shape April 2022 HR 32",
  "what-one-orlando-care-office-page-reveals-about-franchise-web-design": "Caregivers speaking to residents",
  "what-qualifications-do-you-need-to-be-a-brand-designer": "Shape April 2022 HR 135",
  "what-qualifications-do-you-need-to-be-a-web-designer": "Shape April 2022 HR 43",
  "what-qualifications-do-you-need-to-be-a-web-developer": "Shape April 2022 HR 199",
  "what-qualifications-do-you-need-to-work-in-seo": "What Qualifications do you need work in SEO",
  "which-software-is-used-in-web-design": "Best Software for Web Design Thumbnail",
  "why-a-digital-first-approach-is-essential-for-your-brand": "Close up of Jason typing",
  "why-alliance-investments-decided-to-work-with-madebyshape": "Alliance invest headshot jordan",
  "why-are-so-many-car-brands-simplifying-their-identities": "Bmwlogo",
  "why-are-you-building-your-own-website": "Why Are You Building Your Own Website",
  "why-arent-there-more-female-web-developers": "Female Web Developer",
  "why-charity-donate-pages-shouldnt-leave-your-website": "Man staring at phone",
  "why-did-rise-at-seven-choose-madebyshape": "Risexshape team",
  "why-ecommerce-is-the-future-of-retail": "Ipad ecommerce",
  "why-evergreen-content-doesnt-always-stay-evergreen": "Evergreen content thumb",
  "why-every-agency-should-give-their-team-two-weeks-off-at-christmas": "4 O2 A1377",
  "why-havent-we-upscaled-our-web-design-business": "Andy smiles during a team meeting at the MadeByShape studio",
  "why-hire-a-branding-agency": "Why hire a branding agecny",
  "why-i-asked-for-work-experience-after-5-years-in-the-industry": "Joanne Edwards",
  "why-i-chose-to-work-for-a-small-design-agency": "Ella Small Agency",
  "why-i-enjoy-working-at-madebyshape": "Mike smiles as Tom questions a wireframe",
  "why-i-joined-shape-jane-bartos": "4 O2 A1610 low res r",
  "why-is-our-concept-conversion-rate-so-high": "Mike goes through a project with Jason and the team",
  "why-our-studio-just-outside-of-manchester-works-for-us": "MadeByShape letter S on a desk",
  "why-product-assets-matter-in-ecommerce-web-design": "Shape April 2022 HR 30",
  "why-we-design-desktop-first-and-why-your-mobile-website-wont-suffer-because-of-it": "Shape April 2022 HR 211",
  "why-we-love-craft-commerce": "Blog Craft Commerce Header",
  "why-we-love-dribbble": "Dribbble Header",
  "why-we-love-invision": "Invision Header",
  "why-we-love-loom-video-recorder": "Why we love loom",
  "why-we-love-medium": "Medium website screenshot on a macbook heading image",
  "why-we-love-pinterest": "Why We Love Pinterest",
  "why-we-love-vsco-cam": "Why We Love Vsco 01",
  "why-we-prefer-to-use-figma-instead-of-sketch": "Blog Why we prefer to use Figma instead of Sketch Square",
  "why-we-use-shopify": "Why we use Shopify",
  "why-your-websites-logo-doesnt-need-to-be-bigger": "Why your websites logo doesnt need to be bigger",
  "will-sketch-fully-replace-photoshop-illustrator-for-web-designers": "Sketch V Photoshop Header",
  "win-2000-worth-of-web-design-and-development": "Blog Header 02",
  "wordpress-alternatives-heres-why-craft-cms-is-the-perfect-fit": "Shape office",
  "work-experience-amy-ingleton": "Amy ingleton thumb",
  "work-experience-at-shape": "Work Experience Available",
  "work-experience-at-shape-yasmine": "Clothing tag",
  "working-from-home-as-a-designer-at-shape": "Ella Brand Designer Working From Home",
  "year-review-from-university-to-employment": "Year Review Header",
  "your-website-in-comic-sans": "Comic Sans Header",
};

// Live alt text for a blog card photo: the live alt where we have it,
// otherwise derived from the image filename (hyphens/underscores become
// spaces, first letter capitalised), which matches the live alt pattern
// (e.g. "Shape-April-2022-HR-44.jpg" -> "Shape April 2022 HR 44").
export function blogImageAlt(slug: string, image: string): string {
  const live = BLOG_IMAGE_ALTS[slug];
  if (live) return live;
  const m = /\/([^/?#]+)\.[a-z0-9]+(?:[?#]|$)/i.exec(image);
  if (!m) return "";
  const stem = m[1].replace(/[-_]+/g, " ").trim();
  return stem ? stem.charAt(0).toUpperCase() + stem.slice(1) : "";
}

// Live alt text of each article page's HERO image, extracted from the fresh
// live article pages (2026-12-09, r37). Only the 7 articles below differ
// from their blog-index card alt: on live the article hero is usually the
// same photo as the index card (same file, same alt), but these 7 articles
// use a different hero photo whose Craft alt differs from the card alt
// (e.g. 20-years: hero "Shape April 2022 HR 32" vs card "20 years in the
// industry"; Yasmine: hero "Parcel bag header" vs card "Clothing tag").
// blogHeroAlt falls back to the card alt, so the other 94 articles are
// unaffected. Use ONLY for the article hero <img> — cards keep
// blogImageAlt. The proven-strategies alt is stored decoded: live serves
// it as the entity "Kirsty&#039;s desk", which renders as "Kirsty's desk".
export const BLOG_HERO_ALTS: Record<string, string> = {
  "20-years-in-the-industry": "Shape April 2022 HR 32",
  "6-months-at-shape-what-ive-learnt": "Ella Intro",
  "career-as-a-female-web-developer": "Female coding",
  "craft-cms-vs-wordpress": "Shape April 2022 HR 221",
  "everything-you-need-to-know-about-hiring-a-branding-agency-in-2024": "Shape April 2022 HR 97",
  "how-to-migrate-your-website-from-magento-2-to-shopify": "Shape April 2022 HR 191",
  "proven-strategies-to-stay-on-top-of-google-search-rankings": "A view from the back of Kirsty's desk",
  "shopify-vs-craft-commerce": "Shape May 2022 HR 39",
  "why-your-websites-logo-doesnt-need-to-be-bigger": "Shape April 2022 HR 221",
  "work-experience-at-shape-yasmine": "Parcel bag header",
  "new-shopify-ecommerce-website-for-riley-studio": "Shape May 2022 HR 44",
  "shopify-vs-woocommerce": "Shape April 2022 HR 219",
  "the-best-sites-for-web-design-inspiration": "Web design inspo",
  "20-content-marketing-strategies-for-better-results-in-2023": "A view from the back of Kirsty's desk",
  "starting-a-shopify-website-with-us-a-step-by-step-guide": "Shopify ecommerce",
  "the-best-shopify-plugins": "Shape April 2022 HR 34",
};

export function blogHeroAlt(slug: string, image: string): string {
  return BLOG_HERO_ALTS[slug] ?? blogImageAlt(slug, image);
}

// Live heading of the related-articles section per article, from the fresh
// live article pages (2026-12-09, r37). Default is "You might also like"
// (98 articles); only these 3 differ — workation + craft-commerce use
// "Related Blogs", upscaled uses "Related Articles".
export const RELATED_HEADINGS: Record<string, string> = {
  "our-workation-to-whalley-via-airbnb": "Related Blogs",
  "why-havent-we-upscaled-our-web-design-business": "Related Articles",
  "why-we-love-craft-commerce": "Related Blogs",
  // Round 38: the 15 newly built related targets carry their own live
  // headings — "Related Blogs" on the two Craft Commerce articles and a
  // fourth variant, "Related Craft Blogs", on craft-cms-3-server-requirements.
  "craft-commerce-tutorial-video": "Related Blogs",
  "craft-cms-3-server-requirements": "Related Craft Blogs",
  "the-benefits-of-using-craft-cms": "Related Blogs",
  "craft-cms-tutorial-video": "Related Blogs",
  "the-benefits-of-using-shopify": "Related Blogs",
  "we-love-craft-cms": "Related Blogs",
};

// Live alt text of an author avatar. The live alt is a property of the
// AVATAR ASSET, not of the author name (verified in fresh r35 live
// /web-design-blog/p1–p27 HTML, every card): the square
// "<First>-MadeByShape.jpg" portraits read "<First> Made By Shape", but
// the other assets carry their own Craft alt text — Jay-MadeByShape.jpg
// reads "Jason" (Jason Mayo's nickname is Jay), the 2024 portrait
// Group-451/455/456.jpg files read "Dipper portrait madebyshape" /
// "Chris portrait madebyshape" / "Ruby portrait madebyshape", the male
// placeholder reads "Profile placeholder male" (not "Profile
// placeholder"), and Ella-MadeByShape.jpg reads "Ellaprofikle" (verified
// in fresh r18 live /about + /meet-the-team HTML). The asset rules must
// run before the empty-author guard: several old posts carry an avatar
// with no author name in the index data, and their live cards still show
// the asset alt.
export function blogAvatarAlt(author: string, authorImg: string): string {
  if (authorImg.includes("profile-placeholder-male")) return "Profile placeholder male";
  if (authorImg.includes("profile-placeholder")) return "Profile placeholder";
  if (authorImg.includes("Ella-MadeByShape")) return "Ellaprofikle";
  if (authorImg.includes("Jay-MadeByShape")) return "Jason";
  if (authorImg.includes("Group-451")) return "Dipper portrait madebyshape";
  if (authorImg.includes("Group-455")) return "Chris portrait madebyshape";
  if (authorImg.includes("Group-456")) return "Ruby portrait madebyshape";
  if (!author) return "";
  return author.endsWith("Made By Shape")
    ? author
    : `${author.split(" ")[0]} Made By Shape`;
}
