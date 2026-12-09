import Header from "./components/Header/Header.jsx";
import Hero from "./components/Hero/Hero.jsx";
import CaseStudy from "./components/CaseStudy/CaseStudy.jsx";
import MoreProjects from "./components/MoreProjects/MoreProjects.jsx";
import Experience from "./components/Experience/Experience.jsx";
import About from "./components/About/About.jsx";
import Skills from "./components/Skills/Skills.jsx";
import Analysis from "./components/Analysis/Analysis.jsx";
import Contact from "./components/Contact/Contact.jsx";
import Footer from "./components/Footer/Footer.jsx";
import { caseStudies } from "./data/content.js";

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <section className="section" id="work" aria-labelledby="work-title">
          <div className="container">
            <h2 className="section__title" id="work-title">Selected work</h2>
            <p className="section__intro">
              Three projects told start to finish: the problem, what I built, the decisions behind it and
              what I'd change next time.
            </p>
          </div>
          {caseStudies.map((study, i) => (
            <CaseStudy key={study.id} study={study} index={i + 1} />
          ))}
        </section>
        <MoreProjects />
        <Experience />
        <Analysis />
        <Skills />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
