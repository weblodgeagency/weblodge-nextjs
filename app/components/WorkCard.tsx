import type { WorkProject } from "../data/site";

export default function WorkCard({ project }: { project: WorkProject }) {
  return (
    <a href={`/work/${project.slug}/`} className="work-card">
      <div className="work-media">
        {project.media?.type === "video" ? (
          <video
            className="work-video"
            src={project.media.src}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
          />
        ) : project.media?.type === "image" ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img className="work-img" src={project.media.src} alt={project.client} loading="lazy" />
        ) : (
          <div className="work-mock">
            <div className="case-mock">
              <div className="mock-bar">
                <i />
                <i />
                <i />
              </div>
              <div className="mock-line" style={{ width: "70%" }} />
              <div className="mock-line short" />
              <div className="mock-line" style={{ width: "85%" }} />
              <div className="mock-line short" />
              <div className="mock-line accent" />
            </div>
          </div>
        )}
      </div>
      <div className="work-meta">
        {project.services.map((s, i) => (
          <span key={s}>
            {i > 0 && <span className="dot" />}
            {s}
          </span>
        ))}
        <span className="dot" />
        <span>{project.year}</span>
        <span className="dot" />
        <span>{project.client}</span>
      </div>
      <h3>{project.tagline}</h3>
    </a>
  );
}
