import { ArrowDown, ArrowDownRight, ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";

function PortfolioHero() {
  return (
    <div className="hero">
      <div className="hero__topline">
        <p className="eyebrow">
          <span className="hero__marker" aria-hidden="true" />
          Sheen Poyaoan
        </p>
        <p className="hero__discipline">BSIT STUDENT / ASPIRING FULL-STACK DEVELOPER</p>
      </div>

      <div className="hero__body">
        <div className="hero__headline-block">
          <p className="eyebrow hero__eyebrow">Design-minded. Developer by practice.</p>
          <h1
            className="hero__title"
            id="hero-title"
            aria-label="everything you see is just pure larp i don't know any of these shi"
          >
            <span className="hero__title-line" aria-hidden="true">
              everything you see
            </span>
            <span className="hero__title-line" aria-hidden="true">
              is just <em>pure larp</em>
            </span>
            <span className="hero__title-line" aria-hidden="true">
              i don't know any
            </span>
            <span className="hero__title-line" aria-hidden="true">
              of these shi
            </span>
          </h1>
        </div>

        <aside className="hero__profile" aria-label="About Sheen">
          <span className="hero__profile-index">PROFILE</span>
          <p className="hero__summary">
            An aspiring full-stack developer exploring the intersection of
            design, technology and problem-solving.
          </p>
          <p className="hero__introduction">
            I’m a BSIT student passionate about building modern digital
            experiences, learning full-stack development and creating useful
            software solutions.
          </p>
          <div className="hero__actions">
            <motion.a
              className="button button--accent"
              href="#work"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
            >
              <span>Explore my work</span>
              <ArrowUpRight aria-hidden="true" size={17} strokeWidth={1.8} />
            </motion.a>
            <motion.a
              className="hero__contact"
              href="mailto:sheenpoyaoan@gmail.com"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.98 }}
            >
              Contact
              <ArrowDownRight aria-hidden="true" size={16} strokeWidth={1.8} />
            </motion.a>
          </div>
        </aside>
      </div>

      <div className="hero__bottomline">
        <p className="eyebrow hero__stack">
          Interface <span>/</span> Engineering <span>/</span> Useful software
        </p>
        <a className="hero__scroll" href="#work">
          <span>Scroll to discover</span>
          <ArrowDown aria-hidden="true" size={14} strokeWidth={1.7} />
        </a>
      </div>
    </div>
  );
}

export default PortfolioHero;
