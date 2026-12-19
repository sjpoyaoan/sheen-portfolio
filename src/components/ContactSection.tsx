import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import { useRef } from "react";
import { useScrollReveal } from "../hooks/useScrollReveal";

function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  useScrollReveal(sectionRef);

  return (
    <section
      className="contact"
      id="contact"
      ref={sectionRef}
      aria-labelledby="contact-title"
    >
      <div className="contact__inner" data-reveal>
        <p className="eyebrow contact__eyebrow">
          <span className="contact__marker" aria-hidden="true" />
          Let&apos;s connect
        </p>
        <h2 className="contact__title" id="contact-title">
          Have an idea?
          <br />
          <em>Let&apos;s talk.</em>
        </h2>
        <motion.a
          className="button button--accent contact__action"
          href="mailto:sheenpoyaoan@gmail.com"
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.97 }}
        >
          <span>sheenpoyaoan@gmail.com</span>
          <ArrowUpRight aria-hidden="true" size={17} strokeWidth={1.8} />
        </motion.a>
      </div>

      <footer className="site-footer">
        <p>Sheen Poyaoan</p>
        <p>BSIT Student / Aspiring Full-Stack Developer</p>
        <a href="#home">Back to top</a>
      </footer>
    </section>
  );
}

export default ContactSection;
