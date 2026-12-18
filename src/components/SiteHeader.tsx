import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";

function SiteHeader() {
  return (
    <header className="site-header">
      <a
        className="site-header__brand"
        href="#home"
        aria-label="Sheen Poyaoan, home"
      >
        SHEEN<span aria-hidden="true">.</span>
      </a>

      <nav className="site-header__nav" aria-label="Main navigation">
        <a className="site-header__link" href="#home">
          Home
        </a>
        <a className="site-header__link" href="#work">
          Work
        </a>
        <a className="site-header__link" href="#about">
          About
        </a>
        <a className="site-header__link" href="#skills">
          Skills
        </a>
        <a className="site-header__link" href="#projects">
          Projects
        </a>
      </nav>

      <motion.a
        className="button button--accent site-header__cta"
        href="mailto:sheenpoyaoan@gmail.com"
        aria-label="Contact Sheen Poyaoan"
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.97 }}
      >
        <span className="site-header__cta-label">Contact</span>
        <ArrowUpRight aria-hidden="true" size={16} strokeWidth={1.8} />
      </motion.a>
    </header>
  );
}

export default SiteHeader;
