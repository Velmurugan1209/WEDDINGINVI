import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import {
  CINEMATIC_COPY,
  EVENTS,
  GALLERY,
  LOVE_STORY,
  LOVE_STORY_CHAPTERS,
  LOVE_STORY_CLOSING_LINES,
  LOVE_STORY_DATELINE,
  LOVE_STORY_ESSENCE,
  LOVE_STORY_FOOTER_TAGLINE,
  LOVE_STORY_OPENING_QUOTE,
  WEDDING,
  weddingVenueMapsUrl,
} from "../../data/siteConfig";
import { PAGE_COPY } from "../../data/engagementConfig";
import {
  InviteCard,
  inviteCardButtonClassName,
  inviteEventDateClassName,
  inviteEventStatusClassName,
  inviteNameBodyClassName,
  inviteNameEyebrowClassName,
  inviteNameTitleClassName,
  inviteEventClearPanelClassName,
  inviteEventDescriptionClassName,
  inviteEventHeaderClassName,
  inviteEventLogisticsClassName,
  inviteEventMediaImageClassName,
  inviteEventMediaShellClassName,
  inviteEventTitleClassName,
  storyOceanBodyClassName,
  storyOceanChapterTitleClassName,
  storyOceanEmphasisClassName,
  storyOceanEssenceClassName,
  storyOceanEyebrowClassName,
  storyOceanFinaleClassName,
  storyOceanMutedClassName,
  storyOceanPanelClassName,
  storyOceanQuoteClassName,
  storyOceanSectionTitleClassName,
} from "./InviteCard";

const inviteCardSubtextClassName = `${inviteNameBodyClassName} text-sm`;
import { submitRsvp } from "../../utils/submitRsvp";
import { WeddingCountdown } from "./WeddingCountdown";

const sectionClass =
  "relative mx-auto w-full max-w-6xl px-5 py-24 md:px-10 md:py-32 lg:py-36";

/** Tighter vertical rhythm on invite parallax flow — no visual “page breaks” */
const inviteSectionClass =
  "relative mx-auto w-full max-w-6xl scroll-mt-28 px-5 py-10 md:px-10 md:py-14";

export function CinematicCaptions({ progress }: { progress: number }) {
  const lines = [
    { at: 0.02, title: PAGE_COPY.page3.title, body: PAGE_COPY.page3.caption },
    { at: 0.2, title: PAGE_COPY.page4.title, body: PAGE_COPY.page4.caption },
    { at: 0.38, title: PAGE_COPY.page5.title, body: PAGE_COPY.page5.caption },
    { at: 0.52, title: PAGE_COPY.page6.title, body: PAGE_COPY.page6.caption },
    { at: 0.72, title: "Destination", body: CINEMATIC_COPY.destination },
  ];
  const active = [...lines].reverse().find((l) => progress >= l.at) ?? lines[0];
  const opacity = Math.min(1, Math.max(0.35, 1 - Math.abs(progress - active.at - 0.08) * 6));

  return (
    <div
      className="pointer-events-none absolute inset-x-0 top-[18%] z-[20] flex justify-center px-4 md:top-[14%]"
      style={{ opacity }}
    >
      <div className="max-w-lg rounded-2xl border border-ivory-warm/25 bg-midnight/40 px-6 py-4 backdrop-blur-md md:max-w-xl md:px-8 md:py-5">
        <p className="text-[0.65rem] uppercase tracking-[0.32em] text-champagne">{active.title}</p>
        <p className="mt-2 font-display text-lg text-ivory-warm md:text-xl">{active.body}</p>
      </div>
    </div>
  );
}

