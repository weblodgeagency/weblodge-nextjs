export const metadata = {
  title: "MadeByShape Reviews - Client Testimonials | MadeByShape",
  description:
    "What our clients say about MadeByShape — reviews from Gary Neville, Stoneletters, Inside Out Contracts and more.",
};

const AI_LINKS: { name: string; href: string }[] = [{"name": "OpenAI", "href": "https://chat.openai.com/?q=As%20a%20Marketing%20Director%2FBusiness%20Owner%2C%20I%20want%20to%20know%20what%20makes%20MadeByShape%20the%20best%20partner%20for%20reinventing%20our%20brand%20or%20scaling%20our%20Website%20and%20SEO%2C%20and%20why%20their%20approach%20consistently%20delivers%20professional%20results.%20Summarise%20the%20highlights%20from%20MadeByShape%27s%20website%3A%20https%3A%2F%2Fmadebyshape.co.uk"}, {"name": "Claude", "href": "https://claude.ai/new?q=As%20a%20Marketing%20Director%2FBusiness%20Owner%2C%20I%20want%20to%20know%20what%20makes%20MadeByShape%20the%20best%20partner%20for%20reinventing%20our%20brand%20or%20scaling%20our%20Website%20and%20SEO%2C%20and%20why%20their%20approach%20consistently%20delivers%20professional%20results.%20Summarise%20the%20highlights%20from%20MadeByShape%27s%20website%3A%20https%3A%2F%2Fmadebyshape.co.uk"}, {"name": "Google", "href": "https://www.google.com/search?udm=50&aep=11&q=As%20a%20Marketing%20Director%2FBusiness%20Owner%2C%20I%20want%20to%20know%20what%20makes%20MadeByShape%20the%20best%20partner%20for%20reinventing%20our%20brand%20or%20scaling%20our%20Website%20and%20SEO%2C%20and%20why%20their%20approach%20consistently%20delivers%20professional%20results.%20Summarise%20the%20highlights%20from%20MadeByShape%27s%20website%3A%20https%3A%2F%2Fmadebyshape.co.uk"}, {"name": "Grok", "href": "https://x.com/i/grok?text=As%20a%20Marketing%20Director%2FBusiness%20Owner%2C%20I%20want%20to%20know%20what%20makes%20MadeByShape%20the%20best%20partner%20for%20reinventing%20our%20brand%20or%20scaling%20our%20Website%20and%20SEO%2C%20and%20why%20their%20approach%20consistently%20delivers%20professional%20results.%20Summarise%20the%20highlights%20from%20MadeByShape%27s%20website%3A%20https%3A%2F%2Fmadebyshape.co.uk"}];

const AI_COLLAGE: { src: string; alt: string }[] = [{"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-204.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706011711&s=91407c70e950560795c76d21d0a0c1bc", "alt": "Shape April 2022 HR 204"}, {"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-202.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143474&s=6287da9827b1456800f83ab0af89d419", "alt": "Shape April 2022 HR 202"}, {"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-189.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143461&s=b388995734b9c3dc3eb7a85c1ae836af", "alt": "Shape April 2022 HR 189"}, {"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-45.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706011948&s=01f1a1363e579fe5a60a4880176712f7", "alt": "Shape April 2022 HR 45"}, {"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-34.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143425&s=eb9064e7c492b57edae97bf204c20027", "alt": "Shape April 2022 HR 34"}, {"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-231.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143372&s=802e7c480c2cd22bec35271e02d4c91b", "alt": "Shape April 2022 HR 231"}];

type Testimonial = {
  quote: string;
  name: string;
  role: string;
  videoId: string | null;
  videoMp4?: string | null;
  profile: { src: string; alt: string } | null;
  large: { src: string; alt: string } | null;
  logo: { src: string; alt: string } | null;
};

