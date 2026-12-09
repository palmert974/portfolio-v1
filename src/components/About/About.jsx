import Highlights from "../Highlights/Highlights.jsx";
import { journey, recognition } from "../../data/content.js";
import "./About.scss";

export default function About() {
  return (
    <section className="section about" id="about" aria-labelledby="about-title">
      <div className="container">
        <h2 className="section__title" id="about-title">The long way into tech</h2>
        <p className="section__intro">
          I'm a first-generation college graduate who came to code after years of helping customers and checking
          other people's work. Every stop on this route taught me something I still use when I build.
        </p>

        <div className="about__layout">
          <ol className="route" aria-label="My path into tech">
            {journey.map((stop, i) => (
              <li className={`route__stop ${i === journey.length - 1 ? "route__stop--now" : ""}`} key={stop.place}>
                <span className="route__year">{stop.year}</span>
                <span className="route__dot" aria-hidden="true" />
                <div className="route__text">
                  <p className="route__place">{stop.place}</p>
                  <p className="route__note">{stop.text}</p>
                </div>
              </li>
            ))}
          </ol>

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
      </div>
    </section>
  );
}
