import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, MapPin, Calendar, Clock, ChevronDown, Mail, Send } from "lucide-react";

import { INVITATION, readGuestFromUrl } from "./invitation";

const backgroundMusic = "/handawaka-various-artists.mp3";
// Paste the Web app URL from Apps Script → Deploy → Manage deployments (ends with /exec)
const googleScriptUrl =
  "https://script.google.com/macros/s/AKfycbxJQGxvyPa63q1KDj2okG1sBM-fwdyQVgEZ1mMZ2fbrwJ1R40tEDG5_EziK1CBmleaM/exec";

const publicImagePath = (fileName: string) => `/images/${fileName.replaceAll(" ", "%20")}`;
const preImagePath = (fileName: string) => `/pre/${fileName.replaceAll(" ", "%20")}`;

const PRE_IMAGES = [
  preImagePath("WhatsApp Image 2026-05-14 at 00.19.13.jpeg"),
  preImagePath("WhatsApp Image 2026-05-14 at 00.19.34 (1).jpeg"),
  preImagePath("WhatsApp Image 2026-05-14 at 00.19.34.jpeg"),
  preImagePath("WhatsApp Image 2026-05-14 at 00.19.35.jpeg"),
  preImagePath("WhatsApp Image 2026-05-14 at 00.20.09.jpeg"),
];

const HERO_BACKGROUND_IMAGE = PRE_IMAGES[4];

function LotusMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 40" className={className} aria-hidden="true">
      <path d="M32 36 C20 37 9 32 4 24 C14 23 25 28 32 36Z" fill="#DCE6D6" stroke="#5F7D5A" strokeWidth="0.9" />
      <path d="M32 36 C44 37 55 32 60 24 C50 23 39 28 32 36Z" fill="#DCE6D6" stroke="#5F7D5A" strokeWidth="0.9" />
      <path d="M32 36 C22 32 16 22 15 12 C22 15 29 24 32 36Z" fill="#F8D7DD" stroke="#C47A88" strokeWidth="0.9" />
      <path d="M32 36 C42 32 48 22 49 12 C42 15 35 24 32 36Z" fill="#F8D7DD" stroke="#C47A88" strokeWidth="0.9" />
      <path d="M32 4 C26 14 26 26 32 36 C38 26 38 14 32 4Z" fill="#F2C2CB" stroke="#C47A88" strokeWidth="0.9" />
    </svg>
  );
}

function WhatsAppIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.070-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.690.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35zM12.04 21.5h-.01a9.45 9.45 0 0 1-4.82-1.32l-.35-.21-3.58.94.96-3.49-.23-.36a9.43 9.43 0 0 1-1.45-5.04c0-5.22 4.25-9.47 9.48-9.47 2.53 0 4.91.99 6.7 2.78a9.42 9.42 0 0 1 2.77 6.7c0 5.22-4.25 9.47-9.47 9.47zm8.06-17.53A11.33 11.33 0 0 0 12.04.63C5.76.63.65 5.74.65 12.02c0 2.01.52 3.97 1.52 5.69L.55 23.630l6.05-1.59a11.36 11.36 0 0 0 5.44 1.39h.01c6.28 0 11.39-5.11 11.39-11.39 0-3.04-1.18-5.9-3.34-8.06z" />
    </svg>
  );
}

function FloatingPetals() {
  const [isLowPowerMode, setIsLowPowerMode] = useState(false);
  const [petals, setPetals] = useState<
    Array<{
      id: number;
      x: number;
      size: number;
      rotation: number;
      duration: number;
      delay: number;
      color: string;
      drift: number;
    }>
  >([]);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isMobile = window.innerWidth < 768;

    setIsLowPowerMode(reduceMotion || isMobile);

    if (reduceMotion) {
      setPetals([]);
      return;
    }

    const colors = ["#F2C2CB", "#F8D7DD", "#E8A9B5", "#B9CDB3", "#F8D7DD"];
    const petalCount = isMobile ? 10 : 18;

    const newPetals = Array.from({ length: petalCount }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      size: Math.random() * 7 + 7,
      rotation: Math.random() * 360,
      duration: Math.random() * 11 + 16,
      delay: Math.random() * 20,
      color: colors[Math.floor(Math.random() * colors.length)],
      drift: Math.random() * 24 - 12,
    }));

    setPetals(newPetals);
  }, []);

  return (
    <div className={`pointer-events-none fixed inset-0 overflow-hidden z-40 ${isLowPowerMode ? "opacity-70" : ""}`}>
      {petals.map((petal) => (
        <motion.div
          key={petal.id}
          className="absolute drop-shadow-[0_2px_10px_rgba(27,67,50,0.3)]"
          style={{ color: petal.color }}
          initial={{
            x: `${petal.x}vw`,
            y: "-10vh",
            rotate: petal.rotation,
            opacity: 0,
          }}
          animate={{
            y: "110vh",
            x: `${petal.x + petal.drift}vw`,
            rotate: petal.rotation + (isLowPowerMode ? 360 : 720),
            opacity: [0, 0.9, 0.8, 0],
          }}
          transition={{
            duration: isLowPowerMode ? petal.duration * 1.2 : petal.duration,
            repeat: Infinity,
            delay: petal.delay,
            ease: "linear",
          }}
        >
          <svg width={petal.size} height={petal.size} viewBox="0 0 24 24" fill="currentColor">
            <path d="M12,2C12,2 10,6 10,10C10,14 12,22 12,22C12,22 14,14 14,10C14,6 12,2 12,2Z" />
          </svg>
        </motion.div>
      ))}
    </div>
  );
}

