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

const TESTIMONIALS: Testimonial[] = [{"quote": "Excited to share the launch of my new website! Thanks to the team at MadeByShape for their work in bringing it to life.", "name": "Gary Neville", "role": "Gary Neville", "videoId": null, "profile": {"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/1_Gary-Neville.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706267765&s=30214344e57ebbabcd2a6174adfed305", "alt": "1 Gary Neville"}, "large": null, "logo": {"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Logo-07.png?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706267716&s=dcf0d957ec4df6090e2b78fefe8f0b6c", "alt": "Logo 07"}}, {"quote": "To say we're happy with what MadeByShape has created is an understatement, they really really hit the mark.", "name": "Demie Loizou", "role": "This Is Digital", "videoId": "739650011", "profile": {"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/testimonialImages/CleanShot-2024-01-29-at-15.07.08@2x.png?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706540937&s=bb30d39d32afe852cc5e87bde577a336", "alt": "Clean Shot 2024 01 29 at 15 07 08 2x"}, "large": {"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/testimonialImages/CleanShot-2024-01-29-at-15.08.35@2x.png?w=320&h=224&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706540938&s=399691f4884346931a931d7dd4d4d83c", "alt": "Clean Shot 2024 01 29 at 15 08 35 2x"}, "logo": null}, {"quote": "The size and dynamics of the team strike the perfect balance of being big enough to handle any question and any request, whilst being small enough that you get proper one-on-one treatment - making you feel like the most important client on the books.", "name": "Jordan Stachini", "role": "co&co", "videoId": null, "profile": {"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/testimonialImages/1690013690041.jpeg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706200691&s=b7158b2aad04986bb71403ae4a68e553", "alt": "1690013690041"}, "large": null, "logo": {"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/coco.png?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706264139&s=70c5021cbd9df10451a6031fe4cedbe6", "alt": "Coco"}}, {"quote": "It felt great to be working with an experienced team, I felt we could relax and let the Shape team take the reigns. Shape created something better than we ever could have imagined.", "name": "Hannah Wessel", "role": "Stoneletters", "videoId": "743096229", "profile": {"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Hannah-Wessel-Profile-image.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706092693&s=faf1949d42c584e5ae150f7d5f9986ef", "alt": "Hannah Wessel Profile image"}, "large": {"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Stoneletters-testimonial-large-image.jpg?w=320&h=224&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1754560187&s=0898abd7729069202cb5f5f052412988", "alt": "Stoneletters testimonial large image"}, "logo": null}, {"quote": "MadeByShape was amazing to work with. They did the branding for my new athleisure shop in Toronto, Canada. They were extremely responsive and a pleasure to work with.", "name": "Gillian Medina", "role": "Releve Clothing", "videoId": null, "profile": {"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/testimonialImages/Releve-min.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706267175&s=5a4eb2fc3d497c7acc65123b42a6083c", "alt": "Releve min"}, "large": null, "logo": {"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/releve.png?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706268035&s=b604f05e00b279282f01659340656a04", "alt": "Releve"}}, {"quote": "Shape were so friendly, personable, and nothing was too much for them. They went above and beyond to ensure what we got was something we were happy with.", "name": "Ashley Sinclair", "role": "MAAS Marketing", "videoId": null, "profile": {"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/testimonialImages/1695030054370.jpeg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706260129&s=cdd0c423bd6da2dda924c7e5ad159657", "alt": "1695030054370"}, "large": {"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/testimonialImages/CleanShot-2024-01-26-at-09.16.46@2x.png?w=320&h=224&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706260638&s=4aa80726da9d104805e1cc7ba8167675", "alt": "Clean Shot 2024 01 26 at 09 16 46 2x"}, "logo": null}, {"quote": "Andy and his team are exceptional at what they do. I have worked with them for over four years on numerous projects, and the standard of work is outstanding.", "name": "Trevor Dias", "role": "TIME", "videoId": null, "profile": {"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/1699770553048.jpeg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706267871&s=db0a2baa9d382ecdd5ce92420128c39c", "alt": "1699770553048"}, "large": null, "logo": {"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Time.png?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706268011&s=5b8969eb936125ecf079a08f1eb0669d", "alt": "Time"}}, {"quote": "It's really easy to communicate with Andy and his team, they make their customers a priority. I believe MadeByShape are the best web design agency in Manchester.", "name": "Arnold Ziza", "role": "Godmade Clo", "videoId": "524160716", "profile": {"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/testimonialImages/1613942552539.jpeg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706540742&s=c4dfa6f2e7891f353f0371202a692611", "alt": "1613942552539"}, "large": {"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/arnold-god-made-clo-image.jpg?w=320&h=224&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1615883984&s=9282754a9e0aba5a1d3d290f6f91352d", "alt": "Arnold god made clo image"}, "logo": null}, {"quote": "We were looking to to revamp our website and tidy up our overall branding, MadeByShape have delivered exactly what we wanted and more! We now feel our website reflects the work we do.", "name": "Aaron Greaves", "role": "Millennium Care", "videoId": null, "profile": {"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/LS-005_1.webp?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.4917&fp-y=0.3032&dm=1709294723&s=7cbf67f5019966317d9f24ff8ea27e0a", "alt": "LS 005 1"}, "large": null, "logo": {"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/mil-care.png?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706268794&s=6a1e8d829d1858a03f00c87b0064ef2f", "alt": "Mil care"}}, {"quote": "Our website smashes our competitors websites out the park. We've had lots of comments about how good it is, how easy it is to navigate through and how beautiful it is.", "name": "Suzie Steel", "role": "The Plough", "videoId": "272712313", "profile": {"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/testimonialImages/plough-thumb-new.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751422&s=76c5bfad63938a0a08a1e1015c5f27eb", "alt": "Plough thumb new"}, "large": {"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/the-plough-1.jpg?w=320&h=224&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751390&s=bdfb201435b7656a923c8a5009571c75", "alt": "The Plough 1"}, "logo": null}, {"quote": "The quality of work has been brilliant and communication has always been smooth. I honestly can't fault them!", "name": "Fiona King", "role": "Three Little Words", "videoId": null, "profile": {"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/testimonialImages/Fiona-King.jpeg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706200449&s=017a0b7757e9117b8f330b088f318a36", "alt": "Fiona King"}, "large": null, "logo": {"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/TLW-white.png?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706200485&s=4b50a81ffafc755fb094dbfeaf391649", "alt": "TLW white"}}, {"quote": "Attentive, professional and a pleasure to work with. I'd highly recommend MadeByShape.", "name": "Elspeth Biltoft", "role": "Rosebud Preserves", "videoId": "272712213", "profile": {"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/elspeth-thumb.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1709295407&s=7cadc098ca5e08949c959907ff3cb4a1", "alt": "Elspeth thumb"}, "large": {"src": "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Projects/Rosebud-Preserves/rosebud-testimonial-header-2.jpg?w=320&h=224&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751636&s=96c701a4afd33f6fb61686f296cc226c", "alt": "Rosebud testimonial header 2"}, "logo": null}];

