/** Page 1 — exact quote from shared engagement invitation */
export const ENGAGEMENT = {
  quote:
    "Gravity brought us together, 11 years of love, now a promise of forever.",
  groom: "Velu",
  bride: "Priya",
  venue: {
    mapsQuery:
      "Solaimalai Sudha Suyambu Mahal Mela Anupanadi Madurai PSA Mahal Street",
  },
} as const;

export const WEDDING = {
  groom: ENGAGEMENT.groom,
  bride: ENGAGEMENT.bride,
  dateLabel: "Wedding Date",
  date: "10 February 2027",
  mapsQuery: ENGAGEMENT.venue.mapsQuery,
} as const;

export const PAGE_COPY = {
  page3: {
    title: "Hand in Hand",
    caption:
      "Standing together in the shallows — scroll down to run with us toward the shore.",
  },
  page4: {
    title: "Towards You",
    caption: "Running through the shallows, always facing you.",
  },
  page5: {
    title: "Every Step, a Splash",
    caption: "Where feet meet the sea, the water answers.",
  },
  page6: {
    title: "Onto the Beach",
    caption: "From turquoise waves to warm sand, still running home to you.",
  },
  page4Family: {
    message:
      "With the blessings, love and happiness of our families, we have decided to begin this beautiful journey together. Our marriage is taking place with the consent and support of our families.",
  },
  page5Invite: {
    message:
      "Together with our families, we warmly invite you to celebrate our wedding and bless us as we begin a new chapter of life.",
  },
  page7: {
    message:
      "Your presence, love and blessings will make our special day even more memorable. We look forward to celebrating with you!",
    signOff: "With Love,",
    familyLine: "With the blessings and consent of our families",
    inviteLine: "We are delighted to invite you to celebrate our wedding.",
    specialMessage:
      "Our marriage is a beautiful decision made with the blessings and consent of our families. With their love, support and happiness, we are beginning a new journey together. We warmly invite you to be part of our special day and bless us as we begin this beautiful chapter of life.",
  },
} as const;

export const mapsUrl = (query: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

export const PAGE_IDS = [
  "page-1",
  "page-2",
  "page-3",
  "page-4",
  "page-5",
  "page-6",
  "page-7",
] as const;