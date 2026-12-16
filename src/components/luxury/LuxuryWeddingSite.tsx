import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { preloadInviteParallax } from "../../utils/preloadInviteParallax";
import { playWeddingMusic, stopWeddingMusic } from "../../utils/weddingMusic";
import { bindLenisScrollTrigger, revealOnScroll } from "../../animations/scrollAnimations";
import { heroExitTimeline } from "../../animations/transitionAnimations";
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion";
import { AudioToggle } from "./AudioToggle";
import { HeroOpening } from "./HeroOpening";
import { InvitationSection } from "./InvitationSection";
import { InviteTempleBackdrop } from "./InviteTempleBackdrop";
import { LuxuryNav } from "./LuxuryNav";
import { StorySeaBackdrop } from "./StorySeaBackdrop";
import {
  DestinationSection,
  EventsSection,
  GallerySection,
  LoveStorySection,
  RsvpSection,
} from "./WeddingSections";

gsap.registerPlugin(ScrollTrigger);

export function LuxuryWeddingSite() {
  const rootRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const [heroVisible, setHeroVisible] = useState(true);
  const [activeSection, setActiveSection] = useState("hero");
  const [navMode, setNavMode] = useState<"full" | "invite">("full");
  const [storyEntered, setStoryEntered] = useState(false);
  const reducedMotion = usePrefersReducedMotion();
  const inviteOnly = navMode === "invite";
  const storyActive = storyEntered && !inviteOnly;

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
    void playWeddingMusic("invite");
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
    void playWeddingMusic("story");
    setNavMode("full");
    setStoryEntered(true);
    window.scrollTo(0, 0);
    requestAnimationFrame(() => {
      dismissHero(() => {
        setActiveSection("story");
        scrollTo("story");
        requestAnimationFrame(() => ScrollTrigger.refresh());
      });
    });
  }, [dismissHero, scrollTo]);

  const returnToHome = useCallback(() => {
    stopWeddingMusic();
    setNavMode("full");
    setStoryEntered(false);
    setActiveSection("hero");
    setHeroVisible(true);
    window.scrollTo({ top: 0, left: 0, behavior: reducedMotion ? "auto" : "smooth" });
    requestAnimationFrame(() => ScrollTrigger.refresh());
  }, [reducedMotion]);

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
        s.id === "finale" ||
        storyActive ||
        (inviteOnly && (s.id === "events" || s.id === "destination"));
      if (!skipReveal) {
        cleanupReveals.push(revealOnScroll(s));
      }
    });

    return () => {
      window.removeEventListener("load", refresh);
      io.disconnect();
      cleanupReveals.forEach((fn) => fn());
      lenis.destroy();
      gsap.ticker.remove(onTick);
    };
  }, [reducedMotion, storyActive, inviteOnly]);

  return (
    <div
      ref={rootRef}
      {...(inviteOnly ? { "data-invite-site": true } : {})}
      className={`${inviteOnly ? "min-h-[100dvh] bg-transparent" : storyEntered ? "min-h-[100dvh] bg-[#0a5f7a] text-ivory-warm" : "min-h-[100dvh] bg-midnight"}`}
    >
      <LuxuryNav
        active={activeSection}
        mode={navMode}
        heroVisible={heroVisible}
        onNavigate={scrollTo}
        onReturnHome={returnToHome}
      />
      <AudioToggle flow={inviteOnly ? "invite" : storyEntered ? "story" : "off"} />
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
      ) : storyEntered ? (
        <StorySeaBackdrop>
          <main>
            <LoveStorySection storyFlow />
            <GallerySection storyFlow />
            <RsvpSection storyFlow />
          </main>

          <footer className="relative border-t border-white/15 py-8 text-center text-xs tracking-[0.2em] text-[#FFF9F0]/85 [text-shadow:0_1px_12px_rgba(0,0,0,0.65)]">
            {new Date().getFullYear()} · Velu &amp; Priya · With love from the shore
          </footer>
        </StorySeaBackdrop>
      ) : null}
    </div>
  );
}