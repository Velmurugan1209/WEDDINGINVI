import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { useCallback, useLayoutEffect, useRef, useState } from "react";
import { bindLenisScrollTrigger, revealOnScroll } from "../../animations/scrollAnimations";
import { heroExitTimeline } from "../../animations/transitionAnimations";
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion";
import { CinematicStage } from "../cinematic/CinematicStage";
import { AudioToggle } from "./AudioToggle";
import { HeroOpening } from "./HeroOpening";
import { LuxuryNav } from "./LuxuryNav";
import {
  CountdownSection,
  CinematicCaptions,
  DestinationSection,
  EventsSection,
  FinaleSection,
  GallerySection,
  InvitationSection,
  LoveStorySection,
  RsvpSection,
} from "./WeddingSections";

gsap.registerPlugin(ScrollTrigger);

export function LuxuryWeddingSite() {
  const rootRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const [heroVisible, setHeroVisible] = useState(true);
  const [storyOpen, setStoryOpen] = useState(false);
  const [cinematicProgress, setCinematicProgress] = useState(0);
  const [activeSection, setActiveSection] = useState("hero");
  const reducedMotion = usePrefersReducedMotion();

  const scrollTo = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  const enterStory = useCallback(() => {
    const hero = heroRef.current;
    if (!hero) return;
    if (reducedMotion) {
      setHeroVisible(false);
      setStoryOpen(true);
      scrollTo("cinematic");
      return;
    }
    heroExitTimeline(hero, () => {
      setHeroVisible(false);
      setStoryOpen(true);
      scrollTo("cinematic");
    });
  }, [reducedMotion, scrollTo]);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const lenis = new Lenis({
      duration: reducedMotion ? 0.6 : 1.1,
      smoothWheel: !reducedMotion,
      autoRaf: false,
    });
    bindLenisScrollTrigger(lenis);

    const onTick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    const refresh = () => {
      lenis.resize();
      ScrollTrigger.refresh();
    };
    requestAnimationFrame(refresh);
    window.addEventListener("load", refresh);

    const cinematic = document.getElementById("cinematic");
    const rig = document.getElementById("cinematic-rig");
    let progressSt: ScrollTrigger | undefined;
    let pinSt: ScrollTrigger | undefined;

    if (cinematic && rig) {
      progressSt = ScrollTrigger.create({
        trigger: cinematic,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        onUpdate: (self) => setCinematicProgress(self.progress),
      });
      pinSt = ScrollTrigger.create({
        trigger: cinematic,
        start: "top top",
        end: "bottom bottom",
        pin: rig,
        pinSpacing: false,
      });
    }

    const sections = root.querySelectorAll<HTMLElement>("section[id]");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting && e.intersectionRatio > 0.25) {
            setActiveSection(e.target.id);
          }
        });
      },
      { threshold: [0.25, 0.5] },
    );
    sections.forEach((s) => io.observe(s));

    const cleanupReveals: (() => void)[] = [];
    sections.forEach((s) => {
      if (s.id !== "hero" && s.id !== "cinematic" && s.id !== "finale") {
        cleanupReveals.push(revealOnScroll(s));
      }
    });

    return () => {
      window.removeEventListener("load", refresh);
      progressSt?.kill();
      pinSt?.kill();
      io.disconnect();
      cleanupReveals.forEach((fn) => fn());
      lenis.destroy();
      gsap.ticker.remove(onTick);
    };
  }, [reducedMotion, storyOpen]);

  return (
    <div ref={rootRef} className="bg-ivory-warm text-ocean-deep">
      <LuxuryNav active={activeSection} onNavigate={scrollTo} />
      <AudioToggle />
      <HeroOpening ref={heroRef} visible={heroVisible} onEnter={enterStory} />

      <section id="cinematic" className="relative h-[480vh] w-full">
        <div
          id="cinematic-rig"
          className="pointer-events-none absolute inset-x-0 top-0 z-0 h-svh w-full overflow-hidden"
        >
          {storyOpen && <CinematicStage progress={cinematicProgress} />}
          <CinematicCaptions progress={cinematicProgress} />
        </div>
      </section>

      <main className="relative z-10">
        <InvitationSection />
        <LoveStorySection />
        <CountdownSection />
        <EventsSection />
        <DestinationSection />
        <GallerySection />
        <RsvpSection />
        <FinaleSection onRsvp={() => scrollTo("rsvp")} />
      </main>

      <footer className="bg-midnight py-8 text-center text-xs tracking-[0.2em] text-ivory-warm/60">
        {new Date().getFullYear()} · Velu &amp; Priya · With love from the shore
      </footer>
    </div>
  );
}