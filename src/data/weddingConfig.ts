/** Single source of truth — edit wedding details & stage coordinates here */

export const SCROLL = {
  trackHeightVh: 600,
  scrub: 1.2,
  acts: { sailEnd: 0.35, shoreEnd: 0.55, walkEnd: 0.8, finale: 1 },
} as const;

export const ASSETS = {
  groom: "/assets/groom.png",
  bride: "/assets/bride.png",
  coupleSeated: "/assets/couple-seated.svg",
  boatBack: "/assets/boat-back.svg",
  boatFront: "/assets/boat-front.svg",
  wavesFar: "/assets/waves-far.svg",
  wavesNear: "/assets/waves-near.svg",
  shore: "/assets/shore.svg",
  mandap: "/assets/mandap.svg",
} as const;

/** Percent / transform tuning for GSAP (mobile 9:16 stage) */
export const STAGE = {
  boat: {
    start: { xPercent: -38, yPercent: -28, scale: 0.92 },
    sailEnd: { xPercent: 14, yPercent: 6, scale: 1 },
    shoreEnd: { xPercent: 4, yPercent: 24, scale: 0.98 },
  },
  coupleWalk: {
    start: { xPercent: -8, yPercent: 28, scale: 0.72 },
    mandap: { xPercent: 2, yPercent: 8, scale: 0.88 },
  },
  shore: { off: { xPercent: 105 }, on: { xPercent: 0 } },
  waves: { driftXPercent: -35 },
} as const;

export const WEDDING = {
  groom: "Velu",
  bride: "Priya",
  introLine: "Across the tides of time…",
  dateIso: "2027-02-10T06:30:00+05:30",
  dateDisplay: "Tuesday, 10 February 2027",
  muhurthamTime: "Muhurtham · 6:30 AM IST",
  taglineTamil: "அன்பும் அருச்சனையும்",
  venue: {
    name: "Solaimalai — Sudha Suyambu Mahal",
    address: "Mela Anupanadi Housing, Madurai — 9 · PSA Mahal Street",
    mapsQuery:
      "Solaimalai Sudha Suyambu Mahal Mela Anupanadi Madurai PSA Mahal Street",
  },
} as const;

export const mapsUrl = (query: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

export function googleCalendarUrl(): string {
  const start = WEDDING.dateIso.replace(/[-:.]/g, "").slice(0, 15);
  const end = WEDDING.dateIso.replace(/[-:.]/g, "").slice(0, 15);
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: `${WEDDING.groom} & ${WEDDING.bride} Wedding`,
    dates: `${start}/${end}`,
    details: WEDDING.venue.address,
    location: WEDDING.venue.name,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}