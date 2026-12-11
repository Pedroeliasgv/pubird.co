
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import WorkCard from "./WorkCard";
import { projects } from "@/data/projects";
import { useLanguage } from "@/i18n/LanguageContext";

const SelectedWorksSection = () => {
  const { language } = useLanguage();
  const isPortuguese = language === "pt";

  const featuredProjects = projects
    .filter((project) => Boolean(project.youtubeId))
    .slice(0, 3);

  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-[#050505] py-28 text-white sm:py-36 lg:py-44"
    >
      <div className="mx-auto max-w-[1800px] px-5 sm:px-8 lg:px-16">
        {/* Section header */}
        <div className="mb-16 flex flex-col justify-between gap-10 lg:mb-24 lg:flex-row lg:items-end">
          <div>
            <div className="mb-8 flex items-center gap-3">
              <span className="h-px w-8 bg-white/50" />
              <span className="font-mono-ui text-[9px] uppercase tracking-[0.25em] text-white/45">
                PUBIRD / FILM ARCHIVE
              </span>
            </div>

            <h2 className="font-display text-[clamp(3.5rem,9vw,8rem)] font-light leading-[0.85] tracking-[-0.08em]">
              {isPortuguese ? (
                <>
                  Trabalhos
                  <br />
                  <span className="text-white/35">selecionados.</span>
                </>
              ) : (
                <>
                  Selected
                  <br />
                  <span className="text-white/35">works.</span>
                </>
              )}
            </h2>
          </div>

          <div className="flex max-w-sm flex-col gap-7 lg:pb-2">
            <p className="text-sm font-light leading-7 text-white/50 sm:text-base sm:leading-8">
              {isPortuguese
                ? "Uma seleção de histórias, movimentos e experiências capturadas através da nossa perspectiva."
                : "A selection of stories, movement and experiences captured through our perspective."}
            </p>

            <Link
              to="/projetos"
              className="group flex w-fit items-center gap-5 border-b border-white/25 pb-3 font-mono-ui text-[9px] uppercase tracking-[0.18em] text-white/75 transition-colors hover:border-white hover:text-white"
            >
              {isPortuguese ? "Explorar projetos" : "Explore projetos"}
              <ArrowUpRight
                size={15}
                strokeWidth={1.5}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>
          </div>
        </div>

        {/* Archive information */}
        <div className="mb-5 flex items-center justify-between border-y border-white/15 py-4">
          <span className="font-mono-ui text-[8px] uppercase tracking-[0.2em] text-white/35 sm:text-[9px]">
            {isPortuguese ? "Produções selecionadas" : "Selected productions"}
          </span>

          <span className="font-mono-ui text-[8px] tracking-[0.2em] text-white/35 sm:text-[9px]">
            {String(featuredProjects.length).padStart(2, "0")} / 03
          </span>
        </div>

        {/* Projects */}
        {featuredProjects.length > 0 ? (
          <div className="grid grid-cols-1 gap-x-5 gap-y-14 md:grid-cols-2 xl:grid-cols-3">
            {featuredProjects.map((project, index) => (
              <div key={project.slug} className="min-w-0">
                <div className="mb-4 flex items-center justify-between">
                  <span className="font-mono-ui text-[9px] tracking-[0.2em] text-white/35">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span className="font-mono-ui text-[9px] uppercase tracking-[0.16em] text-white/35">
                    {project.year} / {project.client}
                  </span>
                </div>

                <WorkCard project={project} />
              </div>
            ))}
          </div>
        ) : (
          <p className="py-16 text-sm text-white/45">
            {isPortuguese
              ? "Os filmes em destaque serão exibidos aqui."
              : "Featured films will appear here."}
          </p>
        )}

        {/* Bottom signature */}
        <div className="mt-20 flex flex-col justify-between gap-4 border-t border-white/15 pt-6 sm:mt-28 sm:flex-row sm:items-center">
          <span className="font-mono-ui text-[9px] uppercase tracking-[0.2em] text-white/30">
            PUBIRD — INDEPENDENT VISUAL PRODUCTION
          </span>

          <Link
            to="/projetos"
            className="group flex items-center gap-3 font-mono-ui text-[9px] uppercase tracking-[0.18em] text-white/55 transition-colors hover:text-white md:hidden"
          >
            {isPortuguese ? "Ver todos os projetos" : "View all projects"}
            <ArrowUpRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default SelectedWorksSection;
