
import { useRef, useState } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";

const HERO_VIDEOS = [
  "/videos/CarHaus.MP4",
  "/videos/Motocross.MP4",
  "/videos/BMW.MP4",
];

const HeroSection = () => {
  const { t, language } = useLanguage();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [currentVideo, setCurrentVideo] = useState(0);

  const isPortuguese = language === "pt";

  const handleVideoEnd = () => {
    setCurrentVideo((prev) => (prev + 1) % HERO_VIDEOS.length);
  };

  const scrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <section className="relative isolate min-h-[100svh] w-full overflow-hidden bg-[#050505] text-white">
      {/* Background video */}
      <video
        ref={videoRef}
        key={currentVideo}
        autoPlay
        muted
        playsInline
        preload="metadata"
        poster="/images/hero-poster.jpg"
        onEnded={handleVideoEnd}
        onError={() => console.warn("Erro ao carregar o vídeo do Hero")}
        className="absolute inset-0 h-full w-full scale-[1.04] object-cover brightness-[0.48] contrast-125 saturate-[0.85] sm:scale-[1.06]"
      >
        <source src={HERO_VIDEOS[currentVideo]} type="video/mp4" />
        Seu navegador não suporta vídeos HTML5.
      </video>

      {/* Cinematic overlays */}
      <div className="pointer-events-none absolute inset-0 bg-black/30" />

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/65 via-transparent to-transparent" />

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505] via-black/10 to-transparent" />

      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,rgba(0,0,0,.58)_100%)]" />

      {/* Film grain */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.035] mix-blend-soft-light"
        style={{
          backgroundImage: "url('/textures/noise.png')",
          backgroundRepeat: "repeat",
        }}
      />

      {/* Main content */}
      <div className="relative z-10 flex min-h-[100svh] flex-col justify-between px-5 pb-8 pt-32 sm:px-8 sm:pb-10 sm:pt-36 md:px-12 md:pb-12 md:pt-40">
        {/* Top identity */}
        <div className="flex items-start justify-between gap-4">
          <img
            src="/logo-pubird.png"
            alt="Pubird"
            draggable={false}
            className="h-5 w-auto max-w-[120px] object-contain opacity-85 sm:h-6 sm:max-w-none"
          />

          <div className="hidden items-center gap-3 sm:flex">
            <span className="h-px w-8 bg-white/35" />
            <span className="text-[9px] uppercase tracking-[0.3em] text-white/55">
              Independent Film Production
            </span>
          </div>
        </div>

        {/* Center content */}
        <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center py-16">
          <div className="mb-7 flex items-center justify-center gap-3 sm:mb-9">
            <span className="h-px w-7 bg-white/50 sm:w-10" />
            <p className="text-center text-[9px] uppercase tracking-[0.3em] text-white/70 sm:text-[10px] sm:tracking-[0.45em]">
              {t.hero.badge}
            </p>
            <span className="h-px w-7 bg-white/50 sm:w-10" />
          </div>

          <h1 className="mx-auto max-w-5xl text-center font-sequel text-[clamp(2.3rem,7.5vw,6.5rem)] font-light leading-[0.98] tracking-[-0.055em] text-white">
            {t.hero.title}
          </h1>

          <p className="mx-auto mt-7 max-w-xl text-center text-sm font-light leading-7 text-white/70 sm:mt-9 sm:text-base sm:leading-8 md:text-lg">
            {t.hero.subtitle}
          </p>

          <div className="mt-10 flex justify-center sm:mt-12">
            <button
              onClick={scrollToProjects}
              className="group inline-flex min-h-12 items-center gap-5 border border-white/35 bg-white px-6 py-3 text-[10px] font-medium uppercase tracking-[0.2em] text-black transition-all duration-300 hover:border-white hover:bg-transparent hover:text-white sm:min-h-14 sm:px-8 sm:text-xs"
            >
              <span>{t.hero.cta}</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
            </button>
          </div>
        </div>

        {/* Bottom information */}
        <div className="flex items-end justify-between gap-4 border-t border-white/15 pt-5 sm:pt-6">
          <div className="hidden flex-col gap-1 sm:flex">
            <span className="text-[9px] uppercase tracking-[0.25em] text-white/40">
              Based in Brazil
            </span>
            <span className="text-[9px] uppercase tracking-[0.2em] text-white/65">
              Available worldwide
            </span>
          </div>

          <button
            onClick={scrollToProjects}
            aria-label={isPortuguese ? "Rolar para projetos" : "Scroll to projects"}
            className="group mx-auto flex flex-col items-center gap-2 text-white/55 transition-colors duration-300 hover:text-white sm:mx-0"
          >
            <span className="text-[9px] uppercase tracking-[0.35em]">
              Scroll to explore
            </span>
            <ArrowDown className="h-4 w-4 animate-bounce" />
          </button>

          <div className="hidden flex-col items-end gap-1 sm:flex">
            <span className="text-[9px] uppercase tracking-[0.25em] text-white/40">
              Film / Motion / Story
            </span>
            <span className="text-[9px] uppercase tracking-[0.2em] text-white/65">
              © Pubird 2026
            </span>
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#050505] to-transparent sm:h-24"
      />
    </section>
  );
};

export default HeroSection;
