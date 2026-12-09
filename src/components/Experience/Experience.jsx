import { aaa, earlierRoles } from "../../data/content.js";
import "./Experience.scss";

export default function Experience() {
  return (
    <section className="section experience" id="experience" aria-labelledby="experience-title">
      <div className="container">
        <h2 className="section__title" id="experience-title">Experience</h2>
        <p className="section__intro">From support and quality roles into software, most recent first.</p>

        <ol className="timeline">
          <li className="timeline__item timeline__item--current">
            <span className="timeline__mark timeline__mark--green" aria-hidden="true">AAA</span>
            <div className="timeline__card">
              <div className="timeline__top">
                <div>
                  <h3 className="timeline__role">{aaa.title}</h3>
                  <p className="timeline__company">{aaa.company}</p>
                </div>
                <p className="timeline__when">
                  {aaa.when}
                  <span className="timeline__now">Now</span>
                </p>
              </div>
              <p className="timeline__text">{aaa.intro}</p>
              <p className="timeline__note">{aaa.note}</p>
              <ul className="timeline__highlights">
                {aaa.highlights.map(([title, text]) => (
                  <li key={title}>
                    <strong>{title}</strong>
                    <span>{text}</span>
                  </li>
                ))}
              </ul>
              <ul className="timeline__tags" aria-label="Tools used at AAA">
                {aaa.tags.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          </li>

          {earlierRoles.map((job) => (
            <li className="timeline__item" key={job.company}>
              <span className={`timeline__mark timeline__mark--${job.color}`} aria-hidden="true">{job.mark}</span>
              <div className="timeline__card">
                <div className="timeline__top">
                  <div>
                    <h3 className="timeline__role">{job.role}</h3>
                    <p className="timeline__company">{job.company}</p>
                  </div>
                  <p className="timeline__when">{job.when}</p>
                </div>
                <p className="timeline__text">{job.text}</p>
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
