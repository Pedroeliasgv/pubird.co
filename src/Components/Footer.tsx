
import { ArrowUpRight, Instagram, Youtube } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 overflow-hidden border-t border-white/10 bg-[#050505] text-white">
      <div className="pointer-events-none absolute inset-0 footer-grid opacity-40" />

      <div className="relative mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-16">
        <div className="grid gap-12 py-16 sm:py-20 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-8 lg:py-24">
          <div>
            <span className="mb-7 block font-mono-ui text-[9px] uppercase tracking-[0.24em] text-white/35">
              End of transmission / {year}
            </span>

            <Link
              to="/"
              aria-label="Voltar para a página inicial"
              className="inline-flex transition-opacity duration-300 hover:opacity-60"
            >
              <img
                src="/logo-pubird.png"
                alt="Pubird"
                draggable={false}
                className="h-8 w-auto object-contain sm:h-10"
              />
            </Link>

            <p className="mt-5 max-w-sm text-xs leading-6 text-white/40 sm:text-sm">
              Independent audiovisual production. Creating images that move
              beyond the frame.
            </p>
          </div>

          <div className="flex flex-col gap-5 lg:items-end">
            <span className="font-mono-ui text-[9px] uppercase tracking-[0.22em] text-white/35">
              Follow the signal
            </span>

            <div className="flex items-center gap-3">
              <a
                href="https://www.instagram.com/pubird.br/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram da Pubird"
                className="group flex h-12 w-12 items-center justify-center border border-white/15 text-white/60 transition-all duration-300 hover:border-white hover:bg-white hover:text-black"
              >
                <Instagram size={17} strokeWidth={1.5} />
              </a>

              <a
                href="https://www.youtube.com/channel/UCDvFPUspf01GBDcE8TMPUEg"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube da Pubird"
                className="group flex h-12 w-12 items-center justify-center border border-white/15 text-white/60 transition-all duration-300 hover:border-white hover:bg-white hover:text-black"
              >
                <Youtube size={18} strokeWidth={1.5} />
              </a>

              <Link
                to="/contact"
                aria-label="Entrar em contato"
                className="group flex h-12 items-center gap-5 border border-white/15 px-5 font-mono-ui text-[9px] uppercase tracking-[0.15em] text-white/65 transition-all duration-300 hover:border-white hover:bg-white hover:text-black"
              >
                Contact
                <ArrowUpRight
                  size={14}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-4 border-t border-white/10 py-6 sm:flex-row sm:items-center">
          <p className="font-mono-ui text-[8px] uppercase tracking-[0.16em] text-white/30 sm:text-[9px]">
            © {year} PUBIRD. ALL RIGHTS RESERVED.
          </p>

          <div className="flex items-center gap-3">
            <span className="h-px w-5 bg-white/25" />
            <p className="font-mono-ui text-[8px] uppercase tracking-[0.18em] text-white/40 sm:text-[9px]">
              Audiovisual production studio
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
