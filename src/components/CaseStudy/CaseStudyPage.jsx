import CaseStudy from "./CaseStudy.jsx";
import { caseStudies } from "../../data/content.js";

export default function CaseStudyPage({ id }) {
  const index = caseStudies.findIndex((s) => s.id === id);
  if (index === -1) {
    return (
      <div className="container case-page__missing">
        <h1 className="case-page__missing-title">Hmm, that project isn't here.</h1>
        <p>
          It may have moved. <a href="#work">See all my work</a>
        </p>
      </div>
    );
  }
  const study = caseStudies[index];
  const next = caseStudies[(index + 1) % caseStudies.length];

  return (
    <div className="case-page">
      <div className="container">
        <a className="case-page__back" href="#work">
          <span aria-hidden="true">←</span> All work
        </a>
      </div>
      <CaseStudy study={study} />
      <div className="container">
        <a className={`case-page__next case-page__next--${next.color}`} href={`#/work/${next.id}`}>
          <span className="case-page__next-label">Next project</span>
          <span className="case-page__next-title">
            {next.title} <span aria-hidden="true">→</span>
          </span>
        </a>
      </div>
    </div>
  );
}
