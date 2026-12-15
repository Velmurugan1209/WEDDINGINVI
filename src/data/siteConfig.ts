import { ENGAGEMENT, mapsUrl } from "./engagementConfig";
import { WEDDING as WEDDING_CORE, googleCalendarUrl, weddingVenueMapsUrl } from "./weddingConfig";

export const BRAND = {
  title: "A Romantic Journey Beyond the Waves",
  monogram: "V · P",
  tagline: "Destination wedding",
} as const;

export const HERO_COPY = {
  line1: "Every love story has a destination.",
  line2: "Ours begins by the sea.",
  detailsCta: "You are invited",
  cta: "Enter our story",
} as const;

export const CINEMATIC_COPY = {
  destination: "Together, forever begins here.",
  finale: "Our favourite journey is better with you.",
} as const;

export const PHOTOS = {
  templeParallax: "/assets/temple/temple-parallax.png",
  templeInvite: "/assets/temple/temple-gopuram.jpg",
  beachHero: "/assets/beach/beach-hero.jpg",
  ocean: "/assets/ocean/ocean-turquoise.jpg",
  skySunset: "/assets/sky/sky-sunset.jpg",
  palms: "/assets/foreground/palm-trees.jpg",
  weddingCeremony: "/assets/wedding/wedding-ceremony.jpg",
  weddingVenue: "/assets/wedding/wedding-venue.jpg",
} as const;

export const CHARACTERS = {
  bride: "/assets/characters/bride.png",
  groom: "/assets/characters/groom.png",
} as const;

export const WEDDING = {
  ...WEDDING_CORE,
  dateShort: "10 February 2027",
  invitation:
    "With the blessings, love and happiness of our families, we joyfully invite you to celebrate our wedding by the shore and beyond.",
  quote: ENGAGEMENT.quote,
} as const;

export const LOVE_STORY = [
  {
    year: "The beginning",
    title: "Gravity brought us together",
    body: ENGAGEMENT.quote,
    image: "/assets/gallery/gallery-02.jpg",
  },
  {
    year: "Eleven years",
    title: "A promise taking shape",
    body: "Through every season we chose each other — in small gestures, long conversations, and quiet certainty.",
    image: "/assets/gallery/gallery-01.jpg",
  },
  {
    year: "Forever",
    title: "By the sea, we say yes",
    body: "Our families stand with us as we begin this beautiful chapter on the Tamil Nadu coast and at home in Madurai.",
    image: PHOTOS.weddingCeremony,
  },
] as const;

export type WeddingEventCard = {
  id: string;
  title: string;
  date: string;
  logistics: string;
  description: string;
  image: string;
  statusLabel?: string;
};

export const EVENTS: readonly WeddingEventCard[] = [
  {
    id: "engagement",
    title: "Engagement",
    statusLabel: "Celebrated",
    date: "Saturday, 23 August 2025",
    logistics: `With our families · ${WEDDING_CORE.groom} & ${WEDDING_CORE.bride}`,
    description:
      "Gravity brought us together; our engagement is complete — eleven years of love, now a promise of forever.",
    image: "/assets/events/engagement.png",
  },
  {
    id: "mehendi",
    title: "Mehendi",
    date: "Sunday, 8 February 2027",
    logistics: `Evening · ${WEDDING_CORE.venue.name}`,
    description: "An evening of henna, music and colour with close family and friends.",
    image: "/assets/events/mehandi.png",
  },
  {
    id: "wedding",
    title: "Wedding ceremony",
    date: WEDDING_CORE.dateDisplay.toUpperCase(),
    logistics: `${WEDDING_CORE.muhurthamTime} · ${WEDDING_CORE.venue.name}`,
    description: "Muhurtham and sacred vows with our families.",
    image: PHOTOS.weddingCeremony,
  },
];

export const GALLERY = [
  { src: "/assets/gallery/gallery-01.jpg", alt: "Velu and Priya together" },
  { src: "/assets/gallery/gallery-02.jpg", alt: "Couple portrait" },
  { src: "/assets/gallery/gallery-03.jpg", alt: "Velu" },
  { src: "/assets/gallery/gallery-04.jpg", alt: "Wedding celebration" },
  { src: "/assets/gallery/gallery-05.jpg", alt: "Floral detail" },
  { src: PHOTOS.weddingCeremony, alt: "Beach ceremony" },
] as const;

export const SECTION_IDS = [
  "hero",
  "cinematic",
  "invitation",
  "story",
  "countdown",
  "events",
  "destination",
  "gallery",
  "rsvp",
  "finale",
] as const;

export { mapsUrl, googleCalendarUrl, weddingVenueMapsUrl };