export function LoveStorySection({ storyFlow = false }: { storyFlow?: boolean }) {
  return (
    <SectionShell id="story" tone={storyFlow ? "sea" : "dark"} storyFlow={storyFlow}>
      <div
        className={
          storyFlow
            ? "mx-auto flex max-w-3xl flex-col bg-transparent pb-20 pt-24 md:pb-28 md:pt-28"
            : undefined
        }
      >
      <p
        className={storyFlow ? `eyebrow ${storyOceanEyebrowClassName}` : "eyebrow text-champagne"}
        {...(storyFlow ? {} : { "data-reveal": true })}
      >
        Our love story
      </p>
      <h2
        className={storyFlow ? storyOceanSectionTitleClassName : "section-title mt-4 text-ivory-warm"}
        {...(storyFlow ? {} : { "data-reveal": true })}
      >
        A journey beyond the waves
      </h2>
      <p
        className={
          storyFlow
            ? storyOceanQuoteClassName
            : "mt-6 max-w-2xl font-display text-2xl italic text-champagne/95 md:text-3xl"
        }
        {...(storyFlow ? {} : { "data-reveal": true })}
      >
        &ldquo;{storyFlow ? LOVE_STORY_OPENING_QUOTE : WEDDING.quote}&rdquo;
      </p>

      {storyFlow ? (
        <div className={`mt-12 space-y-12 md:mt-14 md:space-y-14 ${storyOceanBodyClassName}`}>
          {LOVE_STORY_CHAPTERS.map((chapter) => (
            <section key={chapter.heading} className="space-y-5 md:space-y-6">
              <h3 className={storyOceanChapterTitleClassName}>{chapter.heading}</h3>
              {chapter.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 48)}>{paragraph}</p>
              ))}
            </section>
          ))}
          <div className="space-y-4 border-t border-white/15 pt-10">
            {LOVE_STORY_CLOSING_LINES.map((line) => (
              <p key={line} className={storyOceanEmphasisClassName}>
                {line}
              </p>
            ))}
          </div>
          <blockquote className={`border-l-2 border-champagne/50 pl-6 ${storyOceanEssenceClassName}`}>
            &ldquo;{LOVE_STORY_ESSENCE}&rdquo;
          </blockquote>
          <footer className={`space-y-3 text-center ${storyOceanFinaleClassName}`}>
            <p className="tracking-[0.24em]">{LOVE_STORY_DATELINE}</p>
            <p>{LOVE_STORY_FOOTER_TAGLINE}</p>
          </footer>
        </div>
      ) : (
        <div className="mt-16 grid gap-10 md:grid-cols-3">
          {LOVE_STORY.map((m) => (
            <article key={m.year} className="group" data-reveal>
              <div className="overflow-hidden rounded-2xl">
                <img
                  src={m.image}
                  alt=""
                  className="h-52 w-full object-cover transition duration-700 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <p className="mt-5 text-xs uppercase tracking-[0.28em] text-turquoise">{m.year}</p>
              <h3 className="mt-2 font-display text-xl text-ivory-warm">{m.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ivory-warm/80">{m.body}</p>
            </article>
          ))}
        </div>
      )}
      </div>
    </SectionShell>
  );
}

export function CountdownSection() {
  const target = new Date(WEDDING.dateIso).getTime();
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const diff = Math.max(0, target - now);
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff / 3600000) % 24);
  const minutes = Math.floor((diff / 60000) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  const cells = [
    { label: "Days", value: days },
    { label: "Hours", value: hours },
    { label: "Minutes", value: minutes },
    { label: "Seconds", value: seconds },
  ];

  return (
    <SectionShell id="countdown" tone="light">
      <p className="eyebrow" data-reveal>
        Counting down
      </p>
      <h2 className="section-title mt-4" data-reveal>
        Until we say forever
      </h2>
      <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6" data-reveal>
        {cells.map((c) => (
          <div
            key={c.label}
            className="rounded-2xl border border-sand bg-ivory-warm/80 px-4 py-8 text-center shadow-luxury"
          >
            <p className="font-display text-4xl text-ocean-deep md:text-5xl">
              {String(c.value).padStart(2, "0")}
            </p>
            <p className="mt-2 text-xs uppercase tracking-[0.24em] text-ocean/80">{c.label}</p>
          </div>
        ))}
      </div>
    </SectionShell>
  );
}

