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
  dateIso: "2027-02-10T09:30:00+05:30",
  ceremonyEndIso: "2027-02-10T10:30:00+05:30",
  dateDisplay: "Wednesday, 10 February 2027",
  muhurthamTime: "Muhurtham · 9:30 – 10:30 AM IST",
  taglineTamil: "அன்பும் அருச்சனையும்",
  venue: {
    name: "KVD Mahal",
    address: "KVD Mahal",
    mapsLink: "https://maps.app.goo.gl/Fhub3J7m9bHcnpuF7",
    mapsQuery: "KVD Mahal",
  },
  /** Host inbox — RSVP “Send response” emails go here */
  rsvpNotifyEmail: "velupvm1209@gmail.com",
  /** From FormSubmit activation email — use instead of naked email in API URL */
  rsvpFormSubmitId: "067a2f5f33af41029671b42713bb6a42",
  /**
   * Preferred: free key from https://web3forms.com (enter velupvm1209@gmail.com → copy Access Key).
   * When set, RSVP skips FormSubmit “Activate Form” entirely.
   */
  rsvpWeb3FormsAccessKey: "609c193b-bba7-4dcd-b0f2-90344f36dce5",
} as const;

export const mapsUrl = (query: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

export const weddingVenueMapsUrl = (): string => WEDDING.venue.mapsLink;

function toGoogleCalendarStamp(iso: string) {
  return iso.replace(/[-:.]/g, "").slice(0, 15);
}

export function googleCalendarUrl(): string {
  const start = toGoogleCalendarStamp(WEDDING.dateIso);
  const end = toGoogleCalendarStamp(WEDDING.ceremonyEndIso);
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: `${WEDDING.groom} & ${WEDDING.bride} Wedding`,
    dates: `${start}/${end}`,
    details: WEDDING.venue.address,
    location: WEDDING.venue.name,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}