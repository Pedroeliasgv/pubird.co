
import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { useLanguage } from "@/i18n/LanguageContext";

const WhoIsPubirdPage = () => {
  const { language } = useLanguage();
  const isPortuguese = language === "pt";
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  const paragraphs = isPortuguese
    ? [
        <>
          Somos a Pubird. Uma produtora audiovisual independente fundada
          pelos irmãos Pedro Elias e Lucas José.
        </>,
        <>
          Trabalhamos com projetos automotivos, ação e esporte, criando
          filmes para marcas, equipes e pessoas com algo que vale a pena
          mostrar ao mundo. Da primeira ideia ao corte final, estamos
          envolvidos em cada etapa do processo, sempre buscando a história
          certa, a sensação certa e aquele take que faz tudo se encaixar.
        </>,
        <>
          Para nós, fazer filmes vai além de apontar uma câmera e apertar
          REC. É o ronco de um motor, a poeira voando numa especial de rally,
          os detalhes que a maioria não percebe e os momentos que fazem
          você parar e assistir de novo. É isso que nos move a criar filmes
          que não apenas mostram algo, mas fazem você sentir.
        </>,
        <>
          Não estamos aqui para fazer sempre a mesma coisa. Cada projeto é
          uma oportunidade de explorar novas ideias, evoluir nosso trabalho
          e criar algo que tenhamos orgulho de assinar. Estamos construindo
          a Pubird filme por filme, trabalhando com pessoas que compartilham
          dessa mesma vontade.
        </>,
      ]
    : [
        <>
          We're Pubird. An independent film production company founded by
          brothers Pedro Elias and Lucas José.
        </>,
        <>
          We work across automotive, action and sports, creating films for
          brands, teams and people with something worth showing the world.
          From the first idea to the final cut, we're involved in every step
          of the process, always looking for the right story, the right
          feeling and the shot that makes it all come together.
        </>,
        <>
          For us, filmmaking is more than pointing a camera and pressing
          record. It's the roar of an engine, the dust flying across a rally
          stage, the details most people miss and the moments that make you
          stop and watch again. That's what drives us to create films that
          don't just show something, but make you feel it.
        </>,
        <>
          We're not here to do the same thing over and over. Every project
          is a chance to explore new ideas, push our craft further and create
          something we're proud to put our name on. We're building Pubird
          one film at a time, working with people who share that same drive.
        </>,
      ];

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#050505] text-white">
      {/* Background detail */}
      <div className="pointer-events-none absolute -right-48 top-40 h-[600px] w-[600px] rounded-full bg-white/[0.025] blur-[150px]" />

      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="relative z-10 mx-auto flex max-w-[1800px] items-center justify-between px-6 py-6 md:px-12 md:py-8 lg:px-20"
      >
        <button
          type="button"
          onClick={() => {
            if (window.history.length > 1) {
              navigate(-1);
            } else {
              navigate("/");
            }
          }}
          className="group inline-flex items-center gap-3 font-mono-ui text-[10px] uppercase tracking-[0.2em] text-white/50 transition-colors duration-300 hover:text-white"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 transition-all duration-300 group-hover:border-white group-hover:bg-white group-hover:text-black">
            <ArrowLeft
              size={14}
              className="transition-transform duration-300 group-hover:-translate-x-1"
            />
          </span>
          {isPortuguese ? "Voltar" : "Go back"}
        </button>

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
      <section className="relative mx-auto max-w-[1800px] px-6 pb-16 pt-16 md:px-12 md:pb-24 md:pt-24 lg:px-20 lg:pt-28">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.9,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <div className="mb-10 flex flex-wrap items-center gap-4">
            <span className="h-1.5 w-1.5 rounded-full bg-white/70" />

            <span className="font-mono-ui text-[9px] uppercase tracking-[0.3em] text-white/40">
              INDEPENDENT FILM PRODUCTION
            </span>

            <span className="h-px w-8 bg-white/20" />

            <span className="font-mono-ui text-[9px] tracking-[0.2em] text-white/30">
              EST. PUBIRD
            </span>
          </div>

          <h1 className="font-sequel text-[clamp(4rem,13vw,12rem)] font-light leading-[0.78] tracking-[-0.075em]">
            WHO IS
            <br />
            PUBIRD<span className="text-white/30">?!</span>
          </h1>

          <div className="mt-12 grid gap-8 border-t border-white/10 pt-7 md:grid-cols-[1fr_1.2fr] md:items-end md:gap-16">
            <p className="max-w-xs font-mono-ui text-[9px] uppercase leading-6 tracking-[0.25em] text-white/35">
              {isPortuguese
                ? "Uma produtora independente. Uma visão própria."
                : "An independent production. A vision of our own."}
            </p>

            <p className="max-w-2xl font-sequel text-xl font-light leading-relaxed text-white/65 md:text-2xl">
              {isPortuguese
                ? "Acreditamos no poder das imagens para transformar momentos em histórias que permanecem."
                : "We believe in the power of images to turn moments into stories that stay with us."}
            </p>
          </div>
        </motion.div>
      </section>

      {/* About */}
      <section className="relative mx-auto max-w-[1800px] px-6 pb-28 md:px-12 md:pb-36 lg:px-20">
        <div className="grid gap-12 lg:grid-cols-[1fr_2fr] lg:gap-20">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="font-mono-ui text-[10px] uppercase tracking-[0.3em] text-white/30">
              01 / {isPortuguese ? "Quem somos" : "Who we are"}
            </span>

            <div className="mt-6 h-px w-12 bg-white/30" />

            <p className="mt-8 max-w-[180px] font-mono-ui text-[9px] uppercase leading-6 tracking-[0.2em] text-white/25">
              PEDRO ELIAS
              <br />
              LUCAS JOSÉ
              <br />
              <br />
              PUBIRD FOUNDERS
            </p>
          </motion.div>

          <motion.article
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.8,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="space-y-8"
          >
            {paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className="max-w-4xl text-base font-light leading-[1.9] text-white/60 md:text-lg md:leading-[2]"
              >
                {paragraph}
              </p>
            ))}

            <div className="!mt-16 border-t border-white/15 pt-9 md:!mt-24 md:pt-12">
              <p className="max-w-3xl font-sequel text-2xl font-light leading-snug tracking-[-0.04em] text-white md:text-4xl md:leading-tight">
                {isPortuguese
                  ? "Somos Pedro Elias e Lucas José. E esta é a Pubird."
                  : "We're Pedro Elias and Lucas José. And this is Pubird."}
              </p>
            </div>
          </motion.article>
        </div>
      </section>

      {/* Areas */}
      <motion.section
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="border-y border-white/10"
      >
        <div className="mx-auto grid max-w-[1800px] gap-10 px-6 py-12 md:grid-cols-[1fr_2fr] md:px-12 md:py-16 lg:px-20">
          <span className="font-mono-ui text-[10px] uppercase tracking-[0.3em] text-white/30">
            02 / OUR UNIVERSE
          </span>

          <div className="flex flex-wrap gap-x-8 gap-y-5 md:gap-x-12">
            {["AUTOMOTIVE", "ACTION", "SPORTS"].map((item, index) => (
              <span
                key={item}
                className="font-sequel text-2xl font-light tracking-[-0.04em] text-white/75 transition-colors duration-300 hover:text-white md:text-4xl"
              >
                <span className="mr-3 font-mono-ui text-[9px] text-white/25">
                  0{index + 1}
                </span>
                {item}
              </span>
            ))}
          </div>
        </div>
      </motion.section>

      {/* CTA */}
      <section className="mx-auto max-w-[1800px] px-6 py-28 md:px-12 md:py-36 lg:px-20">
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col justify-between gap-10 md:flex-row md:items-end"
        >
          <div>
            <span className="font-mono-ui text-[9px] uppercase tracking-[0.3em] text-white/30">
              03 / {isPortuguese ? "Próximo capítulo" : "Next chapter"}
            </span>

            <h2 className="mt-5 max-w-3xl font-sequel text-4xl font-light leading-[1.05] tracking-[-0.055em] md:text-6xl lg:text-7xl">
              {isPortuguese
                ? "Toda história começa com uma ideia."
                : "Every story starts with an idea."}
            </h2>

            <p className="mt-6 max-w-lg text-sm leading-relaxed text-white/45 md:text-base">
              {isPortuguese
                ? "Conheça nossas produções e descubra o que podemos criar juntos."
                : "Explore our productions and discover what we can create together."}
            </p>
          </div>

          <Link
            to="/projetos"
            className="group inline-flex w-fit items-center gap-8 border border-white/20 px-7 py-5 font-mono-ui text-[10px] uppercase tracking-[0.2em] text-white transition-all duration-500 hover:border-white hover:bg-white hover:text-black"
          >
            {isPortuguese ? "Explore nossos filmes" : "Explore our films"}

            <ArrowUpRight
              size={17}
              className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </Link>
        </motion.div>
      </section>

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
            © {new Date().getFullYear()} PUBIRD.{" "}
            {isPortuguese
              ? "Todos os direitos reservados."
              : "All rights reserved."}
          </p>

          <Link
            to="/projetos"
            className="font-mono-ui text-[9px] uppercase tracking-[0.2em] text-white/35 transition-colors hover:text-white"
          >
            {isPortuguese ? "Projetos" : "Projetos"}
          </Link>
        </div>
      </footer>
    </main>
  );
};

export default WhoIsPubirdPage;