function CountdownTimer({ isDark = false }: { isDark?: boolean }) {
  const targetDate = new Date(INVITATION.date.countdownTarget).getTime();
  const [timeLeft, setTimeLeft] = useState(targetDate - Date.now());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(targetDate - Date.now());
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
  const hours = Math.floor((timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);

  const stats = [
    { label: "Days", value: days },
    { label: "Hours", value: hours },
    { label: "Minutes", value: minutes },
    { label: "Seconds", value: seconds },
  ];

  return (
    <div className="flex flex-wrap gap-2 sm:gap-4 md:gap-8 justify-center w-full max-w-4xl mx-auto mt-8 md:mt-16 z-20 px-2">
      {stats.map((stat, i) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.15, type: "spring", stiffness: 80 }}
          className="relative group"
        >
          <div
            className={`relative w-[5.5rem] h-[8.5rem] sm:w-24 sm:h-32 md:w-28 md:h-40 rounded-t-full rounded-b-lg border-[1.5px] shadow-sm flex flex-col items-center pt-3 pb-2 transition-all duration-700 group-hover:-translate-y-2 ${isDark ? "bg-[#FBF1F3]/70 backdrop-blur-md border-[#E3A9B3]/40" : "bg-white border-[#E3A9B3]/30"}`}
          >
            <div className={`absolute inset-1.5 rounded-t-full rounded-b-[4px] border border-[#E3A9B3]/40 pointer-events-none`} />

            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#E3A9B3" strokeWidth="1.2" className="mt-1 sm:mt-2 z-10">
               <path d="M12 4C12 4 9 9 9 13C9 16 12 19 12 19C12 19 15 16 15 13C15 9 12 4 12 4Z" />
               <path d="M12 4C12 4 5 8 5 13C5 17 9 19 9 19" />
               <path d="M12 4C12 4 19 8 19 13C19 17 15 19 15 19" />
            </svg>

            <span
              className={`font-numeric text-3xl sm:text-4xl md:text-5xl font-medium mt-1 md:mt-2 z-10 transition-transform duration-500 group-hover:scale-105 ${isDark ? "text-[#A85A68]" : "text-[#5F7D5A]"}`}
            >
              {Math.max(0, stat.value).toString().padStart(2, "0")}
            </span>

            <div className="w-[70%] h-px bg-[#E3A9B3]/60 mt-1 md:mt-3 relative flex justify-center items-center z-10">
              <div className="w-1.5 h-1.5 bg-[#A85A68] rotate-45 absolute" />
            </div>

            <span className={`text-[11px] md:text-sm mt-1 md:mt-3 font-medium z-10 ${isDark ? "text-[#A85A68]" : "text-[#5F7D5A]"}`}>
              {stat.label}
            </span>

            <div className={`absolute -bottom-2 left-1/2 -translate-x-1/2 w-8 h-3 rounded-b-full border-[1.5px] border-t-0 ${isDark ? "bg-[#FBF1F3] border-[#E3A9B3]/40" : "bg-white border-[#E3A9B3]/30"} flex justify-center items-center overflow-hidden`} >
               <div className="w-1.5 h-1.5 bg-[#E3A9B3] rotate-45 mb-2" />
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

function Gallery() {
  const marqueeImages = [...PRE_IMAGES, ...PRE_IMAGES, ...PRE_IMAGES];

  return (
    <section className="relative py-14 md:py-40 bg-transparent overflow-hidden">
      <div className="w-full relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="space-y-6 mb-10 md:mb-16 px-6"
        >
          <div className="flex flex-col items-center gap-4">
            <span className="text-[#46613F] font-bold tracking-[0.8em] text-sm md:text-base opacity-40 uppercase">
              Captured Moments
            </span>
            <div className="h-px w-16 bg-[#EBB8C1]/30" />
          </div>
          <h2 className="text-5xl md:text-8xl bg-gradient-to-r from-[#C47A88] via-[#5F7D5A] to-[#C47A88] bg-clip-text text-transparent italic leading-none">
            Beautiful Memories
          </h2>
          <p className="text-[#5F7D5A]/70 text-sm md:text-base tracking-[0.3em] font-medium max-w-2xl mx-auto pt-2 leading-loose">
            We look forward to sharing the most beautiful chapter of our love story with you.
          </p>
        </motion.div>

        <div className="relative flex overflow-x-hidden w-full py-4 mask-gradient">
          <motion.div
            className="flex gap-6 md:gap-10 pr-6 md:pr-10 shrink-0"
            animate={{
              x: [0, "-33.33%"],
            }}
            transition={{
              ease: "linear",
              duration: 25,
              repeat: Infinity,
            }}
          >
            {marqueeImages.map((img, i) => (
              <div
                key={`${img}-${i}`}
                className="relative w-[280px] h-[380px] md:w-[350px] md:h-[480px] shrink-0 overflow-hidden rounded-[2.5rem] shadow-[0_20px_50px_-15px_rgba(45,90,39,0.15)] group"
              >
                <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-700 z-10" />
                <img
                  src={img}
                  alt=""
                  className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-4 rounded-[2rem] z-20 pointer-events-none group-hover:inset-6 transition-all duration-700" />
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default function WeddingInvitation() {
  const [hasStarted, setHasStarted] = useState(false);
  const [isOpened, setIsOpened] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasAttemptedAutoplay, setHasAttemptedAutoplay] = useState(false);

  const guestName = readGuestFromUrl();

  const [rsvpForm, setRsvpForm] = useState({
    name: guestName ?? "",
    guests: "1",
    message: "",
  });

  const [wishForm, setWishForm] = useState({ name: guestName ?? "", wish: "" });
  const [wishStatus, setWishStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const [rsvpStatus, setRsvpStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const audioRef = React.useRef<HTMLAudioElement>(null);
  const introVideoRef = React.useRef<HTMLVideoElement>(null);

  const submitToGoogleSheet = async (payload: Record<string, string>) => {
    if (!googleScriptUrl) {
      throw new Error("Google Script URL is not set");
    }

    const response = await fetch(googleScriptUrl, {
      method: "POST",
      body: new URLSearchParams(payload),
    });

    if (!response.ok) {
      throw new Error("Could not reach the RSVP sheet");
    }

    const result = await response.json().catch(() => null);
    if (!result?.ok) {
      throw new Error(result?.message || "RSVP was not saved");
    }
  };

  const handleRsvpSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!rsvpForm.name.trim()) {
      setRsvpStatus("error");
      return;
    }

    setRsvpStatus("sending");

    try {
      await submitToGoogleSheet({
        action: "rsvp",
        name: rsvpForm.name.trim(),
        guests: rsvpForm.guests,
        message: rsvpForm.message.trim(),
        invitedAs: guestName ?? "",
      });

      setRsvpStatus("success");
      setRsvpForm({ name: guestName ?? "", guests: "1", message: "" });
    } catch {
      setRsvpStatus("error");
    }
  };

  const handleWishSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!wishForm.name.trim() || !wishForm.wish.trim()) {
      setWishStatus("error");
      return;
    }

    setWishStatus("sending");

    try {
      await submitToGoogleSheet({
        action: "wish",
        name: wishForm.name.trim(),
        wish: wishForm.wish.trim(),
        invitedAs: guestName ?? "",
      });

      setWishStatus("success");
      setWishForm({ name: guestName ?? "", wish: "" });
    } catch {
      setWishStatus("error");
    }
  };



  const toggleMusic = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }

    setIsPlaying(!isPlaying);
  };

  useEffect(() => {
    if (isOpened && !isPlaying && !hasAttemptedAutoplay && audioRef.current) {
      setHasAttemptedAutoplay(true);

      audioRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {
          const playOnInteraction = () => {
            if (audioRef.current && !isPlaying) {
              audioRef.current
                .play()
                .then(() => {
                  setIsPlaying(true);
                  window.removeEventListener("click", playOnInteraction);
                })
                .catch(() => { });
            }
          };

          window.addEventListener("click", playOnInteraction);
        });
    }
  }, [isOpened, isPlaying, hasAttemptedAutoplay]);

  useEffect(() => {
    if (introVideoRef.current && !hasStarted) {
      introVideoRef.current.play().catch((err) => {
        console.log("Intro video autoplay failed:", err);
      });
    }
  }, [hasStarted]);

  return (
    <main
      className={`dl-manel-bold h-[100dvh] w-full bg-[#ffffff] transition-all duration-1000 ${isOpened ? "overflow-y-auto overflow-x-hidden" : "overflow-hidden flex items-center justify-center"
        } relative scroll-smooth`}
    >
      <FloatingPetals />

      <AnimatePresence mode="wait">
        {!isOpened ? (
          <motion.div
            key="video-stage"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 1.2 } }}
            className="fixed inset-0 z-[100] bg-black flex items-center justify-center overflow-hidden"
          >
            <video
              ref={introVideoRef}
              muted={true}
              playsInline
              preload="auto"
              autoPlay
              loop={!hasStarted}
              className={`w-full h-full object-cover transition-all duration-[2000ms] ease-out ${!hasStarted ? "blur-md scale-105 opacity-80" : "blur-0 scale-100 opacity-100"
                }`}
              onEnded={() => setIsOpened(true)}
              onError={(e) => { console.error("Video error:", e); setIsOpened(true); }}
            >
              <source src="/gemini_generated_video_7a76920c.mp4" type="video/mp4" />
            </video>

            {!hasStarted && (
              <div className="absolute inset-0 z-[120] flex items-center justify-center px-5 py-6 bg-gradient-to-b from-[#FBF1F3]/80 via-white/50 to-[#DCE6D6]/80 backdrop-blur-[3px]">
                <motion.div
                  initial={{ opacity: 0, y: 30, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
                  className="relative w-full max-w-[380px] rounded-t-[190px] rounded-b-[28px] bg-white/85 backdrop-blur-md border border-[#E3A9B3]/70 shadow-[0_30px_80px_-20px_rgba(62,85,57,0.35)] px-7 pt-14 pb-9 text-center"
                >
                  {/* inner arch line */}
                  <div className="absolute inset-[10px] rounded-t-[180px] rounded-b-[20px] border border-[#8FAF8A]/40 pointer-events-none" />

                  <motion.svg
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1.2, delay: 0.8 }}
                    viewBox="0 0 64 40"
                    width="76"
                    height="48"
                    className="mx-auto"
                    aria-hidden="true"
                  >
                    <path d="M32 36 C20 37 9 32 4 24 C14 23 25 28 32 36Z" fill="#DCE6D6" stroke="#5F7D5A" strokeWidth="0.9" />
                    <path d="M32 36 C44 37 55 32 60 24 C50 23 39 28 32 36Z" fill="#DCE6D6" stroke="#5F7D5A" strokeWidth="0.9" />
                    <path d="M32 36 C22 32 16 22 15 12 C22 15 29 24 32 36Z" fill="#F8D7DD" stroke="#C47A88" strokeWidth="0.9" />
                    <path d="M32 36 C42 32 48 22 49 12 C42 15 35 24 32 36Z" fill="#F8D7DD" stroke="#C47A88" strokeWidth="0.9" />
                    <path d="M32 4 C26 14 26 26 32 36 C38 26 38 14 32 4Z" fill="#F2C2CB" stroke="#C47A88" strokeWidth="0.9" />
                  </motion.svg>

                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 1.1 }}
                    className="intro-serif mt-4 text-[11px] uppercase tracking-[0.4em] text-[#5F7D5A]"
                  >
                    The Wedding of
                  </motion.p>

                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1.4, delay: 1.3 }}
                    className="mt-3"
                  >
                    <h1 className="intro-script text-[3.4rem] leading-[1.1] text-[#3E5539]">
                      {INVITATION.couple.brideEn}
                    </h1>
                    <span className="intro-script block text-3xl leading-none text-[#C47A88] my-1">&amp;</span>
                    <h1 className="intro-script text-[3.4rem] leading-[1.1] text-[#3E5539]">
                      {INVITATION.couple.groomEn}
                    </h1>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 1.7 }}
                  >
                    <div className="mt-5 flex items-center justify-center gap-3">
                      <div className="h-px w-12 bg-gradient-to-r from-transparent to-[#E3A9B3]" />
                      <div className="w-1.5 h-1.5 rotate-45 bg-[#C47A88]/70" />
                      <div className="h-px w-12 bg-gradient-to-l from-transparent to-[#E3A9B3]" />
                    </div>

                    <p className="intro-serif mt-4 text-lg tracking-[0.25em] text-[#3E5539]">
                      {INVITATION.date.displayNumeric}
                    </p>
                    <p className="intro-serif mt-1 text-[11px] uppercase tracking-[0.35em] text-[#5F7D5A]/80">
                      {INVITATION.en.venue}
                    </p>
                  </motion.div>

                  <motion.button
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 2.1 }}
                    onClick={() => {
                      setHasStarted(true);

                      if (introVideoRef.current) {
                        introVideoRef.current.loop = false;
                        introVideoRef.current.currentTime = 0;
                        introVideoRef.current.play().catch((err) => console.log(err));
                      }

                      if (audioRef.current && !isPlaying) {
                        audioRef.current.play().then(() => setIsPlaying(true)).catch((err) => console.log("Audio play failed:", err));
                      }
                    }}
                    className="group relative mt-8 inline-flex items-center gap-2.5 px-9 py-4 overflow-hidden rounded-full bg-gradient-to-r from-[#5F7D5A] via-[#6E8B68] to-[#5F7D5A] text-white shadow-[0_12px_30px_-10px_rgba(62,85,57,0.6)] transition-transform duration-500 hover:scale-[1.04] active:scale-95"
                  >
                    <span className="absolute inset-0 -translate-x-full animate-[intro-shimmer_3s_ease-in-out_infinite] bg-gradient-to-r from-transparent via-white/35 to-transparent" />
                    <Mail className="relative w-4 h-4" />
                    <span className="intro-serif relative text-sm font-semibold uppercase tracking-[0.3em]">
                      Open Invitation
                    </span>
                  </motion.button>

                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: [0.4, 0.9, 0.4] }}
                    transition={{ duration: 2.4, delay: 2.6, repeat: Infinity }}
                    className="intro-serif mt-5 text-xs italic tracking-[0.2em] text-[#C47A88]"
                  >
                    tap to begin
                  </motion.p>
                </motion.div>
              </div>
            )}

            {hasStarted && (
              <>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 2, delay: 0.5 }}
                  className="absolute inset-0 flex flex-col items-center justify-start pt-[25vh] md:pt-32 z-[105] pointer-events-none text-center px-6"
                >
                  <motion.h2
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 2, delay: 0.8 }}
                    className="intro-cinzel text-base md:text-2xl tracking-[0.08em] text-[#3E5539] mb-3 md:mb-5 drop-shadow-[0_2px_10px_rgba(255,255,255,0.9)]"
                  >
                    Wedding Invitation
                  </motion.h2>

                  <div className="flex flex-col items-center w-full max-w-[340px] md:max-w-[520px] mx-auto">
                    <motion.p
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 2, delay: 1.2 }}
                      className="intro-script text-[3.8rem] md:text-8xl leading-[1.15] text-[#2F5233] drop-shadow-[0_2px_12px_rgba(255,255,255,0.9)] self-center"
                    >
                      {INVITATION.couple.brideEn}
                    </motion.p>

                    <motion.span
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 2, delay: 1.5 }}
                      className="intro-script text-4xl md:text-5xl leading-none text-[#D07A8E] drop-shadow-[0_2px_10px_rgba(255,255,255,0.9)] my-1"
                    >
                      &amp;
                    </motion.span>

                    <motion.p
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 2, delay: 1.8 }}
                      className="intro-script text-[3.8rem] md:text-8xl leading-[1.15] text-[#2F5233] drop-shadow-[0_2px_12px_rgba(255,255,255,0.9)] self-center"
                    >
                      {INVITATION.couple.groomEn}
                    </motion.p>
                  </div>
                </motion.div>
              </>
            )}
          </motion.div>
        ) : (
          <motion.div
            key="website-stage"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="website-shell relative z-20 w-full"
          >
            <motion.button
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              onClick={() => setIsOpened(false)}
              className="fixed top-6 right-6 z-50 bg-white/80 backdrop-blur-md p-3 rounded-full shadow-lg text-[#5F7D5A] hover:bg-[#F7E6E9] transition-colors"
            >
              <div className="flex flex-col items-center">
                <div className="text-[11px] tracking-widest font-bold">Close</div>
              </div>
            </motion.button>

            <section className="w-full relative flex items-start justify-center overflow-hidden bg-transparent min-h-[100dvh] md:min-h-[85vh] pt-20 md:pt-32">
              <div
                className="absolute inset-0 bg-center md:bg-bottom bg-cover"
                style={{ backgroundImage: `url("/ChatGPT%20Image%20Jun%208,%202026,%2002_43_56%20AM.png")` }}
                aria-hidden="true"
              />

              <div className="relative z-10 w-full max-w-5xl px-6 text-center mt-12 md:mt-0">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15, duration: 0.8 }}
                  className="mt-4 md:mt-10"
                >
                  <h1 className="intro-script text-[4rem] sm:text-7xl md:text-8xl text-[#2F5233] leading-[1.1] drop-shadow-[0_0_15px_rgba(255,255,255,0.9)]">
                    {INVITATION.couple.brideEn}
                  </h1>

                  <span className="intro-script block text-4xl md:text-5xl leading-none text-[#D07A8E] my-1 drop-shadow-[0_0_8px_rgba(255,255,255,0.8)]">&amp;</span>

                  <h1 className="intro-script text-[4rem] sm:text-7xl md:text-8xl text-[#2F5233] leading-[1.1] drop-shadow-[0_0_15px_rgba(255,255,255,0.9)]">
                    {INVITATION.couple.groomEn}
                  </h1>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.35, duration: 0.8 }}
                  className="mt-6 md:mt-12"
                >
                  <p className="intro-cinzel text-[#2F5233] text-[13px] md:text-lg uppercase tracking-[0.04em] drop-shadow-[0_0_10px_rgba(255,255,255,0.95)] leading-[2] max-w-2xl mx-auto px-2 relative z-10">
                    We would love to share the most unforgettable moment of our lives with you!
                  </p>
                </motion.div>
              </div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.9 }}
                transition={{ delay: 1.1, duration: 1 }}
                className="absolute bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 z-20"
              >
                <button
                  type="button"
                  onClick={() =>
                    document.getElementById("details")?.scrollIntoView({ behavior: "smooth", block: "start" })
                  }
                  className="flex flex-col items-center gap-1 text-[#3E5539] drop-shadow-[0_0_8px_rgba(255,255,255,0.95)] focus:outline-none"
                  aria-label="Scroll down"
                >
                  <span className="text-sm md:text-base font-bold">Scroll down</span>
                  <motion.span
                    animate={{ y: [0, 8, 0] }}
                    transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
                    className="w-11 h-11 rounded-full bg-white/80 backdrop-blur-sm border border-[#5F7D5A]/40 shadow-md flex items-center justify-center hover:bg-white transition-colors"
                  >
                    <ChevronDown className="w-6 h-6 text-[#5F7D5A]" />
                  </motion.span>
                </button>
              </motion.div>
            </section>

            <section
              id="details"
              className="relative pt-8 md:pt-20 pb-12 md:pb-32 w-full flex flex-col items-center overflow-hidden"
              style={{
                backgroundImage: 'url("/vintage_paper.png")',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat'
              }}
            >
              <div className="absolute inset-4 md:inset-8 ] pointer-events-none z-10" />
              <div className="absolute inset-5 md:inset-10 ] pointer-events-none z-10" />

              <div className="max-w-[1100px] w-full flex flex-col items-center text-center relative z-20 px-6">
                {guestName && (
                  <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="w-full max-w-xl mb-12 px-6 py-7 rounded-2xl bg-white/70 border border-[#C47A88]/40 shadow-[0_0_30px_-12px_rgba(95,125,90,0.35)]"
                  >
                    <p className="text-[11px] font-numeric uppercase tracking-[0.35em] text-[#5F7D5A]/70">
                      Special Invitation
                    </p>
                    <p className="mt-3 text-2xl md:text-3xl font-bold text-[#3E5539] italic break-words">
                      {guestName}
                    </p>
                    <p className="mt-4 text-base md:text-lg text-[#3E5539] leading-relaxed">
                      We cordially invite {guestName} to celebrate our special day with us.
                    </p>
                  </motion.div>
                )}

                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  className="flex flex-col items-center mb-10 md:mb-14 w-full"
                >
                  <div className="flex items-center justify-center gap-3" aria-hidden="true">
                    <div className="h-px w-14 bg-[#5F7D5A]/50" />
                    <LotusMark className="w-10 h-6" />
                    <div className="h-px w-14 bg-[#5F7D5A]/50" />
                  </div>

                  <div className="intro-serif mt-6 flex flex-col items-center text-center max-w-md md:max-w-xl mx-auto text-[1.15rem] md:text-xl leading-snug text-[#2E3B2C]">
                    <p className="text-balance">{INVITATION.en.parentsBride}</p>
                    <h3 className="names-script mt-2 text-[4rem] md:text-7xl leading-[1.05] text-[#B0245A]">
                      {INVITATION.couple.brideEn}
                    </h3>

                    {/* gold knot divider */}
                    <svg viewBox="0 0 200 16" className="w-48 md:w-56 h-auto my-4" fill="none" stroke="#C9A24D" strokeWidth="1" aria-hidden="true">
                      <path d="M4 8 H82" />
                      <path d="M118 8 H196" />
                      <path d="M100 8 C96 3 88 3 88 8 C88 13 96 13 100 8 C104 3 112 3 112 8 C112 13 104 13 100 8 Z" />
                      <path d="M88 8 C86 4 80 4 80 8 C80 12 86 12 88 8" />
                      <path d="M112 8 C114 4 120 4 120 8 C120 12 114 12 112 8" />
                    </svg>

                    <p className="text-balance">{INVITATION.en.parentsGroom}</p>
                    <h3 className="names-script mt-2 text-[4rem] md:text-7xl leading-[1.05] text-[#B0245A]">
                      {INVITATION.couple.groomEn}
                    </h3>

                    {/* green diamond divider */}
                    <svg viewBox="0 0 200 16" className="w-48 md:w-56 h-auto my-4" fill="none" stroke="#5F7D5A" strokeWidth="1" aria-hidden="true">
                      <path d="M4 8 H90" />
                      <path d="M110 8 H196" />
                      <path d="M100 2 L106 8 L100 14 L94 8 Z" />
                      <path d="M100 5.5 L102.5 8 L100 10.5 L97.5 8 Z" fill="#5F7D5A" />
                    </svg>

                    <p className="text-balance">
                      Together with their families, {INVITATION.couple.brideEn} and {INVITATION.couple.groomEn} request the pleasure of your company at their wedding celebration.
                    </p>
                  </div>
                </motion.div>

                <div className="relative w-full flex flex-col items-center justify-center mb-12 md:mb-24">
                  <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="relative z-20 w-full max-w-[560px] bg-gradient-to-b from-white to-[#fcfcfc] px-7 pb-8 pt-24 md:px-14 md:pb-14 md:pt-28 rounded-3xl border border-[#C47A88]/30 shadow-[0_0_50px_-12px_rgba(45,90,39,0.25)] flex flex-col items-center justify-center text-center overflow-hidden"
                  >
                    {/* "Wedding Details" banner */}
                    <div className="absolute top-0 left-0 w-full z-20 flex items-center justify-center gap-3 md:gap-5 py-3 md:py-4 bg-gradient-to-r from-[#7E9670] via-[#5F7D5A] to-[#7E9670] shadow-[0_6px_16px_-8px_rgba(46,82,34,0.6)]">
                      <div className="h-px w-8 md:w-14 bg-white/80" />
                      <h2 className="intro-cinzel text-base md:text-xl tracking-[0.3em] uppercase text-white font-semibold">
                        Wedding Details
                      </h2>
                      <div className="h-px w-8 md:w-14 bg-white/80" />
                    </div>
                    <div className="absolute inset-2 border border-[#C47A88]/10 rounded-[1.5rem] pointer-events-none" />

                    <div className="w-full text-left flex flex-col divide-y divide-[#D9BF85]/40 relative z-10 [&>div]:py-6 [&>div:first-child]:pt-0 [&>div:last-child]:pb-0">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-full bg-[#C47A88]/10 flex items-center justify-center shrink-0 border border-[#C47A88]/20 shadow-inner">
                          <Calendar className="w-5 h-5 text-[#C47A88]" />
                        </div>
                        <div className="pt-1">
                          <div className="text-xs md:text-[11px] tracking-[0.5em] font-bold text-[#5F7D5A]/50 mb-1">
                            Date
                          </div>
                          <div className="text-base md:text-lg text-[#5F7D5A] tracking-wide font-bold">
                            {INVITATION.en.dateLong}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-full bg-[#5F7D5A]/10 flex items-center justify-center shrink-0 border border-[#5F7D5A]/20 shadow-inner">
                          <Clock className="w-5 h-5 text-[#5F7D5A]" />
                        </div>
                        <div className="pt-1">
                          <div className="text-xs md:text-[11px] tracking-[0.5em] font-bold text-[#5F7D5A]/50 mb-1">
                            Time
                          </div>
                          <div className="text-base md:text-lg text-[#5F7D5A] tracking-wide font-bold">
                            {INVITATION.en.time}
                          </div>
                          <div className="text-sm md:text-base text-[#5F7D5A]/80 font-bold mt-1">
                            ({INVITATION.en.poruwa})
                          </div>
                        </div>
                      </div>

                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-full bg-[#5F7D5A]/10 flex items-center justify-center shrink-0 border border-[#5F7D5A]/20 shadow-inner">
                          <MapPin className="w-5 h-5 text-[#5F7D5A]" />
                        </div>
                        <div className="pt-1">
                          <div className="text-xs md:text-[11px] tracking-[0.5em] font-bold text-[#5F7D5A]/50 mb-1">
                            Venue
                          </div>
                          <div className="text-base md:text-lg text-[#5F7D5A] tracking-wide font-bold">
                            {INVITATION.en.venue}
                          </div>
                          <a
                            href={INVITATION.venue.googleMapsLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-2 inline-flex text-[10px] md:text-xs text-[#C47A88] hover:text-[#46613F] font-bold tracking-widest uppercase border-b border-[#C47A88]/30 hover:border-[#46613F] transition-colors pb-0.5"
                          >
                            View on Google Maps
                          </a>
                        </div>
                      </div>
                    </div>

                    {/* small map preview */}
                    <div className="relative z-10 w-full mt-8 overflow-hidden rounded-2xl border border-[#D9BF85]/70 shadow-sm">
                      <iframe
                        title={`Map of ${INVITATION.en.venue}`}
                        src={INVITATION.venue.mapEmbedUrl}
                        className="block w-full h-48 md:h-60 border-0"
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        allowFullScreen
                      />
                    </div>
                  </motion.div>
                </div>

              </div>
            </section>

            <section 
              className="relative py-14 md:py-48 flex flex-col items-center overflow-hidden"
              style={{
                backgroundImage: 'url("/ChatGPT%20Image%20Jul%2024,%202026,%2008_01_26%20PM.png")',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat'
              }}
            >
              <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-black/20 via-transparent to-black/20 pointer-events-none" />

              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 0.1, scale: 1 }}
                transition={{ duration: 3, repeat: Infinity, repeatType: "reverse" }}
                className="absolute -top-24 -right-24 w-96 h-96 bg-white blur-[100px] rounded-full pointer-events-none"
              />
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 0.1, scale: 1 }}
                transition={{ duration: 4, repeat: Infinity, repeatType: "reverse", delay: 1 }}
                className="absolute -bottom-24 -left-24 w-96 h-96 bg-white blur-[100px] rounded-full pointer-events-none"
              />

              <div className="w-full max-w-[1200px] px-6 flex flex-col items-center text-center relative z-10">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1 }}
                  className="relative mb-12 md:mb-20"
                >
                  <div className="relative z-10 flex flex-col items-center">
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#E3A9B3" strokeWidth="1.5" className="mb-4">
                      <path d="M12 4C12 4 9 9 9 13C9 16 12 19 12 19C12 19 15 16 15 13C15 9 12 4 12 4Z" />
                      <path d="M12 4C12 4 5 8 5 13C5 17 9 19 9 19" />
                      <path d="M12 4C12 4 19 8 19 13C19 17 15 19 15 19" />
                    </svg>

                    <h2 className="text-4xl md:text-6xl text-[#A85A68] tracking-widest font-normal leading-tight">
                      Save the Date
                    </h2>
                    
                    <div className="mt-6 flex items-center justify-center gap-3 w-full max-w-[280px]">
                      <div className="h-px flex-1 bg-[#E3A9B3]/80" />
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#E3A9B3" strokeWidth="1.5">
                        <path d="M12 2L15 12L22 15L15 18L12 22L9 18L2 15L9 12L12 2Z" />
                      </svg>
                      <div className="h-px flex-1 bg-[#E3A9B3]/80" />
                    </div>

                    <div className="mt-6 flex items-center justify-center gap-6">
                      <div className="h-px w-8 md:w-12 bg-[#E3A9B3]/80" />
                      <span className="font-numeric text-2xl md:text-4xl text-[#A85A68] drop-shadow-sm font-medium tracking-[0.2em]">
                        {INVITATION.date.displayNumeric}
                      </span>
                      <div className="h-px w-8 md:w-12 bg-[#E3A9B3]/80" />
                    </div>
                  </div>
                </motion.div>

                <CountdownTimer isDark />

                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 0.8 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.8 }}
                  className="mt-12 md:mt-20 flex flex-col items-center gap-4"
                >
                  <div className="h-px w-[120px] bg-[#E3A9B3]/60 mb-6" />
                  <p className="text-sm md:text-base tracking-[0.3em] text-black font-medium text-center max-w-md">
                    Stay tuned for a moment filled with love
                  </p>

                  <div className="flex gap-2 mt-2">
                    {[1, 2, 3].map((i) => (
                      <motion.div
                        key={i}
                        animate={{ scale: [1, 1.5, 1], opacity: [0.3, 1, 0.3] }}
                        transition={{ duration: 2, repeat: Infinity, delay: i * 0.4 }}
                        className="w-1.5 h-1.5 bg-[#E3A9B3] rotate-45"
                      />
                    ))}
                  </div>
                </motion.div>
              </div>
            </section>


            {/* ---------------- RSVP ---------------- */}
            <section className="relative pt-16 pb-16 md:pt-32 md:pb-28 flex flex-col items-center overflow-hidden bg-gradient-to-b from-[#FDFBF7] via-[#FBF4EE] to-[#F4F1E6]">
              <div className="container mx-auto px-5 max-w-3xl flex flex-col items-center relative z-10 w-full text-center">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1 }}
                  className="flex flex-col items-center"
                >
                  <LotusMark className="w-16 h-10" />

                  <p className="intro-script mt-3 text-6xl md:text-7xl leading-none text-[#2F5233]">Please</p>

                  <h2 className="intro-serif mt-3 flex items-center justify-center gap-3 md:gap-5 text-[4.5rem] md:text-8xl leading-none font-normal text-[#3E6B34]">
                    {["R", "S", "V", "P"].map((letter, i) => (
                      <React.Fragment key={letter}>
                        {i > 0 && <span className="w-2 h-2 md:w-2.5 md:h-2.5 rotate-45 bg-[#C9A24D]" aria-hidden="true" />}
                        <span>{letter}</span>
                      </React.Fragment>
                    ))}
                  </h2>

                  <p className="intro-script mt-2 text-4xl md:text-5xl text-[#B8913F]">kindly respond</p>

                  {INVITATION.en.rsvpBy && (
                    <div className="mt-4 flex items-center justify-center gap-4 w-full">
                      <div className="h-px w-12 md:w-20 bg-[#C9A24D]/70" />
                      <p className="intro-cinzel text-sm md:text-base tracking-[0.3em] uppercase text-[#2F5233]">
                        By {INVITATION.en.rsvpBy}
                      </p>
                      <div className="h-px w-12 md:w-20 bg-[#C9A24D]/70" />
                    </div>
                  )}

                  <p className="intro-serif italic mt-6 text-xl md:text-2xl leading-relaxed text-[#2E3B2C] max-w-xl">
                    Where forever begins, and we&rsquo;d love for you to be there. Please let us know if you&rsquo;ll be joining us on our special day.
                  </p>

                  {/* WhatsApp contacts */}
                  <div className="mt-8 flex flex-col items-center gap-4">
                    {INVITATION.whatsappContacts.map((c) => (
                      <a
                        key={c.number}
                        href={`https://wa.me/${c.number}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Message ${c.name} on WhatsApp`}
                        className="flex items-center gap-4 pl-5 pr-7 py-3.5 rounded-full bg-white/85 border border-[#D9BF85]/60 shadow-[0_10px_30px_-15px_rgba(62,85,57,0.35)] hover:bg-white hover:shadow-[0_14px_34px_-14px_rgba(62,85,57,0.45)] transition-all"
                      >
                        <WhatsAppIcon className="w-6 h-6 text-[#25A55F]" />
                        <span className="intro-cinzel text-sm md:text-base tracking-[0.3em] uppercase text-[#2F5233]">{c.name}</span>
                        <span className="intro-serif text-xl md:text-2xl text-[#B0245A]">{c.display}</span>
                      </a>
                    ))}
                  </div>
                </motion.div>

                {/* RSVP form card */}
                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
                  viewport={{ once: true }}
                  className="relative w-full max-w-[620px] mt-14 p-3 md:p-4 rounded-[2.25rem] bg-white/75 backdrop-blur-sm shadow-[0_40px_100px_-30px_rgba(62,85,57,0.3)]"
                >
                  <form
                    onSubmit={handleRsvpSubmit}
                    className="rounded-[1.9rem] border border-[#D9BF85]/70 px-5 py-7 md:px-9 md:py-10 text-left space-y-7"
                  >
                    <div>
                      <label htmlFor="rsvp-name" className="intro-cinzel block text-sm md:text-base tracking-[0.25em] uppercase text-[#2F5233] mb-3">
                        Guest Name
                      </label>
                      <input
                        id="rsvp-name"
                        type="text"
                        placeholder="Eg: Namal Perera"
                        value={rsvpForm.name}
                        onChange={(e) => {
                          setRsvpStatus("idle");
                          setRsvpForm((prev) => ({ ...prev, name: e.target.value }));
                        }}
                        className="w-full bg-white rounded-2xl border border-[#D9BF85]/70 px-5 py-4 text-lg text-[#2E3B2C] placeholder:text-slate-300 focus:outline-none focus:border-[#3E6B34] focus:ring-2 focus:ring-[#3E6B34]/15 transition-all font-numeric"
                        required
                      />
                    </div>

                    <div>
                      <p className="intro-cinzel text-sm md:text-base tracking-[0.25em] uppercase text-[#2F5233] mb-3">
                        Will you attend?
                      </p>
                      <div className="grid grid-cols-2 gap-3">
                        {[
                          { value: "1", label: "Joyfully Accept" },
                          { value: "0", label: "Regretfully Decline" },
                        ].map((opt) => {
                          const selected = (rsvpForm.guests === "0" ? "0" : "1") === opt.value;
                          return (
                            <button
                              key={opt.value}
                              type="button"
                              aria-pressed={selected}
                              onClick={() => {
                                setRsvpStatus("idle");
                                setRsvpForm((prev) => ({ ...prev, guests: opt.value }));
                              }}
                              className={`rounded-2xl border px-3 py-4 text-sm md:text-base font-semibold transition-all active:scale-[0.98] ${selected ? "bg-gradient-to-b from-[#3F6B2E] to-[#2E5222] border-[#2E5222] text-white shadow-[0_8px_20px_-10px_rgba(46,82,34,0.7)]" : "bg-white border-[#D9BF85]/70 text-[#2E3B2C] hover:border-[#3E6B34]/60"}`}
                            >
                              {opt.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <label htmlFor="rsvp-message" className="intro-cinzel block text-sm md:text-base tracking-[0.25em] uppercase text-[#2F5233] mb-3">
                        Message (optional)
                      </label>
                      <textarea
                        id="rsvp-message"
                        rows={4}
                        maxLength={500}
                        placeholder="Leave the couple a beautiful note!"
                        value={rsvpForm.message}
                        onChange={(e) => {
                          setRsvpStatus("idle");
                          setRsvpForm((prev) => ({ ...prev, message: e.target.value }));
                        }}
                        className="w-full resize-none bg-white rounded-2xl border border-[#D9BF85]/70 px-5 py-4 text-lg text-[#2E3B2C] placeholder:text-slate-300 focus:outline-none focus:border-[#3E6B34] focus:ring-2 focus:ring-[#3E6B34]/15 transition-all font-numeric"
                      />
                    </div>

                    {(rsvpStatus === "success" || rsvpStatus === "error") && (
                      <p className={`text-sm text-center font-semibold ${rsvpStatus === "success" ? "text-[#3E6B34]" : "text-red-500"}`}>
                        {rsvpStatus === "success"
                          ? "Thank you! Your RSVP has been sent successfully."
                          : "Sorry, something went wrong. Please check your name and try again."}
                      </p>
                    )}

                    <div>
                      <button
                        type="submit"
                        disabled={rsvpStatus === "sending"}
                        className="block w-full bg-gradient-to-b from-[#3F6B2E] to-[#2E5222] text-white py-4 rounded-full text-base md:text-lg tracking-[0.3em] uppercase font-semibold hover:from-[#355E26] hover:to-[#25451B] transition-all shadow-[0_10px_24px_-10px_rgba(46,82,34,0.75)] disabled:opacity-70"
                      >
                        {rsvpStatus === "sending" ? "Sending..." : "Confirm"}
                      </button>
                      <p className="text-sm text-slate-500 mt-3 text-center leading-relaxed">
                        Your response will be kept private.
                      </p>
                    </div>
                  </form>
                </motion.div>
              </div>
            </section>

            {/* ---------------- Wishes ---------------- */}
            <section className="relative pt-14 pb-16 md:pt-24 md:pb-28 flex flex-col items-center overflow-hidden bg-gradient-to-b from-[#F4F1E6] via-[#FDFBF7] to-[#FDFBF7]">
              <div className="container mx-auto px-5 max-w-3xl flex flex-col items-center relative z-10 w-full text-center">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1 }}
                  className="flex flex-col items-center"
                >
                  <div className="flex items-end gap-2" aria-hidden="true">
                    <LotusMark className="w-10 h-7 opacity-80" />
                    <LotusMark className="w-16 h-10" />
                    <LotusMark className="w-10 h-7 opacity-80" />
                  </div>

                  <h2 className="intro-script mt-3 text-7xl md:text-8xl leading-[1.1] text-[#2F5233]">Wishes</h2>

                  <div className="mt-2 flex items-center justify-center gap-4 w-full">
                    <div className="h-px w-10 md:w-20 bg-[#C9A24D]/70" />
                    <p className="intro-cinzel text-sm md:text-base tracking-[0.3em] uppercase text-[#2F5233]">For the happy couple</p>
                    <div className="h-px w-10 md:w-20 bg-[#C9A24D]/70" />
                  </div>

                  <p className="intro-serif italic mt-6 text-xl md:text-2xl leading-relaxed text-[#2E3B2C] max-w-xl">
                    Leave a blessing, a memory or a few kind words for {INVITATION.couple.brideEn} &amp; {INVITATION.couple.groomEn} as they begin their forever.
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
                  viewport={{ once: true }}
                  className="relative w-full max-w-[620px] mt-10 p-3 md:p-4 rounded-[2.25rem] bg-white/75 backdrop-blur-sm shadow-[0_40px_100px_-30px_rgba(62,85,57,0.3)]"
                >
                  <form
                    onSubmit={handleWishSubmit}
                    className="rounded-[1.9rem] border border-[#D9BF85]/70 px-5 py-7 md:px-9 md:py-10 text-left space-y-5"
                  >
                    <input
                      type="text"
                      aria-label="Your name"
                      placeholder="Your name"
                      value={wishForm.name}
                      maxLength={200}
                      onChange={(e) => {
                        setWishStatus("idle");
                        setWishForm((prev) => ({ ...prev, name: e.target.value }));
                      }}
                      className="w-full bg-white rounded-2xl border border-[#D9BF85]/70 px-5 py-4 text-lg text-[#2E3B2C] placeholder:text-slate-300 focus:outline-none focus:border-[#3E6B34] focus:ring-2 focus:ring-[#3E6B34]/15 transition-all font-numeric"
                      required
                    />

                    <div className="relative">
                      <textarea
                        aria-label="Your wish"
                        rows={6}
                        maxLength={500}
                        placeholder="Write your wish..."
                        value={wishForm.wish}
                        onChange={(e) => {
                          setWishStatus("idle");
                          setWishForm((prev) => ({ ...prev, wish: e.target.value }));
                        }}
                        className="w-full resize-none bg-white rounded-2xl border border-[#D9BF85]/70 px-5 pt-4 pb-9 text-lg text-[#2E3B2C] placeholder:text-slate-300 focus:outline-none focus:border-[#3E6B34] focus:ring-2 focus:ring-[#3E6B34]/15 transition-all font-numeric"
                        required
                      />
                      <span className="absolute right-5 bottom-4 text-xs text-slate-400 font-numeric pointer-events-none">
                        {wishForm.wish.length}/500
                      </span>
                    </div>

                    {(wishStatus === "success" || wishStatus === "error") && (
                      <p className={`text-sm text-center font-semibold ${wishStatus === "success" ? "text-[#3E6B34]" : "text-red-500"}`}>
                        {wishStatus === "success"
                          ? "Thank you for your lovely wish!"
                          : "Sorry, something went wrong. Please add your name and wish, then try again."}
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={wishStatus === "sending"}
                      className="w-full flex items-center justify-center gap-3 bg-gradient-to-b from-[#3F6B2E] to-[#2E5222] text-white py-4 rounded-full text-base md:text-lg tracking-[0.3em] uppercase font-semibold hover:from-[#355E26] hover:to-[#25451B] transition-all shadow-[0_10px_24px_-10px_rgba(46,82,34,0.75)] disabled:opacity-70"
                    >
                      <Send className="w-5 h-5" />
                      {wishStatus === "sending" ? "Sending..." : "Send Wish"}
                    </button>
                  </form>
                </motion.div>
              </div>
            </section>


            <section className="w-full relative overflow-hidden bg-[#FDFBF7] min-h-[640px] md:min-h-[820px] flex flex-col">
              <div
                className="absolute inset-0 bg-cover bg-bottom"
                style={{ backgroundImage: `url("/ChatGPT%20Image%20Jun%208,%202026,%2002_43_56%20AM.png")` }}
                aria-hidden="true"
              />
              <div className="absolute inset-x-0 top-0 h-[45%] bg-gradient-to-b from-[#FDFBF7] via-[#FDFBF7]/90 to-transparent pointer-events-none" aria-hidden="true" />

              <div className="relative z-10 container mx-auto px-6 max-w-5xl text-center flex-1 flex flex-col pt-14 md:pt-24 pb-6 md:pb-10">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.0 }}
                  className="flex flex-col items-center"
                >
                  {/* gold lotus ornament */}
                  <svg viewBox="0 0 200 24" className="w-44 md:w-56 h-auto" fill="none" stroke="#C9A24D" strokeWidth="1" aria-hidden="true">
                    <path d="M8 14 H76" />
                    <path d="M124 14 H192" />
                    <path d="M76 14 l4 -3 l4 3 l-4 3 Z" fill="#C9A24D" />
                    <path d="M124 14 l-4 -3 l-4 3 l4 3 Z" fill="#C9A24D" />
                    <path d="M100 20 C94 16 93 9 100 3 C107 9 106 16 100 20 Z" />
                    <path d="M100 20 C93 19 88 14 87 8 C94 9 98 14 100 20 Z" />
                    <path d="M100 20 C107 19 112 14 113 8 C106 9 102 14 100 20 Z" />
                    <path d="M89 20 C94 22 106 22 111 20" />
                  </svg>

                  <h2 className="intro-script mt-3 text-[4.2rem] md:text-8xl leading-none text-[#2F5233]">
                    Thank You
                  </h2>

                  {/* gold flourish */}
                  <svg viewBox="0 0 160 16" className="w-32 md:w-40 h-auto -mt-1" fill="none" stroke="#C9A24D" strokeWidth="1" aria-hidden="true">
                    <path d="M10 8 C40 2 60 14 80 8 C100 2 120 14 150 8" />
                    <path d="M80 8 l3 -2.5 l3 2.5 l-3 2.5 Z" fill="#C9A24D" />
                  </svg>

                  <p className="intro-serif text-[#3B3B3B] text-lg md:text-2xl leading-relaxed max-w-md md:max-w-xl mx-auto mt-4">
                    The most beautiful day of our love story will be all the more meaningful with you there.
                  </p>

                  {INVITATION.en.rsvpContacts.length > 0 && (
                  <div className="pt-6 flex flex-col items-center gap-4 text-center w-full max-w-xl mx-auto">
                    <div className="h-px w-24 bg-[#46613F]/40" />
                    <p className="text-[#46613F] text-xs tracking-[0.4em] font-bold mt-2">
                      RSVP Contact
                    </p>

                    <div className="flex flex-wrap justify-center gap-x-10 gap-y-2 text-[#46613F] text-base tracking-widest font-bold">
                      {INVITATION.en.rsvpContacts.map((line) => (
                        <p key={line}>{line}</p>
                      ))}
                    </div>
                  </div>
                  )}

                </motion.div>

                <div className="mt-auto pt-[260px] md:pt-[340px] flex flex-col items-center">
                  <div className="flex items-center justify-center gap-2">
                    <div className="h-px w-8 md:w-14 bg-[#C9A24D]/80" />
                    <p className="text-sm md:text-base text-[#2F5233] font-semibold px-5 py-1.5 rounded-full border border-[#C9A24D] bg-[#FDFBF7]/90 backdrop-blur-sm">
                      © 2027 {INVITATION.couple.brideEn} &amp; {INVITATION.couple.groomEn}
                    </p>
                    <div className="h-px w-8 md:w-14 bg-[#C9A24D]/80" />
                  </div>
                  <p className="text-white text-[11px] mt-3 font-numeric tracking-wider drop-shadow-[0_1px_3px_rgba(0,0,0,0.6)]">
                    Want a beautiful wedding website like this? Create yours with{" "}
                    <a
                      target="_blank"
                      rel="noreferrer"
                      className="text-white font-bold hover:text-[#F8D7DD] underline underline-offset-2 transition-colors"
                      href="https://wa.me/94707819074"
                    >
                      invitemint
                    </a>
                  </p>
                </div>
              </div>
            </section>
          </motion.div>
        )}
      </AnimatePresence>

      <audio ref={audioRef} src={backgroundMusic} loop />

      <motion.button
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        onClick={toggleMusic}
        className="fixed bottom-6 right-6 z-[60] bg-white text-[#5F7D5A] p-3 rounded-full shadow-lg hover:bg-[#5F7D5A]/10 transition-colors"
      >
        <div className="flex flex-col items-center">
          {isPlaying ? (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
              <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
              <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
            </svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
              <line x1="23" y1="9" x2="17" y2="15" />
              <line x1="17" y1="9" x2="23" y2="15" />
            </svg>
          )}
        </div>
      </motion.button>

      <style
        dangerouslySetInnerHTML={{
          __html: `
            .dl-manel-bold,
            .dl-manel-bold * {
              font-family: 'Abhaya Libre', Arial, sans-serif !important;
            }

            input,
            textarea,
            button {
              font-family: 'Abhaya Libre', Arial, sans-serif !important;
            }

            @keyframes spin-slow {
              from { transform: rotate(0deg); }
              to { transform: rotate(360deg); }
            }

            .animate-spin-slow {
              animation: spin-slow linear infinite;
            }

            .dl-manel-bold .intro-script {
              font-family: 'Great Vibes', cursive !important;
              font-weight: 400;
            }

            .dl-manel-bold .names-script {
              font-family: 'Italianno', 'Great Vibes', cursive !important;
              -webkit-text-stroke: 0.6px currentColor;
              font-weight: 400;
            }

            .dl-manel-bold .intro-cinzel {
              font-family: 'Cinzel', Georgia, serif !important;
              font-weight: 400;
            }

            .dl-manel-bold .intro-serif {
              font-family: 'Cormorant Garamond', Georgia, serif !important;
            }

            @keyframes intro-shimmer {
              0%, 55% { transform: translateX(-100%); }
              100% { transform: translateX(100%); }
            }

            ::-webkit-scrollbar {
              width: 8px;
            }

            ::-webkit-scrollbar-track {
              background: #DCE6D633;
            }

            ::-webkit-scrollbar-thumb {
              background: #5F7D5A66;
              border-radius: 10px;
            }
          `,
        }}
      />
    </main>
  );
}