function AiSection({ collage }: { collage: { src: string; alt: string }[] }) {
  return (
    <section className="ai-section r17-ai">
      <div className="container r17-ai-inner">
        <div className="r17-ai-collage" aria-hidden="true">
          {collage.map((im, i) => (
            <img key={im.alt} className={"r17-ai-img r17-ai-img-" + i} src={im.src} alt="" loading="lazy" />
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


export default function TestimonialsPage() {
  return (
    <>
      {/* Round 17: rebuilt from fresh live /testimonials HTML — rich
          cards (client photos, company logos, video play controls),
          pagination 1 / 2 / 3 / Next page, studio collage + AI. */}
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
.r17-track{display:flex;gap:24px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;padding-bottom:8px}
.r17-track::-webkit-scrollbar{display:none}
.r17-track>*{flex:0 0 min(400px,84%);scroll-snap-align:start}
.r17-car-head{display:flex;align-items:flex-end;justify-content:space-between;gap:24px;margin-bottom:32px}
.r17-car-btns{display:flex;gap:8px;flex-shrink:0}
.r17-car-btn{width:40px;height:40px;border-radius:50%;border:1px solid var(--border);background:var(--surface);color:var(--text);display:inline-flex;align-items:center;justify-content:center;cursor:pointer;font-size:18px;text-decoration:none}
.r17-car-btn:hover{background:var(--lime);color:#010202;border-color:var(--lime)}
.r17-blog-title{display:block;font-size:20px;line-height:1.25;letter-spacing:-.02em;font-weight:700;margin:0 0 10px}

.r17-t-grid{display:grid;gap:24px;align-items:start}
@media(min-width:768px){.r17-t-grid{grid-template-columns:1fr 1fr}}
@media(min-width:1280px){.r17-t-grid{grid-template-columns:1fr 1fr 1fr}}
.r17-t-card{border:1px solid var(--border);border-radius:24px;overflow:hidden;background:var(--surface);display:flex;flex-direction:column}
.r17-t-media{position:relative;aspect-ratio:16/9;background:#f5f5f5}
.r17-t-media img{width:100%;height:100%;object-fit:cover;display:block}
.r17-t-logo{display:flex;align-items:center;justify-content:center;padding:32px;min-height:180px;background:#010202}
.r17-t-logo img{max-width:220px;max-height:96px;object-fit:contain}
.r17-play{position:absolute;right:16px;bottom:16px;z-index:2;display:inline-flex;align-items:center;gap:8px;background:var(--lime);color:#010202;border:0;border-radius:999px;padding:10px 18px;font-size:15px;font-weight:700;cursor:pointer;text-decoration:none}
.r17-t-quote{padding:24px;font-size:20px;line-height:1.3;font-weight:700;letter-spacing:-.02em;flex:1;margin:0}
.r17-t-person{display:flex;gap:12px;align-items:center;padding:0 24px 24px}
.r17-t-person img{width:48px;height:48px;border-radius:50%;object-fit:cover;flex-shrink:0}
.r17-t-name{font-weight:700}
.r17-t-role{font-size:13px;color:var(--muted)}
.r17-pager{display:flex;justify-content:center;align-items:center;gap:4px;margin-top:48px}
.r17-pager a,.r17-pager span{width:32px;height:32px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;font-size:15px;text-decoration:none;color:var(--text)}
.r17-pager a:hover{background:var(--surface)}
.r17-pager .r17-page-current{background:#010202;color:#fff}
.r17-modal{position:fixed;inset:0;z-index:100;display:flex;align-items:center;justify-content:center}
.r17-modal[hidden]{display:none}
.r17-modal-backdrop{position:absolute;inset:0;background:rgba(1,2,2,.8)}
.r17-modal-panel{position:relative;width:min(960px,92vw);aspect-ratio:16/9;background:#000;border-radius:24px;overflow:hidden}
.r17-modal-panel iframe{width:100%;height:100%;border:0;display:block}
.r17-modal-controls{position:absolute;bottom:16px;left:16px;z-index:2;display:flex;gap:8px}
.r17-modal-controls a{display:inline-flex;align-items:center;background:rgba(1,2,2,.7);color:#fff;border-radius:999px;padding:8px 14px;font-size:13px;text-decoration:none}
.r17-modal-close{position:absolute;top:16px;right:16px;z-index:2;width:40px;height:40px;border-radius:50%;background:var(--lime);color:#010202;border:0;cursor:pointer;display:flex;align-items:center;justify-content:center;font-size:18px}

` }} />
      <section className="page-hero">
        <div className="container">
          <span className="section-label">
            <span className="dot" /> Testimonials
          </span>
          <h1>Client Testimonials &amp; Reviews</h1>
          <h2 className="section-title" style={{ marginTop: 24 }}>What our happy clients say about us</h2>
        </div>
      </section>

      <section>
        <div className="container" style={{ paddingBottom: 96 }}>
          <div className="r17-t-grid">
            {TESTIMONIALS.map((t, i) => (
              <article key={t.name} className="r17-t-card">
                {t.large ? (
                  <div className="r17-t-media">
                    <img src={t.large.src} alt={t.large.alt} loading="lazy" />
                    {t.videoId ? (
                      <a href="#" className="r17-play" data-open-modal={"r17-tmodal-" + i}>
                        <span aria-hidden="true">&#9654;</span> Play video
                      </a>
                    ) : null}
                  </div>
                ) : t.logo ? (
                  <div className="r17-t-logo">
                    <img src={t.logo.src} alt={t.logo.alt} loading="lazy" />
                  </div>
                ) : null}
                <p className="r17-t-quote">{t.quote}</p>
                <div className="r17-t-person">
                  {t.profile ? (
                    <img src={t.profile.src} alt={t.profile.alt} loading="lazy" />
                  ) : null}
                  <div>
                    <div className="r17-t-name">{t.name}</div>
                    <div className="r17-t-role">{t.role}</div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <nav className="r17-pager" aria-label="Pagination">
            <span className="r17-page-current" aria-current="page">1</span>
            <a href="/testimonials/p2/">2</a>
            <a href="/testimonials/p3/">3</a>
            <a href="/testimonials/p2/" aria-label="Next page">&rarr;<span style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)" }}>Next page</span></a>
          </nav>
        </div>
      </section>

      {TESTIMONIALS.map((t, i) =>
        t.videoId ? (
          <div key={t.name} className="r17-modal" id={"r17-tmodal-" + i} hidden>
            <div className="r17-modal-backdrop" data-close-modal={"r17-tmodal-" + i} />
            <div className="r17-modal-panel">
              <iframe
                data-src={"https://player.vimeo.com/video/" + t.videoId + "?autoplay=1&loop=1&autopause=0&mute=1&controls=0&api=1"}
                title={t.name + " testimonial video"}
                allow="autoplay; fullscreen"
                allowFullScreen
              />
              <button type="button" className="r17-modal-close" data-close-modal={"r17-tmodal-" + i} aria-label="Close modal">
                &times;
              </button>
              <div className="r17-modal-controls">
                <a href="#" data-vplay={"r17-tmodal-" + i} data-playing="1">Play/Pause video</a>
                <a href="#" data-vmute={"r17-tmodal-" + i} data-muted="1">Mute/Unmute video</a>
              </div>
            </div>
          </div>
        ) : null
      )}

      <AiSection collage={AI_COLLAGE} />

      <script dangerouslySetInnerHTML={{ __html: `

(function () {
  var all = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
  all('[data-open-modal]').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      var m = document.getElementById(btn.getAttribute('data-open-modal'));
      if (!m) return;
      var f = m.querySelector('iframe');
      if (f && f.getAttribute('data-src') && !f.getAttribute('src')) f.setAttribute('src', f.getAttribute('data-src'));
      m.hidden = false;
    });
  });
  all('[data-close-modal]').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      var m = document.getElementById(btn.getAttribute('data-close-modal'));
      if (!m) return;
      var f = m.querySelector('iframe');
      if (f) f.removeAttribute('src');
      m.hidden = true;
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
