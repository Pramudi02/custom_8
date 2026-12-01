"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { Clock, MapPin, Calendar, Volume2, VolumeX } from "lucide-react";
// import { X } from "lucide-react";
import type { FamilyAnnouncement } from "@/data/roseRomanceConfig";
import GuestPersonalization, { type PersonalizedGuestProps } from "./GuestPersonalization";
import LuxuryVenueMap from "./LuxuryVenueMap";
// import FeaturedWeddingSchedule from "./FeaturedWeddingSchedule";

interface WeddingEvent {
  title: string;
  time: string;
  location: string;
  icon: string;
}

interface TimelineStep {
  year?: string;
  title: string;
  desc: string;
}

interface RoseRomanceProps extends PersonalizedGuestProps {
  config: {
    id: string;
    occasion?: "wedding" | "engagement";
    dressCode?: string;
    contentMode?: "catalogue" | "customer";
    venue?: string;
    venueAddress?: string;
    coupleNames: [string, string];
    coupleSubtitles?: [string, string];
    familyAnnouncement?: FamilyAnnouncement;
    weddingDate: string;
    timeLabel: string;
    events: WeddingEvent[];
    timeline: TimelineStep[];
    galleryImages: string[];
    heroImage?: string;
    storyPhoto1?: string;
    coverTitle?: string;
    coverSubtitle?: string;
    invitationWording?: string;
    countdownTitle?: string;
    storyTitle?: string;
    storyText?: string;
    footerQuote?: string;
    mapUrl?: string;
  };
  timeLeft: { days: number; hours: number; minutes: number; seconds: number };
  musicPlaying: boolean;
  setMusicPlaying: (playing: boolean) => void;
  isEmbed?: boolean;
  showCouplePhoto?: boolean;
}

const FONT_HEAD = "var(--rose-font-head, 'Cinzel', 'Playfair Display', Georgia, serif)";
const FONT_SERIF = "var(--rose-font-serif, 'Cormorant Garamond', Georgia, serif)";

const INVITATION_TIME_ZONE = "Asia/Colombo";

function parseInvitationDate(value: string) {
  const trimmedValue = value.trim();
  const normalizedValue = /^\d{4}-\d{2}-\d{2}$/.test(trimmedValue)
    ? `${trimmedValue}T00:00:00+05:30`
    : /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(?::\d{2}(?:\.\d+)?)?$/.test(trimmedValue)
      ? `${trimmedValue}+05:30`
      : trimmedValue;
  const date = new Date(normalizedValue);

  return Number.isNaN(date.getTime()) ? null : date;
}

function formatInvitationDate(value: string, options: Intl.DateTimeFormatOptions, fallback = "") {
  const date = parseInvitationDate(value);
  return date
    ? new Intl.DateTimeFormat("en-US", { ...options, timeZone: INVITATION_TIME_ZONE }).format(date)
    : fallback;
}

function getOrdinalSuffix(day: number) {
  const remainder = day % 100;
  if (remainder >= 11 && remainder <= 13) return "th";
  if (day % 10 === 1) return "st";
  if (day % 10 === 2) return "nd";
  if (day % 10 === 3) return "rd";
  return "th";
}

const CardFrameCorners = ({ size = 14 }: { size?: number }) => (
  <span aria-hidden="true" className="pointer-events-none">
    <span style={{ position: "absolute", width: `${size}px`, height: `${size}px`, top: "10px", left: "10px", borderTop: "1.5px solid rgba(183, 110, 121, 0.75)", borderLeft: "1.5px solid rgba(183, 110, 121, 0.75)", borderTopLeftRadius: "3px" }} />
    <span style={{ position: "absolute", width: `${size}px`, height: `${size}px`, top: "10px", right: "10px", borderTop: "1.5px solid rgba(183, 110, 121, 0.75)", borderRight: "1.5px solid rgba(183, 110, 121, 0.75)", borderTopRightRadius: "3px" }} />
    <span style={{ position: "absolute", width: `${size}px`, height: `${size}px`, bottom: "10px", left: "10px", borderBottom: "1.5px solid rgba(183, 110, 121, 0.75)", borderLeft: "1.5px solid rgba(183, 110, 121, 0.75)", borderBottomLeftRadius: "3px" }} />
    <span style={{ position: "absolute", width: `${size}px`, height: `${size}px`, bottom: "10px", right: "10px", borderBottom: "1.5px solid rgba(183, 110, 121, 0.75)", borderRight: "1.5px solid rgba(183, 110, 121, 0.75)", borderBottomRightRadius: "3px" }} />
  </span>
);

