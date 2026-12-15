import { useEffect, useState } from "react";
import { WEDDING } from "../data/weddingConfig";

type Props = {
  open: boolean;
  onClose: () => void;
};

export function RsvpModal({ open, onClose }: Props) {
  const [name, setName] = useState("");
  const [guests, setGuests] = useState("1");
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-end justify-center bg-midnight/50 p-4 backdrop-blur-sm sm:items-center"
      role="dialog"
      aria-modal
      aria-labelledby="rsvp-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl border border-champagne/40 bg-ivory-warm p-6 shadow-luxury"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 id="rsvp-title" className="font-display text-2xl text-ocean-deep">
          RSVP
        </h2>
        <p className="mt-1 text-sm text-ocean/80">
          {WEDDING.groom} & {WEDDING.bride} · {WEDDING.dateDisplay}
        </p>

        {sent ? (
          <p className="mt-6 text-center font-display text-lg text-champagne">
            வணக்கம் — we can&apos;t wait to celebrate with you!
          </p>
        ) : (
          <form
            className="mt-5 space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
          >
            <label className="block text-sm">
              Your name
              <input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="field"
              />
            </label>
            <label className="block text-sm">
              Guests attending
              <select
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
                className="mt-1 w-full rounded-xl border border-champagne/60 bg-white px-3 py-2 text-sm"
              >
                {[1, 2, 3, 4, 5].map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </select>
            </label>
            <button
              type="submit"
              className="btn-luxury w-full"
            >
              Send blessings
            </button>
          </form>
        )}

        <button
          type="button"
          onClick={onClose}
          className="mt-4 w-full text-center text-sm text-ocean/60 underline"
        >
          Close
        </button>
      </div>
    </div>
  );
}