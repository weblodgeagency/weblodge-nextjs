// Job pages /careers/<slug>/ (R24-C, item 6c) — rebuilt from fresh live
// HTML (madebyshape.co.uk/careers/<slug>/, 2026-12-09). Structure as on
// live: hero (big H2 + "Join us!" / "Tickle your fancy?" card with the
// "Apply for this role" pill), description sections (checkmark item rows
// + paragraphs), team panel, "Feel the atmosphere" gallery, team
// carousel, "Apply for this position" form, "Meet the Boss" (Andy),
// PhotoStrip + AI section. Shared sections come from CareersSections
// (same content as /careers, gallery + team carousel repeated x2 as on
// live); job copy + form fields come from data/careers-jobs.ts.
import { notFound } from "next/navigation";
import GooeyButton from "../../components/GooeyButton";
import { CAREER_JOBS, CAREER_JOB_SLUGS } from "../../data/careers-jobs";
import {
  CareersStyles,
  TeamPanel,
  AtmosphereGallery,
  TeamCarouselSection,
  MeetTheBoss,
  CareersFooter,
  CareersScript,
} from "../CareersSections";
import JobApplicationForm from "../JobApplicationForm";

const HERO_IMG =
  "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/Chillout-Area/Shape-April-2022-HR-175.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706011832&s=32448010801530a479460f7764bf655f";

const CHECK_PATH =
  "M447.9 142.5l-23.2 22L181 395.3l-22 20.8-22-20.8L23.2 287.6 0 265.6l44-46.5 23.2 22L159 328l221.7-210 23.2-22 44 46.5z";

export function generateStaticParams() {
  return CAREER_JOB_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const job = CAREER_JOBS[slug];
  return { title: job ? job.title : "Careers | MadeByShape" };
}

export default async function CareerJobPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const job = CAREER_JOBS[slug];
  if (!job) notFound();

  return (
    <>
      <CareersStyles />

      {/* Hero: big H2 + "Tell me more about this role" pill (dark, ->
          the description anchor) + the "Join us!" card (image, "Tickle
          your fancy?" H2, "Apply for this role" pill -> the form anchor
          423270) as on live. The card pill was wrongly "Apply for this
          role" -> the description anchor (R24-C fix). */}
      <section>
        <div className="container">
          <div style={{ display: "flex", gap: 32, flexWrap: "wrap", alignItems: "flex-start", paddingTop: 40 }}>
            <div style={{ flex: "1 1 480px" }}>
              <h2 className="section-title" style={{ margin: 0 }}>
                {job.hero}
              </h2>
              <div style={{ marginTop: 24 }}>
                <GooeyButton dark href={`#${job.anchor}`}>Tell me more about this role</GooeyButton>
              </div>
            </div>
            <div style={{ flex: "0 1 420px", width: "100%", maxWidth: 420 }}>
              <div style={{ position: "relative", overflow: "hidden", borderRadius: 16, paddingTop: "66.75%", background: "var(--panel)" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={HERO_IMG}
                  alt="Shape April 2022 HR 175"
                  loading="eager"
                  style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>
              <div style={{ padding: 24 }}>
                <div style={{ fontWeight: 300, fontSize: 14, marginBottom: 8 }}>Join us!</div>
                <h2 style={{ fontSize: 24, margin: 0 }}>{job.label}</h2>
                <div style={{ marginTop: 20 }}>
                  <GooeyButton href="#423270">Apply for this role</GooeyButton>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Description: intro heading + paragraphs, then the live sections
          (checkmark item rows interleaved with paragraphs). */}
      <section id={job.anchor}>
        <div className="container">
          <h2 className="section-title" style={{ maxWidth: 900 }}>{job.introHeading}</h2>
          {job.introParas.map((p, i) => (
            <p key={i} className="section-sub" style={{ maxWidth: 720 }}>
              {p}
            </p>
          ))}
          {job.sections.map((s, i) => (
            <div key={i} style={{ marginTop: 48 }}>
              <h2 style={{ fontSize: 32, marginBottom: 24 }}>{s.heading}</h2>
              {s.blocks.map((b, j) =>
                b.type === "item" ? (
                  <div key={j} style={{ width: "100%", marginBottom: 24 }}>
                    <div style={{ display: "flex", gap: 20 }}>
                      <div
                        aria-hidden="true"
                        style={{
                          width: 20,
                          height: 20,
                          flexShrink: 0,
                          marginTop: 1,
                          borderRadius: 999,
                          background: "var(--lime)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <svg width="12" height="12" viewBox="0 0 448 512" fill="currentColor" aria-hidden="true">
                          <path d={CHECK_PATH} />
                        </svg>
                      </div>
                      <div style={{ fontWeight: 300, lineHeight: 1.4 }}>{b.text}</div>
                    </div>
                  </div>
                ) : (
                  <p key={j} style={{ maxWidth: 720 }}>{b.text}</p>
                )
              )}
            </div>
          ))}
        </div>
      </section>

      <TeamPanel />

      <AtmosphereGallery />

      <TeamCarouselSection />

      {/* Application form (live anchor id 423270). */}
      <section id="423270">
        <div className="container">
          <div style={{ fontWeight: 300, fontSize: 14, marginBottom: 8 }}>Think you fit the bill?</div>
          <h2 className="section-title" style={{ maxWidth: 560 }}>Apply for this position</h2>
          <div style={{ maxWidth: 960, marginTop: 32 }}>
            <JobApplicationForm fields={job.fields} />
          </div>
        </div>
      </section>

      <MeetTheBoss />

      <CareersFooter />

      <CareersScript />
    </>
  );
}
