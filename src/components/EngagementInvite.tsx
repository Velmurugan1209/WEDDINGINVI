import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import {
  ENGAGEMENT,
  mapsUrl,
  PAGE_COPY,
  PAGE_IDS,
  WEDDING,
} from "../data/engagementConfig";
import { BeachBackdrop } from "./BeachBackdrop";
import { CinematicJourney } from "./cinematic/CinematicJourney";

gsap.registerPlugin(ScrollTrigger);

const SECTION_CLASS =
  "relative flex min-h-[100vh] min-h-screen w-full max-w-[100vw] items-center justify-center px-6 py-16 md:px-16 lg:px-24";

export function EngagementInvite() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [activePage, setActivePage] = useState(0);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
      wheelMultiplier: 1,
      autoRaf: false,
    });

    lenis.on("scroll", ScrollTrigger.update);

    ScrollTrigger.scrollerProxy(document.documentElement, {
      scrollTop(value) {
        if (arguments.length && value !== undefined) {
          lenis.scrollTo(value, { immediate: true });
        }
        return lenis.scroll;
      },
      getBoundingClientRect() {
        return {
          top: 0,
          left: 0,
          width: window.innerWidth,
          height: window.innerHeight,
        };
      },
    });

    const onTick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    const remeasure = () => {
      lenis.resize();
      ScrollTrigger.refresh();
    };
    requestAnimationFrame(remeasure);
    window.addEventListener("load", remeasure);

    const sections = PAGE_IDS.map((id) =>
      document.getElementById(id),
    ).filter(Boolean) as HTMLElement[];

    const observers = sections.map((section, index) => {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.45) {
            setActivePage(index);
          }
        },
        { threshold: [0.45, 0.55], rootMargin: "-10% 0px -10% 0px" },
      );
      observer.observe(section);
      return observer;
    });

    const onAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const link = target?.closest<HTMLAnchorElement>("a[data-scroll-to]");
      if (!link) return;
      const hash = link.getAttribute("data-scroll-to");
      if (!hash) return;
      const el = document.querySelector(hash);
      if (!el) return;
      e.preventDefault();
      lenis.scrollTo(el as HTMLElement, { offset: 0, duration: 1.2 });
    };
    root.addEventListener("click", onAnchorClick);

    const ctx = gsap.context(() => {
      const page1 = document.getElementById("page-1");
      gsap.from(page1?.querySelectorAll("[data-reveal]") ?? [], {
        y: 40,
        opacity: 0,
        duration: 1.2,
        stagger: 0.14,
        ease: "power3.out",
        delay: 0.15,
        immediateRender: false,
      });

      const cue = page1?.querySelector("[data-scroll-cue]");
      if (cue) {
        gsap.to(cue, {
          y: 10,
          duration: 1.4,
          yoyo: true,
          repeat: -1,
          ease: "sine.inOut",
        });
      }

      sections.forEach((section) => {
        if (section.id === "page-1") return;
        gsap.from(section.querySelectorAll("[data-reveal]"), {
          scrollTrigger: {
            trigger: section,
            start: "top 78%",
            toggleActions: "play none none none",
          },
          y: 28,
          opacity: 0,
          duration: 0.95,
          stagger: 0.08,
          ease: "power3.out",
          immediateRender: false,
        });

        const names = section.querySelector("[data-couple-names]");
        if (names) {
          gsap.from(names, {
            scrollTrigger: {
              trigger: section,
              start: "top 72%",
              toggleActions: "play none none none",
            },
            y: 20,
            opacity: 0,
            duration: 1,
            ease: "power2.out",
            immediateRender: false,
          });
        }
      });
    }, root);

    ScrollTrigger.refresh();

    return () => {
      window.removeEventListener("load", remeasure);
      root.removeEventListener("click", onAnchorClick);
      observers.forEach((o) => o.disconnect());
      ctx.revert();
      lenis.destroy();
      gsap.ticker.remove(onTick);
    };
  }, []);

  return (
    <div ref={rootRef} className="w-full">
      <ScrollIndicator activePage={activePage} />

      <InvitePage id="page-1" bright>
        <FloatDot className="left-[15%] top-[22%]" delay={0} />
        <FloatDot className="right-[18%] top-[30%]" delay={1.5} />
        <FloatDot className="left-[25%] bottom-[28%]" delay={0.8} />

        <div className="relative z-10 mx-auto max-w-4xl text-center">
          <p
            className="mb-2 text-xs font-medium uppercase tracking-[0.38em] text-sky-500/90"
            data-reveal
          >
            The Beach Love Story
          </p>
          <p
            className="mb-4 text-[0.65rem] font-medium uppercase tracking-[0.28em] text-sky-400/85"
            data-reveal
          >
            Engagement
          </p>
          <div
            className="mx-auto mb-10 h-px w-28 bg-gradient-to-r from-transparent via-sky-300 to-transparent"
            data-reveal
          />
          <p
            className="font-display text-2xl font-medium leading-relaxed text-skydeep md:text-[2.25rem] md:leading-[1.5] lg:text-[2.5rem]"
            data-reveal
          >
            {ENGAGEMENT.quote}
          </p>
          <div
            className="mx-auto mt-12 h-px w-36 bg-gradient-to-r from-transparent via-sky-200 to-transparent"
            data-reveal
          />
        </div>

        <ScrollCue page={1} />
      </InvitePage>

      <InvitePage id="page-2">
        <FloatDot className="right-[14%] top-[20%]" delay={0.4} />
        <div className="relative z-10 mx-auto max-w-5xl text-center">
          <p
            className="text-xs font-medium uppercase tracking-[0.32em] text-sky-500"
            data-reveal
          >
            Our wedding announcement
          </p>
          <h1
            className="mt-10 font-display text-5xl font-semibold tracking-tight text-skydeep md:text-7xl lg:text-[5rem] lg:leading-tight"
            data-couple-names
          >
            {WEDDING.groom}{" "}
            <span className="text-sky-400" aria-hidden>
              ❤️
            </span>{" "}
            {WEDDING.bride}
          </h1>
          <p
            className="mt-12 font-display text-2xl text-skydeep md:text-4xl"
            data-reveal
          >
            <span className="block text-sm font-body uppercase tracking-[0.22em] text-sky-500">
              {WEDDING.dateLabel}
            </span>
            <span className="mt-3 block">{WEDDING.date}</span>
          </p>
          <p className="mt-10 text-lg text-sky-600 md:text-xl" data-reveal>
            A celebration of love on the shore — save the date and journey with
            us through the pages below.
          </p>
        </div>
        <ScrollCue page={2} />
      </InvitePage>

      <CinematicJourney>
        <InvitePage id="page-3" cinematic>
          <CinematicCaption
            title={PAGE_COPY.page3.title}
            caption={PAGE_COPY.page3.caption}
          />
          <ScrollCue page={3} />
        </InvitePage>

        <InvitePage id="page-4" cinematic>
          <CinematicCaption
            title={PAGE_COPY.page4.title}
            caption={PAGE_COPY.page4.caption}
          />
          <ScrollCue page={4} />
        </InvitePage>

        <InvitePage id="page-5" cinematic>
          <CinematicCaption
            title={PAGE_COPY.page5.title}
            caption={PAGE_COPY.page5.caption}
            panel={
              <p className="mt-4 text-sm leading-relaxed text-white/95 md:text-base">
                {PAGE_COPY.page4Family.message}
              </p>
            }
          />
          <ScrollCue page={5} />
        </InvitePage>

        <InvitePage id="page-6" cinematic>
          <CinematicCaption
            title={PAGE_COPY.page6.title}
            caption={PAGE_COPY.page6.caption}
            panel={
              <p className="mt-4 text-sm leading-relaxed text-white/95 md:text-base">
                {PAGE_COPY.page5Invite.message}
              </p>
            }
          />
          <ScrollCue page={6} />
        </InvitePage>

        <InvitePage id="page-7" cinematic>
          <div className="pointer-events-auto relative z-20 mx-auto w-full max-w-lg px-4 pb-8 md:max-w-2xl">
            <div
              className="rounded-3xl border border-white/50 bg-white/80 p-6 shadow-soft backdrop-blur-md md:p-10"
              data-reveal
            >
              <p className="text-center font-display text-base text-sky-600 md:text-lg">
                {PAGE_COPY.page7.familyLine}
              </p>
              <h2
                className="mt-6 text-center font-display text-4xl font-semibold text-skydeep md:text-5xl"
                data-couple-names
              >
                {WEDDING.groom}{" "}
                <span className="text-sky-400" aria-hidden>
                  ❤️
                </span>{" "}
                {WEDDING.bride}
              </h2>
              <p className="mt-4 text-center text-sky-600 md:text-lg" data-reveal>
                {PAGE_COPY.page7.inviteLine}
              </p>
              <p className="mt-6 text-center font-display text-xl text-skydeep md:text-2xl" data-reveal>
                {WEDDING.dateLabel}: {WEDDING.date}
              </p>
              <p className="mt-6 text-center text-sm leading-relaxed text-skydeep/90 md:text-base" data-reveal>
                {PAGE_COPY.page7.specialMessage}
              </p>
              <p className="mt-6 text-center font-display text-base leading-relaxed text-skydeep md:text-lg" data-reveal>
                {PAGE_COPY.page7.message}
              </p>
              <a
                href={mapsUrl(WEDDING.mapsQuery)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 flex w-full items-center justify-center rounded-full bg-sky-500 px-8 py-3.5 text-sm font-medium text-white transition hover:bg-sky-600"
                data-reveal
              >
                Open venue in Google Maps
              </a>
            </div>
          </div>
        </InvitePage>
      </CinematicJourney>
    </div>
  );
}

