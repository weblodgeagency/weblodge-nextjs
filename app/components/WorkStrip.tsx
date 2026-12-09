// The 7-image "scattered images" work strip from the live /work/ and
// /work/fashion/ pages (x-data="scatteredImages"): a DIFFERENT strip from
// the 6 studio photos in PhotoStrip — the live pages have both. Images in
// live order with the live URLs, alt text and scattered positions/sizes
// (lg breakpoint values from the live markup: w-4/16 = 25%, w-3/16 =
// 18.75%; aspect padding-top 66.75% / 56.25% / 70.75% per image).
// Positions: Billboard top-left, Homepage 1 top, Billboard min bottom-left
// (hidden on mobile), "10 4 copy" bottom, Business Cards bottom-right,
// Homepage 2 top-right (hidden on mobile), Homepage top-right.
const CDN = "https://made-byshape.transforms.svdcdn.com/production/uploads";

const IMAGES: {
  src: string;
  alt: string;
  aspect: string;
  pos: React.CSSProperties;
  hideOnMobile?: boolean;
}[] = [
  {
    src: `${CDN}/images-archive/Work/Billboard.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706015870&s=596895bd52732a5b8bb2b8f47063c514`,
    alt: "Billboard",
    aspect: "66.75%",
    pos: { top: -40, left: -40, width: "25%" },
  },
  {
    src: `${CDN}/images-archive/Work/Homepage-1.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706016023&s=dfdee65cbb1e876272b2977886bbc3ec`,
    alt: "Homepage 1",
    aspect: "56.25%",
    pos: { top: 40, left: 160, width: "25%" },
  },
  {
    src: `${CDN}/images/Billboard-min.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706016463&s=b8d6443bda476a0c62674855654cc16e`,
    alt: "Billboard min",
    aspect: "66.75%",
    pos: { bottom: 112, left: 80, width: "18.75%" },
    hideOnMobile: true,
  },
  {
    src: `${CDN}/images/10_4-copy.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706018272&s=08b05824106f32708a7a2c2694a84ea6`,
    alt: "10 4 copy",
    aspect: "70.75%",
    pos: { bottom: -40, left: 320, width: "25%" },
  },
  {
    src: `${CDN}/images/BusinessCards-min.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706016629&s=fc524497bab15d3b8744df52b71d022c`,
    alt: "Business Cards min",
    aspect: "66.75%",
    pos: { bottom: 80, right: 160, width: "18.75%" },
  },
  {
    src: `${CDN}/images/Homepage-2.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706018362&s=129e3093a34b5d8295fb66e286749850`,
    alt: "Homepage 2",
    aspect: "56.25%",
    pos: { top: 80, right: 32, width: "18.75%" },
    hideOnMobile: true,
  },
  {
    src: `${CDN}/images/Homepage.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706018141&s=fc5fa609bf536d7218f9a18d2a4180e4`,
    alt: "Homepage",
    aspect: "56.25%",
    pos: { top: -40, right: 240, width: "25%" },
  },
];

export default function WorkStrip() {
  // R24-C, item 17: live wraps these images in plain <div>s — there is
  // NO <section aria-label="Work images"> region on live, so the
  // replica's section wrapper is gone (images + layout unchanged).
  return (
    <div>
      <div className="container">
        <div
          style={{
            position: "relative",
            minHeight: 620,
            margin: "40px 0",
          }}
        >
          {IMAGES.map((img) => (
            <div
              key={img.src}
              className={img.hideOnMobile ? "work-strip-hide-mobile" : undefined}
              style={{
                position: "absolute",
                ...img.pos,
              }}
            >
              <div
                style={{
                  position: "relative",
                  overflow: "hidden",
                  width: "100%",
                  paddingTop: img.aspect,
                  borderRadius: 16,
                  background: "var(--panel)",
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
