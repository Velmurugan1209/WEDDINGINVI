import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { preloadInviteParallax } from "../../utils/preloadInviteParallax";
import { bindLenisScrollTrigger, revealOnScroll } from "../../animations/scrollAnimations";
import { heroExitTimeline } from "../../animations/transitionAnimations";
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion";
import { CinematicStage } from "../cinematic/CinematicStage";
import { AudioToggle } from "./AudioToggle";
import { HeroOpening } from "./HeroOpening";
import { InvitationSection } from "./InvitationSection";
import { InviteTempleBackdrop } from "./InviteTempleBackdrop";
import { LuxuryNav } from "./LuxuryNav";
import {
  CountdownSection,
  CinematicCaptions,
  DestinationSection,
  EventsSection,
  FinaleSection,
  GallerySection,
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
  const [navMode, setNavMode] = useState<"full" | "invite">("full");
  const reducedMotion = usePrefersReducedMotion();
  const inviteOnly = navMode === "invite";

  const scrollTo = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  const dismissHero = useCallback(
    (onDismissed: () => void) => {
      const hero = heroRef.current;
      if (!hero) return;
      if (reducedMotion) {
        setHeroVisible(false);
        onDismissed();
        return;
      }
      heroExitTimeline(hero, () => {
        setHeroVisible(false);
        onDismissed();
      });
    },
    [reducedMotion],
  );

  const showWeddingDetails = useCallback(() => {
    const beginInvite = () => {
      setNavMode("invite");
      setActiveSection("invitation");
      const hero = heroRef.current;
      if (!hero) return;
      if (reducedMotion) {
        setHeroVisible(false);
        scrollTo("invitation");
        return;
      }
      heroExitTimeline(hero, () => {
        setHeroVisible(false);
        scrollTo("invitation");
      });
    };
    void preloadInviteParallax().then(() => {
      beginInvite();
      requestAnimationFrame(() => {
        requestAnimationFrame(() => ScrollTrigger.refresh());
      });
    });
  }, [reducedMotion, scrollTo]);

  useEffect(() => {
    void preloadInviteParallax();
  }, []);

  const enterStory = useCallback(() => {
    dismissHero(() => {
      setNavMode("full");
      setStoryOpen(true);
      scrollTo("cinematic");
    });
  }, [dismissHero, scrollTo]);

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

    if (!inviteOnly && cinematic && rig) {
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
      const skipReveal =
        s.id === "hero" ||
        s.id === "invitation" ||
        s.id === "cinematic" ||
        s.id === "finale" ||
        (inviteOnly && (s.id === "events" || s.id === "destination"));
      if (!skipReveal) {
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
  }, [reducedMotion, storyOpen, inviteOnly]);

  return (
    <div
      ref={rootRef}
      className={`text-ocean-deep ${inviteOnly ? "min-h-[100dvh] bg-transparent" : "bg-ivory-warm"}`}
    >
      <LuxuryNav active={activeSection} mode={navMode} onNavigate={scrollTo} />
      <AudioToggle />
      <HeroOpening
        ref={heroRef}
        visible={heroVisible}
        onShowDetails={showWeddingDetails}
        onEnter={enterStory}
      />

      {inviteOnly ? (
        <InviteTempleBackdrop>
          <InvitationSection sharedBackdrop />
          <EventsSection inviteFlow />
          <DestinationSection inviteFlow />
        </InviteTempleBackdrop>
      ) : (
        <>
          <InvitationSection />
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
        </>
      )}
    </div>
  );
}