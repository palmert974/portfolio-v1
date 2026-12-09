import { contact, resume, places } from "../../data/content.js";
import { GitHubIcon, LinkedInIcon, MailIcon } from "../Icons/Icons.jsx";
import "./Hero.scss";

export default function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero__inner container">
        <div className="hero__text">
          <p className="hero__hello">Hi, I'm Tamara.</p>
          <h1 className="hero__title" id="hero-title">
            I build <mark className="hero__mark">web apps</mark> and the <mark className="hero__mark hero__mark--pink">data tools</mark> behind them.
          </h1>
          <p className="hero__lead">
            I'm a developer on AAA's Travel IT team (my official title is DevOps Support Analyst). I write SQL
            Server, SSIS, C# and Angular for the club's travel booking platform. Before I wrote code, I spent about
            ten years in support and quality roles at Amazon, Verizon and two mortgage lenders, checking other
            people's work. It made me the person on the team who tests the edge cases.
          </p>
          <p className="hero__lead">
            I'm looking for my next role as a front-end or full-stack developer.
          </p>
          <p className="hero__stack-label">Core stack</p>
          <ul className="hero__stack">
            {["React", "Angular", "TypeScript", "C# / .NET", "SQL Server", "SSIS", "Python"].map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          <div className="hero__actions">
            <a className="button button--primary" href="#work">See my work</a>
            <a className="button" href={resume} target="_blank" rel="noreferrer">Download resume</a>
          </div>
          <ul className="hero__social" aria-label="Find me online">
            <li>
              <a href={contact.github} target="_blank" rel="noreferrer" aria-label="GitHub">
                <GitHubIcon />
              </a>
            </li>
            <li>
              <a href={contact.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <LinkedInIcon />
              </a>
            </li>
            <li>
              <a href={`mailto:${contact.email}`} aria-label={`Email ${contact.email}`}>
                <MailIcon />
              </a>
            </li>
            <li className="hero__social-email">
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
            </li>
          </ul>
        </div>
        <figure className="hero__photo">
          <span className="hero__shape hero__shape--gold" aria-hidden="true" />
          <span className="hero__shape hero__shape--green" aria-hidden="true" />
          <img
            src="/assets/headshot-2026.jpg"
            alt="Tamara Palmer smiling in a black top"
            width="893"
            height="1250"
            fetchpriority="high"
          />
          <figcaption className="hero__caption">Dallas, Texas. Open to remote.</figcaption>
        </figure>
      </div>
      <div className="hero__places container">
        <p className="hero__places-label">Where I've worked and studied</p>
        <ul className="hero__places-list">
          {places.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