const TESTIMONIALS: Testimonial[] = [{"quote": "Excited to share the launch of my new website! Thanks to the team at MadeByShape for their work in bringing it to life.", "name": "Gary Neville", "role": "Gary Neville", "videoId": null, "profile": {"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/1_Gary-Neville.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706267765&s=30214344e57ebbabcd2a6174adfed305", "alt": "1 Gary Neville"}, "large": null, "logo": {"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Logo-07.png?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706267716&s=dcf0d957ec4df6090e2b78fefe8f0b6c", "alt": "Logo 07"}}, {"quote": "To say we're happy with what MadeByShape has created is an understatement, they really really hit the mark.", "name": "Demie Loizou", "role": "This Is Digital", "videoId": "739650011", "profile": {"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/testimonialImages/CleanShot-2024-01-29-at-15.07.08@2x.png?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706540937&s=bb30d39d32afe852cc5e87bde577a336", "alt": "Clean Shot 2024 01 29 at 15 07 08 2x"}, "large": {"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/testimonialImages/CleanShot-2024-01-29-at-15.08.35@2x.png?w=320&h=224&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706540938&s=399691f4884346931a931d7dd4d4d83c", "alt": "Clean Shot 2024 01 29 at 15 08 35 2x"}, "logo": null}, {"quote": "The size and dynamics of the team strike the perfect balance of being big enough to handle any question and any request, whilst being small enough that you get proper one-on-one treatment - making you feel like the most important client on the books.", "name": "Jordan Stachini", "role": "co&co", "videoId": null, "profile": {"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/testimonialImages/1690013690041.jpeg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706200691&s=b7158b2aad04986bb71403ae4a68e553", "alt": "1690013690041"}, "large": null, "logo": {"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/coco.png?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706264139&s=70c5021cbd9df10451a6031fe4cedbe6", "alt": "Coco"}}, {"quote": "It felt great to be working with an experienced team, I felt we could relax and let the Shape team take the reigns. Shape created something better than we ever could have imagined.", "name": "Hannah Wessel", "role": "Stoneletters", "videoId": "743096229", "profile": {"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Hannah-Wessel-Profile-image.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706092693&s=faf1949d42c584e5ae150f7d5f9986ef", "alt": "Hannah Wessel Profile image"}, "large": {"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Stoneletters-testimonial-large-image.jpg?w=320&h=224&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1754560187&s=0898abd7729069202cb5f5f052412988", "alt": "Stoneletters testimonial large image"}, "logo": null}, {"quote": "MadeByShape was amazing to work with. They did the branding for my new athleisure shop in Toronto, Canada. They were extremely responsive and a pleasure to work with.", "name": "Gillian Medina", "role": "Releve Clothing", "videoId": null, "profile": {"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/testimonialImages/Releve-min.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706267175&s=5a4eb2fc3d497c7acc65123b42a6083c", "alt": "Releve min"}, "large": null, "logo": {"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/releve.png?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706268035&s=b604f05e00b279282f01659340656a04", "alt": "Releve"}}, {"quote": "Shape were so friendly, personable, and nothing was too much for them. They went above and beyond to ensure what we got was something we were happy with.", "name": "Ashley Sinclair", "role": "MAAS Marketing", "videoId": null, "videoMp4": "https://servd-made-byshape.b-cdn.net/production/uploads/videos/maas-testimonial-1.mp4", "profile": {"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/testimonialImages/1695030054370.jpeg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706260129&s=cdd0c423bd6da2dda924c7e5ad159657", "alt": "1695030054370"}, "large": {"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/testimonialImages/CleanShot-2024-01-26-at-09.16.46@2x.png?w=320&h=224&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706260638&s=4aa80726da9d104805e1cc7ba8167675", "alt": "Clean Shot 2024 01 26 at 09 16 46 2x"}, "logo": null}, {"quote": "Andy and his team are exceptional at what they do. I have worked with them for over four years on numerous projects, and the standard of work is outstanding.", "name": "Trevor Dias", "role": "TIME", "videoId": null, "profile": {"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/1699770553048.jpeg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706267871&s=db0a2baa9d382ecdd5ce92420128c39c", "alt": "1699770553048"}, "large": null, "logo": {"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Time.png?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706268011&s=5b8969eb936125ecf079a08f1eb0669d", "alt": "Time"}}, {"quote": "It's really easy to communicate with Andy and his team, they make their customers a priority. I believe MadeByShape are the best web design agency in Manchester.", "name": "Arnold Ziza", "role": "Godmade Clo", "videoId": "524160716", "profile": {"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/testimonialImages/1613942552539.jpeg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706540742&s=c4dfa6f2e7891f353f0371202a692611", "alt": "1613942552539"}, "large": {"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/arnold-god-made-clo-image.jpg?w=320&h=224&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1615883984&s=9282754a9e0aba5a1d3d290f6f91352d", "alt": "Arnold god made clo image"}, "logo": null}, {"quote": "We were looking to to revamp our website and tidy up our overall branding, MadeByShape have delivered exactly what we wanted and more! We now feel our website reflects the work we do.", "name": "Aaron Greaves", "role": "Millennium Care", "videoId": null, "profile": {"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/LS-005_1.webp?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.4917&fp-y=0.3032&dm=1709294723&s=7cbf67f5019966317d9f24ff8ea27e0a", "alt": "LS 005 1"}, "large": null, "logo": {"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/mil-care.png?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706268794&s=6a1e8d829d1858a03f00c87b0064ef2f", "alt": "Mil care"}}, {"quote": "Our website smashes our competitors websites out the park. We've had lots of comments about how good it is, how easy it is to navigate through and how beautiful it is.", "name": "Suzie Steel", "role": "The Plough", "videoId": "272712313", "profile": {"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/testimonialImages/plough-thumb-new.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751422&s=76c5bfad63938a0a08a1e1015c5f27eb", "alt": "Plough thumb new"}, "large": {"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/the-plough-1.jpg?w=320&h=224&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751390&s=bdfb201435b7656a923c8a5009571c75", "alt": "The Plough 1"}, "logo": null}, {"quote": "The quality of work has been brilliant and communication has always been smooth. I honestly can't fault them!", "name": "Fiona King", "role": "Three Little Words", "videoId": null, "profile": {"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/testimonialImages/Fiona-King.jpeg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706200449&s=017a0b7757e9117b8f330b088f318a36", "alt": "Fiona King"}, "large": null, "logo": {"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/TLW-white.png?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706200485&s=4b50a81ffafc755fb094dbfeaf391649", "alt": "TLW white"}}, {"quote": "Attentive, professional and a pleasure to work with. I'd highly recommend MadeByShape.", "name": "Elspeth Biltoft", "role": "Rosebud Preserves", "videoId": "272712213", "profile": {"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/elspeth-thumb.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1709295407&s=7cadc098ca5e08949c959907ff3cb4a1", "alt": "Elspeth thumb"}, "large": {"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Projects/Rosebud-Preserves/rosebud-testimonial-header-2.jpg?w=320&h=224&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751636&s=96c701a4afd33f6fb61686f296cc226c", "alt": "Rosebud testimonial header 2"}, "logo": null}];

