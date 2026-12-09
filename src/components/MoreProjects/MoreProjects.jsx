import { moreProjects } from "../../data/content.js";
import "./MoreProjects.scss";

export default function MoreProjects() {
  return (
    <section className="section more" aria-labelledby="more-title">
      <div className="container">
        <h2 className="section__title" id="more-title">More projects</h2>
        <p className="section__intro">Smaller builds from a hackathon, back-end practice and data work, each with code you can read.</p>
        <ul className="more__list">
          {moreProjects.map((p) => (
            <li className="more__item" key={p.title}>
              <img className="more__thumb" src={p.img} alt="" loading="lazy" width="320" height="200" />
              <div className="more__text">
                <h3 className="more__title">
                  {p.title} <span className={`more__tag more__tag--${p.color}`}>{p.tag}</span>
                </h3>
                <p className="more__desc">{p.text}</p>
                <p className="more__stack">{p.stack}</p>
              </div>
              <div className="more__links">
                {p.links.map((l) => (
                  <a key={l.href} href={l.href} target="_blank" rel="noreferrer">
                    {l.label}
                    <span className="visually-hidden"> for {p.title} (opens in a new tab)</span>
                  </a>
                ))}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
