import { aaa, earlierRoles } from "../../data/content.js";
import "./Experience.scss";

const jobs = [
  {
    role: aaa.title,
    company: aaa.company,
    when: aaa.when,
    mark: "AAA",
    color: "green",
    text: aaa.note,
    stats: aaa.stats,
    bullets: aaa.bullets,
    tags: aaa.tags,
    current: true,
  },
  ...earlierRoles,
];

export default function Experience() {
  return (
    <section className="section experience" id="experience" aria-labelledby="experience-title">
      <div className="container">
        <h2 className="section__title" id="experience-title">Experience</h2>
        <p className="section__intro">From support and quality roles into software, most recent first.</p>

        <ol className="timeline">
          {jobs.map((job) => (
            <li className={`timeline__item ${job.current ? "timeline__item--current" : ""}`} key={job.company}>
              <p className="timeline__when">
                {job.when}
                {job.current && <span className="timeline__now">Now</span>}
              </p>
              <span className={`timeline__mark timeline__mark--${job.color}`} aria-hidden="true">
                {job.mark}
              </span>
              <div className="timeline__body">
                <h3 className="timeline__role">
                  {job.role} <span className="timeline__at">· {job.company}</span>
                </h3>
                <p className="timeline__text">{job.text}</p>
                {job.stats && (
                  <ul className="timeline__stats" aria-label="Results at AAA">
                    {job.stats.map((s) => (
                      <li className={`timeline__stat timeline__stat--${s.color}`} key={s.label}>
                        <span className="timeline__figure">{s.figure}</span>
                        <span className="timeline__label">{s.label}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {job.bullets && (
                  <ul className="timeline__bullets">
                    {job.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                )}
                <ul className="timeline__tags" aria-label={`Skills used at ${job.company}`}>
                  {job.tags.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
