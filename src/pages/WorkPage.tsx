
import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowUpRight,
  Play,
} from "lucide-react";
import { motion } from "framer-motion";

import ProjectVideo from "@/components/ProjectVideo";
import { projects } from "@/data/projects";
import { useLanguage } from "@/i18n/LanguageContext";

const WorkPage = () => {
  const { slug } = useParams();
  const { language, t } = useLanguage();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [slug]);

  const projectIndex = projects.findIndex(
    (item) => item.slug === slug
  );

  const project = projects[projectIndex];

  const homeLabel =
    language === "pt" ? "Voltar para a Home" : "Back to Home";

  const projetosLabel =
    language === "pt" ? "Todos os projetos" : "All Projects";

  const isPortuguese = language === "pt";

  const projectNumber = String(projectIndex + 1).padStart(2, "0");

  if (!project) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#050505] px-6 text-white">
        <div className="max-w-xl text-center">
          <span className="font-mono-ui text-[10px] uppercase tracking-[0.35em] text-white/30">
            PUBIRD / 404
          </span>

          <h1 className="mt-6 font-sequel text-4xl font-light tracking-tight md:text-6xl">
            {t.project.notFound}
          </h1>

          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Link
              to="/"
              className="group inline-flex items-center gap-3 border border-white/15 px-5 py-4 font-mono-ui text-[10px] uppercase tracking-[0.18em] text-white/65 transition duration-300 hover:border-white hover:bg-white hover:text-black"
            >
              <ArrowLeft
                size={14}
                className="transition-transform duration-300 group-hover:-translate-x-1"
              />
              {homeLabel}
            </Link>

            <Link
              to="/projetos"
              className="group inline-flex items-center gap-3 border border-white/15 px-5 py-4 font-mono-ui text-[10px] uppercase tracking-[0.18em] text-white/65 transition duration-300 hover:border-white hover:bg-white hover:text-black"
            >
              <ArrowLeft
                size={14}
                className="transition-transform duration-300 group-hover:-translate-x-1"
              />
              {projetosLabel}
            </Link>
          </div>
        </div>
      </main>
    );
  }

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
          to="/projetos"
          className="group inline-flex items-center gap-3 font-mono-ui text-[10px] uppercase tracking-[0.2em] text-white/50 transition-colors duration-300 hover:text-white"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 transition-all duration-300 group-hover:border-white group-hover:bg-white group-hover:text-black">
            <ArrowLeft size={14} />
          </span>

          {projetosLabel}
        </Link>

        <Link
          to="/"
          className="flex items-center"
          aria-label="Pubird - Home"
        >
          <img
            src="/logo-pubird.png"
            alt="Pubird"
            className="h-7 w-auto object-contain opacity-75 transition-opacity duration-300 hover:opacity-100 md:h-9"
          />
        </Link>

        <Link
          to="/"
          className="hidden items-center gap-2 font-mono-ui text-[10px] uppercase tracking-[0.2em] text-white/35 transition-colors duration-300 hover:text-white sm:inline-flex"
        >
          {homeLabel}
          <ArrowUpRight size={13} />
        </Link>

        <Link
          to="/"
          aria-label={homeLabel}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/60 transition-all duration-300 hover:border-white hover:bg-white hover:text-black sm:hidden"
        >
          <ArrowUpRight size={14} />
        </Link>
      </motion.header>

      {/* Project introduction */}
      <section className="relative mx-auto max-w-[1800px] px-6 pb-12 pt-14 md:px-12 md:pb-16 md:pt-20 lg:px-20 lg:pt-24">
        <div className="pointer-events-none absolute -right-40 top-0 h-[420px] w-[420px] rounded-full bg-white/[0.025] blur-[130px]" />

        <motion.div
          key={project.slug}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.9,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="relative"
        >
          <div className="mb-8 flex flex-wrap items-center gap-x-5 gap-y-3">
            <span className="font-mono-ui text-[10px] tracking-[0.2em] text-white/30">
              PROJECT / {projectNumber}
            </span>

            <span className="h-px w-8 bg-white/20" />

            <span className="font-mono-ui text-[10px] uppercase tracking-[0.2em] text-white/50">
              {project.category[language]}
            </span>

            <span className="font-mono-ui text-[10px] tracking-[0.2em] text-white/30">
              {project.year}
            </span>
          </div>

          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <h1 className="max-w-[1200px] break-words font-sequel text-[clamp(3.2rem,9vw,9rem)] font-light leading-[0.88] tracking-[-0.065em] text-white">
              {project.title}
            </h1>

            <div className="hidden shrink-0 pb-3 lg:block">
              <span className="font-mono-ui text-[9px] uppercase tracking-[0.25em] text-white/25">
                {isPortuguese ? "Produção audiovisual" : "Audiovisual production"}
              </span>
            </div>
          </div>

          <div className="mt-10 flex items-center gap-4 border-t border-white/10 pt-5">
            <span className="h-1.5 w-1.5 rounded-full bg-white/70" />
            <p className="font-mono-ui text-[9px] uppercase tracking-[0.25em] text-white/35">
              {isPortuguese ? "Uma produção Pubird" : "A Pubird production"}
            </p>
          </div>
        </motion.div>
      </section>

      {/* Main film */}
      <section className="px-3 md:px-6 lg:px-10">
        <motion.div
          key={`video-${project.slug}`}
          initial={{ opacity: 0, y: 25, scale: 0.99 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{
            duration: 1,
            delay: 0.15,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="relative mx-auto max-w-[1900px]"
        >
          <div className="relative overflow-hidden bg-[#0b0b0b]">
            {project.youtubeId ? (
              <div className="aspect-video w-full">
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${project.youtubeId}?rel=0`}
                  title={project.title}
                  className="h-full w-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>
            ) : project.video ? (
              <ProjectVideo
                key={project.video}
                src={project.video}
              />
            ) : (
              <div className="flex aspect-video w-full flex-col items-center justify-center gap-4">
                <Play
                  size={28}
                  strokeWidth={1}
                  className="text-white/20"
                />

                <p className="font-mono-ui text-[10px] uppercase tracking-[0.2em] text-white/35">
                  {isPortuguese
                    ? "Vídeo indisponível."
                    : "Video unavailable."}
                </p>
              </div>
            )}
          </div>

          <div className="mt-4 flex items-center justify-between">
            <span className="font-mono-ui text-[9px] uppercase tracking-[0.2em] text-white/25">
              {isPortuguese ? "Filme do projeto" : "Project film"}
            </span>

            <span className="font-mono-ui text-[9px] uppercase tracking-[0.2em] text-white/25">
              {project.year} — PUBIRD
            </span>
          </div>
        </motion.div>
      </section>

      {/* Project description */}
      <motion.section
        initial={{ opacity: 0, y: 45 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{
          duration: 0.8,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="mx-auto mt-28 max-w-[1800px] px-6 md:mt-40 md:px-12 lg:px-20"
      >
        <div className="grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-20">
          <div>
            <span className="font-mono-ui text-[10px] uppercase tracking-[0.3em] text-white/30">
              01 / {isPortuguese ? "Sobre o projeto" : "About the project"}
            </span>

            <div className="mt-6 h-px w-12 bg-white/30" />
          </div>

          <div>
            <p className="max-w-4xl font-sequel text-2xl font-light leading-[1.45] tracking-[-0.025em] text-white/75 md:text-3xl lg:text-[2.5rem]">
              {project.description[language]}
            </p>
          </div>
        </div>
      </motion.section>

      {/* Project information */}
      <motion.section
        initial={{ opacity: 0, y: 45 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{
          duration: 0.8,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="mx-auto mt-28 max-w-[1800px] px-6 pb-28 md:mt-40 md:px-12 md:pb-36 lg:px-20"
      >
        <div className="border-t border-white/15 pt-8">
          <div className="mb-12 flex items-center justify-between">
            <span className="font-mono-ui text-[10px] uppercase tracking-[0.3em] text-white/30">
              02 / {isPortuguese ? "Detalhes da produção" : "Production details"}
            </span>

            <span className="font-mono-ui text-[9px] tracking-[0.2em] text-white/20">
              {projectNumber} — {String(projects.length).padStart(2, "0")}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-4 md:gap-x-10">
            <div className="border-l border-white/15 pl-5">
              <p className="mb-5 font-mono-ui text-[9px] uppercase tracking-[0.25em] text-white/35">
                {t.project.client}
              </p>

              <p className="text-base font-light text-white md:text-lg">
                {project.client}
              </p>
            </div>

            <div className="border-l border-white/15 pl-5">
              <p className="mb-5 font-mono-ui text-[9px] uppercase tracking-[0.25em] text-white/35">
                {t.project.category}
              </p>

              <p className="text-base font-light text-white md:text-lg">
                {project.category[language]}
              </p>
            </div>

            <div className="border-l border-white/15 pl-5">
              <p className="mb-5 font-mono-ui text-[9px] uppercase tracking-[0.25em] text-white/35">
                {t.project.year}
              </p>

              <p className="text-base font-light text-white md:text-lg">
                {project.year}
              </p>
            </div>

            <div className="border-l border-white/15 pl-5">
              <p className="mb-5 font-mono-ui text-[9px] uppercase tracking-[0.25em] text-white/35">
                {t.project.services}
              </p>

              <div className="space-y-2">
                {project.services[language].map((service) => (
                  <p
                    key={service}
                    className="text-base font-light text-white md:text-lg"
                  >
                    {service}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom navigation */}
        <div className="mt-28 border-t border-white/10 pt-10 md:mt-36">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono-ui text-[9px] uppercase tracking-[0.3em] text-white/30">
                {isPortuguese ? "Continue explorando" : "Keep exploring"}
              </span>

              <h2 className="mt-4 font-sequel text-3xl font-light tracking-tight md:text-5xl">
                {isPortuguese
                  ? "Outras histórias."
                  : "Other stories."}
              </h2>
            </div>

            <span className="font-mono-ui text-[9px] uppercase tracking-[0.2em] text-white/25">
              PUBIRD / {isPortuguese ? "PROJETOS" : "PROJECTS"}
            </span>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row">
            <Link
              to="/projetos"
              className="group flex flex-1 items-center justify-between border border-white/15 px-6 py-6 transition-all duration-500 hover:border-white hover:bg-white hover:text-black md:px-8"
            >
              <div className="flex items-center gap-4">
                <ArrowLeft
                  size={16}
                  className="transition-transform duration-300 group-hover:-translate-x-1"
                />

                <span className="font-mono-ui text-[10px] uppercase tracking-[0.2em]">
                  {projetosLabel}
                </span>
              </div>

              <ArrowUpRight
                size={16}
                className="opacity-40 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:opacity-100"
              />
            </Link>

            <Link
              to="/contact"
              className="group flex flex-1 items-center justify-between bg-white px-6 py-6 text-black transition-all duration-500 hover:bg-white/85 md:px-8"
            >
              <div>
                <span className="block font-mono-ui text-[9px] uppercase tracking-[0.2em] text-black/45">
                  {isPortuguese ? "Tem um projeto em mente?" : "Have a project in mind?"}
                </span>

                <span className="mt-2 block font-sequel text-xl font-light md:text-2xl">
                  {isPortuguese ? "Vamos conversar." : "Let's talk."}
                </span>
              </div>

              <ArrowUpRight
                size={20}
                className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>
      </motion.section>

      {/* Minimal footer */}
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
            to="/projetos"
            className="font-mono-ui text-[9px] uppercase tracking-[0.2em] text-white/35 transition-colors hover:text-white"
          >
            {projetosLabel}
          </Link>
        </div>
      </footer>
    </main>
  );
};

export default WorkPage;
