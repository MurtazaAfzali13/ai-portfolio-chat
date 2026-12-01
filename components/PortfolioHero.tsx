"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { Check, ArrowRight } from "lucide-react";

const VIDEO_URL =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260601_110537_3a579fa0-7bbc-4d94-9d25-0e816c7840f5.mp4";

const SERVICE_OPTIONS = [
  "Multi-Agent RAG",
  "Video AI",
  "Hospitality Agent",
  "Full-Stack AI",
] as const;

const NAV_LINKS = [
  { label: "Projects", href: "/projects" },
  { label: "VidBrain", href: "#vidbrain" },
  { label: "Stack", href: "#stack" },
  { label: "Resume", href: "#resume" },
];

interface PortfolioHeroProps {
  onOpenResume?: () => void;
}

// هوک اختصاصی تایپ‌رایتر
function useTypewriter(text: string, speed = 38, startDelay = 600) {
  const [displayed, setDisplayed] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    setDisplayed("");
    setDone(false);

    let intervalId: ReturnType<typeof setInterval> | null = null;

    const timeoutId = setTimeout(() => {
      let index = 0;
      intervalId = setInterval(() => {
        index += 1;
        setDisplayed(text.slice(0, index));
        if (index >= text.length) {
          setDone(true);
          if (intervalId) clearInterval(intervalId);
        }
      }, speed);
    }, startDelay);

    return () => {
      clearTimeout(timeoutId);
      if (intervalId) clearInterval(intervalId);
    };
  }, [text, speed, startDelay]);

  return { displayed, done };
}

