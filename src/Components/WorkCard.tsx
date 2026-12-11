
import { Link } from "react-router-dom";
import { useRef } from "react";
import { ArrowUpRight, Play } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";

type WorkCardProject = {
  slug: string;
  title: string;
  category: {
    en: string;
    pt: string;
  };
  video: string;
  thumbnail: string;
  youtubeId?: string;
};

type WorkCardProps = {
  project: WorkCardProject;
};

const WorkCard = ({ project }: WorkCardProps) => {
  const { language } = useLanguage();
  const videoRef = useRef<HTMLVideoElement>(null);

  const isYouTube = Boolean(project.youtubeId);
  const isSeaDoo = project.slug === "seadoo-senna-breno-bezinelli";

  const handleMouseEnter = () => {
    if (!videoRef.current || isYouTube || !project.video) return;

    videoRef.current.currentTime = 0;
    videoRef.current.play().catch(() => {});
  };

  const handleMouseLeave = () => {
    if (!videoRef.current || isYouTube || !project.video) return;

    videoRef.current.pause();
    videoRef.current.currentTime = 0;
  };

  return (
    <Link
      to={`/work/${project.slug}`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      aria-label={`Ver projeto ${project.title}`}
      className="group relative block w-full overflow-hidden bg-[#0b0b0b] text-left"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden">
        <img
          src={project.thumbnail}
          alt={`Capa do projeto ${project.title}`}
          loading="lazy"
          onError={(event) => {
            const image = event.currentTarget;

            if (image.dataset.fallbackApplied) return;

            image.dataset.fallbackApplied = "true";

            if (project.youtubeId && !isSeaDoo) {
              image.src = `https://img.youtube.com/vi/${project.youtubeId}/hqdefault.jpg`;
            }
          }}
          className={`absolute inset-0 h-full w-full transition-transform duration-1000 ease-out ${
            isYouTube
              ? "object-contain"
              : "object-cover group-hover:scale-[1.04]"
          }`}
        />

        {!isYouTube && project.video && (
          <video
            ref={videoRef}
            muted
            loop
            playsInline
            preload="none"
            className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-700 group-hover:opacity-100"
          >
            <source src={project.video} type="video/mp4" />
          </video>
        )}

        {!isSeaDoo && (
          <>
            <div className="absolute inset-0 bg-black/15 transition-colors duration-700 group-hover:bg-black/5" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/10 opacity-80 transition-opacity duration-700 group-hover:opacity-50" />
          </>
        )}

        <div className="absolute left-5 top-5 flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-white/80" />
          <span className="font-mono-ui text-[9px] uppercase tracking-[0.2em] text-white/70">
            {isYouTube ? "EXTERNAL FILM" : "PUBIRD PRODUCTION"}
          </span>
        </div>

        <div className="absolute bottom-5 right-5 flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-black/20 text-white backdrop-blur-md transition-all duration-500 group-hover:scale-110 group-hover:border-white group-hover:bg-white group-hover:text-black">
          {isYouTube ? (
            <ArrowUpRight size={17} strokeWidth={1.5} />
          ) : (
            <Play size={15} fill="currentColor" strokeWidth={1.5} />
          )}
        </div>

        <div className="absolute bottom-0 left-0 h-px w-full bg-white/10">
          <div className="h-full w-0 bg-white transition-all duration-700 ease-out group-hover:w-full" />
        </div>
      </div>

      <div className="flex items-start justify-between gap-4 border-b border-white/10 py-5 transition-colors duration-500 group-hover:border-white/30">
        <div className="min-w-0">
          <h3 className="font-sequel text-xl font-normal tracking-tight text-white transition-transform duration-500 group-hover:translate-x-1 md:text-2xl">
            {project.title}
          </h3>

          <p className="mt-2 font-mono-ui text-[9px] uppercase tracking-[0.2em] text-white/40 transition-colors duration-500 group-hover:text-white/70">
            {project.category[language]}
          </p>
        </div>

        <span className="mt-1 shrink-0 font-mono-ui text-[9px] tracking-[0.15em] text-white/25 transition-colors duration-500 group-hover:text-white">
          VIEW FILM
        </span>
      </div>
    </Link>
  );
};

export default WorkCard;
