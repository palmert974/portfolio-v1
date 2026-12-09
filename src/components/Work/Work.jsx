import { caseStudies } from "../../data/content.js";
import "./Work.scss";

export default function Work() {
  return (
    <section className="section work" id="work" aria-labelledby="work-title">
      <div className="container">
        <h2 className="section__title section__title--accent" id="work-title">Selected work</h2>
        <p className="section__intro">Three projects, each with the problem, what I built and what I'd change next time.</p>

        <div className="work__list">
          {caseStudies.map((study, i) => {
            const live = study.links.find((l) => /live|demo/i.test(l.label));
            return (
              <article className={`project project--${study.color} ${i % 2 ? "project--flip" : ""}`} key={study.id}>
                <a className="project__media" href={`#/work/${study.id}`} aria-label={`Read the ${study.title} case study`}>
                  <img src={study.card} alt="" loading={i === 0 ? "eager" : "lazy"} width="1600" height="1000" />
                </a>
                <div className="project__body">
                  <p className="project__kicker">{study.kicker}</p>
                  <h3 className="project__title">
                    <a href={`#/work/${study.id}`}>{study.title}</a>
                  </h3>
                  <p className="project__summary">{study.teaser}</p>
                  {study.result && <p className="project__result">{study.result}</p>}
                  <ul className="project__tags" aria-label="Tools used">
                    {study.tags.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                  <div className="project__links">
                    <a className="button button--primary" href={`#/work/${study.id}`}>
                      Read case study
                    </a>
                    {study.demo && (
                      <a className="button" href={`#/work/${study.id}`}>
                        Try the live demo
                      </a>
                    )}
                    {live && (
                      <a className="button" href={live.href} target="_blank" rel="noreferrer">
                        {live.label} <span aria-hidden="true">↗</span>
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
