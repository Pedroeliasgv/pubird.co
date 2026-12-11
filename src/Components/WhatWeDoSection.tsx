
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { useLanguage } from "@/i18n/LanguageContext";

const WhatWeDoSection = () => {
  const { language } = useLanguage();
  const isEnglish = language === "en";

  const categories = ["AUTOMOTIVE", "ACTION", "SPORTS"];

  return (
    <section
      id="services"
      className="relative isolate overflow-hidden border-t border-white/10 bg-[#050505] py-28 text-white sm:py-36 lg:py-48"
    >
      {/* Background details */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -right-48 top-1/2 h-[650px] w-[650px] -translate-y-1/2 rounded-full border border-white/[0.035]" />
        <div className="absolute -right-24 top-1/2 h-[450px] w-[450px] -translate-y-1/2 rounded-full border border-white/[0.045]" />
        <div className="absolute right-0 top-1/2 h-[250px] w-[250px] -translate-y-1/2 rounded-full border border-white/[0.055]" />
        <div className="absolute inset-x-0 bottom-0 h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      </div>

      <div className="relative mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-16">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-20 flex items-center justify-between sm:mb-28"
        >
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-white/50" />
            <span className="font-mono-ui text-[9px] uppercase tracking-[0.25em] text-white/45">
              {isEnglish ? "Our perspective" : "Nossa perspectiva"}
            </span>
          </div>

          <span className="font-mono-ui text-[9px] tracking-[0.2em] text-white/30">
            PB / 002
          </span>
        </motion.div>

        {/* Main statement */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.4fr_0.6fr] lg:items-end lg:gap-20">
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="mb-8 font-mono-ui text-[9px] uppercase tracking-[0.25em] text-white/40 sm:text-[10px]">
              {isEnglish ? "Beyond the ordinary" : "Além do convencional"}
            </p>

            <h2 className="font-sequel text-[clamp(3.8rem,11vw,10.5rem)] font-light leading-[0.8] tracking-[-0.085em]">
              {isEnglish ? (
                <>
                  Beyond
                  <br />
                  the <span className="text-white/30">frame.</span>
                </>
              ) : (
                <>
                  Além
                  <br />
                  do <span className="text-white/30">quadro.</span>
                </>
              )}
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="max-w-md lg:pb-3"
          >
            <p className="text-base font-light leading-8 text-white/60 sm:text-lg sm:leading-9 lg:text-xl">
              {isEnglish
                ? "We turn ideas into films with identity and purpose. From the first frame to the final cut, every detail is part of the story."
                : "Transformamos ideias em filmes com identidade e propósito. Do primeiro frame ao corte final, cada detalhe faz parte da história."}
            </p>

            <div className="mt-10 flex items-center gap-4">
              <span className="h-px w-10 bg-white/40" />
              <span className="font-mono-ui text-[8px] uppercase tracking-[0.2em] text-white/40 sm:text-[9px] sm:tracking-[0.25em]">
                {isEnglish
                  ? "Automotive / Action / Sports"
                  : "Automotivo / Ação / Esportes"}
              </span>
            </div>
          </motion.div>
        </div>

        {/* Categories */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="mt-24 grid grid-cols-1 border-y border-white/10 sm:mt-32 sm:grid-cols-3"
        >
          {categories.map((category, index) => (
            <div
              key={category}
              className={`group flex items-center justify-between py-6 sm:px-5 md:py-8 ${
                index !== 0 ? "border-t border-white/10 sm:border-l sm:border-t-0" : ""
              }`}
            >
              <div className="flex items-center gap-4">
                <span className="font-mono-ui text-[9px] text-white/25">
                  0{index + 1}
                </span>

                <span className="font-sequel text-xl font-light tracking-[-0.04em] text-white/65 transition-colors duration-300 group-hover:text-white sm:text-lg md:text-xl lg:text-2xl">
                  {category}
                </span>
              </div>

              <ArrowUpRight
                size={17}
                className="text-white/25 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-white"
              />
            </div>
          ))}
        </motion.div>

        {/* Footer CTA */}
        <div className="mt-20 flex flex-col justify-between gap-7 sm:mt-24 sm:flex-row sm:items-center">
          <p className="font-mono-ui text-[8px] uppercase tracking-[0.2em] text-white/35 sm:text-[9px] sm:tracking-[0.25em]">
            {isEnglish
              ? "Made to be experienced."
              : "Feito para ser sentido."}
          </p>

          <a
            href="https://www.instagram.com/pubird.br/"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex w-fit items-center gap-5 text-white/65 transition-colors hover:text-white"
          >
            <span className="font-mono-ui text-[9px] uppercase tracking-[0.2em] sm:text-[10px] sm:tracking-[0.25em]">
              {isEnglish ? "Follow our journey" : "Acompanhe nossa jornada"}
            </span>

            <span className="flex h-11 w-11 items-center justify-center border border-white/20 transition-all duration-300 group-hover:border-white group-hover:bg-white group-hover:text-black">
              <ArrowUpRight size={17} strokeWidth={1.5} />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default WhatWeDoSection;
