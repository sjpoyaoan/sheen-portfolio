import { useEffect, type RefObject } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function useScrollReveal(
  sectionRef: RefObject<HTMLElement | null>,
  stagger = 0.08
) {
  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const motionAnimations = gsap.matchMedia(section);
    motionAnimations.add("(prefers-reduced-motion: no-preference)", () => {
      const revealItems =
        section.querySelectorAll<HTMLElement>("[data-reveal]");

      revealItems.forEach((item, index) => {
        gsap.fromTo(
          item,
          { opacity: 0, y: 22 },
          {
            opacity: 1,
            delay: index * stagger,
            duration: 0.78,
            ease: "power3.out",
            y: 0,
            scrollTrigger: {
              trigger: item,
              start: "top 86%",
              once: true,
            },
          }
        );
      });

      const imageItems =
        section.querySelectorAll<HTMLElement>("[data-image-reveal]");

      imageItems.forEach((item) => {
        gsap.fromTo(
          item,
          { clipPath: "inset(0 0 100% 0)" },
          {
            clipPath: "inset(0 0 0% 0)",
            duration: 1.05,
            ease: "power3.inOut",
            scrollTrigger: {
              trigger: item,
              start: "top 82%",
              once: true,
            },
          }
        );
      });
    });

    return () => motionAnimations.revert();
  }, [sectionRef, stagger]);
}
