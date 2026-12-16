import type { ReactNode } from "react";

/** Mobile: no backdrop blur so parallax stays sharp behind invite UI */
const inviteMobileClearBg =
  "max-md:backdrop-blur-none max-md:backdrop-saturate-100 max-md:[-webkit-backdrop-filter:none]";

/**
 * Warm glass over dark parallax — shows background while lifting readability.
 */
export const inviteGlassParallaxClassName =
  `border border-white/45 bg-[#FFFBF5]/50 shadow-[0_24px_64px_-16px_rgba(12,22,36,0.38)] ring-1 ring-inset ring-white/35 backdrop-blur-2xl backdrop-saturate-150 max-md:border-white/35 max-md:bg-[#FFFBF5]/22 ${inviteMobileClearBg}`;

/** @deprecated use inviteGlassParallaxClassName */
export const inviteSurfaceClassName = inviteGlassParallaxClassName;

export const inviteNavSurfaceClassName = `rounded-full px-4 py-2.5 md:px-6 ${inviteGlassParallaxClassName} bg-[#FFFBF5]/56 max-md:bg-[#FFFBF5]/40`;

export const inviteCardParallaxClassName = `mx-auto w-full max-w-3xl rounded-3xl px-8 py-12 md:px-14 md:py-16 ${inviteGlassParallaxClassName}`;

/** Shared transparent shell (name card, event details tab, etc.) */
export const inviteTransparentPanelClassName =
  `border border-white/30 bg-white/[0.04] shadow-[0_20px_50px_rgba(8,14,24,0.28)] ring-1 ring-inset ring-white/15 backdrop-blur-md backdrop-saturate-110 max-md:border-white/25 max-md:bg-transparent max-md:shadow-none max-md:ring-white/10 ${inviteMobileClearBg}`;

/** Invitation name card — very clear glass, bright type on parallax */
export const inviteNameCardClassName = `mx-auto w-full max-w-3xl rounded-3xl px-8 py-12 md:px-14 md:py-16 ${inviteTransparentPanelClassName}`;

/** Countdown — no backdrop blur; crisp type over parallax */
export const inviteCountdownShellClassName =
  "mx-auto w-full max-w-3xl rounded-3xl border border-white/20 bg-transparent px-6 py-10 md:px-12 md:py-12";

export const inviteNameEyebrowClassName =
  "text-xs font-semibold uppercase tracking-[0.38em] text-champagne [text-shadow:0_1px_12px_rgba(0,0,0,0.55)]";

/** Event date lines — readable on parallax (text only, no panel) */
export const inviteEventDateClassName =
  "text-sm font-bold uppercase tracking-[0.2em] text-[#FFE8B8] [text-shadow:0_1px_4px_rgba(0,0,0,0.95),0_2px_20px_rgba(0,0,0,0.75)]";

export const inviteEventStatusClassName =
  "text-xs font-bold uppercase tracking-[0.26em] text-[#FFF4D6] [text-shadow:0_1px_4px_rgba(0,0,0,0.9),0_2px_18px_rgba(0,0,0,0.7)]";

export const inviteEventTitleClassName =
  "font-display font-semibold text-[#FFFDF8] [text-shadow:0_2px_8px_rgba(0,0,0,0.92),0_0_32px_rgba(0,0,0,0.65),0_1px_0_rgba(0,0,0,1)]";

export const inviteEventLogisticsClassName =
  "text-sm leading-snug text-[#FFF9F0] [text-shadow:0_1px_6px_rgba(0,0,0,0.9),0_2px_20px_rgba(0,0,0,0.7)]";

export const inviteEventDescriptionClassName =
  "text-sm leading-relaxed text-ivory-warm md:text-base [text-shadow:0_1px_6px_rgba(0,0,0,0.88),0_2px_22px_rgba(0,0,0,0.65)]";

export const inviteNameTitleClassName =
  "font-display text-[#FFF9F0] [text-shadow:0_2px_28px_rgba(0,0,0,0.55),0_0_1px_rgba(0,0,0,0.65)]";

export const inviteNameBodyClassName =
  "text-lg leading-relaxed text-ivory-warm/95 md:text-xl [text-shadow:0_1px_18px_rgba(0,0,0,0.55)]";

export const inviteNameMetaLabelClassName =
  "text-xs font-semibold uppercase tracking-[0.24em] text-champagne [text-shadow:0_1px_10px_rgba(0,0,0,0.5)]";

export const inviteNameMetaValueClassName =
  "mt-2 font-display text-lg font-medium text-[#FFF9F0] [text-shadow:0_1px_16px_rgba(0,0,0,0.55)]";

export const inviteNameButtonClassName =
  `inline-flex rounded-full border border-ivory-warm/55 bg-white/10 px-6 py-3 text-xs font-medium uppercase tracking-[0.24em] text-ivory-warm backdrop-blur-sm transition hover:border-champagne hover:bg-white/18 hover:text-[#FFFDF8] [text-shadow:0_1px_8px_rgba(0,0,0,0.45)] max-md:bg-white/5 ${inviteMobileClearBg}`;

/** Enter our story — ivory & gold on ocean video */
export const storyOceanEyebrowClassName = inviteNameEyebrowClassName;

