import Header from "./components/Header/Header.jsx";
import Hero from "./components/Hero/Hero.jsx";
import Work from "./components/Work/Work.jsx";
import CaseStudyPage from "./components/CaseStudy/CaseStudyPage.jsx";
import MoreProjects from "./components/MoreProjects/MoreProjects.jsx";
import Experience from "./components/Experience/Experience.jsx";
import Analysis from "./components/Analysis/Analysis.jsx";
import Skills from "./components/Skills/Skills.jsx";
import About from "./components/About/About.jsx";
import Contact from "./components/Contact/Contact.jsx";
import Footer from "./components/Footer/Footer.jsx";
import useRoute from "./hooks/useRoute.js";
import useReveal from "./hooks/useReveal.js";

export default function App() {
  const route = useRoute();
  useReveal(route.page + (route.id || ""));

  return (
    <>
      <a
        className="skip-link"
        href="#main"
        onClick={(e) => {
          // Move focus without changing the hash, so the skip link never leaves a case study page.
          e.preventDefault();
          document.getElementById("main")?.focus();
        }}
      >
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1}>
        {route.page === "case" ? (
          <CaseStudyPage id={route.id} />
        ) : (
          <>
            <Hero />
            <Work />
            <MoreProjects />
            <Experience />
            <Analysis />
            <Skills />
            <About />
            <Contact />
          </>
        )}
      </main>
      <Footer />
    </>
  );
}
