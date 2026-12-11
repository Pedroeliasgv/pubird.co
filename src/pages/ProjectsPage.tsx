
import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowDown, ArrowLeft, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WorkCard from "@/components/WorkCard";
import { projects } from "@/data/projects";
import { useLanguage } from "@/i18n/LanguageContext";

const ProjectsPage = () => {
  const { language } = useLanguage();
  const isPortuguese = language === "pt";

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  const orderedProjects = [
    ...projects.filter((project) => Boolean(project.youtubeId)),
    ...projects.filter((project) => !project.youtubeId),
  ];

  return (
    <main className="min-h-screen overflow-hidden bg-[#050505] text-white">
      <Navbar />

      {/* HERO */}
      <section className="relative flex min-h-[82svh] flex-col justify-end px-6 pb-12 pt-32 sm:px-10 md:min-h-[88svh] md:px-16 md:pb-16 lg:px-24">
        {/* Background */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_35%,rgba(255,255,255,0.075),transparent_42%)]" />

          <div className="absolute inset-0 opacity-[0.035] [background-image:linear-gradient(rgba(255,255,255,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.5)_1px,transparent_1px)] [background-size:90px_90px]" />

          <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-[#050505] to-transparent" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.9,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="relative z-10 mx-auto w-full max-w-[1600px]"
        >
          {/* Top information */}
          <div className="mb-12 flex flex-wrap items-center justify-between gap-5 border-b border-white/10 pb-5">
            <Link
              to="/"
              className="group inline-flex items-center gap-3 font-mono-ui text-[9px] uppercase tracking-[0.2em] text-white/45 transition-colors hover:text-white"
            >
              <ArrowLeft
                size={14}
                className="transition-transform duration-300 group-hover:-translate-x-1"
              />
              {isPortuguese ? "Voltar para o início" : "Back to home"}
            </Link>

            <span className="font-mono-ui text-[9px] uppercase tracking-[0.2em] text-white/30">
              PUBIRD / SELECTED PROJECTS — 001
            </span>
          </div>

          {/* Main heading */}
          <div className="grid grid-cols-1 items-end gap-12 lg:grid-cols-[1fr_280px]">
            <div>
              <p className="mb-7 flex items-center gap-3 font-mono-ui text-[9px] uppercase tracking-[0.35em] text-white/40">
                <span className="h-px w-8 bg-white/50" />
                INDEPENDENT VISUAL PRODUCTION
              </p>

              <h1 className="max-w-6xl font-sequel text-[clamp(3.8rem,10vw,10rem)] font-light leading-[0.82] tracking-[-0.085em]">
                {isPortuguese ? (
                  <>
                    Imagens
                    <br />
                    <span className="text-white/35">que movem.</span>
                  </>
                ) : (
                  <>
                    Visuals
                    <br />
                    <span className="text-white/35">in motion.</span>
                  </>
                )}
              </h1>
            </div>

            <div className="max-w-[280px] pb-2 lg:justify-self-end">
              <p className="text-sm leading-relaxed text-white/45">
                {isPortuguese
                  ? "Filmes, experiências e histórias contadas através de uma perspectiva visual."
                  : "Films, experiences and stories told through a distinctive visual perspective."}
              </p>

              <button
                onClick={() =>
                  document.getElementById("projects")?.scrollIntoView({
                    behavior: "smooth",
                    block: "start",
                  })
                }
                className="mt-8 flex items-center gap-3 font-mono-ui text-[9px] uppercase tracking-[0.2em] text-white/40 transition-colors hover:text-white"
              >
                <ArrowDown size={14} />
                {isPortuguese ? "Explore os projetos" : "Explore the projects"}
              </button>
            </div>
          </div>

          {/* Bottom metadata */}
          <div className="mt-20 flex flex-wrap items-center justify-between gap-5 border-t border-white/10 pt-5">
            <span className="font-mono-ui text-[9px] tracking-[0.2em] text-white/30">
              AUTOMOTIVE / ACTION / SPORTS
            </span>

            <span className="font-mono-ui text-[9px] tracking-[0.2em] text-white/30">
              {String(orderedProjects.length).padStart(2, "0")}{" "}
              {isPortuguese ? "PRODUÇÕES" : "PRODUCTIONS"}
            </span>
          </div>
        </motion.div>
      </section>

      {/* PROJECTS */}
      <section
        id="projects"
        className="mx-auto max-w-[1800px] scroll-mt-24 px-6 pb-28 sm:px-10 md:px-16 lg:px-24 lg:pb-40"
      >
        <div className="mb-10 flex items-end justify-between gap-5">
          <div>
            <p className="font-mono-ui text-[9px] uppercase tracking-[0.3em] text-white/35">
              001 — SELECTED PROJECTS
            </p>

            <h2 className="mt-4 font-sequel text-3xl font-light tracking-[-0.05em] text-white md:text-5xl">
              {isPortuguese ? "Trabalhos selecionados." : "Selected projects."}
            </h2>
          </div>

          <span className="hidden font-mono-ui text-[9px] tracking-[0.2em] text-white/30 sm:block">
            {isPortuguese ? "NOSSOS PROJETOS" : "OUR PROJECTS"}
          </span>
        </div>

        <div className="mb-8 h-px w-full bg-white/10" />

        {orderedProjects.length > 0 ? (
          <div className="grid grid-cols-1 gap-x-7 gap-y-12 md:grid-cols-2 xl:grid-cols-3 xl:gap-x-8 xl:gap-y-16">
            {orderedProjects.map((project, index) => (
              <motion.div
                key={project.slug}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{
                  duration: 0.7,
                  delay: (index % 3) * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <div className="mb-4 flex items-center justify-between">
                  <span className="font-mono-ui text-[9px] tracking-[0.2em] text-white/30">
                    FILM / {String(index + 1).padStart(2, "0")}
                  </span>

                  <span className="font-mono-ui text-[9px] tracking-[0.15em] text-white/25">
                    {project.youtubeId ? "EXTERNAL" : "ORIGINAL"}
                  </span>
                </div>

                <WorkCard project={project} />
              </motion.div>
            ))}
          </div>
        ) : (
          <p className="py-20 text-sm text-white/40">
            {isPortuguese
              ? "Os projetos serão exibidos aqui em breve."
              : "Projects will appear here soon."}
          </p>
        )}
      </section>

      {/* CONTACT */}
      <section className="relative overflow-hidden border-y border-white/10 px-6 py-28 sm:px-10 md:px-16 md:py-36 lg:px-24">
        <div className="pointer-events-none absolute right-[-10%] top-1/2 h-[500px] w-[500px] -translate-y-1/2 rounded-full border border-white/[0.04]" />
        <div className="pointer-events-none absolute right-[-5%] top-1/2 h-[350px] w-[350px] -translate-y-1/2 rounded-full border border-white/[0.05]" />

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative z-10 mx-auto max-w-[1600px]"
        >
          <p className="font-mono-ui text-[9px] uppercase tracking-[0.35em] text-white/35">
            002 — NEXT PROJECT
          </p>

          <h2 className="mt-8 max-w-5xl font-sequel text-[clamp(3rem,7vw,7rem)] font-light leading-[0.95] tracking-[-0.07em]">
            {isPortuguese ? (
              <>
                Toda história
                <br />
                começa com uma
                <span className="text-white/35"> ideia.</span>
              </>
            ) : (
              <>
                Every story
                <br />
                starts with an
                <span className="text-white/35"> idea.</span>
              </>
            )}
          </h2>

          <div className="mt-12 flex flex-col items-start justify-between gap-8 border-t border-white/10 pt-8 sm:flex-row sm:items-center">
            <p className="max-w-sm text-sm leading-relaxed text-white/40">
              {isPortuguese
                ? "Tem um projeto em mente? Vamos conversar sobre o que podemos criar juntos."
                : "Have a project in mind? Let's talk about what we can create together."}
            </p>

            <Link
              to="/contact"
              className="group inline-flex items-center gap-5 border border-white/25 px-7 py-5 font-mono-ui text-[9px] uppercase tracking-[0.2em] text-white transition-all duration-300 hover:border-white hover:bg-white hover:text-black"
            >
              {isPortuguese ? "Fale com a Pubird" : "Talk to Pubird"}

              <ArrowUpRight
                size={16}
                className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </motion.div>
      </section>

      <Footer />
    </main>
  );
};

export default ProjectsPage;
