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
  profile: { src: string; alt: string } | null;
  large: { src: string; alt: string } | null;
  logo: { src: string; alt: string } | null;
};

const TESTIMONIALS: Testimonial[] = [{"quote": "Just wanted to say thanks to you and your team for getting the site from zilch to where it is now. Also a big thank you for completing every amend no matter how small it was, we just wanted it to look spot on.", "name": "Rick Osborn", "role": "Killer Impression", "videoId": null, "profile": null, "large": null, "logo": {"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/killer-impression.png?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706263693&s=cc8691c8bab4d73e1c55bf598117871c", "alt": "Killer impression"}}, {"quote": "It's really easy to communicate with MadeByShape. Anything you ask them, no matter what time of day, they'll always get back to you", "name": "Jessica Lee", "role": "Mysa Skincare", "videoId": "490649936", "profile": {"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/testimonialImages/1548058026118.jpeg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706259532&s=e88677d83acdb45a1736268a3103a823", "alt": "1548058026118"}, "large": {"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Projects/Mysa/mysa-skincare-testimonial-1.jpg?w=320&h=224&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1607941296&s=eaa3767e6cf57b123ce0c548aaae4806", "alt": "Mysa skincare testimonial 1"}, "logo": null}, {"quote": "Our website just blows our competitors out the water. It's so much easier to navigate than before and is just a cut above the rest. If I went back in time I would definitely choose Shape again, I just wouldn't bother with anyone else. The team at Shape are very friendly, very responsive and they are great value for money.", "name": "Emily Schweitzer", "role": "Inside Out Contracts", "videoId": null, "profile": null, "large": null, "logo": {"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/logos/New-Logos/InsideOut.png?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751583&s=b63b68393254c0603dc2bba0fccfe929", "alt": "Inside Out"}}, {"quote": "Shape just re-designed and re-developed our entire agency website. Couldn't be happier with the results! We vetted and researched a ton of agencies to find the right one, and I'm so happy we found Shape.", "name": "Stewart Dunlop", "role": "Linkbuilder", "videoId": null, "profile": {"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/60a7487d-473b-44e0-9f27-8a069ef9f6e8_thumb.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706273374&s=63a0aa02cca99648da539a21dd9316e7", "alt": "60a7487d 473b 44e0 9f27 8a069ef9f6e8 thumb"}, "large": null, "logo": {"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Linkbuilder-logo-19.png?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706273916&s=4d021659aa147d8b6d19e08330f5fc6e", "alt": "Linkbuilder logo 19"}}, {"quote": "Andy and the team are fantastic to work with. They are creative and responsive and are not afraid to question and challenge. Would hugely recommend them.", "name": "Rachel Bates", "role": "Rachel Bates Interiors", "videoId": "122424019", "profile": {"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/testimonialImages/madebyshape-rachel-bates-th.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751416&s=d8fab3397ab5f34778ef27aab7949cee", "alt": "Madebyshape rachel bates th"}, "large": {"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/rachel-bates-1.jpg?w=320&h=224&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751384&s=60bf1a297cf3db222469d150aec49dea", "alt": "Rachel Bates 1"}, "logo": null}, {"quote": "Other brands should definitely choose to work with MadeByShape because they can handle absolutely everything. From the design, the build, ongoing SEO, maintenance, they can look after the whole website piece.", "name": "Jordan Stachini", "role": "Alliance Investments", "videoId": null, "profile": {"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Projects/Alliance-Investments/alliance-investments-jordan-stachini-header.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751580&s=2c2ff60548c5d0123e969b89b3f3bfd7", "alt": "Alliance investments jordan stachini header"}, "large": null, "logo": {"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/logos/New-Logos/Alliance-Investments.png?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751588&s=31c71c2117f47998d35e4fb55fb6d12b", "alt": "Alliance Investments"}}, {"quote": "Having just launched our brand new website with MadeByShape, we've already received comments from inbound leads who have said how much they like our website. You can't get much better feedback then that!", "name": "Jack Shepherd", "role": "Social Shepherd", "videoId": null, "profile": {"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/CleanShot-2024-01-26-at-13.38.13@2x.png?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706276314&s=3962dae7533f1d8ef89a1391a70dbc34", "alt": "Clean Shot 2024 01 26 at 13 38 13 2x"}, "large": null, "logo": {"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/social-shepherd.png?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706276490&s=bbd29744d5bd14c121e505d076a438a2", "alt": "Social shepherd"}}, {"quote": "A team of very talented designers. The team were very patient with helping our business get to the end result we had in mind. Would highly recommend.", "name": "Abbie Dando", "role": "Monday Clicks", "videoId": null, "profile": {"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/1675765121034.jpeg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706276551&s=6acc1811ed45f702bfdfee81a946119f", "alt": "1675765121034"}, "large": null, "logo": {"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Logo-07_2024-01-26-134249_cbuz.png?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706276570&s=11e74b069fcc20c432a251563317b104", "alt": "Logo 07"}}, {"quote": "The guys at Shape completely got us, they understood what we were trying to achieve and came up with a solution that was ‘right on point’! Down to earth, honest, friendly, no BS and no lingo to confuse those of us not versed in web design and tech talk, they are an absolute breathe of fresh air to work with!", "name": "Michelle Mercer", "role": "Total Excellence Centre", "videoId": null, "profile": {"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/2ef26ec85df89eca09e619b7ac60fd8d_400x400.jpeg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1707211466&s=43a46ada48aefdb2d5d49f4dc48eb1db", "alt": "2ef26ec85df89eca09e619b7ac60fd8d 400x400"}, "large": null, "logo": {"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/TEC.png?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1707211054&s=1265f671b84046cae0933947a6aa7b7f", "alt": "TEC"}}, {"quote": "Andy and his team perfectly executed my vision for the website with a lot of help, guidance and patience. Always very quick to reply to queries and offer suggestions. I’m delighted with the result and highly recommend them.", "name": "Charlie Horner", "role": "Charlie Horner Design", "videoId": null, "profile": {"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/charlie-horner-profile.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1707212743&s=853d906b76bba273b1ec3e83126b30eb", "alt": "Charlie horner profile"}, "large": null, "logo": {"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/charlie-horner.png?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1707212730&s=835f55da685ae1300ae1269544bb8f21", "alt": "Charlie horner"}}, {"quote": "If I was to do this all again, I would definitely choose Shape. They've been great to work with; easy to get on with, reliable and they're always at the forefront of web design.", "name": "Mark Alderson", "role": "Rosebud Preserves", "videoId": null, "profile": null, "large": null, "logo": {"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/logos/New-Logos/Rosebud.png?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751592&s=d55fd61f501c859d864ed611aa0c202a", "alt": "Rosebud"}}, {"quote": "MadeByShape can open your eyes to a new way of thinking. The limits are endless. Location really isn't an issue with Fight Label being in Sheffield and MadeByShape being in Manchester.", "name": "Sophie Whittam", "role": "Fight Label", "videoId": "343190955", "profile": {"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/sophie-whittam-fight-label-thumbnail.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.29&fp-y=0.4443&dm=1709295734&s=caab3a9326bedf4f667d78c93a88da90", "alt": "Sophie whittam fight label thumbnail"}, "large": {"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/sophie-whittam.jpg?w=320&h=224&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751385&s=623ebd494470555998a436afc6d8577c", "alt": "Sophie whittam"}, "logo": null}];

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
        <h1>See what AI has to say about us</h1>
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
      {t.videoId ? (
        <div className="r18-modal" id={modalId}>
          <div className="r18-modal-backdrop" data-close-modal={modalId} />
          <div className="r18-modal-panel">
            <iframe
              src={"https://player.vimeo.com/video/" + t.videoId + "?autoplay=0&loop=1&autopause=0&mute=1&controls=0"}
              title={t.name + " testimonial video"}
              allow="autoplay; fullscreen"
              allowFullScreen
            />
            <a href="#" className="r18-modal-close" data-close-modal={modalId}>
              <span className="r18-sr-only">Close modal</span>
              <svg width="14" height="14" viewBox="0 0 14 14" stroke="currentColor" strokeWidth="2" fill="none" aria-hidden="true">
                <path d="M1 1l12 12M13 1L1 13" />
              </svg>
            </a>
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
        {t.videoId && t.large ? (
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
            <div className="r18-t-logo-centre">
              {t.logo ? <img src={t.logo.src} alt={t.logo.alt} loading="lazy" /> : null}
            </div>
            <Chip t={t} insideTile={true} />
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

export default function TestimonialsP3Page() {
  return (
    <>
      {/* Round 18: built from fresh live /testimonials/p3/ HTML — same hero, card structure, modals and AI section as /testimonials; pagination Previous page / 1 / 2 / 3. */}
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
.r18-t-h2{font-size:40px;line-height:1;letter-spacing:-.03em;font-weight:700;text-align:center;max-width:576px;margin:4px auto 0}
@media(min-width:768px){.r18-t-h2{font-size:30px;max-width:448px}}
@media(min-width:1024px){.r18-t-h2{font-size:36px}}
@media(min-width:1280px){.r18-t-h2{max-width:768px}}
@media(min-width:1536px){.r18-t-h2{font-size:60px}}
@media(min-width:2560px){.r18-t-h2{font-size:72px}}
.r18-t-grid{display:grid;gap:24px;row-gap:40px}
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
.r18-t-tile-logo{position:relative;aspect-ratio:4/3;background:#4b5563;border-radius:16px;border-bottom-left-radius:0;overflow:hidden}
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
.r18-t-quote{font-size:18px;line-height:1.35;letter-spacing:-.02em;font-weight:400;text-indent:56px;margin:0}
@media(min-width:2560px){.r18-t-quote{font-size:20px}}
.r18-modal{position:fixed;inset:0;z-index:100;display:flex;align-items:center;justify-content:center;opacity:0;pointer-events:none;transition:opacity .3s}
.r18-modal.r18-open{opacity:1;pointer-events:auto}
.r18-modal-backdrop{position:absolute;inset:0;background:rgba(1,2,2,.8)}
.r18-modal-panel{position:relative;width:min(1152px,93.75vw);aspect-ratio:16/9;background:#000;border-radius:16px;overflow:hidden}
@media(min-width:1024px){.r18-modal-panel{border-radius:24px}}
.r18-modal-panel iframe{width:100%;height:100%;border:0;display:block}
.r18-modal-close{position:absolute;top:16px;right:16px;z-index:2;width:40px;height:40px;border-radius:50%;background:rgba(75,85,99,.7);color:#fff;display:flex;align-items:center;justify-content:center;font-size:18px;text-decoration:none}
.r18-modal-ctl{position:absolute;bottom:24px;z-index:2;width:40px;height:40px;border-radius:50%;background:rgba(75,85,99,.7);color:#fff;display:flex;align-items:center;justify-content:center;text-decoration:none}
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

          <nav className="r17-pager" aria-label="Pagination">
            <a href="/testimonials/p2/" aria-label="Previous page">&larr;<span style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)" }}>Previous page</span></a>
            <a href="/testimonials/">1</a>
            <a href="/testimonials/p2/">2</a>
            <span className="r17-page-current" aria-current="page">3</span>
          </nav>
        </div>
      </section>

      <AiSection collage={AI_COLLAGE} />

      <script dangerouslySetInnerHTML={{ __html: `
(function () {
  var all = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
  all('[data-open-modal]').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      var m = document.getElementById(btn.getAttribute('data-open-modal'));
      if (!m) return;
      m.classList.add('r18-open');
    });
  });
  all('[data-close-modal]').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      var m = document.getElementById(btn.getAttribute('data-close-modal'));
      if (!m) return;
      var f = m.querySelector('iframe');
      if (f && f.contentWindow) f.contentWindow.postMessage(JSON.stringify({ method: 'pause' }), '*');
      m.classList.remove('r18-open');
    });
  });
  all('[data-vplay]').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      var m = document.getElementById(btn.getAttribute('data-vplay'));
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
      var f = m && m.querySelector('iframe');
      if (!f || !f.contentWindow) return;
      var muted = btn.getAttribute('data-muted') === '1';
      f.contentWindow.postMessage(JSON.stringify({ method: 'setVolume', value: muted ? 1 : 0 }), '*');
      btn.setAttribute('data-muted', muted ? '0' : '1');
    });
  });
})();
` }} />
    </>
  );
}