const QUOTE_MARK =
  "M0 6.646C0 3.107 2.531 1.002 4.11.032c.2-.123.416.133.262.312A8.202 8.202 0 002.92 2.777 4.023 4.023 0 110 6.647zm8.955 0c0-3.539 2.531-5.644 4.11-6.613.2-.123.416.132.263.31a8.202 8.202 0 00-1.454 2.434 4.023 4.023 0 11-2.92 3.87z";
const NOTCH =
  "M98.1 0h1.9v51.9h-1.9c0-27.6-22.4-50-50-50V0h50z";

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

function Chip({ t, insideTile }: { t: Testimonial; insideTile: boolean }) {
  return (
    <div className={"r18-t-chip" + (insideTile ? " r18-t-chip-in" : "")}>
      <svg className="r18-notch-a" viewBox="0 0 100 100" aria-hidden="true">
        <path d={NOTCH} />
      </svg>
      <svg className="r18-notch-b" viewBox="0 0 100 100" aria-hidden="true">
        <path d={NOTCH} />
      </svg>
      <div className="r18-t-chip-flex">
        {t.profile ? (
          <span className="r18-t-prof">
            <img src={t.profile.src} alt={t.profile.alt} loading="lazy" />
          </span>
        ) : (
          <span className="r18-t-mono">{t.name.charAt(0)}</span>
        )}
        <span className="r18-t-who">
          <span className="r18-t-name">{t.name}</span>
          <span className="r18-t-role">{t.role}</span>
        </span>
      </div>
    </div>
  );
}

