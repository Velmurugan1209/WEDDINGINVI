import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLayoutEffect, useRef } from "react";
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion";
import { PHOTOS, WEDDING, googleCalendarUrl, weddingVenueMapsUrl } from "../../data/siteConfig";
import {
  InviteCard,
  inviteMetaLabelClassName,
  inviteMetaValueClassName,
  inviteNameBodyClassName,
  inviteNameButtonClassName,
  inviteNameEyebrowClassName,
  inviteNameMetaLabelClassName,
  inviteNameMetaValueClassName,
  inviteNameTitleClassName,
} from "./InviteCard";

gsap.registerPlugin(ScrollTrigger);

const sectionClass =
  "relative mx-auto w-full max-w-6xl px-5 py-24 md:px-10 md:py-32 lg:py-36";

function Meta({
  label,
  value,
  bright = false,
  onDarkCard = false,
}: {
  label: string;
  value: string;
  bright?: boolean;
  onDarkCard?: boolean;
}) {
  const labelClass = bright
    ? inviteNameMetaLabelClassName
    : onDarkCard
      ? inviteMetaLabelClassName
      : "text-xs uppercase tracking-[0.24em] text-champagne";
  const valueClass = bright
    ? inviteNameMetaValueClassName
    : onDarkCard
      ? inviteMetaValueClassName
      : "mt-2 font-display text-lg text-ocean-deep";

  return (
    <div className="text-center md:text-left">
      <dt className={labelClass}>{label}</dt>
      <dd className={valueClass}>{value}</dd>
    </div>
  );
}

type Props = { sharedBackdrop?: boolean };

export function InvitationSection({ sharedBackdrop = false }: Props) {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const src = PHOTOS.templeParallax || PHOTOS.templeInvite;

  useLayoutEffect(() => {
    if (sharedBackdrop) return;
    const section = sectionRef.current;
    const bg = bgRef.current;
    if (!section || !bg || reducedMotion) return;

    const tween = gsap.fromTo(
      bg,
      { yPercent: -18, scale: 1.12 },
      {
        yPercent: 18,
        scale: 1.08,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.85,
        },
      },
    );

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [reducedMotion, sharedBackdrop]);

  return (
    <section
      ref={sectionRef}
      id="invitation"
      className={`relative min-h-[min(100dvh,900px)] overflow-hidden text-ocean-deep sm:min-h-[100dvh] ${
        sharedBackdrop ? "border-0 bg-transparent" : "border-t border-champagne/20"
      }`}
    >
      {!sharedBackdrop && (
        <>
          <div
            ref={bgRef}
            className="pointer-events-none absolute inset-x-0 top-[-12%] h-[124%] w-full will-change-transform"
            aria-hidden
          >
            <img src={src} alt="" className="h-full w-full object-cover object-center" decoding="async" />
          </div>
          <div
            className="pointer-events-none absolute inset-0"
            aria-hidden
            style={{
              backgroundImage:
                "linear-gradient(165deg, rgba(255,249,240,0.55) 0%, rgba(255,243,228,0.5) 42%, rgba(232,216,190,0.45) 100%)",
            }}
          />
          <div className="beach-grain pointer-events-none absolute inset-0 opacity-[0.06]" aria-hidden />
        </>
      )}

      <div
        className={`relative z-10 mx-auto flex w-full max-w-6xl scroll-mt-28 flex-col justify-center px-5 py-12 md:px-10 md:py-16 ${
          sharedBackdrop ? "min-h-[min(100dvh,920px)] sm:min-h-[100dvh]" : `${sectionClass} min-h-[100dvh] pt-8`
        }`}
      >
        <InviteCard nameCard={sharedBackdrop}>
          <p
            className={
              sharedBackdrop
                ? `text-center ${inviteNameEyebrowClassName}`
                : "text-center text-xs font-medium uppercase tracking-[0.38em] text-champagne"
            }
          >
            You are invited
          </p>
          <h2
            className={`section-title mt-4 text-center ${
              sharedBackdrop ? inviteNameTitleClassName : ""
            }`}
          >
            {WEDDING.groom} &amp; {WEDDING.bride}
          </h2>
          <div className="mx-auto mt-6 h-px w-24 bg-gradient-to-r from-transparent via-champagne/90 to-transparent" />
          <p
            className={`mt-8 text-center ${
              sharedBackdrop
                ? inviteNameBodyClassName
                : "text-lg leading-relaxed text-ocean-deep/90 md:text-xl"
            }`}
          >
            {WEDDING.invitation}
          </p>
          <dl className="mt-12 grid gap-8 md:grid-cols-3 md:gap-6">
            <Meta label="Date" value={WEDDING.dateDisplay} bright={sharedBackdrop} />
            <Meta label="Muhurtham" value={WEDDING.muhurthamTime} bright={sharedBackdrop} />
            <Meta label="Venue" value={WEDDING.venue.name} bright={sharedBackdrop} />
          </dl>
          <div className="mt-12 flex flex-wrap justify-center gap-4">
            <a
              href={googleCalendarUrl()}
              className={sharedBackdrop ? inviteNameButtonClassName : "btn-luxury-outline"}
              target="_blank"
              rel="noreferrer"
            >
              Add to calendar
            </a>
            <a
              href={weddingVenueMapsUrl()}
              className={sharedBackdrop ? inviteNameButtonClassName : "btn-luxury-outline"}
              target="_blank"
              rel="noreferrer"
            >
              Open maps
            </a>
          </div>
        </InviteCard>
      </div>
    </section>
  );
}