export const storyOceanTitleClassName = `text-ivory-warm ${inviteNameTitleClassName}`;

export const storyOceanSectionTitleClassName = `section-title mt-4 ${storyOceanTitleClassName}`;

export const storyOceanChapterTitleClassName =
  "font-display text-xl font-medium text-[#FFF9F0] md:text-2xl [text-shadow:0_2px_18px_rgba(0,0,0,0.75),0_0_1px_rgba(0,0,0,0.85)]";

export const storyOceanEmphasisClassName =
  "font-display text-lg font-medium text-[#FFF9F0] md:text-xl [text-shadow:0_2px_16px_rgba(0,0,0,0.75)]";

export const storyOceanEssenceClassName =
  "font-display text-xl italic text-champagne/95 md:text-2xl [text-shadow:0_2px_20px_rgba(0,0,0,0.8)]";

export const storyOceanFinaleClassName =
  "text-xs font-semibold uppercase tracking-[0.32em] text-champagne/90 [text-shadow:0_1px_12px_rgba(0,0,0,0.65)]";

export const storyOceanQuoteClassName =
  "mt-6 max-w-2xl font-display text-2xl italic text-[#FFF9F0] md:text-3xl [text-shadow:0_2px_22px_rgba(0,0,0,0.75),0_0_1px_rgba(0,0,0,0.85)]";

export const storyOceanBodyClassName =
  "text-lg leading-[1.9] text-[#FFF9F0] md:text-xl md:leading-[1.85] [text-shadow:0_1px_18px_rgba(0,0,0,0.7),0_0_1px_rgba(0,0,0,0.85)]";

export const storyOceanMutedClassName =
  "text-[#FFF9F0]/90 [text-shadow:0_1px_14px_rgba(0,0,0,0.65)]";

export const storyOceanPanelClassName =
  "rounded-3xl border border-white/25 bg-ocean-deep/55 px-8 py-10 shadow-[0_20px_56px_rgba(0,0,0,0.42)] backdrop-blur-md md:px-12 md:py-12";

export const inviteCardGlassClassName =
  "mx-auto w-full max-w-3xl rounded-3xl border border-champagne/45 bg-ivory-warm/92 px-8 py-12 shadow-luxury backdrop-blur-md md:px-14 md:py-16";

/** Soft light halo so navy type stays legible on translucent ivory */
export const inviteTextHaloClassName =
  "[text-shadow:0_0_20px_rgba(255,251,245,0.95),0_1px_2px_rgba(255,255,255,0.75)]";

export const inviteCardButtonClassName =
  `inline-flex rounded-full border border-ocean-deep/25 bg-[#FFFBF5]/88 px-6 py-3 text-xs font-medium uppercase tracking-[0.24em] text-ocean-deep shadow-sm backdrop-blur-md transition hover:border-champagne hover:bg-[#FFFDF8] hover:text-[#0F3448] max-md:bg-[#FFFBF5]/90 ${inviteMobileClearBg}`;

export const inviteEyebrowClassName =
  "text-xs font-semibold uppercase tracking-[0.38em] text-[#8A6530]";

export const inviteBodyClassName =
  `text-lg leading-relaxed text-[#153A4D] md:text-xl ${inviteTextHaloClassName}`;

export const inviteMetaLabelClassName =
  "text-xs font-semibold uppercase tracking-[0.24em] text-[#8A6530]";

export const inviteMetaValueClassName = `mt-2 font-display text-lg font-medium text-[#102E3F] ${inviteTextHaloClassName}`;

export const invitePanelGlassClassName = `${inviteGlassParallaxClassName} bg-[#FFFBF5]/62 max-md:bg-[#FFFBF5]/18`;

/** Event cards (engagement, mehendi, wedding) — no frosted panel; image + parallax stay sharp */
export const inviteEventClearPanelClassName =
  "border-0 bg-transparent shadow-none ring-0 backdrop-blur-none backdrop-saturate-100 [-webkit-backdrop-filter:none]";

export const inviteEventHeaderClassName = `rounded-2xl px-6 py-5 ${inviteEventClearPanelClassName} border border-white/25`;

/** Event photo — frosted glass over parallax (not a fixed full-bleed crop) */
export const inviteEventMediaShellClassName =
  "invite-event-media-panel relative mx-auto h-full w-full min-h-[260px] overflow-hidden rounded-2xl border border-white/35 bg-white/[0.07] shadow-[0_20px_56px_-24px_rgba(0,0,0,0.5)] backdrop-blur-2xl backdrop-saturate-150";

export const inviteEventMediaImageClassName =
  "absolute inset-0 h-full w-full object-contain object-center p-3 opacity-[0.82] mix-blend-normal md:p-5 md:opacity-[0.88]";

type Props = {
  children: ReactNode;
  className?: string;
  /** Translucent glass tuned for invite parallax (background shows through) */
  onParallax?: boolean;
  /** Main invitation card: extra transparency + bright lettering */
  nameCard?: boolean;
};

export function InviteCard({
  children,
  className = "",
  onParallax = false,
  nameCard = false,
}: Props) {
  const base = nameCard
    ? inviteNameCardClassName
    : onParallax
      ? inviteCardParallaxClassName
      : inviteCardGlassClassName;
  return <div className={`${base} ${className}`.trim()}>{children}</div>;
}