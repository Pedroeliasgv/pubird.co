
import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  ArrowUpRight,
  ChevronDown,
  Menu,
  X,
} from "lucide-react";

import { useLanguage } from "@/i18n/LanguageContext";
import type { Language } from "@/i18n/translations";

const languages: Record<
  Language,
  { label: string; flag: string; alt: string }
> = {
  en: { label: "EN", flag: "/flags/us.svg", alt: "English" },
  pt: { label: "PT", flag: "/flags/br.svg", alt: "Português" },
};

const Navbar = () => {
  const { language, setLanguage, t } = useLanguage();
  const location = useLocation();
  const navigate = useNavigate();

  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLanguageOpen, setIsLanguageOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 30);

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  useEffect(() => {
    setIsMenuOpen(false);
    setIsLanguageOpen(false);
  }, [location.pathname]);

  const scrollToSection = (id: string) => {
    setIsMenuOpen(false);

    if (location.pathname !== "/") {
      navigate(`/#${id}`);
      return;
    }

    const section = document.getElementById(id);

    if (section) {
      window.scrollTo({
        top: section.getBoundingClientRect().top + window.scrollY - 88,
        behavior: "smooth",
      });
    }
  };

  const scrollToTop = () => {
    setIsMenuOpen(false);

    if (location.pathname !== "/") {
      navigate("/");
      return;
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleLanguageChange = (lang: Language) => {
    setLanguage(lang);
    setIsLanguageOpen(false);
  };

  const currentLanguage = languages[language];

  const navLinkClass =
    "relative whitespace-nowrap font-mono-ui text-[9px] uppercase tracking-[0.16em] text-white/50 transition-colors duration-300 hover:text-white xl:text-[10px]";

  const activeClass =
    "text-white after:absolute after:-bottom-2 after:left-0 after:h-px after:w-full after:bg-white/80";

  const mobileLinks = [
    {
      label: language === "pt" ? "Projetos" : "Projects",
      type: "route",
      to: "/projetos",
    },
    {
      label: "WHO IS PUBIRD?!",
      type: "route",
      to: "/who-is-pubird",
    },
    {
      label: t.navbar.about,
      type: "section",
      to: "about",
    },
    {
      label: t.navbar.services,
      type: "section",
      to: "services",
    },
    {
      label: language === "pt" ? "Parceiros" : "Partners",
      type: "section",
      to: "partners",
    },
    {
      label: t.navbar.contact,
      type: "route",
      to: "/contact",
    },
  ];

  return (
    <>
      <nav
        className={`fixed inset-x-0 top-0 z-50 px-3 transition-all duration-500 sm:px-6 lg:px-10 ${
          isScrolled ? "pt-3" : "pt-0"
        }`}
      >
        <div
          className={`mx-auto flex h-[68px] max-w-[1600px] items-center justify-between px-5 transition-all duration-500 sm:h-[76px] sm:px-7 ${
            isScrolled
              ? "border border-white/10 bg-[#080808]/85 shadow-[0_12px_50px_rgba(0,0,0,0.25)] backdrop-blur-2xl"
              : "border border-transparent bg-transparent"
          }`}
        >
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Voltar ao início"
            className="shrink-0 transition-opacity hover:opacity-60"
          >
            <img
              src="/logo-pubird-icon.png"
              alt="Pubird"
              draggable={false}
              className="h-6 w-auto select-none sm:h-7"
            />
          </button>

          <div className="hidden items-center gap-6 lg:flex xl:gap-9">
            <Link
              to="/projetos"
              aria-current={location.pathname === "/projetos" ? "page" : undefined}
              className={`${navLinkClass} ${
                location.pathname === "/projetos" ? activeClass : ""
              }`}
            >
              {language === "pt" ? "Projetos" : "Projects"}
            </Link>

            <Link
              to="/who-is-pubird"
              aria-current={location.pathname === "/who-is-pubird" ? "page" : undefined}
              className={`${navLinkClass} ${
                location.pathname === "/who-is-pubird" ? activeClass : ""
              }`}
            >
              WHO IS PUBIRD?!
            </Link>

            <button
              type="button"
              onClick={() => scrollToSection("about")}
              className={navLinkClass}
            >
              {t.navbar.about}
            </button>

            <button
              type="button"
              onClick={() => scrollToSection("services")}
              className={navLinkClass}
            >
              {t.navbar.services}
            </button>

            <button
              type="button"
              onClick={() => scrollToSection("partners")}
              className={navLinkClass}
            >
              {language === "pt" ? "Parceiros" : "Partners"}
            </button>

            <Link
              to="/contact"
              aria-current={location.pathname === "/contact" ? "page" : undefined}
              className={`${navLinkClass} ${
                location.pathname === "/contact" ? activeClass : ""
              }`}
            >
              {t.navbar.contact}
            </Link>
          </div>

          <div className="flex shrink-0 items-center gap-5">
            <div className="relative hidden lg:block">
              <button
                type="button"
                aria-expanded={isLanguageOpen}
                aria-label="Selecionar idioma"
                onClick={() => setIsLanguageOpen((open) => !open)}
                className={`${navLinkClass} flex items-center gap-2`}
              >
                {currentLanguage.label}
                <ChevronDown
                  size={12}
                  className={`transition-transform duration-300 ${
                    isLanguageOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {isLanguageOpen && (
                <div className="absolute right-0 top-9 z-50 w-32 border border-white/10 bg-[#090909]/95 backdrop-blur-xl">
                  {(["en", "pt"] as Language[]).map((lang) => (
                    <button
                      type="button"
                      key={lang}
                      onClick={() => handleLanguageChange(lang)}
                      aria-pressed={language === lang}
                      className={`flex w-full items-center justify-between px-4 py-3 font-mono-ui text-[10px] tracking-[0.15em] transition-colors ${
                        language === lang
                          ? "bg-white/[0.07] text-white"
                          : "text-white/40 hover:bg-white/[0.04] hover:text-white"
                      }`}
                    >
                      {languages[lang].label}
                      <img
                        src={languages[lang].flag}
                        alt={languages[lang].alt}
                        className="h-3.5 w-5 object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => setIsMenuOpen(true)}
              aria-label="Abrir menu"
              aria-expanded={isMenuOpen}
              className="flex items-center gap-3 text-white transition-opacity hover:opacity-60 lg:hidden"
            >
              <span className="hidden font-mono-ui text-[9px] uppercase tracking-[0.16em] sm:block">
                Menu
              </span>
              <Menu size={22} strokeWidth={1.4} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile navigation */}
      <div
        className={`fixed inset-0 z-[60] flex flex-col bg-[#070707] transition-all duration-500 ${
          isMenuOpen
            ? "visible translate-y-0 opacity-100"
            : "invisible -translate-y-3 opacity-0 pointer-events-none"
        }`}
        aria-hidden={!isMenuOpen}
        inert={!isMenuOpen}
      >
        <div className="flex h-20 shrink-0 items-center justify-between border-b border-white/10 px-6 sm:px-10">
          <Link
            to="/"
            onClick={() => setIsMenuOpen(false)}
            aria-label="Pubird - início"
          >
            <img
              src="/logo-pubird-icon.png"
              alt="Pubird"
              draggable={false}
              className="h-7 w-auto"
            />
          </Link>

          <div className="flex items-center gap-5">
            <span className="hidden font-mono-ui text-[9px] tracking-[0.2em] text-white/25 sm:block">
              NAVIGATION / 001
            </span>

            <button
              type="button"
              onClick={() => setIsMenuOpen(false)}
              aria-label="Fechar menu"
              className="text-white/60 transition-colors hover:text-white"
            >
              <X size={23} strokeWidth={1.5} />
            </button>
          </div>
        </div>

        <div className="relative flex min-h-0 flex-1 flex-col overflow-y-auto px-6 py-10 sm:px-10">
          <div className="pointer-events-none absolute inset-0 menu-grid opacity-30" />

          <div className="relative my-auto w-full max-w-4xl">
            <p className="mb-8 font-mono-ui text-[9px] tracking-[0.25em] text-white/30">
              SELECT DESTINATION
            </p>

            {mobileLinks.map((item, index) => {
              const content = (
                <>
                  <span className="flex items-center gap-5">
                    <span className="font-mono-ui text-[9px] text-white/25">
                      0{index + 1}
                    </span>
                    <span className="font-display text-[clamp(1.8rem,7vw,4.5rem)] font-light leading-none tracking-[-0.06em] text-white/75 transition-colors group-hover:text-white">
                      {item.label}
                    </span>
                  </span>

                  <ArrowUpRight
                    size={22}
                    className="text-white/25 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-white"
                  />
                </>
              );

              if (item.type === "section") {
                return (
                  <button
                    key={item.to}
                    type="button"
                    onClick={() => scrollToSection(item.to)}
                    className="group flex w-full items-center justify-between border-b border-white/10 py-5 text-left transition-colors hover:border-white/40 sm:py-6"
                  >
                    {content}
                  </button>
                );
              }

              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setIsMenuOpen(false)}
                  className="group flex items-center justify-between border-b border-white/10 py-5 transition-colors hover:border-white/40 sm:py-6"
                >
                  {content}
                </Link>
              );
            })}

            <div className="mt-10 flex items-center justify-between">
              <span className="font-mono-ui text-[9px] tracking-[0.2em] text-white/25">
                LANGUAGE
              </span>

              <div className="flex gap-5">
                {(["en", "pt"] as Language[]).map((lang) => (
                  <button
                    type="button"
                    key={lang}
                    onClick={() => handleLanguageChange(lang)}
                    aria-pressed={language === lang}
                    className={`font-mono-ui text-[10px] tracking-[0.2em] transition-colors ${
                      language === lang
                        ? "text-white"
                        : "text-white/30 hover:text-white"
                    }`}
                  >
                    {languages[lang].label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="relative mt-10 flex items-center justify-between border-t border-white/10 pt-5">
            <span className="font-mono-ui text-[9px] tracking-[0.2em] text-white/25">
              PUBIRD STUDIO
            </span>
            <span className="font-mono-ui text-[9px] tracking-[0.2em] text-white/25">
              EST. 2026
            </span>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
