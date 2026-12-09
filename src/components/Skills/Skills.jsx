import { skills } from "../../data/content.js";
import "./Skills.scss";

export default function Skills() {
  return (
    <section className="section skills" id="skills" aria-labelledby="skills-title">
      <div className="container">
        <h2 className="section__title" id="skills-title">What I work with</h2>
        <dl className="skills__list">
          {skills.map(([area, tools]) => (
            <div className="skills__row" key={area}>
              <dt>{area}</dt>
              <dd>{tools}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
