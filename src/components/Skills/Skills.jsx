import { languages, stack } from "../../data/content.js";
import "./Skills.scss";

export default function Skills() {
  return (
    <section className="section skills" id="skills" aria-labelledby="skills-title">
      <div className="container">
        <h2 className="section__title" id="skills-title">Languages and tools</h2>
        <p className="section__intro">
          Everything here is something I used on real work in the last year, at AAA, for a client or in my own
          projects.
        </p>

        <h3 className="skills__subtitle">Languages I wrote this year</h3>
        <ul className="skills__languages">
          {languages.map((lang) => (
            <li className={`skills__lang skills__lang--${lang.color}`} key={lang.name}>
              <span className="skills__lang-name">{lang.name}</span>
              <span className="skills__lang-use">{lang.use}</span>
            </li>
          ))}
        </ul>

        <h3 className="skills__subtitle">Tech stack</h3>
        <dl className="skills__list">
          {stack.map(([area, tools]) => (
            <div className="skills__row" key={area}>
              <dt>{area}</dt>
              <dd>
                <ul className="skills__tags">
                  {tools.map((tool) => (
                    <li key={tool}>{tool}</li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