function InvitePage({
  id,
  bright,
  cinematic,
  children,
}: {
  id: (typeof PAGE_IDS)[number];
  bright?: boolean;
  cinematic?: boolean;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className={`${SECTION_CLASS} ${
        cinematic ? "pointer-events-none items-end pb-14 pt-[12vh] md:items-start md:pb-20 md:pt-[14vh]" : ""
      }`}
    >
      {!cinematic && <BeachBackdrop bright={bright} />}
      {children}
    </section>
  );
}

function CinematicCaption({
  title,
  caption,
  panel,
}: {
  title: string;
  caption: string;
  panel?: ReactNode;
}) {
  return (
    <div className="pointer-events-none relative z-20 w-full max-w-2xl px-2 md:px-0">
      <div
        className="rounded-2xl border border-white/40 bg-sky-900/25 px-5 py-4 shadow-lg backdrop-blur-sm md:px-8 md:py-5"
        data-reveal
      >
        <p className="text-xs font-medium uppercase tracking-[0.32em] text-amber-100/90">
          {title}
        </p>
        <p className="mt-2 font-display text-lg text-white md:text-xl">{caption}</p>
        {panel}
      </div>
    </div>
  );
}

function ScrollCue({ page }: { page: number }) {
  if (page >= 7) return null;
  const next = PAGE_IDS[page];
  return (
    <div
      className="pointer-events-auto absolute bottom-10 left-1/2 z-30 -translate-x-1/2 text-center"
      data-scroll-cue
    >
      <a
        href={`#${next}`}
        data-scroll-to={`#${next}`}
        className="group inline-block text-sky-500/90 transition hover:text-sky-600"
      >
        <span className="text-xs font-medium uppercase tracking-[0.38em]">
          Scroll
        </span>
        <span className="mt-2 block text-sky-400 transition group-hover:translate-y-0.5">
          ↓
        </span>
      </a>
    </div>
  );
}

function ScrollIndicator({ activePage }: { activePage: number }) {
  return (
    <nav
      className="pointer-events-auto fixed right-4 top-1/2 z-50 hidden -translate-y-1/2 flex-col gap-2.5 md:flex lg:right-8"
      aria-label="Page sections"
    >
      {PAGE_IDS.map((id, i) => (
        <a
          key={id}
          href={`#${id}`}
          data-scroll-to={`#${id}`}
          className="group flex items-center gap-2"
          aria-label={`Go to page ${i + 1}`}
          aria-current={activePage === i ? "true" : undefined}
        >
          <span
            className={`h-2 w-2 rounded-full transition-all ${
              activePage === i
                ? "scale-125 bg-sky-500 shadow-[0_0_0_4px_rgba(94,180,214,0.35)]"
                : "bg-sky-300/70 group-hover:bg-sky-400"
            }`}
          />
        </a>
      ))}
    </nav>
  );
}

function FloatDot({ className, delay }: { className: string; delay: number }) {
  return (
    <span
      className={`animate-float pointer-events-none absolute z-[1] h-2 w-2 rounded-full bg-white/70 shadow-sm ${className}`}
      style={{ animationDelay: `${delay}s` }}
      aria-hidden
    />
  );
}