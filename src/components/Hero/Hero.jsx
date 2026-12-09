import { contact, resume, places } from "../../data/content.js";
import { GitHubIcon, LinkedInIcon, MailIcon } from "../Icons/Icons.jsx";
import "./Hero.scss";

const SQL_LINES = [
  "SELECT TicketNum, Status, *",
  "FROM Bookings",
  "WHERE Status = 'Quoted';",
  "-- 0 rows: fixed",
  "EXEC sp_help Bookings;",
  "BEGIN TRAN; ... ROLLBACK;",
  "-- want 0, got 0",
];
const CODE_LINES = [
  "<AccessAudit",
  "  profiles={rows}",
  "  onView={open} />",
  "const [sort, setSort] =",
  "  useState('name');",
  "export default App;",
  "git commit -m 'ship'",
];

export default function Hero() {
  return (
    <>
      <section className="hero" id="top" aria-labelledby="hero-title">
        <div className="hero__glow hero__glow--gold" aria-hidden="true" />
        <div className="hero__glow hero__glow--pink" aria-hidden="true" />
        <pre className="hero__code hero__code--left" aria-hidden="true">{SQL_LINES.join("\n")}</pre>
        <pre className="hero__code hero__code--right" aria-hidden="true">{CODE_LINES.join("\n")}</pre>

        <div className="hero__inner container">
          <h1 className="hero__hello hero__step hero__step--1" id="hero-title">
            Hi, I'm Tamara Palmer
          </h1>

          <div className="hero__split">
            <div className="hero__side hero__side--left">
              <p className="hero__big">analyst.</p>
              <p className="hero__side-text">I find what's broken: QA, SQL, data and root cause.</p>
            </div>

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

            <div className="hero__side hero__side--right">
              <p className="hero__big">&lt;developer&gt;</p>
              <p className="hero__side-text">I build what's next: React, Angular, C# and .NET.</p>
            </div>
          </div>

          <p className="hero__hook hero__step hero__step--3">From finding the bugs to fixing them.</p>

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
