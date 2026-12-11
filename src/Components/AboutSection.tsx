
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { useLanguage } from "@/i18n/LanguageContext";

const AboutSection = () => {
  const { language } = useLanguage();
  const isPortuguese = language === "pt";

  return (
    <section
      id="about"
      className="relative w-full overflow-hidden bg-[#050505] py-24 sm:py-28 md:py-40"
    >
      {/* Background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-[-15%] top-[20%] h-[500px] w-[500px] rounded-full bg-white/[0.025] blur-[150px]" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      </div>

      <div className="relative mx-auto grid w-full max-w-[1800px] grid-cols-1 items-center gap-12 px-5 sm:px-8 md:px-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:px-16 xl:gap-28 xl:px-20">
        {/* Founders image */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="group relative min-w-0"
        >
          <div className="relative overflow-hidden border border-white/10 bg-[#111]">
            <img
              src="/founders.jpg"
              alt="Pedro Elias e Lucas José, fundadores da Pubird"
              loading="lazy"
              className="block aspect-[4/5] w-full object-cover object-center grayscale-[35%] transition-all duration-1000 ease-out group-hover:scale-[1.025] group-hover:grayscale-0"
            />

            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/10" />

            <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-7 md:p-9">
              <div>
                <p className="font-mono-ui text-[8px] uppercase tracking-[0.25em] text-white/55 sm:text-[9px] sm:tracking-[0.35em]">
                  {isPortuguese ? "Fundadores" : "Founders"}
                </p>

                <p className="mt-2 font-sequel text-xl font-light tracking-[-0.04em] text-white sm:text-2xl">
                  Pedro Elias & Lucas José
                </p>
              </div>

              <span className="font-mono-ui text-[8px] tracking-[0.2em] text-white/45 sm:text-[9px]">
                PUBIRD / 001
              </span>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between font-mono-ui text-[8px] uppercase tracking-[0.2em] text-white/30 sm:text-[9px]">
            <span>{isPortuguese ? "Uma visão compartilhada." : "A shared vision."}</span>
            <span>BR / INDEPENDENT</span>
          </div>
        </motion.div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: 0.9,
            delay: 0.12,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="min-w-0 py-2 sm:py-4 lg:py-10"
        >
          <div className="flex items-center gap-3">
            <span className="h-px w-7 bg-white/60" />
            <p className="font-mono-ui text-[9px] uppercase tracking-[0.25em] text-white/40 sm:text-[10px] sm:tracking-[0.4em]">
              {isPortuguese ? "Sobre a Pubird" : "About Pubird"}
            </p>
          </div>

          <h2 className="mt-7 font-sequel text-[clamp(2.8rem,8vw,6.5rem)] font-light leading-[0.88] tracking-[-0.075em] text-white">
            WE MAKE
            <br />
            <span className="text-white/30">FILMS.</span>
            <br />
            NOT JUST
            <br />
            CONTENT.
          </h2>

          <p className="mt-8 max-w-xl text-sm leading-7 text-white/55 sm:mt-10 sm:text-base sm:leading-8 md:text-lg md:leading-9">
            {isPortuguese
              ? "Somos a Pubird, uma produtora independente fundada pelos irmãos Pedro Elias e Lucas José. Criamos filmes para marcas, equipes e projetos que merecem ser vistos de outra forma — com identidade, intenção e uma visão cinematográfica."
              : "We're Pubird, an independent film production company founded by brothers Pedro Elias and Lucas José. We create films for brands, teams and projects that deserve to be seen differently — with identity, intention and a cinematic vision."}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-white/10 pt-6 sm:mt-11">
            <span className="font-mono-ui text-[8px] uppercase tracking-[0.2em] text-white/35 sm:text-[9px] sm:tracking-[0.25em]">
              AUTOMOTIVE
            </span>
            <span className="font-mono-ui text-[8px] uppercase tracking-[0.2em] text-white/35 sm:text-[9px] sm:tracking-[0.25em]">
              ACTION
            </span>
            <span className="font-mono-ui text-[8px] uppercase tracking-[0.2em] text-white/35 sm:text-[9px] sm:tracking-[0.25em]">
              SPORTS
            </span>
          </div>

          <Link
            to="/who-is-pubird"
            className="group/link mt-9 inline-flex items-center gap-5 border-b border-white/30 pb-3 text-[9px] uppercase tracking-[0.2em] text-white transition-all duration-300 hover:border-white sm:mt-11 sm:text-[10px] sm:tracking-[0.25em]"
          >
            <span>
              {isPortuguese ? "Conheça nossa história" : "Discover our story"}
            </span>

            <ArrowUpRight
              size={16}
              className="transition-transform duration-300 group-hover/link:translate-x-1 group-hover/link:-translate-y-1"
            />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
