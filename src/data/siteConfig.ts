import { ENGAGEMENT, mapsUrl } from "./engagementConfig";
import { WEDDING as WEDDING_CORE, googleCalendarUrl, weddingVenueMapsUrl } from "./weddingConfig";

export const BRAND = {
  title: "A Romantic Journey Beyond the Waves",
  monogram: "V · P",
  tagline: "Destination wedding",
} as const;

export const HERO_COPY = {
  line1: "Every love story has a destination.",
  line2: "Ours begins by the childhood.",
  detailsCta: "You are invited",
  cta: "Enter our story",
} as const;

export const CINEMATIC_COPY = {
  destination: "Together, forever begins here.",
  finale: "Our favourite journey is better with you.",
} as const;

/** Background music — files in `public/music/` */
export const WEDDING_MUSIC = {
  invite: "/music/The_metro_proposal(256k).mp3",
  story: "/music/Maara-&-Paaru-MassTamilan.fm.mp3",
} as const;

export const PHOTOS = {
  templeParallax: "/assets/temple/temple-parallax.png",
  templeInvite: "/assets/temple/temple-gopuram.jpg",
  beachHero: "/assets/beach/beach-hero.jpg",
  ocean: "/assets/ocean/ocean-turquoise.jpg",
  /** Enter our story — two parts (~90MB each) played in sequence, looped */
  storyOceanVideoParts: [
    "/assets/ocean/story-ocean-part1.mp4",
    "/assets/ocean/story-ocean-part2.mp4",
  ] as const,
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
    "With the blessings, love and happiness of our friends and families, we joyfully invite you to celebrate our wedding by the shore and beyond.",
  quote: ENGAGEMENT.quote,
} as const;

/** Empty slots on Enter our story — fill with chapters later */
export const STORY_CHAPTER_SLOTS = [
  { id: "story-slot-1", label: "Chapter 4" },
  { id: "story-slot-2", label: "Chapter 5" },
  { id: "story-slot-3", label: "Chapter 6" },
  { id: "story-slot-4", label: "Chapter 7" },
  { id: "story-slot-5", label: "Chapter 8" },
  { id: "story-slot-6", label: "Chapter 9" },
] as const;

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
    body: "Our LOVE stand with us as we begin this beautiful chapter on the Tamil Nadu coast and at home in Madurai.",
    image: PHOTOS.weddingCeremony,
  },
] as const;

/** Enter our story — full narrative (under “Our love story”) */
export const LOVE_STORY_OPENING_QUOTE =
  "We were never a perfect love story. We were two imperfect hearts, learning, breaking, forgiving, and finding their way back to each other — until love brought us here." as const;

export type LoveStoryChapter = {
  heading: string;
  paragraphs: readonly string[];
};

export const LOVE_STORY_CHAPTERS: readonly LoveStoryChapter[] = [
  {
    heading: "Where our story began — May 12, 2015",
    paragraphs: [
      "It all started on May 12, 2015, when two hearts unknowingly began a journey that would change their lives forever.",
      "We never knew where this journey would take us. We were young, full of dreams, and slowly discovering what it meant to love someone.",
      "What started as a simple connection became a story filled with memories, emotions, and a bond that time could never easily erase.",
    ],
  },
  {
    heading: "Not a perfect journey, but a love that stayed.",
    paragraphs: [
      "Our story was never like the fairytales we see around us. We had misunderstandings, arguments, ego clashes, and moments when we couldn't even understand each other.",
      "There were countless times when we walked away, thought it was over, and believed our paths had finally separated. We broke apart, came back together, lost each other, and found each other again — more times than we could ever count.",
      "Sometimes, we couldn't understand each other. Sometimes, we couldn't even understand why we kept coming back.",
      "There was always something between us that neither of us could fully understand or explain.",
      "Even when misunderstandings grew, egos stood between us, and our differences pulled us apart, something kept bringing us back together.",
      "We don't know how many times we walked away or how many times we found our way back. We couldn't always understand each other, and sometimes, we couldn't even understand the reason behind our own connection.",
      "But one thing remained beyond all our explanations — a love that neither distance nor differences could take away.",
      "Maybe it wasn't our understanding that kept bringing us together. Maybe it was a love much deeper than our understanding, a love that quietly held on to us even when we couldn't hold on to each other.",
      "And somehow, that very love brought us all the way here.",
    ],
  },
  {
    heading: "A love that brought us this far.",
    paragraphs: [
      "Years passed, and every experience became a part of who we are today. We learned that love isn't always about happiness, perfect understanding, or never fighting.",
      "Sometimes, it's about growing through difficult moments, finding your way back after losing each other, and discovering that the connection between two hearts can be stronger than their differences.",
      "We may have taken countless turns, but every road somehow led us back to each other.",
      "And today, we realise that it wasn't a perfect journey that brought us here. It was a love that refused to disappear.",
    ],
  },
  {
    heading: "From the waves to forever — February 10, 2027.",
    paragraphs: [
      "After 11 years, 8 months, and 29 days of this beautiful, complicated, unforgettable journey, we are finally ready to begin a new chapter.",
      "From the first day in 2015 to this moment, our story has carried countless emotions, memories, lessons, and dreams.",
      "Now, with our families beside us and hearts filled with hope, we are ready to turn all those years into a lifetime together.",
    ],
  },
] as const;

export const LOVE_STORY_CLOSING_LINES = [
  "We weren't a perfect love story. We were a real one.",
  "Two hearts. Countless memories. One love. Forever begins on February 10.",
] as const;

export const LOVE_STORY_ESSENCE =
  "Maybe we never understood why we kept coming back to each other. But now, we know that love was quietly leading us here, all along." as const;

export const LOVE_STORY_DATELINE = "May 12, 2015 — February 10, 2027" as const;

export const LOVE_STORY_FOOTER_TAGLINE = "A JOURNEY BEYOND THE WAVES · A PROMISE OF FOREVER" as const;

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
    image: "/assets/events/wedding.png",
  },
];

/** Encodes spaces in `public/assets/gallery/` filenames for Vercel-safe URLs */
const galleryAsset = (file: string) => `/assets/gallery/${encodeURI(file)}`;

export const GALLERY = [
  { src: galleryAsset("gallery-01.jpg"), alt: "Velu and Priya together" },
  { src: galleryAsset("gallery-02.png"), alt: "Velu and Priya portrait" },
  { src: galleryAsset("Gemini_Generated_Image (10).png"), alt: "A moment from our journey" },
  { src: galleryAsset("shared image.png"), alt: "Velu and Priya" },
  { src: galleryAsset("shared image (2).jpeg"), alt: "Together" },
  { src: galleryAsset("shared image (3).jpeg"), alt: "Memories along the way" },
  { src: galleryAsset("shared image (6).jpeg"), alt: "Our love story" },
] as const;

export const SECTION_IDS = [
  "hero",
  "invitation",
  "story",
  "gallery",
  "rsvp",
  "events",
  "destination",
] as const;

export { mapsUrl, googleCalendarUrl, weddingVenueMapsUrl };