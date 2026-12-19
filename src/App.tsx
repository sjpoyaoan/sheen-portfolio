
import AboutSection from "./components/AboutSection";
import PortfolioHero from "./components/PortfolioHero";
import ProjectsSection from "./components/ProjectsSection";
import SkillsSection from "./components/SkillsSection";
import SiteHeader from "./components/SiteHeader";
import ScrollAnimation from "./components/ScrollAnimation";
import ContactSection from "./components/ContactSection";

function App() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <SiteHeader />
      <main className="portfolio" id="main-content" tabIndex={-1}>
        <ScrollAnimation>
          <PortfolioHero />
        </ScrollAnimation>
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ContactSection />
      </main>
    </>
  );
}

export default App;
