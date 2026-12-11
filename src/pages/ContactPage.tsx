
import { FormEvent, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowUpRight,
  Instagram,
  Youtube,
  MoveUpRight,
} from "lucide-react";

import Navbar from "@/components/Navbar";
import { useLanguage } from "@/i18n/LanguageContext";

const ContactPage = () => {
  const { t } = useLanguage();
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const data = new FormData(event.currentTarget);

    const name = String(data.get("name") || "");
    const email = String(data.get("email") || "");
    const project = String(data.get("project") || "");
    const message = String(data.get("message") || "");

    const subject = encodeURIComponent(`${t.contact.emailSubject} - ${name}`);

    const body = encodeURIComponent(
      `${t.contact.name}: ${name}
${t.contact.email}: ${email}
${t.contact.projectType}: ${project}

${t.contact.message}:
${message}`
    );

    window.location.href = `mailto:contato.pubird@gmail.com?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  const labelClass =
    "mb-3 block font-mono-ui text-[9px] uppercase tracking-[0.2em] text-white/40";

  const inputClass =
    "w-full border-b border-white/15 bg-transparent px-0 py-4 text-sm text-white outline-none transition-all duration-300 placeholder:text-white/20 focus:border-white";

  return (
    <div className="min-h-screen overflow-hidden bg-[#070707] text-white">
      <Navbar />

      <main className="relative px-5 pb-24 pt-32 sm:px-8 sm:pt-40">
        <div className="pointer-events-none absolute inset-0 contact-grid opacity-30" />

        <div className="relative mx-auto max-w-[1100px]">
          <div className="mb-20 flex items-center justify-between">
            <Link
              to="/"
              className="group inline-flex items-center gap-3 font-mono-ui text-[9px] uppercase tracking-[0.2em] text-white/40 transition hover:text-white"
            >
              <ArrowLeft
                size={13}
                className="transition-transform duration-300 group-hover:-translate-x-1"
              />
              {t.contact.back}
            </Link>

            <span className="hidden font-mono-ui text-[9px] tracking-[0.2em] text-white/25 sm:block">
              PUBIRD / CONTACT_001
            </span>
          </div>

          <header className="mb-20 max-w-4xl sm:mb-24">
            <div className="mb-8 flex items-center gap-3">
              <span className="h-px w-8 bg-white/60" />
              <p className="font-mono-ui text-[9px] uppercase tracking-[0.3em] text-white/45">
                {t.contact.eyebrow}
              </p>
            </div>

            <h1 className="font-display text-[clamp(4rem,11vw,9rem)] font-medium leading-[0.82] tracking-[-0.085em]">
              {t.contact.title}
              <span className="text-white/25">.</span>
            </h1>

            <div className="mt-10 flex flex-col justify-between gap-6 border-t border-white/10 pt-6 sm:flex-row sm:items-end">
              <p className="max-w-md text-sm leading-7 text-white/45">
                {t.contact.subtitle}
              </p>

              <span className="font-mono-ui text-[9px] uppercase tracking-[0.2em] text-white/25">
                LET'S CREATE SOMETHING
                <br />
                DIFFERENT.
              </span>
            </div>
          </header>

          <div className="grid gap-14 lg:grid-cols-[0.7fr_1.3fr] lg:gap-24">
            <aside className="flex flex-col justify-between">
              <div>
                <p className="mb-5 font-mono-ui text-[9px] tracking-[0.2em] text-white/30">
                  [ 01 — START A PROJECT ]
                </p>

                <h2 className="max-w-xs font-display text-3xl font-light leading-tight tracking-[-0.05em] text-white/85 sm:text-4xl">
                  Every great project starts with a conversation.
                </h2>
              </div>

              <div className="mt-10 hidden border-t border-white/10 pt-5 lg:block">
                <div className="flex items-center gap-3">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white/40" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-white/70" />
                  </span>
                  <span className="font-mono-ui text-[9px] uppercase tracking-[0.2em] text-white/35">
                    OPEN FOR SELECT PROJECTS
                  </span>
                </div>
              </div>
            </aside>

            <section className="relative border-t border-white/15 pt-8">
              <div className="mb-10 flex items-center justify-between">
                <span className="font-mono-ui text-[9px] uppercase tracking-[0.2em] text-white/35">
                  PROJECT BRIEF
                </span>
                <span className="font-mono-ui text-[9px] text-white/25">
                  01 / 04
                </span>
              </div>

              <form onSubmit={handleSubmit}>
                <div className="mb-10">
                  <label htmlFor="name" className={labelClass}>
                    01 — {t.contact.name} *
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    placeholder={t.contact.namePlaceholder}
                    className={inputClass}
                  />
                </div>

                <div className="mb-10">
                  <label htmlFor="email" className={labelClass}>
                    02 — {t.contact.email} *
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder={t.contact.emailPlaceholder}
                    className={inputClass}
                  />
                </div>

                <div className="mb-10">
                  <label htmlFor="project" className={labelClass}>
                    03 — {t.contact.projectType} *
                  </label>
                  <select
                    id="project"
                    name="project"
                    required
                    defaultValue=""
                    className={`${inputClass} appearance-none`}
                  >
                    <option value="" disabled className="bg-[#111]">
                      {t.contact.projectPlaceholder}
                    </option>

                    {t.contact.projectOptions.map((option) => (
                      <option key={option} value={option} className="bg-[#111]">
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="mb-12">
                  <label htmlFor="message" className={labelClass}>
                    04 — {t.contact.message} *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={4}
                    placeholder={t.contact.messagePlaceholder}
                    className={`${inputClass} resize-none`}
                  />
                </div>

                <div className="flex flex-col items-start gap-5 border-t border-white/10 pt-7">
                  <button
                    type="submit"
                    className="group flex w-full items-center justify-between border border-white/20 px-6 py-5 transition-all duration-300 hover:border-white hover:bg-white hover:text-black sm:w-auto sm:min-w-[240px]"
                  >
                    <span className="font-mono-ui text-[10px] uppercase tracking-[0.2em]">
                      {t.contact.submit}
                    </span>

                    <MoveUpRight
                      size={17}
                      className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                  </button>

                  {submitted && (
                    <p role="status" className="text-xs text-white/45">
                      {t.contact.emailNotice}
                    </p>
                  )}
                </div>
              </form>
            </section>
          </div>

          <div className="mt-24 flex items-center justify-between border-t border-white/10 pt-5">
            <span className="font-mono-ui text-[9px] tracking-[0.2em] text-white/25">
              PUBIRD STUDIO
            </span>
            <span className="font-mono-ui text-[9px] tracking-[0.2em] text-white/25">
              END OF TRANSMISSION_
            </span>
          </div>
        </div>
      </main>

      <footer className="border-t border-white/10 px-5 sm:px-8 lg:px-16">
        <div className="mx-auto max-w-[1440px]">
          <div className="flex flex-col items-center justify-between gap-8 py-10 sm:flex-row">
            <Link
              to="/"
              aria-label="Voltar para a página inicial"
              className="transition-opacity duration-300 hover:opacity-60"
            >
              <img
                src="/logo-pubird.png"
                alt="Pubird"
                className="h-8 w-auto object-contain opacity-90"
              />
            </Link>

            <div className="flex items-center gap-7">
              <a
                href="https://www.instagram.com/pubird.br/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram da Pubird"
                className="text-white/40 transition-colors hover:text-white"
              >
                <Instagram size={18} strokeWidth={1.5} />
              </a>

              <a
                href="https://www.youtube.com/channel/UCDvFPUspf01GBDcE8TMPUEg"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube da Pubird"
                className="text-white/40 transition-colors hover:text-white"
              >
                <Youtube size={19} strokeWidth={1.5} />
              </a>
            </div>
          </div>

          <div className="flex flex-col items-center justify-between gap-3 border-t border-white/[0.07] py-5 sm:flex-row">
            <p className="font-mono-ui text-[9px] uppercase tracking-[0.15em] text-white/25">
              © {new Date().getFullYear()} PUBIRD. ALL RIGHTS RESERVED.
            </p>

            <p className="font-mono-ui text-[9px] uppercase tracking-[0.15em] text-white/25">
              AUDIOVISUAL PRODUCTION
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default ContactPage;