export default function PortfolioHero({ onOpenResume }: PortfolioHeroProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [services, setServices] = useState<string[]>([]);

  const { displayed, done } = useTypewriter(
    "hi, i'm murtaza.\nlet's build ai.",
    38,
    600
  );

  // ۱. هوک Scrubbing ویدیو با حرکت موس در دسکتاپ (>= 1024px)
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let prevX: number | null = null;
    let targetTime = 0;
    let isSeeking = false;

    const applySeek = () => {
      if (!video || !Number.isFinite(video.duration) || video.duration <= 0) {
        return;
      }
      isSeeking = true;
      video.currentTime = targetTime;
    };

    const handleSeeked = () => {
      isSeeking = false;
      if (
        video &&
        Number.isFinite(video.duration) &&
        Math.abs(video.currentTime - targetTime) > 0.01
      ) {
        applySeek();
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (window.innerWidth < 1024) return;
      if (!video || !Number.isFinite(video.duration) || video.duration <= 0) {
        return;
      }

      if (prevX === null) {
        prevX = e.clientX;
        targetTime = video.currentTime || 0;
        return;
      }

      const delta = e.clientX - prevX;
      prevX = e.clientX;

      const nextTime =
        targetTime + (delta / window.innerWidth) * 0.8 * video.duration;
      targetTime = Math.max(0, Math.min(video.duration, nextTime));

      if (!isSeeking) {
        applySeek();
      }
    };

    video.addEventListener("seeked", handleSeeked);
    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    return () => {
      video.removeEventListener("seeked", handleSeeked);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  // ۲. هوک پخش خودکار ویدیو در موبایل و تبلت (< 1024px)
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const syncPlaybackMode = () => {
      if (window.innerWidth < 1024) {
        video.autoplay = true;
        video.loop = true;
        video.play().catch(() => {
          // جلوگیری از خطای سیاست Autoplay مرورگر
        });
      } else {
        video.autoplay = false;
        video.pause();
      }
    };

    syncPlaybackMode();
    window.addEventListener("resize", syncPlaybackMode);
    return () => window.removeEventListener("resize", syncPlaybackMode);
  }, []);

  const toggleService = (service: string) => {
    setServices((prev) =>
      prev.includes(service)
        ? prev.filter((item) => item !== service)
        : [...prev, service]
    );
  };

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    label: string
  ) => {
    if (label === "Resume" && onOpenResume) {
      e.preventDefault();
      onOpenResume();
    }
    setIsMobileMenuOpen(false);
  };

  const contactHref =
    services.length > 0
      ? `/contact?services=${encodeURIComponent(services.join(", "))}`
      : "/contact";

  return (
    <div className="relative bg-white text-neutral-900 font-sans selection:bg-[#EAECE9] selection:text-[#1C2E1E] antialiased overflow-x-hidden flex flex-col lg:block lg:min-h-screen">
      {/* ۳. ویدیوی پس‌زمینه با قابلیت Scrubbing */}
      <div className="order-last lg:order-none relative lg:absolute lg:inset-0 lg:z-0 overflow-hidden pointer-events-none w-full aspect-square md:aspect-video lg:aspect-auto lg:h-full bg-neutral-50 lg:bg-transparent">
        <video
          ref={videoRef}
          src={VIDEO_URL}
          muted
          playsInline
          preload="auto"
          className="w-full h-full object-cover object-right lg:object-right-bottom"
        />
      </div>

      {/* ۴. نوار ناوبری تعاملی (Navbar) */}
      <header className="fixed top-0 inset-x-0 z-10 px-5 sm:px-8 py-4 sm:py-5 flex flex-row justify-between items-center bg-transparent">
        {/* لوگو (سمت چپ) */}
        <Link href="/" className="flex flex-row items-center gap-3">
          <span className="text-[21px] sm:text-[26px] tracking-tight text-black font-medium select-none">
            Murtaza&reg;
          </span>
          <span className="text-[25px] sm:text-[30px] text-black select-none tracking-[-0.02em] font-medium leading-none mb-1">
            &#10033;
          </span>
        </Link>

        {/* لینک‌های دسکتاپ (وسط) */}
        <nav className="hidden md:flex flex-row items-center text-[23px] text-black">
          {NAV_LINKS.map((item, idx) => (
            <div key={item.label} className="flex items-center">
              <Link
                href={item.href}
                onClick={(e) => handleNavClick(e, item.label)}
                className="hover:opacity-60 transition-opacity"
              >
                {item.label}
              </Link>
              {idx < NAV_LINKS.length - 1 && (
                <span className="opacity-40">,&nbsp;</span>
              )}
            </div>
          ))}
        </nav>

        {/* دکمه CTA دسکتاپ (سمت راست) */}
        <Link
          href="/contact"
          className="hidden md:inline-block text-[23px] text-black underline underline-offset-2 hover:opacity-60 transition-opacity"
        >
          Build an agent
        </Link>

        {/* دکمه همبرگری موبایل */}
        <button
          type="button"
          aria-label="Toggle navigation menu"
          aria-expanded={isMobileMenuOpen}
          onClick={() => setIsMobileMenuOpen((prev) => !prev)}
          className="md:hidden flex flex-col justify-center items-center gap-[5px] w-8 h-8 cursor-pointer"
        >
          <span
            className={`w-6 h-[2px] bg-black transition-all duration-300 ${
              isMobileMenuOpen ? "rotate-45 translate-y-[7px]" : ""
            }`}
          />
          <span
            className={`w-6 h-[2px] bg-black transition-all duration-300 ${
              isMobileMenuOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`w-6 h-[2px] bg-black transition-all duration-300 ${
              isMobileMenuOpen ? "-rotate-45 -translate-y-[7px]" : ""
            }`}
          />
        </button>
      </header>

      {/* منوی تمام‌صفحه موبایل */}
      <div
        className={`md:hidden fixed inset-0 z-[9] bg-white/95 backdrop-blur-sm flex flex-col justify-center items-center gap-6 transition-opacity duration-300 ${
          isMobileMenuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        {NAV_LINKS.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            onClick={(e) => handleNavClick(e, item.label)}
            className="text-3xl font-medium tracking-tight text-black hover:opacity-60 transition-opacity"
          >
            {item.label}
          </Link>
        ))}
        <Link
          href="/contact"
          onClick={() => setIsMobileMenuOpen(false)}
          className="mt-4 text-2xl text-black underline underline-offset-4 hover:opacity-60 transition-opacity"
        >
          Build an agent
        </Link>
      </div>

      {/* ۵. کانتینر اصلی محتوا */}
      <div className="relative z-10 flex flex-col order-first lg:order-none w-full bg-white lg:bg-transparent pb-8 lg:pb-0 lg:min-h-screen">
        <main
          id="spade-hero"
          className="w-full max-w-7xl mx-auto px-6 py-12 pt-28 lg:pt-24 flex-1 flex flex-col justify-center text-left"
        >
          {/* ۶. تیتر اصلی با افکت تایپ‌رایتر */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl md:text-6xl lg:text-[76px] font-normal tracking-tight text-black leading-[1.08] mb-8 select-none w-full whitespace-pre-wrap">
              {displayed}
              {!done && (
                <span className="inline-block w-[2px] h-[1.1em] bg-black align-middle ml-[2px] animate-blink" />
              )}
            </h1>
          </motion.div>

          {/* ۷. متن توضیحات تکمیلی */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <p className="text-lg md:text-xl text-[#5A635A] leading-relaxed font-normal mb-14 max-w-2xl">
              Full-Stack AI Engineer building systems that refuse to guess.
              <br />
              Self-grading RAG pipelines, verified citations, and human-in-the-loop agents.
            </p>
          </motion.div>

          {/* ۸. انتخابگر تعاملی سرویس‌ها (Multi-Select Service Pills) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="max-w-xl w-full"
          >
            <h2 className="text-2xl font-medium tracking-tight mb-2 text-neutral-900">
              What sort of AI system?
            </h2>
            <p className="opacity-85 text-[#738273] mb-8">
              Select all that apply
            </p>

            <div className="flex flex-wrap gap-3 mb-6">
              {SERVICE_OPTIONS.map((service) => {
                const isActive = services.includes(service);

                return (
                  <motion.button
                    key={service}
                    type="button"
                    whileTap={{ scale: 0.96 }}
                    onClick={() => toggleService(service)}
                    className={`inline-flex items-center gap-2 px-5 py-3 rounded-full text-sm sm:text-base font-medium transition-all duration-200 cursor-pointer ${
                      isActive
                        ? "bg-[#1C2E1E] text-white shadow-md shadow-emerald-950/5 transform"
                        : "bg-white text-[#1C2E1E] border border-[#F1F3F1] hover:bg-[#F1F3F1]/55"
                    }`}
                  >
                    <AnimatePresence initial={false}>
                      {isActive && (
                        <motion.span
                          key="check"
                          initial={{ scale: 0, opacity: 0, width: 0 }}
                          animate={{ scale: 1, opacity: 1, width: "auto" }}
                          exit={{ scale: 0, opacity: 0, width: 0 }}
                          transition={{
                            type: "spring",
                            stiffness: 300,
                            damping: 20,
                          }}
                          className="inline-flex items-center overflow-hidden"
                        >
                          <Check className="w-4 h-4 stroke-[2.5]" />
                        </motion.span>
                      )}
                    </AnimatePresence>
                    <span>{service}</span>
                  </motion.button>
                );
              })}
            </div>

            {/* بنر وضعیت پویا زیر دکمه‌ها */}
            <div className="min-h-[60px]">
              <AnimatePresence mode="wait">
                {services.length === 0 ? (
                  <motion.p
                    key="empty"
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 0.5, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.2 }}
                    className="italic text-xs text-neutral-700 pt-2"
                  >
                    Please click to select services above.
                  </motion.p>
                ) : (
                  <motion.div
                    key="selected"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{
                      type: "spring",
                      stiffness: 260,
                      damping: 24,
                    }}
                    className="overflow-hidden"
                  >
                    <div className="bg-[#FAFBF9] border border-[#E6EAE4] rounded-2xl px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <p className="text-sm text-[#1C2E1E]">
                        <span className="text-[#738273]">
                          Ready to inquire about:{" "}
                        </span>
                        <span className="font-medium">
                          {services.join(", ")}
                        </span>
                      </p>

                      <Link
                        href={contactHref}
                        className="inline-flex items-center gap-1.5 text-[#4D6D47] uppercase text-xs font-semibold tracking-wider hover:opacity-75 transition-opacity shrink-0"
                      >
                        <span>Let&apos;s Go</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </main>
      </div>
    </div>
  );
}