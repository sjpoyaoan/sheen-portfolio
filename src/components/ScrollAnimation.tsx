import { useEffect, useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const FRAME_COUNT = 32;
const frameCache = new Map<number, Promise<HTMLImageElement>>();

function loadFrame(frameIndex: number) {
  const cachedFrame = frameCache.get(frameIndex);
  if (cachedFrame) return cachedFrame;

  const frameNumber = String(frameIndex + 1).padStart(3, "0");
  const image = new Image();
  image.decoding = "async";
  image.src = `${import.meta.env.BASE_URL}assets/frames/ezgif-frame-${frameNumber}.jpg`;

  const decodedFrame = image.decode().then(
    () => image,
    (cause: unknown) => {
      frameCache.delete(frameIndex);
      throw new Error(`Unable to load animation frame ${frameNumber}.`, {
        cause,
      });
    }
  );
  frameCache.set(frameIndex, decodedFrame);
  return decodedFrame;
}

interface ScrollAnimationProps {
  children: ReactNode;
}

function ScrollAnimation({ children }: ScrollAnimationProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const posterRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const sectionElement = sectionRef.current;
    const stageElement = stageRef.current;
    const canvasElement = canvasRef.current;
    const posterImage = posterRef.current;

    if (
      sectionElement === null ||
      stageElement === null ||
      canvasElement === null ||
      posterImage === null
    ) {
      return;
    }

    const section = sectionElement!;
    const stage = stageElement!;
    const canvas = canvasElement!;
    const poster = posterImage!;
    const context = canvas.getContext("2d");
    if (context === null) return;
    const renderingContext: CanvasRenderingContext2D = context;

    const frames: (HTMLImageElement | undefined)[] = new Array(FRAME_COUNT);
    const loadingFrames = new Set<number>();
    let frameQueue: number[] = [];
    let activeLoads = 0;
    let targetFrame = 0;
    let lastDrawnFrame: HTMLImageElement | null = null;
    let renderRequest = 0;
    let disposed = false;
    let stageWidth = 0;
    let stageHeight = 0;

    frames[0] = poster;

    function drawFrame(image: HTMLImageElement) {
      if (!image.complete || !image.naturalWidth) return;

      const scale = Math.max(
        stageWidth / image.naturalWidth,
        stageHeight / image.naturalHeight
      );
      const imageWidth = image.naturalWidth * scale;
      const imageHeight = image.naturalHeight * scale;

      renderingContext.clearRect(0, 0, stageWidth, stageHeight);
      renderingContext.drawImage(
        image,
        (stageWidth - imageWidth) / 2,
        (stageHeight - imageHeight) / 2,
        imageWidth,
        imageHeight
      );
      lastDrawnFrame = image;
    }

    function requestRender() {
      cancelAnimationFrame(renderRequest);
      renderRequest = requestAnimationFrame(() => {
        const frame = frames[targetFrame];
        if (frame?.complete && frame.naturalWidth) drawFrame(frame);
      });
    }

    function resizeCanvas() {
      const bounds = stage.getBoundingClientRect();
      const pixelRatio = Math.min(
        window.devicePixelRatio || 1,
        window.innerWidth < 700 ? 1.5 : 2
      );

      stageWidth = bounds.width;
      stageHeight = bounds.height;
      canvas.width = Math.round(stageWidth * pixelRatio);
      canvas.height = Math.round(stageHeight * pixelRatio);
      renderingContext.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

      const visibleFrame: HTMLImageElement = lastDrawnFrame ?? poster;
      if (visibleFrame.complete && visibleFrame.naturalWidth) {
        drawFrame(visibleFrame);
      }
    }

    function pumpFrameQueue() {
      while (!disposed && activeLoads < 6 && frameQueue.length > 0) {
        const frameIndex = frameQueue.shift();
        if (
          frameIndex === undefined ||
          frames[frameIndex] ||
          loadingFrames.has(frameIndex)
        ) {
          continue;
        }

        loadingFrames.add(frameIndex);
        activeLoads += 1;
        loadFrame(frameIndex)
          .then((image) => {
            if (disposed) return;
            frames[frameIndex] = image;
            if (targetFrame === frameIndex) requestRender();
          })
          .catch((error: unknown) => {
            if (!disposed) console.error(error);
          })
          .finally(() => {
            loadingFrames.delete(frameIndex);
            activeLoads -= 1;
            pumpFrameQueue();
          });
      }
    }

    function queueNearbyFrames(centerFrame: number) {
      frameQueue = Array.from({ length: 13 }, (_, offset) => centerFrame + offset - 6)
        .filter(
          (frameIndex) =>
            frameIndex >= 0 &&
            frameIndex < FRAME_COUNT &&
            !frames[frameIndex] &&
            !loadingFrames.has(frameIndex)
        )
        .sort(
          (first, second) =>
            Math.abs(first - centerFrame) - Math.abs(second - centerFrame) ||
            first - second
        );
      pumpFrameQueue();
    }

    function setTargetFrame(frameIndex: number) {
      if (frameIndex === targetFrame) return;
      targetFrame = frameIndex;
      queueNearbyFrames(frameIndex);
      if (frames[frameIndex]) requestRender();
    }

    function getScrollDuration() {
      const durationMultiplier = Number.parseFloat(
        getComputedStyle(section).getPropertyValue("--hero-scroll-duration")
      );
      return (
        stage.offsetHeight *
        (Number.isFinite(durationMultiplier) ? durationMultiplier : 1.2)
      );
    }

    function drawPoster() {
      if (targetFrame === 0 && !lastDrawnFrame) requestRender();
    }

    function handlePosterError() {
      console.error("Unable to load animation poster frame 001.");
    }

    poster.addEventListener("load", drawPoster);
    poster.addEventListener("error", handlePosterError);
    if (poster.complete) {
      if (poster.naturalWidth) {
        drawPoster();
      } else {
        handlePosterError();
      }
    }

    resizeCanvas();
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      queueNearbyFrames(0);
    }

    const motionAnimations = gsap.matchMedia(section);
    motionAnimations.add("(prefers-reduced-motion: no-preference)", () => {
      const progress = { frame: 0 };
      const entranceTargets = document.querySelectorAll<HTMLElement>(
        ".site-header__brand, .site-header__nav, .site-header__cta, .hero__topline, .hero__profile"
      );
      const bottomline = section.querySelector<HTMLElement>(".hero__bottomline");
      const titleLines = section.querySelectorAll<HTMLElement>(
        ".hero__title-line"
      );

      const headline = section.querySelector<HTMLElement>(
        ".hero__headline-block"
      );
      const heroTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${getScrollDuration()}`,
          pin: section,
          pinSpacing: true,
          anticipatePin: 1,
          scrub: true,
          invalidateOnRefresh: true,
        },
      });
      heroTimeline.to(
        progress,
        {
          frame: FRAME_COUNT - 1,
          ease: "none",
          onUpdate: () => setTargetFrame(Math.round(progress.frame)),
        },
        0
      );
      if (headline) {
        heroTimeline.to(headline, { yPercent: -4, ease: "none" }, 0);
      }

      gsap.fromTo(
        entranceTargets,
        { opacity: 0 },
        {
          opacity: 1,
          delay: 0.12,
          duration: 0.72,
          ease: "power3.out",
          stagger: 0.08,
        }
      );
      if (bottomline) {
        gsap.fromTo(
          bottomline,
          { opacity: 0, y: 10 },
          {
            opacity: 1,
            y: 0,
            delay: 0.12,
            duration: 0.72,
            ease: "power3.out",
            immediateRender: false,
            onInterrupt: () => gsap.set(bottomline, { clearProps: "opacity,transform" }),
          }
        );
      }
      gsap.fromTo(
        titleLines,
        { opacity: 0, y: 22 },
        {
          opacity: 1,
          y: 0,
          delay: 0.2,
          duration: 0.78,
          ease: "power3.out",
          stagger: 0.09,
        }
      );

      return () => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          targetFrame = 0;
          requestRender();
        }
      };
    });

    window.addEventListener("resize", resizeCanvas);

    return () => {
      disposed = true;
      motionAnimations.revert();
      window.removeEventListener("resize", resizeCanvas);
      poster.removeEventListener("load", drawPoster);
      poster.removeEventListener("error", handlePosterError);
      cancelAnimationFrame(renderRequest);
    };
  }, []);

  return (
    <section
      className="scroll-animation"
      id="home"
      ref={sectionRef}
      aria-labelledby="hero-title"
    >
      <div className="scroll-animation__stage" ref={stageRef}>
        <img
          className="scroll-animation__poster"
          src={`${import.meta.env.BASE_URL}assets/frames/ezgif-frame-001.jpg`}
          alt=""
          aria-hidden="true"
          decoding="async"
          fetchPriority="high"
          ref={posterRef}
        />
        <canvas
          className="scroll-animation__canvas"
          ref={canvasRef}
          aria-hidden="true"
        />
        <div className="scroll-animation__overlay">{children}</div>
      </div>
    </section>
  );
}

export default ScrollAnimation;
