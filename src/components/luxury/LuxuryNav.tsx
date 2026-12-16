import { SECTION_IDS, WEDDING } from "../../data/siteConfig";
import { inviteNavSurfaceClassName } from "./InviteCard";

export type NavMode = "full" | "invite";

type Props = {
  active: string;
  mode: NavMode;
  heroVisible: boolean;
  onNavigate: (id: string) => void;
  onReturnHome: () => void;
};

/** Enter our story — Story, Gallery, RSVP only */
const STORY_LINKS = [
  { id: "story", label: "Story" },
  { id: "gallery", label: "Gallery" },
  { id: "rsvp", label: "RSVP" },
] as const;

/** Invite flow: Events + Location only (no Gallery, Story, RSVP). */
const INVITE_LINKS = [
  { id: "events", label: "Events" },
  { id: "destination", label: "Location" },
] as const;

export function LuxuryNav({ active, mode, heroVisible, onNavigate, onReturnHome }: Props) {
  const invite = mode === "invite";
  const links = invite ? INVITE_LINKS : STORY_LINKS;
  const showHome = !heroVisible;

  return (
    <header className="fixed inset-x-0 top-0 z-[90] flex justify-center px-4 pt-4 md:px-8">
      <nav
        className={`flex w-full max-w-6xl items-center justify-between ${
          invite
            ? inviteNavSurfaceClassName
            : "rounded-full border border-white/25 bg-midnight/35 px-4 py-2.5 shadow-luxury backdrop-blur-md md:px-6"
        }`}
        aria-label="Wedding site"
      >
        <button
          type="button"
          onClick={() => (showHome ? onReturnHome() : onNavigate(invite ? "invitation" : "story"))}
          className={`font-display text-sm font-medium tracking-[0.28em] md:text-base ${
            invite ? "text-[#102E3F] [text-shadow:0_0_16px_rgba(255,251,245,0.9)]" : "text-ivory-warm"
          }`}
          title={showHome ? "Back to opening" : undefined}
        >
          {WEDDING.groom} <span className="text-[#8A6530]">&amp;</span> {WEDDING.bride}
        </button>
        <ul className="flex items-center gap-3 sm:gap-4 md:gap-6">
          {showHome && (
            <li>
              <button
                type="button"
                onClick={onReturnHome}
                className={`text-xs uppercase tracking-[0.22em] transition ${
                  invite
                    ? "font-semibold text-[#8A6530] hover:text-[#102E3F]"
                    : "text-champagne hover:text-ivory-warm"
                }`}
              >
                Home
              </button>
            </li>
          )}
          {links.map((l) => (
            <li key={l.id}>
              <button
                type="button"
                onClick={() => onNavigate(l.id)}
                className={`text-xs uppercase tracking-[0.22em] transition ${
                  active === l.id
                    ? invite
                      ? "font-semibold text-[#8A6530]"
                      : "text-champagne"
                    : invite
                      ? "text-[#3D5A6B] hover:text-[#102E3F]"
                      : "text-ivory-warm/75 hover:text-ivory-warm"
                }`}
              >
                {l.label}
              </button>
            </li>
          ))}
        </ul>
        {invite && <span className="w-14 md:w-16" aria-hidden />}
      </nav>
    </header>
  );
}

export { SECTION_IDS };