export default function RoseRomance({
  isEmbed = false,
  config,
  timeLeft,
  musicPlaying,
  setMusicPlaying,
  guestName,
  showCouplePhoto,
}: RoseRomanceProps) {
  const [mounted, setMounted] = useState(false);
  // const [selectedImage, setSelectedImage] = useState<string | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const showHeroImage = showCouplePhoto !== undefined ? showCouplePhoto : Boolean(config.heroImage);

  const isEngagement = config.occasion === "engagement";
  const invitationBadgeLabel = isEngagement ? "Engagement Invitation" : "Wedding Invitation";
  const primaryEvent = config.events.find((event) => /engagement|homecoming|wedding|reception/i.test(event.title)) || config.events[0];
  const weddingDay = Number(formatInvitationDate(config.weddingDate, { day: "numeric" }));
  const weddingDateLabel = weddingDay
    ? `${weddingDay}${getOrdinalSuffix(weddingDay)} ${formatInvitationDate(config.weddingDate, { month: "long" })} ${formatInvitationDate(config.weddingDate, { year: "numeric" })}`
    : config.timeLabel;
  const weddingTime = formatInvitationDate(config.weddingDate, { hour: "numeric", minute: "2-digit", hour12: true }, primaryEvent?.time || "9:00 AM");
  const venueName = config.venue?.trim() || primaryEvent?.location?.trim() || "";
  const venueAddress = config.venueAddress?.trim() || venueName;
  const eventLocation = config.contentMode === "customer"
    ? (venueName || venueAddress)
    : (primaryEvent?.location || venueName);

  const parsedWeddingDate = parseInvitationDate(config.weddingDate) || new Date();
  const toCalendarDate = (date: Date) => date.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const calendarStart = toCalendarDate(parsedWeddingDate);
  const calendarEndDate = new Date(parsedWeddingDate);
  calendarEndDate.setHours(calendarEndDate.getHours() + 5);
  const calendarEnd = toCalendarDate(calendarEndDate);
  const calendarTitle = `${config.coupleNames[0]} & ${config.coupleNames[1]} ${isEngagement ? "Engagement Ceremony" : "Wedding Celebration"}`;
  const calUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(calendarTitle)}&dates=${calendarStart}/${calendarEnd}&details=${encodeURIComponent(config.coupleSubtitles?.join(" & ") || "")}&location=${encodeURIComponent(venueAddress || eventLocation)}&ctz=Asia%2FColombo`;

  const [bgImage, setBgImage] = useState("/rose-romance/velvet-web.webp");

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setBgImage("/rose-romance/velvet-mobile.webp");
      } else {
        setBgImage("/rose-romance/velvet-web.webp");
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const styleId = "rose-foil-style";
    if (!document.getElementById(styleId)) {
      const style = document.createElement("style");
      style.id = styleId;
      style.innerHTML = `
        :root {
          --rose-font-head: 'Cinzel', Georgia, serif;
          --rose-font-serif: 'Cormorant Garamond', Georgia, serif;
        }
        @keyframes roseSheen {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        .animate-rose-shimmer {
          background-size: 220% 100%;
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          animation: roseSheen 7s ease-in-out infinite;
        }
      `;
      document.head.appendChild(style);
    }
  }, []);

  const renderAnimatedLetters = (text: string, startDelay: number, baseClass: string = "inline-block") => {
    return text.split("").map((char, index) => {
      const delay = startDelay + index * 0.04;
      return (
        <span
          key={index}
          className={baseClass + " transition-all duration-[0.7s] ease-[cubic-bezier(0.16,1,0.3,1)]"}
          style={{
            color: "#4A1525",
            opacity: mounted ? 1 : 0.9,
            transform: mounted ? "translateY(0)" : "translateY(10px)",
            filter: mounted ? "none" : "blur(2px)",
            transitionDelay: `${delay}s`,
            whiteSpace: char === " " ? "pre" : "normal",
          }}
        >
          {char}
        </span>
      );
    });
  };

  return (
    <div
      className="relative overflow-hidden overflow-x-hidden w-full min-h-screen text-center pb-28"
      style={{
        backgroundColor: "#FDF0F4",
        color: "#4A1525",
        fontFamily: FONT_SERIF,
        fontSize: "17px",
        lineHeight: "1.7",
      }}
    >
      {/* Background textures */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-cover bg-center transition-all duration-300 opacity-75"
        style={{
          backgroundImage: `radial-gradient(78% 66% at 50% 46%, rgba(255, 236, 243, 0.78), rgba(255, 228, 238, 0.48) 46%, rgba(255, 238, 244, 0.2) 68%, transparent 82%), url(${bgImage})`,
        }}
      />

      {/* Fixed Music Toggle */}
      {!isEmbed && (
        <button
          type="button"
          data-invitation-music
          onClick={() => setMusicPlaying(!musicPlaying)}
          className="fixed right-4 top-4 z-[90] grid h-11 w-11 place-items-center rounded-full transition-all duration-300 hover:scale-105 active:scale-95 sm:right-6 sm:top-6 sm:h-12 sm:w-12 border cursor-pointer"
          style={{
            background: "rgba(255, 255, 255, 0.92)",
            color: "#B76E79",
            borderColor: "rgba(183, 110, 121, 0.6)",
            boxShadow: "0 10px 24px rgba(74, 21, 37, 0.12)",
          }}
          aria-label={musicPlaying ? "Pause music" : "Play music"}
        >
          {musicPlaying ? <Volume2 className="h-5 w-5" /> : <VolumeX className="h-5 w-5" />}
        </button>
      )}

      {/* Hero Section */}
      <section id="hero" className="relative flex flex-col items-stretch overflow-hidden px-4 pt-24 pb-16 min-h-[92svh] justify-center">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0"
          style={{
            backgroundImage:
              "radial-gradient(74% 64% at 50% 46%, rgba(255, 236, 243, 0.76), rgba(255, 226, 237, 0.45) 48%, rgba(255, 235, 242, 0.16) 70%, transparent 82%), radial-gradient(62% 48% at 50% 40%, rgba(255, 214, 228, 0.48), transparent 70%)",
          }}
        />

        <div className="relative z-10 mx-auto w-full max-w-xl text-center">
          <div className="mx-auto flex flex-col items-center">
            {/* Header Badge */}
            <div className="mb-4 inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#B76E79]/50 bg-white/70 shadow-sm backdrop-blur-md">
              <span className="w-1.5 h-1.5 rounded-full bg-[#B76E79]" />
              <span className="text-[11px] uppercase tracking-[0.32em] text-[#4A1525] font-semibold" style={{ fontFamily: FONT_HEAD }}>
                {invitationBadgeLabel}
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#B76E79]" />
            </div>

            <p className="text-xs uppercase tracking-[0.42em] text-[#7E4856] mb-3" style={{ fontFamily: FONT_HEAD }}>
              {config.coverTitle || "Together with their families"}
            </p>

            {/* Couple Photo if Enabled - frameless cutout without round border */}
            {showHeroImage && (
              <div className="my-6 mx-auto flex items-center justify-center">
                <img
                  src={config.heroImage || "/rose-romance/hero.webp"}
                  alt={`${config.coupleNames[0]} & ${config.coupleNames[1]}`}
                  className="mx-auto w-full max-w-[220px] sm:max-w-[260px] md:max-w-[290px] select-none transition-all duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] object-contain"
                  style={{
                    filter: "drop-shadow(0 18px 30px rgba(74, 21, 37, 0.25))",
                    opacity: mounted ? 1 : 0,
                    transform: mounted ? "translateY(0)" : "translateY(20px)",
                  }}
                  loading="eager"
                />
              </div>
            )}

            {/* Couple Names */}
            <div className="my-3 flex flex-col items-center">
              <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-[#4A1525] leading-[1.15]" style={{ fontFamily: FONT_HEAD }}>
                {renderAnimatedLetters(config.coupleNames[0], 0.2)}
              </h1>
              <span className="my-2 text-2xl sm:text-3xl font-light italic text-[#B76E79]">&amp;</span>
              <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-[#4A1525] leading-[1.15]" style={{ fontFamily: FONT_HEAD }}>
                {renderAnimatedLetters(config.coupleNames[1], 0.5)}
              </h1>
            </div>

            {config.coupleSubtitles && (
              <p className="mt-3 text-sm text-[#7E4856] max-w-md italic tracking-wide">
                {config.coupleSubtitles[0]} &bull; {config.coupleSubtitles[1]}
              </p>
            )}

            {/* Date and Location Badge */}
            <div className="mt-8 pt-6 border-t border-[#B76E79]/35 w-full max-w-md flex flex-col items-center gap-2 text-center">
              <div className="flex items-center gap-2 text-[#4A1525] font-semibold text-base sm:text-lg">
                <Calendar className="w-4 h-4 text-[#B76E79]" />
                <span>{weddingDateLabel}</span>
              </div>
              <div className="flex items-center gap-2 text-[#7E4856] text-sm">
                <Clock className="w-4 h-4 text-[#B76E79]" />
                <span>{weddingTime}</span>
              </div>
              <div className="flex items-center gap-2 text-[#7E4856] text-sm font-medium">
                <MapPin className="w-4 h-4 text-[#B76E79]" />
                <span>{eventLocation}</span>
              </div>
            </div>

            {/* Add to Calendar Button */}
            <div className="mt-7">
              <a
                href={calUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-semibold uppercase tracking-[0.2em] transition-all duration-300 hover:scale-105 active:scale-95 shadow-md border"
                style={{
                  background: "linear-gradient(135deg, #7A1E37 0%, #4A1525 100%)",
                  color: "#FFFFFF",
                  borderColor: "rgba(183, 110, 121, 0.6)",
                }}
              >
                <Calendar className="w-3.5 h-3.5 text-[#FAD2E1]" />
                Add to Calendar
              </a>
            </div>
          </div>
        </div>
      </section>

      {config.familyAnnouncement && (
        <section
          id="family-announcement"
          aria-labelledby="family-announcement-title"
          className="relative z-10 px-4 py-12 sm:py-16"
        >
          <div
            className="relative mx-auto max-w-4xl rounded-[24px] border px-5 py-9 text-center sm:px-12 sm:py-12"
            style={{
              background: "linear-gradient(160deg, rgba(255, 255, 255, 0.94), rgba(254, 245, 247, 0.9))",
              backdropFilter: "blur(14px)",
              WebkitBackdropFilter: "blur(14px)",
              border: "1.5px solid rgba(183, 110, 121, 0.4)",
              boxShadow: "0 24px 50px -28px rgba(74, 21, 37, 0.15), 0 0 34px -18px rgba(183, 110, 121, 0.2)",
            }}
          >
            <CardFrameCorners size={14} />
            <div className="mx-auto grid max-w-2xl grid-cols-2 divide-x divide-[#B76E79]/40">
              {config.familyAnnouncement.families.map((family, index) => (
                <div key={family.names[0]} className={index === 0 ? "pr-3 sm:pr-8" : "pl-3 sm:pl-8"}>
                  <p className="text-sm text-[#7E7460] sm:text-base" style={{ fontFamily: FONT_SERIF }}>
                    {family.salutation}
                  </p>
                  {family.names.map((name) => (
                    <p
                      key={name}
                      className="mt-1 text-[0.8rem] font-semibold leading-snug text-[#B76E79] sm:text-lg"
                      style={{ fontFamily: FONT_SERIF }}
                    >
                      {name}
                    </p>
                  ))}
                </div>
              ))}
            </div>

            <div className="mx-auto my-8 h-px w-20 bg-[#B76E79]/40 sm:my-10" />
            <h2
              id="family-announcement-title"
              className="mx-auto max-w-2xl text-lg font-medium uppercase leading-relaxed tracking-[0.12em] text-[#B76E79] sm:text-2xl sm:tracking-[0.16em]"
              style={{ fontFamily: FONT_SERIF }}
            >
              We joyfully announce the engagement of our children
            </h2>

            <div className="mt-8 space-y-3 sm:mt-10 sm:space-y-5">
              {config.familyAnnouncement.coupleFullNames.map((name, index) => (
                <React.Fragment key={name}>
                  {index === 1 && (
                    <p className="font-serif text-4xl italic leading-none text-[#B76E79]" aria-hidden="true">
                      &amp;
                    </p>
                  )}
                  <div className="flex flex-col items-center">
                    <p
                      className="text-[2.65rem] leading-tight text-[#B76E79] sm:text-6xl"
                      style={{ fontFamily: "'Pinyon Script', 'Great Vibes', cursive" }}
                    >
                      {name}
                    </p>
                    <span className="mt-2 inline-flex min-h-10 items-center border border-[#B76E79]/60 px-5 text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-[#7E7460] sm:mt-3 sm:px-7 sm:text-xs">
                      {config.familyAnnouncement?.roles[index]}
                    </span>
                  </div>
                </React.Fragment>
              ))}
            </div>
            <Image
              src="/rose-romance/rings.webp"
              alt="A pair of gold engagement rings"
              width={512}
              height={512}
              className="mx-auto mt-3 h-28 w-28 object-contain sm:mt-4 sm:h-36 sm:w-36"
            />
          </div>
        </section>
      )}

      {/* Love Story Section */}
      <section id="our-story" className="py-16 sm:py-20 px-4 relative z-10">
        <div
          className="max-w-3xl mx-auto rounded-[24px] border p-8 sm:p-12 text-center relative"
          style={{
            background: "linear-gradient(160deg, rgba(255, 255, 255, 0.94), rgba(254, 245, 247, 0.9))",
            backdropFilter: "blur(14px)",
            WebkitBackdropFilter: "blur(14px)",
            border: "1.5px solid rgba(183, 110, 121, 0.4)",
            boxShadow: "0 24px 50px -28px rgba(74, 21, 37, 0.15), 0 0 34px -18px rgba(183, 110, 121, 0.2)",
          }}
        >
          <CardFrameCorners size={14} />
          <p className="text-[10px] tracking-[0.45em] uppercase font-bold text-[#B76E79]" style={{ fontFamily: FONT_HEAD }}>
            Chapter of Us
          </p>
          <h2
            className="text-3xl sm:text-4xl font-bold mt-2 animate-rose-shimmer"
            style={{
              backgroundImage: "linear-gradient(103deg, #4A1525 0%, #B76E79 35%, #D48C9A 65%, #4A1525 100%)",
              fontFamily: FONT_HEAD,
            }}
          >
            Our Story
          </h2>
          <div className="mt-4 mb-8 flex justify-center">
            <span className="h-px w-24 bg-[#B76E79]/50" />
          </div>

          <div className="space-y-6 text-[#4A1525] text-base sm:text-lg leading-relaxed font-serif max-w-xl mx-auto">
            {config.storyText && config.storyText.trim() ? (
              config.storyText
                .split(/\n\s*\n/)
                .map((paragraph) => paragraph.trim())
                .filter(Boolean)
                .map((paragraph, idx) => (
                  <p key={idx} className="text-[#7E4856] text-base sm:text-lg leading-relaxed">
                    {paragraph}
                  </p>
                ))
            ) : config.timeline && config.timeline.length > 0 ? (
              config.timeline.map((step, idx) => (
                <div key={idx} className="space-y-1">
                  {step.year && step.year.trim() && (
                    <span className="block text-xs uppercase tracking-widest font-semibold" style={{ color: "#B76E79", fontFamily: FONT_HEAD }}>
                      {step.year}
                    </span>
                  )}
                  <h3 className="font-bold text-[#4A1525] text-lg sm:text-xl" style={{ fontFamily: FONT_HEAD }}>
                    {step.title}
                  </h3>
                  <p className="text-[#7E4856] text-sm sm:text-base">{step.desc}</p>
                </div>
              ))
            ) : (
              <p className="italic text-[#7E4856]">
                Like petals blooming in the warmth of spring, our love flourished gently and deeply. Join us as we embrace a lifetime of romance and laughter together.
              </p>
            )}
          </div>

          {/* Story graphic illustration */}
          <div className="relative mx-auto mt-8 flex items-center justify-center" style={{ width: "min(340px, 100%)", aspectRatio: "1 / 1" }}>
            <img
              src={config.storyPhoto1 || "/rose-romance/story.webp"}
              alt="Our Story illustration"
              className="w-full h-full object-contain select-none transition-transform duration-700 hover:scale-105"
              style={{ filter: "drop-shadow(0 14px 24px rgba(74, 21, 37, 0.12))" }}
            />
          </div>
        </div>
      </section>

      {/* Countdown Section */}
      <section id="countdown-block" className="py-12 px-6 relative z-10">
        <div
          className="max-w-2xl mx-auto rounded-[24px] border p-8 sm:p-10 text-center relative"
          style={{
            background: "linear-gradient(160deg, rgba(255, 255, 255, 0.94), rgba(254, 245, 247, 0.9))",
            backdropFilter: "blur(14px)",
            WebkitBackdropFilter: "blur(14px)",
            border: "1.5px solid rgba(183, 110, 121, 0.4)",
            boxShadow: "0 24px 50px -28px rgba(74, 21, 37, 0.15), 0 0 34px -18px rgba(183, 110, 121, 0.2)",
          }}
        >
          <CardFrameCorners size={14} />
          <p className="text-[10px] tracking-[0.45em] uppercase font-bold text-[#B76E79]" style={{ fontFamily: FONT_HEAD }}>
            {config.countdownTitle || "Counting Down"}
          </p>
          <h2
            className="text-2xl sm:text-3xl font-bold mt-2 animate-rose-shimmer"
            style={{
              backgroundImage: "linear-gradient(103deg, #4A1525 0%, #B76E79 35%, #D48C9A 65%, #4A1525 100%)",
              fontFamily: FONT_HEAD,
            }}
          >
            Until Forever Begins
          </h2>
          <p className="mt-1 text-xs italic text-[#7E4856] mb-6">Until we welcome you to our celebration</p>

          <div className="grid grid-cols-4 gap-2.5 sm:gap-4">
            {[
              { label: "Days", val: timeLeft.days },
              { label: "Hours", val: timeLeft.hours },
              { label: "Minutes", val: timeLeft.minutes },
              { label: "Seconds", val: timeLeft.seconds },
            ].map((item) => (
              <div
                key={item.label}
                className="py-4 sm:py-5 px-1 rounded-2xl border transition-transform duration-300 hover:-translate-y-1"
                style={{
                  background: "linear-gradient(135deg, rgba(255, 255, 255, 0.96) 0%, rgba(254, 240, 243, 0.9) 100%)",
                  border: "1.5px solid rgba(183, 110, 121, 0.35)",
                  boxShadow: "inset 0 1px 2px rgba(255, 255, 255, 0.8), 0 8px 18px rgba(74, 21, 37, 0.08)",
                }}
              >
                <span className="block text-2xl sm:text-4xl font-bold tabular-nums text-[#4A1525]" style={{ fontFamily: FONT_HEAD }}>
                  {String(item.val).padStart(2, "0")}
                </span>
                <span className="block text-[9px] uppercase tracking-[0.24em] mt-1 text-[#B76E79] font-semibold" style={{ fontFamily: FONT_HEAD }}>
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Schedule of Events (temporarily commented out)
      <FeaturedWeddingSchedule
        events={config.events}
        theme="rose"
        headingFont={FONT_HEAD}
        isCustomerContent={config.contentMode === "customer"}
      />
      */}

      {/* When & Where Section */}
      <section id="when-and-where" className="py-16 sm:py-20 px-4 relative z-10">
        <div className="mb-10 text-center sm:mb-14">
          <p className="mb-2 text-[0.68rem] uppercase tracking-[0.46em] font-bold" style={{ color: "#B76E79", fontFamily: FONT_HEAD }}>
            Date &amp; Venue
          </p>
          <h2
            className="mx-auto w-fit leading-tight text-3xl sm:text-4xl md:text-5xl italic animate-rose-shimmer"
            style={{
              backgroundImage: "linear-gradient(103deg, #4A1525 0%, #B76E79 35%, #D48C9A 65%, #4A1525 100%)",
              letterSpacing: "0.01em",
              fontFamily: FONT_HEAD,
            }}
          >
            When &amp; Where
          </h2>
          <div className="mt-4 flex justify-center">
            <span className="inline-flex items-center justify-center gap-2" style={{ width: "200px" }} aria-hidden="true">
              <span className="h-1 w-1 shrink-0 rotate-45" style={{ background: "#B76E79" }} />
              <span className="h-px flex-1" style={{ background: "linear-gradient(90deg, transparent, rgba(183, 110, 121, 0.9))" }} />
              <span className="relative grid h-3.5 w-3.5 shrink-0 rotate-45 place-items-center" style={{ border: "1px solid #B76E79", background: "rgba(252, 245, 246, 0.9)" }}>
                <span className="h-1.5 w-1.5 rounded-full" style={{ background: "#B76E79" }} />
              </span>
              <span className="h-px flex-1" style={{ background: "linear-gradient(90deg, rgba(183, 110, 121, 0.9), transparent)" }} />
              <span className="h-1 w-1 shrink-0 rotate-45" style={{ background: "#B76E79" }} />
            </span>
          </div>
        </div>

        <div className="mx-auto max-w-3xl flex flex-col gap-8">
          {config.events
            .filter((event) => event === primaryEvent)
            .map((event, index) => (
              <article
                key={`${event.title}-${index}`}
                className="relative rounded-[24px] border p-8 text-center sm:p-11"
                style={{
                  background: "linear-gradient(160deg, rgba(255, 255, 255, 0.94), rgba(254, 245, 247, 0.9))",
                  backdropFilter: "blur(14px)",
                  WebkitBackdropFilter: "blur(14px)",
                  border: "1.5px solid rgba(183, 110, 121, 0.4)",
                  boxShadow: "0 24px 50px -28px rgba(74, 21, 37, 0.15), 0 0 34px -18px rgba(183, 110, 121, 0.2)",
                }}
              >
                <CardFrameCorners size={14} />
                <div className="mx-auto mb-3 flex items-center justify-center">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#B76E79]/60 bg-[#B76E79]/10 text-[#B76E79] shadow-inner">
                    <Clock className="h-5 w-5 text-[#B76E79]" />
                  </span>
                </div>
                <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.38em]" style={{ color: "#B76E79", fontFamily: FONT_HEAD }}>
                  The Celebration
                </p>
                <h3
                  className="mb-5 text-2xl font-bold sm:text-3xl animate-rose-shimmer"
                  style={{
                    backgroundImage: "linear-gradient(103deg, #4A1525 0%, #B76E79 35%, #D48C9A 65%, #4A1525 100%)",
                    fontFamily: FONT_HEAD,
                  }}
                >
                  {event.title}
                </h3>

                <div className="space-y-4 text-center">
                  <div className="flex flex-col items-center justify-center gap-1 sm:flex-row sm:gap-2">
                    <span className="text-xl font-bold sm:text-2xl" style={{ color: "#4A1525" }}>
                      {weddingDateLabel}
                    </span>
                    <span className="hidden text-sm sm:inline" style={{ color: "#B76E79" }}>
                      &bull;
                    </span>
                    <span className="text-lg font-bold sm:text-xl" style={{ color: "#9B2D4B" }}>
                      {event.time}
                    </span>
                  </div>
                  {index === 0 && (
                    <p className="text-base font-medium tracking-wide sm:text-lg" style={{ color: "#4A1525" }}>
                      Dress code: {config.dressCode?.trim() || "Formal"}
                    </p>
                  )}
                </div>
              </article>
            ))}

          <LuxuryVenueMap
            location={eventLocation}
            address={venueAddress !== eventLocation ? venueAddress : undefined}
            mapQuery={venueAddress || eventLocation}
            venueTitle="Venue & Directions"
            dateLabel={weddingDateLabel}
            theme="rose"
            fontHead={FONT_HEAD}
            mapUrl={config.mapUrl}
          />
        </div>
      </section>

      {/* Gallery Section (temporarily commented out)
      {config.galleryImages && config.galleryImages.length > 0 && (
        <section id="gallery" className="py-16 sm:py-20 px-4 relative z-10">
          <div className="mb-10 text-center sm:mb-14">
            <p className="mb-2 text-[0.68rem] uppercase tracking-[0.46em] font-bold" style={{ color: "#B76E79", fontFamily: FONT_HEAD }}>
              Treasured Moments
            </p>
            <h2
              className="mx-auto w-fit leading-tight text-3xl sm:text-4xl md:text-5xl italic animate-rose-shimmer"
              style={{
                backgroundImage: "linear-gradient(103deg, #4A1525 0%, #B76E79 35%, #D48C9A 65%, #4A1525 100%)",
                letterSpacing: "0.01em",
                fontFamily: FONT_HEAD,
              }}
            >
              Gallery
            </h2>
            <div className="mt-4 flex justify-center">
              <span className="h-px w-24 bg-[#B76E79]/50" />
            </div>
          </div>

          <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
            {config.galleryImages.map((imgSrc, idx) => (
              <div
                key={idx}
                onClick={() => setSelectedImage(imgSrc)}
                className="group relative aspect-square overflow-hidden rounded-2xl border cursor-pointer transition-transform duration-500 hover:scale-[1.02]"
                style={{ borderColor: "rgba(183, 110, 121, 0.4)", boxShadow: "0 10px 24px rgba(74, 21, 37, 0.1)" }}
              >
                <img
                  src={imgSrc}
                  alt={`Moment ${idx + 1}`}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-[#4A1525]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="px-3 py-1 rounded-full bg-white/90 text-[11px] font-semibold text-[#4A1525] uppercase tracking-wider">
                    View
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
      */}

      {/* Gallery Modal (temporarily commented out)
      {selectedImage && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in"
          onClick={() => setSelectedImage(null)}
        >
          <button
            type="button"
            onClick={() => setSelectedImage(null)}
            className="absolute top-6 right-6 p-2 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
            aria-label="Close"
          >
            <X className="w-6 h-6" />
          </button>
          <img
            src={selectedImage}
            alt="Expanded moment"
            className="max-w-full max-h-[85vh] rounded-2xl object-contain shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
      */}

      {guestName && (
        <div className="pt-8 px-4 relative z-10">
          <GuestPersonalization guestName={guestName} className="mb-2" />
        </div>
      )}

      {/* Footer */}
      <footer className="pt-12 pb-6 px-4 text-center text-xs text-[#7E4856] relative z-10">
        <p className="font-serif italic">With love &amp; gratitude</p>
        <p className="font-bold text-[#4A1525] mt-1 tracking-wider" style={{ fontFamily: FONT_HEAD }}>
          {config.coupleNames[0]} &amp; {config.coupleNames[1]}
        </p>
      </footer>
    </div>
  );
}
