import { useRef } from "react";
import { useScrollReveal } from "../hooks/useScrollReveal";

function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  useScrollReveal(sectionRef);

  return (
    <section
      className="about"
      id="about"
      ref={sectionRef}
      aria-labelledby="about-title"
    >
      <div className="about__inner">
        <header className="about__header" data-reveal>
          <div className="about__eyebrow">
            <p className="eyebrow">
              <span className="about__marker" aria-hidden="true" />
              A little about me
            </p>
            <span className="about__index">ABOUT</span>
          </div>
          <h2 className="about__title" id="about-title">
            Curious by nature.
            <br />
            Building with <em>purpose.</em>
          </h2>
        </header>

        <div className="about__layout">
          <figure className="about__visual" data-image-reveal>
            <img
              src={`${import.meta.env.BASE_URL}assets/frames/ezgif-frame-097.jpg`}
              alt=""
              aria-hidden="true"
              loading="lazy"
              decoding="async"
            />
            <figcaption className="about__visual-caption">
              <span>VISUAL STUDY</span>
              <span>FRAME 097 / 097</span>
            </figcaption>
          </figure>

          <div className="about__content" data-reveal>
            <p className="about__lead">
              I’m Sheen Poyaoan, a BSIT student learning to build thoughtful
              digital experiences from the interface to the systems behind it.
            </p>
            <p className="about__copy">
              I enjoy learning new technologies, solving problems and
              transforming ideas into useful, working software. Each project is
              a chance to understand how the pieces connect and make the result
              a little better.
            </p>

            <div className="about__interests">
              <p className="eyebrow about__section-label">
                Development interests
              </p>
              <ul>
                <li>
                  <span>01</span>
                  Frontend development
                </li>
                <li>
                  <span>02</span>
                  Backend development
                </li>
                <li>
                  <span>03</span>
                  Database management
                </li>
                <li>
                  <span>04</span>
                  Software engineering
                </li>
              </ul>
            </div>

            <div className="about__notes">
              <article className="about__note">
                <h3 className="eyebrow">How I learn</h3>
                <p>
                  By staying curious, putting new ideas into practice and
                  working through problems one step at a time.
                </p>
              </article>
              <article className="about__note">
                <h3 className="eyebrow">Where I’m headed</h3>
                <p>
                  Growing toward full-stack development, with a focus on strong
                  fundamentals and useful digital solutions.
                </p>
              </article>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
