import { useEffect, useState } from "react";
import { contact, resume, places } from "../../data/content.js";
import { GitHubIcon, LinkedInIcon, MailIcon } from "../Icons/Icons.jsx";
import "./Hero.scss";

const ROLES = ["web apps", "dashboards", "data pipelines", "APIs"];

// Cycles the highlighted word in the tagline. Stays on the first word for reduced motion.
function useRotatingWord(words, delay = 2600) {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const timer = setInterval(() => setIndex((i) => (i + 1) % words.length), delay);
    return () => clearInterval(timer);
  }, [words, delay]);
  return words[index];
}

export default function Hero() {
  const word = useRotatingWord(ROLES);

  return (
    <>
      <section className="hero" id="top" aria-labelledby="hero-title">
        <div className="hero__glow hero__glow--gold" aria-hidden="true" />
        <div className="hero__glow hero__glow--pink" aria-hidden="true" />

        <div className="hero__inner container">
          <figure className="hero__portrait">
            <span className="hero__ring" aria-hidden="true" />
            <img
              src="/assets/headshot-2026.jpg"
              alt="Tamara Palmer smiling in a black top"
              width="893"
              height="1250"
              fetchpriority="high"
            />
          </figure>

          <div className="hero__text">
            <p className="hero__hello hero__step hero__step--1">Hi, I'm</p>
            <h1 className="hero__title" id="hero-title">
              <span className="hero__word hero__word--1">Tamara</span>{" "}
              <span className="hero__word hero__word--2">Palmer</span>
            </h1>
            <p className="hero__role hero__step hero__step--2">Front-end and full-stack developer</p>
            <p className="hero__tagline hero__step hero__step--3">
              I build{" "}
              <span className="hero__rotator" aria-live="polite">
                <span className="hero__rotator-word" key={word}>
                  {word}
                </span>
              </span>{" "}
              and the data behind them.
            </p>

            <div className="hero__actions hero__step hero__step--4">
              <a className="hero__button hero__button--primary" href="#work">See my work</a>
              <a className="hero__button" href={resume} target="_blank" rel="noreferrer">Download resume</a>
            </div>

            <ul className="hero__social hero__step hero__step--5" aria-label="Find me online">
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
            </ul>
          </div>
        </div>

        <a className="hero__scroll" href="#intro" aria-label="Scroll to learn more">
          <span aria-hidden="true">↓</span>
        </a>
        <svg className="hero__curve" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 80V40C240 0 480 0 720 30s480 50 720 10v40z" />
        </svg>
      </section>

      <section className="intro" id="intro" aria-label="About me in brief">
        <div className="intro__inner container">
          <p className="intro__statement">
            Ten years of checking other people's work made me the developer who <em>tests the edge cases</em>.
          </p>
          <div className="intro__copy">
            <p>
              Today I'm on AAA's Travel IT team (official title: DevOps Support Analyst), writing SQL Server, SSIS,
              C# and Angular for the club's travel booking platform.
            </p>
            <p>
              Before that I worked in support and quality at Amazon, Verizon and two mortgage lenders, then learned
              to code at BrainStation and Northeastern.
            </p>
          </div>
          <div className="intro__places">
            <p className="intro__places-label">Where I've worked and studied</p>
            <ul className="intro__places-list">
              {places.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
