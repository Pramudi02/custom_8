import type { RsvpDelivery, RsvpQuestion } from "./weddingContent";

export interface WeddingEvent {
  title: string;
  time: string;
  location: string;
  icon: string;
}

export interface TimelineStep {
  year?: string;
  title: string;
  desc: string;
}

export interface FamilyAnnouncement {
  families: [
    { salutation: string; names: [string, string] },
    { salutation: string; names: [string, string] },
  ];
  coupleFullNames: [string, string];
  roles: [string, string];
}

export interface RoseRomanceConfig {
  id: string;
  name: string;
  category: "modern";
  occasion: "wedding" | "engagement";
  desc: string;
  musicUrl: string;
  animationType: "petals";
  coupleNames: [string, string];
  coupleSubtitles?: [string, string];
  familyAnnouncement?: FamilyAnnouncement;
  weddingDate: string;
  rsvpDeadline?: string;
  rsvpDelivery?: RsvpDelivery;
  rsvpWhatsappNumber?: string;
  timeLabel: string;
  dressCode?: string;
  venue?: string;
  venueAddress?: string;
  coverTitle?: string;
  coverSubtitle?: string;
  countdownTitle?: string;
  storyTitle?: string;
  storyText?: string;
  footerQuote?: string;
  mapUrl?: string;
  heroImage: string;
  storyPhoto1: string;
  introVideoUrl: string;
  introVideoPoster: string;
  galleryImages: string[];
  timeline: TimelineStep[];
  events: WeddingEvent[];
  rsvpQuestions?: RsvpQuestion[];
  contentMode: "catalogue" | "customer";
}

export const ROSE_ROMANCE_CONFIG: RoseRomanceConfig = {
  id: "rose-romance",
  name: "Rose Romance",
  category: "modern",
  occasion: "engagement",
  desc: "Romantic floral engagement invitation in blush porcelain, vintage wine, and shimmering rose gold with video gate.",
  musicUrl: "/rose-romance/music.mp3",
  animationType: "petals",
  coupleNames: ["Eranga", "Rashmi"],
  familyAnnouncement: {
    families: [
      { salutation: "Mr. & Mrs.", names: ["Sarath Wasantha", "Nalika Damayanthi"] },
      { salutation: "Mr. & Mrs.", names: ["Isuru Prabuddika", "Roshani Kosala"] },
    ],
    coupleFullNames: ["Eranga Lakshan", "Rashmi Fernando"],
    roles: ["Only Son", "Eldest Daughter"],
  },
  weddingDate: "2027-01-20T09:00:00",
  rsvpDeadline: "",
  rsvpDelivery: "local",
  rsvpWhatsappNumber: "",
  timeLabel: "Wednesday, January 20, 2027 at 9:00 AM",
  dressCode: "Formal",
  venue: "Devon Reception Hall ",
  venueAddress: "Kirillawala",
  mapUrl: "https://www.google.com/maps/search/?api=1&query=Devon%20Reception%20Hall%20Kirillawala",
  heroImage: "/rose-romance/hero.webp",
  storyPhoto1: "/rose-romance/story.webp",
  introVideoUrl: "/rose-romance/envelope-open.mp4",
  introVideoPoster: "/rose-romance/envelope-closed.webp",
  galleryImages: [
    "/royal-monarch/beach-1.webp",
    "/royal-monarch/beach-2.webp",
    "/royal-monarch/beach-3.webp",
    "/royal-monarch/beach-4.webp",
    "/royal-monarch/beach-5.webp",
    "/royal-monarch/beach-6.webp",
  ],
  storyText: [
    "Every beautiful story has a beginning, and ours started during our school days. A simple friendship slowly turned into a love that grew stronger through time, distance, and challenges. Today, we are filled with love and gratitude as we invite you to celebrate the beginning of our forever.",
    "We never knew our school friendship would become something so special. Through laughter, endless conversations, shared dreams, and little moments, we grew closer and became each other’s comfort, strength, happiness, and home. The simplest days became memories we will cherish forever.",
    "From school friends to forever partners, every moment has led us to this beautiful day. We are grateful for the journey that made our bond stronger and excited to begin this new chapter together. With love, hopes, and dreams, we look forward to a lifetime of growing together and choosing each other, always.",
  ].join("\n\n"),
  timeline: [],
  events: [
    {
      title: "Engagement Ceremony",
      time: "9:00 AM onwards",
      location: "Devon Reception Hall, Kadawatha",
      icon: "rings",
    },
  ],
  contentMode: "customer",
};