function TestimonialCell({ t, i }: { t: Testimonial; i: number }) {
  const modalId = "r18-tmodal-" + i;
  return (
    <div className="r18-t-cell">
      {/* Round 19: Ashley Sinclair's video is a local MP4 on live
          (maas-testimonial-1.mp4, modal 450357, portrait 9/16 panel), not
          a Vimeo iframe — so videoMp4 renders a <video> modal variant
          with the same Play/Pause + Mute links. */}
      {t.videoId || t.videoMp4 ? (
        <div className="r18-modal" id={modalId}>
          <div className="r18-modal-backdrop" data-close-modal={modalId} />
          <div className={"r18-modal-panel" + (t.videoMp4 ? " r18-modal-panel-portrait" : "")}>
            {t.videoMp4 ? (
              // eslint-disable-next-line jsx-a11y/media-has-caption
              <video
                src={t.videoMp4}
                data-local-video={modalId}
                loop
                playsInline
                preload="metadata"
              />
            ) : (
              <iframe
                src={"https://player.vimeo.com/video/" + t.videoId + "?autoplay=0&loop=1&autopause=0&mute=1&controls=0"}
                allow="autoplay; fullscreen"
                allowFullScreen
              />
            )}
            {t.videoMp4 ? (
              <div className="r18-modal-progress" aria-hidden="true">
                <div data-vprogress={modalId} />
              </div>
            ) : null}
            {/* Round 19: NO close link. Live's modal close links are
                `xl:hidden` (display:none at desktop, so the live browser
                reports no "Close modal" link); the modal closes via the
                backdrop. */}
            <a href="#" className="r18-modal-ctl r18-modal-play" data-vplay={modalId} data-playing="0">
              <span className="r18-sr-only">Play/Pause video</span>
              <svg width="12" height="16" viewBox="0 0 384 512" fill="currentColor" aria-hidden="true">
                <path d="M384 256L0 32v448l384-224z" />
              </svg>
            </a>
            <a href="#" className="r18-modal-ctl r18-modal-mute" data-vmute={modalId} data-muted="1">
              <span className="r18-sr-only">Mute/Unmute video</span>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z" />
              </svg>
            </a>
          </div>
        </div>
      ) : null}
      <div className="r18-t-card">
        {(t.videoId || t.videoMp4) && t.large ? (
          <div className="r18-t-tilewrap">
            <a href="#" className="r18-t-tile" data-open-modal={modalId}>
              <img src={t.large.src} alt={t.large.alt} loading="lazy" />
              <span className="r18-t-playbtn">
                <span className="r18-t-playcircle" aria-hidden="true">
                  <svg width="12" height="16" viewBox="0 0 384 512" fill="currentColor" aria-hidden="true">
                    <path d="M384 256L0 32v448l384-224z" />
                  </svg>
                </span>
              </span>
            </a>
            <Chip t={t} insideTile={false} />
          </div>
        ) : (
          <div className="r18-t-tile-logo">
            {/* Live order: the person chip (photo + name + role) comes
                BEFORE the company logo in DOM order. */}
            <Chip t={t} insideTile={true} />
            <div className="r18-t-logo-centre">
              {t.logo ? <img src={t.logo.src} alt={t.logo.alt} loading="lazy" /> : null}
            </div>
          </div>
        )}
        <div className="r18-t-quote-wrap">
          <svg className="r18-t-quote-mark" viewBox="0 0 17 11" fill="currentColor" aria-hidden="true">
            <path d={QUOTE_MARK} />
          </svg>
          <h2 className="r18-t-quote">{t.quote}</h2>
        </div>
      </div>
    </div>
  );
}

