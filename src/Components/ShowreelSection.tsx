
import { ArrowUpRight, Play } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useLanguage } from "@/i18n/LanguageContext";

const ShowreelSection = () => {
  const { language } = useLanguage();
  const isPortuguese = language === "pt";

  return (
    <section className="relative w-full overflow-hidden bg-[#080808] py-24 sm:py-28 md:py-40">
      {/* Background details */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute right-[-10%] top-[15%] h-[500px] w-[500px] rounded-full bg-white/[0.025] blur-[140px]" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      </div>

      <div className="relative mx-auto w-full max-w-[1800px] px-5 sm:px-8 md:px-12 lg:px-20">
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Section heading */}
          <div className="mb-10 flex flex-col justify-between gap-8 md:mb-16 md:flex-row md:items-end md:gap-12">
            <div className="min-w-0">
              <div className="flex items-center gap-3">
                <span className="h-px w-7 bg-white/60" />
                <p className="font-mono-ui text-[9px] uppercase tracking-[0.25em] text-white/45 sm:text-[10px] sm:tracking-[0.35em]">
                  PUBIRD ORIGINAL FILM · 001
                </p>
              </div>

              <h2 className="mt-7 font-sequel text-[clamp(3.5rem,11vw,8rem)] font-light leading-[0.82] tracking-[-0.075em] text-white">
                WE ARE
                <br />
                <span className="text-white/30">PUBIRD.</span>
              </h2>
            </div>

            <div className="w-full max-w-[340px] md:pb-2">
              <p className="text-sm leading-7 text-white/55 sm:text-base">
                {isPortuguese
                  ? "Mais do que o resultado final. Uma visão criativa, o processo e tudo o que acontece por trás de cada filme."
                  : "More than the final result. A creative vision, the process and everything behind every film."}
              </p>

              <p className="mt-6 font-mono-ui text-[9px] uppercase tracking-[0.25em] text-white/35 sm:text-[10px]">
                THIS IS HOW WE SEE IT.
              </p>
            </div>
          </div>

          {/* Showreel */}
          <Link
            to="/showreel"
            aria-label={
              isPortuguese
                ? "Assistir ao showreel da Pubird"
                : "Watch the Pubird showreel"
            }
            className="group relative block aspect-video w-full overflow-hidden border border-white/10 bg-[#111] outline-none focus-visible:ring-2 focus-visible:ring-white/70"
          >
            {/* Thumbnail */}
            <img
              src="https://img.youtube.com/vi/AF4Y-mASgio/maxresdefault.jpg"
              alt="Showreel — Who is Pubird?"
              loading="lazy"
              onError={(event) => {
                event.currentTarget.onerror = null;
                event.currentTarget.src =
                  "https://img.youtube.com/vi/AF4Y-mASgio/hqdefault.jpg";
              }}
              className="absolute inset-0 h-full w-full object-cover opacity-65 transition-all duration-1000 ease-out group-hover:scale-[1.035] group-hover:opacity-85"
            />

            {/* Cinematic overlays */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-black/30" />
            <div className="pointer-events-none absolute inset-0 bg-black/10 transition-colors duration-700 group-hover:bg-black/0" />

            {/* Top information */}
            <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between p-4 sm:p-6 md:p-9">
              <span className="font-mono-ui text-[8px] uppercase tracking-[0.2em] text-white/65 sm:text-[9px] sm:tracking-[0.3em]">
                PUBIRD PRESENTS
              </span>

              <span className="font-mono-ui text-[8px] tracking-[0.2em] text-white/50 sm:text-[9px]">
                FILM Nº 001
              </span>
            </div>

            {/* Play button */}
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <div className="relative flex h-14 w-14 items-center justify-center rounded-full border border-white/60 bg-white/[0.08] text-white shadow-[0_0_50px_rgba(0,0,0,0.2)] backdrop-blur-md transition-all duration-500 group-hover:scale-110 group-hover:border-white group-hover:bg-white group-hover:text-black sm:h-20 sm:w-20 md:h-24 md:w-24">
                <Play
                  size={23}
                  fill="currentColor"
                  className="ml-1 sm:h-7 sm:w-7 md:h-8 md:w-8"
                />

                <span className="absolute inset-[-9px] rounded-full border border-white/20 transition-all duration-700 group-hover:inset-[-15px] group-hover:border-white/40" />
              </div>
            </div>

            {/* Bottom information */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 sm:p-6 md:p-10">
              <div className="min-w-0">
                <p className="font-mono-ui text-[8px] uppercase tracking-[0.2em] text-white/55 sm:text-[9px] sm:tracking-[0.35em]">
                  {isPortuguese ? "NOSSA IDENTIDADE" : "OUR IDENTITY"}
                </p>

                <h3 className="mt-2 font-sequel text-[clamp(1.2rem,5vw,3.8rem)] font-light leading-none tracking-[-0.055em] text-white">
                  WHO IS PUBIRD?!
                </h3>
              </div>

              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/40 text-white transition-all duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:border-white group-hover:bg-white group-hover:text-black sm:h-11 sm:w-11">
                <ArrowUpRight size={19} />
              </div>
            </div>
          </Link>

          {/* Caption */}
          <div className="mt-5 flex flex-col justify-between gap-3 border-t border-white/10 pt-4 sm:flex-row sm:items-center sm:gap-5">
            <p className="font-mono-ui text-[8px] uppercase tracking-[0.2em] text-white/35 sm:text-[9px] sm:tracking-[0.25em]">
              {isPortuguese
                ? "Uma produção original Pubird"
                : "An original Pubird production"}
            </p>

            <p className="font-mono-ui text-[8px] uppercase tracking-[0.2em] text-white/35 sm:text-[9px] sm:tracking-[0.25em]">
              {isPortuguese
                ? "Assista ao filme completo ↗"
                : "Watch the full film ↗"}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ShowreelSection;