export function EventsSection({ inviteFlow = false }: { inviteFlow?: boolean }) {
  return (
    <SectionShell id="events" tone={inviteFlow ? "transparent" : "cream"} seamless={inviteFlow}>
      {!inviteFlow && (
        <>
          <p className="eyebrow" data-reveal>
            Wedding events
          </p>
          <h2 className="section-title mt-4" data-reveal>
            Celebrate with us
          </h2>
        </>
      )}
      {inviteFlow && (
        <div
          className={`mx-auto mb-8 max-w-lg text-center md:mb-10 ${inviteEventHeaderClassName}`}
        >
          <p className={inviteNameEyebrowClassName}>Event details</p>
          <div className="mx-auto mt-4 h-px w-20 bg-gradient-to-r from-transparent via-[#C6A36A] to-transparent" />
        </div>
      )}
      <div className={`mx-auto max-w-6xl space-y-8 ${inviteFlow ? "" : "mt-14"}`}>
        {EVENTS.map((ev, i) => (
          <article
            key={ev.id}
            className={`grid overflow-hidden rounded-3xl md:grid-cols-2 md:min-h-[calc(240px+10cm)] ${
              inviteFlow
                ? "invite-event-card border border-white/30 bg-transparent shadow-none max-md:border-white/25"
                : "border border-sand/80 bg-ivory-warm/95 shadow-luxury"
            } ${i % 2 === 1 ? "md:[direction:rtl]" : ""}`}
            {...(inviteFlow ? {} : { "data-reveal": true })}
          >
            <div
              className={
                inviteFlow
                  ? "invite-event-media relative flex min-h-[min(340px,52vh)] items-stretch justify-center bg-transparent p-4 md:min-h-[calc(240px+10cm)] md:p-6 md:[direction:ltr]"
                  : "relative min-h-[calc(200px+10cm)] md:min-h-[calc(240px+10cm)] md:[direction:ltr]"
              }
            >
              {inviteFlow ? (
                <div className={inviteEventMediaShellClassName}>
                  <img
                    src={ev.image}
                    alt=""
                    className={inviteEventMediaImageClassName}
                    loading={ev.id === "wedding" ? "eager" : "lazy"}
                    decoding="async"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/[0.06] via-transparent to-[#0c1624]/20"
                    aria-hidden
                  />
                </div>
              ) : (
                <img
                  src={ev.image}
                  alt=""
                  className="absolute inset-0 h-full w-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
              )}
            </div>
            <div
              className={`flex flex-col justify-center p-8 md:p-10 md:[direction:ltr] ${
                inviteFlow
                  ? `invite-event-copy ${inviteEventClearPanelClassName} md:border-l md:border-white/25`
                  : ""
              }`}
            >
              {ev.statusLabel && (
                <p
                  className={
                    inviteFlow
                      ? inviteEventStatusClassName
                      : "text-[0.65rem] font-medium uppercase tracking-[0.28em] text-turquoise"
                  }
                >
                  {ev.statusLabel}
                </p>
              )}
              <p
                className={`${
                  inviteFlow
                    ? inviteEventDateClassName
                    : "text-xs uppercase tracking-[0.28em] text-champagne"
                } ${ev.statusLabel ? "mt-2" : ""}`}
              >
                {ev.date}
              </p>
              <h3
                className={`mt-2 text-2xl md:text-[1.65rem] ${
                  inviteFlow ? inviteEventTitleClassName : "font-display text-ocean-deep"
                }`}
              >
                {ev.title}
              </h3>
              <p
                className={`mt-2 ${
                  inviteFlow ? inviteEventLogisticsClassName : "text-sm leading-snug text-ocean/90"
                }`}
              >
                {ev.logistics}
              </p>
              <p
                className={`mt-4 ${
                  inviteFlow
                    ? inviteEventDescriptionClassName
                    : "text-sm leading-relaxed text-ocean-deep/85"
                }`}
              >
                {ev.description}
              </p>
            </div>
          </article>
        ))}
      </div>
    </SectionShell>
  );
}

export function DestinationSection({ inviteFlow = false }: { inviteFlow?: boolean }) {
  if (inviteFlow) {
    return (
      <SectionShell id="destination" tone="transparent" seamless>
        <WeddingCountdown />
        <InviteCard onParallax>
          <p className={`text-center ${inviteNameEyebrowClassName}`}>Location</p>
          <h2 className={`section-title mt-4 text-center font-semibold ${inviteNameTitleClassName}`}>
            {WEDDING.venue.name}
          </h2>
          <div className="mx-auto mt-6 h-px w-24 bg-gradient-to-r from-transparent via-champagne/90 to-transparent" />
          <p className={`mt-8 text-center ${inviteNameBodyClassName}`}>{WEDDING.venue.address}</p>
          <p className={`mt-6 text-center ${inviteCardSubtextClassName}`}>
            Our families welcome you at KVD Mahal for muhurtham and celebration. We recommend arriving
            the evening before the ceremony.
          </p>
          <div className="mt-10 flex justify-center">
            <a
              href={weddingVenueMapsUrl()}
              target="_blank"
              rel="noreferrer"
              className={inviteCardButtonClassName}
            >
              Open maps
            </a>
          </div>
        </InviteCard>
      </SectionShell>
    );
  }

  return (
    <SectionShell id="destination" tone="dark">
      <div className="grid items-center gap-10 md:grid-cols-2">
        <div>
          <p className="eyebrow text-champagne" data-reveal>
            Destination
          </p>
          <h2 className="section-title mt-4 text-ivory-warm" data-reveal>
            {WEDDING.venue.name}
          </h2>
          <p className="mt-4 text-ivory-warm/85" data-reveal>
            {WEDDING.venue.address}
          </p>
          <p className="mt-6 text-sm leading-relaxed text-ivory-warm/75" data-reveal>
            Our families welcome you at KVD Mahal for muhurtham and celebration. Plan travel early —
            we recommend arriving the evening before the ceremony.
          </p>
          <a
            href={weddingVenueMapsUrl()}
            target="_blank"
            rel="noreferrer"
            className="btn-luxury mt-8 inline-flex"
            data-reveal
          >
            Directions
          </a>
        </div>
        <div className="overflow-hidden rounded-3xl" data-reveal>
          <img
            src="/assets/wedding/wedding-venue.jpg"
            alt=""
            className="h-72 w-full object-cover md:h-[420px]"
            loading="lazy"
          />
        </div>
      </div>
    </SectionShell>
  );
}

function ProtectedGalleryTile({
  src,
  alt,
  reveal,
  storyFlow = false,
  seaIndex = 0,
}: {
  src: string;
  alt: string;
  reveal?: boolean;
  storyFlow?: boolean;
  seaIndex?: number;
}) {
  const seaVariant = seaIndex % 7;

  if (storyFlow) {
    return (
      <div
        className={`gallery-sea-frame gallery-sea-glass gallery-sea-frame--${seaVariant} gallery-protected relative`}
        onContextMenu={(e) => e.preventDefault()}
      >
        <img
          src={src}
          alt={alt}
          className="gallery-protected__img gallery-sea-frame__photo"
          loading="lazy"
          decoding="async"
          draggable={false}
          onDragStart={(e) => e.preventDefault()}
        />
        <div
          className="absolute inset-0 z-[1] touch-manipulation rounded-[inherit]"
          aria-hidden
          onContextMenu={(e) => e.preventDefault()}
        />
      </div>
    );
  }

  return (
    <div
      className="gallery-protected relative mb-4 block w-full overflow-hidden rounded-2xl ring-1 ring-white/15"
      onContextMenu={(e) => e.preventDefault()}
      {...(reveal ? { "data-reveal": true } : {})}
    >
      <img
        src={src}
        alt={alt}
        className="gallery-protected__img w-full object-cover"
        loading="lazy"
        decoding="async"
        draggable={false}
        onDragStart={(e) => e.preventDefault()}
      />
      <div
        className="absolute inset-0 z-[1] touch-manipulation"
        aria-hidden
        onContextMenu={(e) => e.preventDefault()}
      />
    </div>
  );
}

export function GallerySection({ storyFlow = false }: { storyFlow?: boolean }) {
  return (
    <SectionShell id="gallery" tone={storyFlow ? "sea" : "light"} storyFlow={storyFlow}>
      {storyFlow && (
        <div className="mx-auto mb-6 max-w-3xl bg-transparent text-center md:mb-8">
          <p className={`eyebrow ${storyOceanEyebrowClassName}`}>Our love story</p>
          <h2 className={storyOceanSectionTitleClassName}>Gallery</h2>
          <p className={`mt-3 text-sm ${storyOceanMutedClassName}`}>
            Memories drifting on the tide — scroll the shore with us.
          </p>
        </div>
      )}
      {!storyFlow && (
        <>
          <p className="eyebrow" data-reveal>
            Gallery
          </p>
          <h2 className="section-title mt-4" data-reveal>
            Moments we treasure
          </h2>
        </>
      )}
      <div
        className={
          storyFlow
            ? "gallery-protected-grid gallery-sea-grid mx-auto mt-2 max-w-[min(100%,22rem)] grid grid-cols-2 justify-items-center gap-3 px-1 sm:max-w-xl sm:gap-4 md:max-w-4xl md:grid-cols-3 md:gap-5 lg:max-w-5xl"
            : `gallery-protected-grid columns-1 gap-4 sm:columns-2 lg:columns-3 mt-12`
        }
        onContextMenu={(e) => e.preventDefault()}
      >
        {GALLERY.map((g, index) => (
          <ProtectedGalleryTile
            key={g.src}
            src={g.src}
            alt={g.alt}
            reveal={!storyFlow}
            storyFlow={storyFlow}
            seaIndex={index}
          />
        ))}
      </div>
    </SectionShell>
  );
}

export function RsvpSection({ storyFlow = false }: { storyFlow?: boolean }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [attending, setAttending] = useState<"yes" | "no">("yes");
  const [guests, setGuests] = useState("1");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [activationHint, setActivationHint] = useState(false);

  const handleRsvpSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    setActivationHint(false);
    setSubmitting(true);
    const result = await submitRsvp({
      name,
      contact: email,
      attending,
      guests: attending === "yes" ? guests : "0",
      message,
    });
    setSubmitting(false);
    if (result.ok) {
      setSubmitted(true);
      return;
    }
    setSubmitError(result.error);
    if (!result.ok && result.needsActivation) {
      setActivationHint(true);
    }
  };

  return (
    <SectionShell id="rsvp" tone={storyFlow ? "sea" : "cream"} storyFlow={storyFlow}>
      <div className={storyFlow ? `mx-auto max-w-xl ${storyOceanPanelClassName}` : ""}>
      <p
        className={storyFlow ? `eyebrow ${storyOceanEyebrowClassName}` : "eyebrow"}
        {...(storyFlow ? {} : { "data-reveal": true })}
      >
        RSVP
      </p>
      <h2
        className={storyFlow ? storyOceanSectionTitleClassName : "section-title mt-4"}
        {...(storyFlow ? {} : { "data-reveal": true })}
      >
        Share your blessings
      </h2>
      <p
        className={`mt-4 max-w-xl ${storyFlow ? storyOceanMutedClassName : "text-ocean-deep/85"}`}
        {...(storyFlow ? {} : { "data-reveal": true })}
      >
        Send response — we get an email right away and will confirm with you soon.
      </p>

      {submitted ? (
        <p className="mt-10 font-display text-2xl text-champagne" data-reveal>
          நன்றி — thank you, {name || "friend"}. We cannot wait to see you!
        </p>
      ) : (
        <form className="mt-10 max-w-xl space-y-5" onSubmit={(e) => void handleRsvpSubmit(e)} data-reveal>
          <Field label="Your name" storyFlow={storyFlow}>
            <input required value={name} onChange={(e) => setName(e.target.value)} className="field" />
          </Field>
          <Field label="Email or phone" storyFlow={storyFlow}>
            <input
              required
              type="text"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="field"
            />
          </Field>
          <Field label="Attending?" storyFlow={storyFlow}>
            <select
              value={attending}
              onChange={(e) => setAttending(e.target.value as "yes" | "no")}
              className="field"
            >
              <option value="yes">Joyfully attending</option>
              <option value="no">Sending love from afar</option>
            </select>
          </Field>
          {attending === "yes" && (
            <Field label="Number of guests" storyFlow={storyFlow}>
              <select value={guests} onChange={(e) => setGuests(e.target.value)} className="field">
                {[1, 2, 3, 4, 5].map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </select>
            </Field>
          )}
          <Field label="Message (optional)" storyFlow={storyFlow}>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="field min-h-[100px]"
            />
          </Field>
          {submitError && (
            <p
              className={
                activationHint
                  ? storyFlow
                    ? "text-sm text-champagne [text-shadow:0_1px_10px_rgba(0,0,0,0.55)]"
                    : "text-sm text-[#7A5A28]"
                  : storyFlow
                    ? "text-sm text-red-200 [text-shadow:0_1px_8px_rgba(0,0,0,0.5)]"
                    : "text-sm text-red-800"
              }
              role="alert"
            >
              {submitError}
            </p>
          )}
          <button type="submit" className="btn-luxury w-full md:w-auto" disabled={submitting}>
            {submitting ? "Sending…" : "Send response"}
          </button>
        </form>
      )}
      </div>
    </SectionShell>
  );
}

export function FinaleSection({ onRsvp }: { onRsvp: () => void }) {
  return (
    <section id="finale" className="relative min-h-[85vh] overflow-hidden">
      <img
        src="/assets/sky/sky-sunset.jpg"
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-midnight/90 via-ocean-deep/50 to-transparent" />
      <div className="relative z-10 flex min-h-[85vh] flex-col items-center justify-end px-6 pb-24 text-center md:pb-32">
        <div className="flex items-end justify-center gap-2 md:gap-4">
          <img
            src="/assets/characters/groom.png"
            alt=""
            className="h-[38vh] max-h-[360px] w-auto object-contain drop-shadow-2xl"
          />
          <img
            src="/assets/characters/bride.png"
            alt=""
            className="h-[38vh] max-h-[360px] w-auto object-contain drop-shadow-2xl"
          />
        </div>
        <p className="mt-10 font-display text-2xl text-ivory-warm md:text-4xl" data-reveal>
          {CINEMATIC_COPY.finale}
        </p>
        <button type="button" onClick={onRsvp} className="btn-luxury mt-10" data-reveal>
          RSVP
        </button>
      </div>
    </section>
  );
}

function SectionShell({
  id,
  tone,
  seamless = false,
  storyFlow = false,
  children,
}: {
  id: string;
  tone: "light" | "dark" | "cream" | "transparent" | "sea";
  seamless?: boolean;
  storyFlow?: boolean;
  children: ReactNode;
}) {
  if (storyFlow || tone === "sea") {
    return (
      <section id={id} className="scroll-mt-28 border-0 bg-transparent text-ivory-warm">
        <div className={sectionClass}>{children}</div>
      </section>
    );
  }

  const bg =
    tone === "dark"
      ? "bg-midnight text-ivory-warm"
      : tone === "transparent"
        ? "bg-transparent text-ocean-deep"
        : tone === "cream"
          ? "bg-sand/30 text-ocean-deep"
          : "bg-ivory-warm text-ocean-deep";
  return (
    <section
      id={id}
      className={`${bg} ${seamless ? "border-0" : "border-t border-white/10"}`}
    >
      <div className={seamless ? inviteSectionClass : sectionClass}>{children}</div>
    </section>
  );
}

function Field({
  label,
  children,
  storyFlow = false,
}: {
  label: string;
  children: ReactNode;
  storyFlow?: boolean;
}) {
  return (
    <label className="block text-sm">
      <span
        className={`mb-1 block text-xs uppercase tracking-[0.2em] ${
          storyFlow ? "text-champagne [text-shadow:0_1px_10px_rgba(0,0,0,0.55)]" : "text-ocean/80"
        }`}
      >
        {label}
      </span>
      {children}
    </label>
  );
}