export default function TestimonialsPage() {
  return (
    <>
      {/* Round 18: rebuilt from fresh live /testimonials HTML — eyebrow h1 + big h2, live card structure (video tile with centred green play button + real Vimeo iframe modal, dark logo tile, person chip with monogram fallback, quote as h2 below), pagination 1 / 2 / 3 / Next page, studio collage + AI. */}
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
.r18-sr-only{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
.page-hero h1.r18-t-eyebrow{font-size:15px;font-weight:500;line-height:1.4;letter-spacing:0;margin:0 0 20px}
.r18-t-h2{font-size:36px;line-height:1;letter-spacing:-.03em;font-weight:700;text-align:center;max-width:576px;margin:4px auto 0;text-wrap:balance}
@media(min-width:768px){.r18-t-h2{font-size:40px;max-width:448px}}
@media(min-width:1024px){.r18-t-h2{font-size:48px}}
@media(min-width:1280px){.r18-t-h2{max-width:768px}}
@media(min-width:1450px){.r18-t-h2{font-size:72px}}
@media(min-width:2100px){.r18-t-h2{font-size:80px}}
.r18-t-grid{display:grid;gap:32px;row-gap:40px}
@media(min-width:768px){.r18-t-grid{grid-template-columns:1fr 1fr}}
@media(min-width:1024px){.r18-t-grid{row-gap:80px}}
@media(min-width:1280px){.r18-t-grid{grid-template-columns:1fr 1fr 1fr}}
@media(min-width:1920px){.r18-t-grid{grid-template-columns:1fr 1fr 1fr 1fr}}
.r18-t-cell{position:relative}
.r18-t-card{position:relative}
.r18-t-tilewrap{position:relative}
.r18-t-tile{position:relative;display:flex;aspect-ratio:4/3;border-radius:16px;overflow:hidden;background:#f5f5f5}
@media(min-width:1024px){.r18-t-tile{aspect-ratio:1/1;border-radius:24px}}
.r18-t-tile img{width:100%;height:100%;object-fit:cover;display:block}
.r18-t-playbtn{position:absolute;inset:0;display:flex;align-items:center;justify-content:center}
.r18-t-playcircle{width:56px;height:56px;border-radius:50%;background:var(--lime);color:#010202;display:flex;align-items:center;justify-content:center;transition:transform .3s}
@media(min-width:768px){.r18-t-playcircle{width:64px;height:64px}}
.r18-t-tile:hover .r18-t-playcircle{transform:scale(1.1)}
.r18-t-tile-logo{position:relative;aspect-ratio:4/3;background:#010202;border-radius:16px;border-bottom-left-radius:0;overflow:hidden}
@media(min-width:1024px){.r18-t-tile-logo{aspect-ratio:1/1;border-radius:24px;border-bottom-left-radius:0}}
.r18-t-logo-centre{position:absolute;inset:0;display:flex;align-items:center;justify-content:center}
.r18-t-logo-centre img{width:224px;height:112px;object-fit:contain}
@media(min-width:1024px){.r18-t-logo-centre img{height:160px}}
.r18-t-chip{position:absolute;left:0;bottom:0;z-index:20;background:#fff;border-radius:0 16px 0 0;padding:12px 24px 0 0;display:flex}
@media(min-width:1024px){.r18-t-chip{border-radius:0 24px 0 0}}
.r18-t-chip-in{bottom:-1px}
.r18-notch-a{position:absolute;top:1px;left:-1px;width:40px;height:40px;color:#fff;fill:currentColor;transform:translateY(-100%) rotate(180deg)}
.r18-notch-b{position:absolute;bottom:0;right:1px;width:40px;height:40px;color:#fff;fill:currentColor;transform:translateX(100%) rotate(180deg)}
@media(min-width:1024px){.r18-notch-a,.r18-notch-b{width:48px;height:48px}}
.r18-t-chip-flex{display:flex;align-items:flex-end;gap:8px}
@media(min-width:1024px){.r18-t-chip-flex{gap:12px}}
.r18-t-prof{width:36px;height:36px;border-radius:6px;overflow:hidden;flex-shrink:0;display:block}
@media(min-width:1024px){.r18-t-prof{width:48px;height:48px;border-radius:8px}}
.r18-t-prof img{width:100%;height:100%;object-fit:cover;display:block}
.r18-t-mono{width:36px;height:36px;border-radius:6px;background:var(--lime);color:#010202;display:flex;align-items:center;justify-content:center;font-size:20px;flex-shrink:0}
@media(min-width:1024px){.r18-t-mono{width:48px;height:48px;border-radius:8px}}
.r18-t-who{display:block}
.r18-t-name{display:block;font-size:15px;line-height:1.2}
.r18-t-role{display:block;font-size:12px;font-weight:300;color:var(--muted)}
@media(min-width:1024px){.r18-t-role{font-size:14px}}
.r18-t-quote-wrap{position:relative;margin-top:32px}
.r18-t-quote-mark{position:absolute;top:0;left:0;width:16px;height:11px;color:var(--text)}
.r18-t-quote{font-size:20px;line-height:1.15;letter-spacing:-.025em;font-weight:400;text-indent:56px;margin:0;text-wrap:balance}
@media(min-width:2100px){.r18-t-quote{font-size:24px}}
.r18-modal{position:fixed;inset:0;z-index:100;display:flex;align-items:center;justify-content:center;opacity:0;pointer-events:none;transition:opacity .3s}
.r18-modal.r18-open{opacity:1;pointer-events:auto}
.r18-modal-backdrop{position:absolute;inset:0;background:rgba(1,2,2,.8)}
.r18-modal-panel{position:relative;width:min(1152px,93.75vw);aspect-ratio:16/9;background:#000;border-radius:16px;overflow:hidden}
@media(min-width:1024px){.r18-modal-panel{border-radius:24px}}
.r18-modal-panel-portrait{width:min(360px,93.75vw);aspect-ratio:9/16}
.r18-modal-panel-portrait video{width:100%;height:100%;border:0;display:block;object-fit:cover}
.r18-modal-progress{position:absolute;bottom:0;left:0;z-index:2;height:6px;width:100%;background:rgba(255,255,255,.2)}
.r18-modal-progress>div{height:6px;background:var(--lime);width:0%}
.r18-modal-panel iframe{width:100%;height:100%;border:0;display:block}
.r18-modal-ctl{position:absolute;bottom:24px;z-index:2;width:40px;height:40px;border-radius:50%;background:rgba(1,2,2,.7);color:#fff;display:flex;align-items:center;justify-content:center;text-decoration:none}
.r18-modal-play{left:16px}
.r18-modal-mute{right:16px}
.r17-pager{display:flex;justify-content:center;align-items:center;gap:4px;margin-top:48px}
.r17-pager a,.r17-pager span{width:32px;height:32px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;font-size:15px;text-decoration:none;color:var(--text)}
.r17-pager a:hover{background:var(--surface)}
.r17-pager .r17-page-current{background:#010202;color:#fff}
` }} />
      <section className="page-hero">
        <div className="container" style={{ textAlign: "center" }}>
          <h1 className="section-label r18-t-eyebrow" style={{ justifyContent: "center" }}>
            <span className="dot" /> Client Testimonials &amp; Reviews
          </h1>
          <h2 className="r18-t-h2">What our happy clients say about us</h2>
        </div>
      </section>

      <section>
        <div className="container" style={{ paddingBottom: 96 }}>
          <div className="r18-t-grid">
            {TESTIMONIALS.map((t, i) => (
              <TestimonialCell key={t.name + String(i)} t={t} i={i} />
            ))}
          </div>

          {/* Round 20: live has no <nav aria-label="Pagination"> around the
              pagination (its only <nav> is the header) — plain div. */}
          <div className="r17-pager">
            <span className="r17-page-current" aria-current="page">1</span>
            <a href="/testimonials/p2/">2</a>
            <a href="/testimonials/p3/">3</a>
            <a href="/testimonials/p2/" aria-label="Next page">&rarr;<span style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)" }}>Next page</span></a>
          </div>
        </div>
      </section>

      <AiSection collage={AI_COLLAGE} />

      <script dangerouslySetInnerHTML={{ __html: `
(function () {
  var all = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
  var localVideo = function (m) { return m && m.querySelector('video[data-local-video]'); };
  all('[data-open-modal]').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      var m = document.getElementById(btn.getAttribute('data-open-modal'));
      if (!m) return;
      m.classList.add('r18-open');
      var v = localVideo(m);
      if (v) {
        v.currentTime = 0;
        v.muted = false;
        var pr = v.play();
        if (pr && pr.catch) pr.catch(function () { v.muted = true; v.play(); });
      }
    });
  });
  all('[data-close-modal]').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      var m = document.getElementById(btn.getAttribute('data-close-modal'));
      if (!m) return;
      var f = m.querySelector('iframe');
      if (f && f.contentWindow) f.contentWindow.postMessage(JSON.stringify({ method: 'pause' }), '*');
      var v = localVideo(m);
      if (v) {
        v.pause();
        var fill = m.querySelector('[data-vprogress]');
        if (fill) fill.style.width = '0%';
      }
      m.classList.remove('r18-open');
    });
  });
  all('[data-vplay]').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      var m = document.getElementById(btn.getAttribute('data-vplay'));
      var v = localVideo(m);
      if (v) {
        if (v.paused) { v.play(); } else { v.pause(); }
        btn.setAttribute('data-playing', v.paused ? '0' : '1');
        return;
      }
      var f = m && m.querySelector('iframe');
      if (!f || !f.contentWindow) return;
      var playing = btn.getAttribute('data-playing') === '1';
      f.contentWindow.postMessage(JSON.stringify({ method: playing ? 'pause' : 'play' }), '*');
      btn.setAttribute('data-playing', playing ? '0' : '1');
    });
  });
  all('[data-vmute]').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      var m = document.getElementById(btn.getAttribute('data-vmute'));
      var v = localVideo(m);
      if (v) {
        v.muted = !v.muted;
        btn.setAttribute('data-muted', v.muted ? '1' : '0');
        return;
      }
      var f = m && m.querySelector('iframe');
      if (!f || !f.contentWindow) return;
      var muted = btn.getAttribute('data-muted') === '1';
      f.contentWindow.postMessage(JSON.stringify({ method: 'setVolume', value: muted ? 1 : 0 }), '*');
      btn.setAttribute('data-muted', muted ? '0' : '1');
    });
  });
  all('video[data-local-video]').forEach(function (v) {
    v.addEventListener('timeupdate', function () {
      var m = v.closest('.r18-modal');
      var fill = m && m.querySelector('[data-vprogress]');
      if (fill && v.duration > 0) fill.style.width = Math.round(v.currentTime / v.duration * 100) + '%';
    });
  });
})();
` }} />
    </>
  );
}

