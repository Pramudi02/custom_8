"use client";

import { Suspense, useCallback, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import RoseRomance from "@/components/templates/RoseRomance";
import { normalizeGuestName } from "@/components/templates/GuestPersonalization";
import { ROSE_ROMANCE_CONFIG } from "@/data/roseRomanceConfig";

function normalizeInvitationDate(value: string) {
  const trimmedValue = value.trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(trimmedValue)) return `${trimmedValue}T00:00:00+05:30`;
  if (/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(?::\d{2}(?:\.\d+)?)?$/.test(trimmedValue)) return `${trimmedValue}+05:30`;
  return trimmedValue;
}

function calculateTimeLeft(weddingDate: string) {
  const target = new Date(normalizeInvitationDate(weddingDate)).getTime();
  if (Number.isNaN(target)) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  const distance = Math.max(target - Date.now(), 0);
  return {
    days: Math.floor(distance / (1000 * 60 * 60 * 24)),
    hours: Math.floor((distance / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((distance / (1000 * 60)) % 60),
    seconds: Math.floor((distance / 1000) % 60),
  };
}

function RosePetalsCanvas({ active }: { active: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number | null>(null);

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const W = canvas.width;
    const H = canvas.height;
    const colors = ["#e8a0a0", "#f4c2c2", "#f9d5d3", "#f7b7a3", "#f0c490", "#e8c680"];

    const particles = Array.from({ length: 35 }, () => ({
      x: Math.random() * W,
      y: -Math.random() * H * 0.5,
      size: 8 + Math.random() * 16,
      speedX: -0.6 + Math.random() * 1.2,
      speedY: 0.8 + Math.random() * 1.4,
      rotation: Math.random() * Math.PI * 2,
      rotSpeed: -0.04 + Math.random() * 0.08,
      alpha: 0.55 + Math.random() * 0.35,
      color: colors[Math.floor(Math.random() * colors.length)],
    }));

    let frame = 0;

    function tick() {
      if (!ctx) return;
      ctx.clearRect(0, 0, W, H);
      frame++;
      for (const p of particles) {
        p.x += p.speedX + Math.sin(frame * 0.012 + p.y * 0.01) * 0.35;
        p.y += p.speedY;
        p.rotation += p.rotSpeed;
        if (p.y > H + 30) {
          p.y = -30;
          p.x = Math.random() * W;
        }
        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.ellipse(0, 0, p.size * 0.5, p.size, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      rafRef.current = requestAnimationFrame(tick);
    }

    tick();
  }, []);

  useEffect(() => {
    if (!active) {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext("2d");
        ctx?.clearRect(0, 0, canvas.width, canvas.height);
      }
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);
    draw();

    return () => {
      window.removeEventListener("resize", resize);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [active, draw]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 30,
        pointerEvents: "none",
      }}
    />
  );
}

function RoseRomanceOpeningGate({
  opened,
  onOpen,
}: {
  opened: boolean;
  onOpen: () => void;
}) {
  const [isOpening, setIsOpening] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const config = ROSE_ROMANCE_CONFIG;

  return (
    <div
      className={`opening-gate ${opened ? "opening-gate--opened" : ""}`}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 80,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        transition: "transform 1.2s cubic-bezier(0.77, 0, 0.175, 1), opacity 1.2s ease",
        transform: opened ? "translateY(-100%)" : "translateY(0)",
        opacity: opened ? 0 : 1,
        overflow: "hidden",
        backgroundColor: "#FCF5F6",
      }}
      aria-hidden={opened}
    >
      <video
        ref={videoRef}
        src={config.introVideoUrl}
        poster={config.introVideoPoster}
        muted
        playsInline
        className="absolute inset-0 h-full w-full object-cover z-0"
        onEnded={onOpen}
      />

      {/* Gradient and Border Overlays */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[26vh] z-[1]"
        style={{ background: "linear-gradient(180deg, rgba(255, 255, 255, 0.78), transparent)" }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[36vh] z-[1]"
        style={{ background: "linear-gradient(0deg, rgba(255, 255, 255, 0.85), transparent)" }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 sm:inset-7 z-[1]"
        style={{ border: "1px solid rgba(176, 138, 63, 0.32)" }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 inset-y-0 z-[1]"
        style={{ background: "radial-gradient(120% 90% at 50% 50%, transparent 55%, rgba(255, 255, 255, 0.45) 100%)" }}
      />

      {/* Subtle Skip button visible while video is actively playing */}
      {isOpening && !opened && (
        <button
          type="button"
          onClick={onOpen}
          className="absolute top-5 right-5 z-20 inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-[11px] font-semibold tracking-widest uppercase transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer backdrop-blur-md"
          style={{
            background: "rgba(0, 0, 0, 0.45)",
            border: "1px solid rgba(255, 255, 255, 0.3)",
            color: "#FFF0DF",
            boxShadow: "0 4px 14px rgba(0, 0, 0, 0.35)",
          }}
          aria-label="Skip opening animation"
        >
          Skip &rarr;
        </button>
      )}

      {/* Clickable Content Overlay */}
      <button
        type="button"
        aria-label="Tap to open the invitation"
        className={`absolute inset-0 flex h-full w-full cursor-pointer flex-col items-center justify-between px-6 py-10 text-center sm:py-14 z-10 transition-opacity duration-700 ${
          isOpening ? "opacity-0 pointer-events-none" : "opacity-100"
        }`}
        onClick={() => {
          setIsOpening(true);
          const v = videoRef.current;
          if (v) {
            v.play().catch(() => {
              onOpen();
            });
            const durationSec = v.duration && !Number.isNaN(v.duration) && v.duration > 0 ? v.duration : 15;
            const fallbackMs = Math.max(durationSec * 1000 + 800, 5000);
            const timer = setTimeout(() => {
              onOpen();
            }, fallbackMs);
            v.onended = () => {
              clearTimeout(timer);
              onOpen();
            };
          } else {
            onOpen();
          }
        }}
      >
        <span aria-hidden="true" />
        <div className="relative z-[1] flex flex-col items-center gap-3">
          <h2
            className="leading-tight text-[#1F1E1D]"
            style={{
              fontFamily: "'Playfair Display', 'Cinzel', Georgia, serif",
              fontStyle: "normal",
              fontWeight: 600,
              fontSize: "clamp(2.1rem, 8.5vw, 3.6rem)",
              letterSpacing: "0.02em",
              textShadow: "0 6px 18px rgba(255, 255, 255, 0.9)",
            }}
          >
            {config.coupleNames[0]}{" "}
            <span
              style={{
                color: "#D4AF37",
                fontFamily: "'Pinyon Script', 'Great Vibes', cursive",
                fontStyle: "normal",
                fontSize: "1.25em",
                marginInline: "0.25em",
                textShadow: "0 0 16px rgba(212, 175, 55, 0.65), 0 2px 8px rgba(0, 0, 0, 0.8)",
              }}
            >
              &amp;
            </span>{" "}
            {config.coupleNames[1]}
          </h2>

          <div
            className="my-0.5 h-px w-20"
            style={{
              background: "linear-gradient(90deg, transparent, rgba(212, 175, 55, 0.85), transparent)",
            }}
          />

          <span
            className="mt-3 inline-flex items-center gap-2 rounded-full px-7 py-3 text-[0.68rem] uppercase tracking-[0.3em] font-bold cursor-pointer transition-all duration-300 hover:scale-105 active:scale-95 shadow-xl"
            style={{
              background: "linear-gradient(135deg, #D4AF37 0%, #FFF3CC 50%, #B8860B 100%)",
              color: "#2A1D0B",
              border: "1px solid rgba(255, 240, 200, 0.8)",
              boxShadow: "0 10px 26px rgba(184, 134, 11, 0.4), inset 0 1px 1px rgba(255, 255, 255, 0.6)",
              fontFamily: "'Cinzel', Georgia, serif",
            }}
          >
            Tap to Enter
          </span>
        </div>
      </button>
    </div>
  );
}

function RoseRomancePageContent() {
  const searchParams = useSearchParams();
  const guestName = normalizeGuestName(searchParams.get("g") || searchParams.get("guest"));
  const isEmbed = searchParams.get("embed") === "1";
  const config = ROSE_ROMANCE_CONFIG;

  const [invitationOpened, setInvitationOpened] = useState(isEmbed);
  const [animActive, setAnimActive] = useState(false);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [timeLeft, setTimeLeft] = useState(() => calculateTimeLeft(config.weddingDate));
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    setTimeLeft(calculateTimeLeft(config.weddingDate));
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft(config.weddingDate));
    }, 1000);
    return () => clearInterval(timer);
  }, [config.weddingDate]);

  useEffect(() => {
    if (invitationOpened && !isEmbed) {
      const timer = setTimeout(() => setAnimActive(true), 800);
      return () => clearTimeout(timer);
    }
  }, [invitationOpened, isEmbed]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.35;
    if (musicPlaying) {
      audio.play().catch(() => {
        setMusicPlaying(false);
      });
    } else {
      audio.pause();
    }
  }, [musicPlaying]);

  useEffect(() => {
    const audio = audioRef.current;
    return () => {
      audio?.pause();
    };
  }, []);

  const handleOpen = () => {
    setInvitationOpened(true);
    if (audioRef.current && !isEmbed) {
      audioRef.current.play().then(() => setMusicPlaying(true)).catch(() => {});
    }
  };

  return (
    <div className="min-h-screen" style={{ background: "#FCF5F6", color: "#4A1525" }}>
      <audio ref={audioRef} src={config.musicUrl} loop preload="none" style={{ display: "none" }} />
      {!isEmbed && <RosePetalsCanvas active={animActive} />}
      {!isEmbed && <RoseRomanceOpeningGate opened={invitationOpened} onOpen={handleOpen} />}

      <RoseRomance
        isEmbed={isEmbed}
        guestName={guestName}
        config={config}
        timeLeft={timeLeft}
        musicPlaying={musicPlaying}
        setMusicPlaying={setMusicPlaying}
        showCouplePhoto={true}
      />
    </div>
  );
}

export default function HomePage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#FCF5F6] text-[#4A1525]">
          Loading Engagement Invitation...
        </div>
      }
    >
      <RoseRomancePageContent />
    </Suspense>
  );
}
