
import { useEffect } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowUpRight,
  Play,
} from "lucide-react";
import { motion } from "framer-motion";
import { useLanguage } from "@/i18n/LanguageContext";

const ShowreelPage = () => {
  const { language } = useLanguage();
  const isPortuguese = language === "pt";

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  return (
    <main className="min-h-screen overflow-hidden bg-[#050505] text-white">
      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="relative z-10 mx-auto flex max-w-[1800px] items-center justify-between px-6 py-6 md:px-12 md:py-8 lg:px-20"
      >
        <Link
          to="/"
          className="group inline-flex items-center gap-3 font-mono-ui text-[10px] uppercase tracking-[0.2em] text-white/50 transition-colors duration-300 hover:text-white"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 transition-all duration-300 group-hover:border-white group-hover:bg-white group-hover:text-black">
            <ArrowLeft size={14} />
          </span>

          {isPortuguese ? "Voltar para a Home" : "Back to Home"}
        </Link>

        <Link to="/" aria-label="Pubird - Home">
          <img
            src="/logo-pubird.png"
            alt="Pubird"
            className="h-7 w-auto object-contain opacity-75 transition-opacity duration-300 hover:opacity-100 md:h-9"
          />
        </Link>

        <span className="hidden font-mono-ui text-[9px] uppercase tracking-[0.25em] text-white/25 sm:block">
          INDEPENDENT FILM PRODUCTION
        </span>
      </motion.header>

      {/* Hero */}
      <section className="relative mx-auto max-w-[1800px] px-6 pb-14 pt-16 md:px-12 md:pb-20 md:pt-24 lg:px-20 lg:pt-28">
        <div className="pointer-events-none absolute -right-40 top-0 h-[500px] w-[500px] rounded-full bg-white/[0.025] blur-[140px]" />

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.9,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="relative"
        >
          <div className="mb-10 flex flex-wrap items-center gap-4">
            <span className="h-1.5 w-1.5 rounded-full bg-white/70" />

            <span className="font-mono-ui text-[9px] uppercase tracking-[0.3em] text-white/40">
              PUBIRD ORIGINAL FILM
            </span>

            <span className="h-px w-8 bg-white/20" />

            <span className="font-mono-ui text-[9px] tracking-[0.2em] text-white/30">
              001 / SHOWREEL
            </span>
          </div>

          <h1 className="font-sequel text-[clamp(4rem,13vw,12rem)] font-light leading-[0.78] tracking-[-0.075em]">
            WHO IS
            <br />
            <span className="text-white/30">PUBIRD?!</span>
          </h1>

          <div className="mt-12 grid gap-8 border-t border-white/10 pt-7 md:grid-cols-[1fr_1.2fr] md:items-end md:gap-16">
            <p className="font-mono-ui text-[9px] uppercase tracking-[0.25em] text-white/35">
              {isPortuguese
                ? "Uma visão. Uma linguagem. Infinitas possibilidades."
                : "One vision. One language. Infinite possibilities."}
            </p>

            <p className="max-w-2xl text-base font-light leading-relaxed text-white/60 md:text-xl">
              {isPortuguese
                ? "Conheça a visão, o processo criativo e as histórias por trás das produções da Pubird. Cada frame faz parte de algo maior."
                : "Discover the vision, creative process and stories behind Pubird productions. Every frame is part of something bigger."}
            </p>
          </div>
        </motion.div>
      </section>

      {/* Showreel */}
      <section className="px-3 md:px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.99 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{
            duration: 1,
            delay: 0.15,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="relative mx-auto max-w-[1900px]"
        >
          <div className="relative aspect-video w-full overflow-hidden bg-[#101010]">
            <iframe
              src="https://www.youtube-nocookie.com/embed/AF4Y-mASgio?rel=0"
              title="Showreel — Who is Pubird?!"
              className="absolute inset-0 h-full w-full border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <span className="font-mono-ui text-[9px] uppercase tracking-[0.25em] text-white/30">
              {isPortuguese ? "Filme institucional" : "Brand film"}
            </span>

            <span className="font-mono-ui text-[9px] uppercase tracking-[0.25em] text-white/30">
              PUBIRD — {new Date().getFullYear()}
            </span>
          </div>
        </motion.div>
      </section>

      {/* Manifesto / Contact */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8 }}
        className="mx-auto mt-28 max-w-[1800px] px-6 pb-28 md:mt-40 md:px-12 md:pb-36 lg:px-20"
      >
        <div className="grid gap-12 border-t border-white/10 pt-8 md:grid-cols-[1fr_2fr] md:gap-20">
          <div>
            <span className="font-mono-ui text-[10px] uppercase tracking-[0.3em] text-white/30">
              01 / OUR LANGUAGE
            </span>

            <div className="mt-6 h-px w-12 bg-white/30" />
          </div>

          <div>
            <h2 className="max-w-4xl font-sequel text-3xl font-light leading-[1.2] tracking-[-0.04em] text-white md:text-5xl lg:text-6xl">
              {isPortuguese
                ? "Não produzimos apenas imagens. Criamos experiências que merecem ser lembradas."
                : "We don't just create images. We create experiences worth remembering."}
            </h2>

            <div className="mt-10 flex flex-wrap gap-3">
              {["AUTOMOTIVE", "ACTION", "SPORTS"].map((item) => (
                <span
                  key={item}
                  className="border border-white/15 px-4 py-3 font-mono-ui text-[9px] uppercase tracking-[0.2em] text-white/55"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Contact CTA */}
        <div className="mt-28 border-t border-white/10 pt-10 md:mt-36">
          <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">
            <div>
              <span className="font-mono-ui text-[9px] uppercase tracking-[0.3em] text-white/30">
                02 / NEXT PROJECT
              </span>

              <h2 className="mt-5 font-sequel text-4xl font-light tracking-[-0.05em] md:text-6xl lg:text-7xl">
                {isPortuguese ? "Vamos criar algo?" : "Let's create something."}
              </h2>

              <p className="mt-5 max-w-lg text-sm leading-relaxed text-white/45 md:text-base">
                {isPortuguese
                  ? "Tem uma ideia, um projeto ou uma história para contar? Estamos prontos para ouvir."
                  : "Have an idea, a project or a story to tell? We're ready to listen."}
              </p>
            </div>

            <Link
              to="/contact"
              className="group inline-flex w-fit items-center gap-8 border border-white/20 px-7 py-5 font-mono-ui text-[10px] uppercase tracking-[0.2em] text-white transition-all duration-500 hover:border-white hover:bg-white hover:text-black"
            >
              {isPortuguese ? "Fale com a Pubird" : "Contact Pubird"}

              <ArrowUpRight
                size={17}
                className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>
      </motion.section>

      {/* Footer */}
      <footer className="border-t border-white/10 px-6 py-7 md:px-12 lg:px-20">
        <div className="mx-auto flex max-w-[1800px] flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <Link to="/" aria-label="Pubird - Home">
            <img
              src="/logo-pubird.png"
              alt="Pubird"
              className="h-6 w-auto object-contain opacity-45 transition-opacity duration-300 hover:opacity-100"
            />
          </Link>

          <p className="font-mono-ui text-[9px] uppercase tracking-[0.18em] text-white/25">
            © {new Date().getFullYear()} PUBIRD. ALL RIGHTS RESERVED.
          </p>

          <Link
            to="/"
            className="font-mono-ui text-[9px] uppercase tracking-[0.2em] text-white/35 transition-colors hover:text-white"
          >
            {isPortuguese ? "Voltar ao início" : "Back to home"}
          </Link>
        </div>
      </footer>
    </main>
  );
};

export default ShowreelPage;
