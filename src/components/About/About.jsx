import Highlights from "../Highlights/Highlights.jsx";
import { journey, recognition, partAnalyst, partDeveloper, randomFacts, funSkills } from "../../data/content.js";
import "./About.scss";

export default function About() {
  return (
    <section className="section about" id="about" aria-labelledby="about-title">
      <div className="container">
        <h2 className="section__title" id="about-title">The long way into tech</h2>
        <p className="section__intro">
          I'm a first-generation college graduate who came to code after years of helping customers and checking
          other people's work.
        </p>

        <div className="about__layout">
          <div className="about__route">
          <ul className="route__legend" aria-label="Route colors">
            <li className="route__key route__key--blue">Support</li>
            <li className="route__key route__key--pink">Quality</li>
            <li className="route__key route__key--teal">Learning</li>
            <li className="route__key route__key--green">Building</li>
          </ul>
          <ol className="route" aria-label="My path into tech">
            {journey.map((stop, i) => (
              <li
                className={`route__stop route__stop--${stop.color} ${i === journey.length - 1 ? "route__stop--now" : ""}`}
                key={stop.place}
              >
                <span className="route__year">{stop.year}</span>
                <span className="route__dot" aria-hidden="true" />
                <div className="route__text">
                  <p className="route__place">{stop.place}</p>
                  <p className="route__note">{stop.text}</p>
                </div>
              </li>
            ))}
          </ol>
          </div>

          <div className="about__side">
            <Highlights />
            <h3 className="about__subtitle">Recognition</h3>
            <ul className="about__recognition">
              {recognition.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="fun">
          <div className="fun__parts">
            <div className="fun__part">
              <h3 className="fun__title">Part analyst</h3>
              <ul>
                {partAnalyst.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="fun__pie" aria-hidden="true">
              <span className="fun__pie-label fun__pie-label--a">Analyst</span>
              <span className="fun__pie-label fun__pie-label--d">Developer</span>
            </div>
            <div className="fun__part fun__part--dev">
              <h3 className="fun__title">Part developer</h3>
              <ul>
                {partDeveloper.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="fun__row">
            <div className="fun__card">
              <h3 className="fun__title">Random facts</h3>
              <ul className="fun__facts">
                {randomFacts.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </div>
            <div className="fun__card">
              <h3 className="fun__title">My skills (honestly)</h3>
              <ul className="fun__chart">
                {funSkills.map((s) => (
                  <li key={s.label} className={`fun__bar fun__bar--${s.color}`} style={{ "--level": `${s.level}%` }}>
                    <span className="fun__bar-fill">
                      <strong>{s.level}%</strong>
                    </span>
                    <span className="fun__bar-label">{s.label}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
