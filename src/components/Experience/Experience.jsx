import { aaa, earlierRoles } from "../../data/content.js";
import "./Experience.scss";

export default function Experience() {
  return (
    <section className="section experience" id="experience" aria-labelledby="experience-title">
      <div className="container">
        <h2 className="section__title" id="experience-title">Experience</h2>

        <div className="experience__current">
          <div className="experience__heading">
            <h3 className="experience__role">{aaa.title}</h3>
            <p className="experience__company">{aaa.company}</p>
            <p className="experience__when">{aaa.when}</p>
          </div>
          <div>
            <p className="experience__intro">{aaa.intro}</p>
            <p className="experience__note">{aaa.note}</p>
            <ul className="experience__tags" aria-label="Tools used at AAA">
              {aaa.tags.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            <dl className="experience__highlights">
              {aaa.highlights.map(([title, text]) => (
                <div className="experience__highlight" key={title}>
                  <dt>{title}</dt>
                  <dd>{text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <h3 className="experience__earlier-title">Before tech</h3>
        <ol className="experience__earlier">
          {earlierRoles.map(([role, company, when, text]) => (
            <li className="experience__earlier-item" key={company}>
              <p className="experience__earlier-when">{when}</p>
              <div>
                <p className="experience__earlier-role">
                  {role}, <span>{company}</span>
                </p>
                <p className="experience__earlier-text">{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
