
import { motion } from "framer-motion";

const partners = [
  {
    name: "BMW",
    logo: "/images/partners/bmw.png",
    filter: "brightness-0 invert",
  },
  {
    name: "Can-Am",
    logo: "/images/partners/can-am.png",
    filter: "brightness-0 invert",
  },
  {
    name: "Sea-Doo",
    logo: "/images/partners/sea-doo.png",
    filter: "brightness-0 invert",
  },
  {
    name: "Ford",
    logo: "/images/partners/ford.png",
    filter: "brightness-0 invert",
  },
  {
    name: "Monster",
    logo: "/images/partners/monster.png",
    filter: "brightness-0 invert",
  },
];

const PartnersSection = () => {
  const duplicatedPartners = [...partners, ...partners];

  return (
    <section
      id="partners"
      className="relative overflow-hidden bg-[#050505] py-24 md:py-32"
    >
      <div className="mx-auto mb-16 max-w-7xl px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <span className="mb-5 flex items-center justify-center gap-3 text-[9px] font-medium uppercase tracking-[0.4em] text-white/35">
            <span className="h-px w-8 bg-white/25" />
            PUBIRD · CONNECTIONS
            <span className="h-px w-8 bg-white/25" />
          </span>

          <h2 className="text-4xl font-light uppercase tracking-[0.12em] text-white md:text-6xl lg:text-7xl">
            Our <span className="font-semibold">Partners</span>
            <span className="text-white/30">.</span>
          </h2>
        </motion.div>
      </div>

      <div className="relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#050505] to-transparent md:w-40" />

        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#050505] to-transparent md:w-40" />

        <motion.div
          className="flex w-max items-center"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            duration: 32,
            ease: "linear",
            repeat: Infinity,
          }}
        >
          {duplicatedPartners.map((partner, index) => (
            <div
              key={`${partner.name}-${index}`}
              className="flex h-28 w-[210px] shrink-0 items-center justify-center px-10 md:h-36 md:w-[300px] md:px-16"
            >
              <motion.img
                src={partner.logo}
                alt={partner.name}
                loading="lazy"
                className={`max-h-16 max-w-full object-contain ${partner.filter} opacity-70 transition-opacity duration-500 hover:opacity-100 md:max-h-20`}
                whileHover={{ scale: 1.12 }}
              />
            </div>
          ))}
        </motion.div>
      </div>

      <div className="mx-auto mt-16 max-w-7xl px-6 md:px-12">
        <div className="h-px w-full bg-white/10" />
      </div>
    </section>
  );
};

export default PartnersSection;
