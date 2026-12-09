import { caseStudies } from "../../data/content.js";
import "./Work.scss";

export default function Work() {
  return (
    <section className="section work" id="work" aria-labelledby="work-title">
      <div className="container">
        <div className="work__head">
          <h2 className="section__title section__title--accent" id="work-title">Selected work</h2>
          <p className="section__intro">Three projects I'm proud of. Open one for the full story.</p>
        </div>

        <ul className="work__grid">
          {caseStudies.map((study) => {
            const live = study.links.find((l) => /live|demo/i.test(l.label));
            return (
              <li className={`card card--${study.color}`} key={study.id}>
                <a className="card__media" href={`#/work/${study.id}`} tabIndex={-1} aria-hidden="true">
                  <img src={study.card} alt="" loading="lazy" width="1600" height="1000" />
                  <span className="card__badge">{study.badge}</span>
                </a>
                <div className="card__body">
                  <p className="card__kicker">{study.kicker}</p>
                  <h3 className="card__title">
                    <a href={`#/work/${study.id}`}>{study.title}</a>
                  </h3>
                  <p className="card__teaser">{study.teaser}</p>
                  <ul className="card__tags" aria-label="Tools used">
                    {study.tags.slice(0, 4).map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                  <div className="card__links">
                    <a className="card__link card__link--primary" href={`#/work/${study.id}`}>
                      {study.demo ? "Try the demo" : "Read the story"} <span aria-hidden="true">→</span>
                    </a>
                    {live && (
                      <a className="card__link" href={live.href} target="_blank" rel="noreferrer">
                        Live site <span aria-hidden="true">↗</span>
                      </a>
                    )}
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
