import { SECTION_IDS, WEDDING } from "../../data/siteConfig";

type Props = {
  active: string;
  onNavigate: (id: string) => void;
};

const LINKS = [
  { id: "story", label: "Story" },
  { id: "events", label: "Events" },
  { id: "gallery", label: "Gallery" },
  { id: "destination", label: "Location" },
  { id: "rsvp", label: "RSVP" },
] as const;

export function LuxuryNav({ active, onNavigate }: Props) {
  return (
    <header className="fixed inset-x-0 top-0 z-[90] flex justify-center px-4 pt-4 md:px-8">
      <nav
        className="flex w-full max-w-6xl items-center justify-between rounded-full border border-white/25 bg-midnight/35 px-4 py-2.5 shadow-luxury backdrop-blur-md md:px-6"
        aria-label="Wedding site"
      >
        <button
          type="button"
          onClick={() => onNavigate("hero")}
          className="font-display text-sm tracking-[0.28em] text-ivory-warm md:text-base"
        >
          {WEDDING.groom} <span className="text-champagne">&amp;</span> {WEDDING.bride}
        </button>
        <ul className="hidden items-center gap-6 md:flex">
          {LINKS.map((l) => (
            <li key={l.id}>
              <button
                type="button"
                onClick={() => onNavigate(l.id)}
                className={`text-xs uppercase tracking-[0.22em] transition ${
                  active === l.id
                    ? "text-champagne"
                    : "text-ivory-warm/75 hover:text-ivory-warm"
                }`}
              >
                {l.label}
              </button>
            </li>
          ))}
        </ul>
        <button
          type="button"
          onClick={() => onNavigate("rsvp")}
          className="rounded-full border border-champagne/50 px-3 py-1.5 text-[0.65rem] uppercase tracking-[0.2em] text-champagne transition hover:bg-champagne/15 md:px-4"
        >
          RSVP
        </button>
      </nav>
    </header>
  );
}

export { SECTION_IDS };