"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Icon from "./Icon";

export default function Hero({ onStart }: { onStart: () => void }) {
  return (
    <section className="relative flex min-h-[100dvh] flex-col items-center justify-center px-6 py-12">
      {/* hero görsel + parallax katmanı */}
      <motion.div
        className="absolute inset-0 -z-10"
        initial={{ scale: 1.12, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <Image
          src="/images/hero.jpg"
          alt="Kuzey Kıbrıs sahilinde modern Özeray yaşam projesi"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/80 to-ink" />
      </motion.div>

      <motion.div
        className="mx-auto flex max-w-md flex-col items-center text-center"
        initial="hidden"
        animate="show"
        variants={{
          hidden: {},
          show: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
        }}
      >
        <motion.div
          variants={fadeUp}
          className="mb-6 flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-[11px] uppercase tracking-[0.24em] text-cloud/80 backdrop-blur"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-aqua" />
          Özeray Development
        </motion.div>

        <motion.h1
          variants={fadeUp}
          className="font-display text-5xl font-semibold leading-[1.05] text-cloud sm:text-6xl"
        >
          Yatırım Rehberi
        </motion.h1>

        <motion.p
          variants={fadeUp}
          className="mt-5 text-balance text-base leading-relaxed text-cloud/75"
        >
          Yaşam tarzınıza, bütçenize ve yatırım hedeflerinize en uygun Özeray
          projesini keşfedin.
        </motion.p>

        <motion.button
          variants={fadeUp}
          onClick={onStart}
          className="btn-primary group mt-9 animate-pulse-glow text-base"
        >
          Yatırım Profilimi Oluştur
          <Icon
            name="arrow"
            className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1"
          />
        </motion.button>

        <motion.div
          variants={fadeUp}
          className="mt-6 flex items-center gap-2 text-xs text-muted"
        >
          <Icon name="shield" className="h-4 w-4 text-aqua" />
          Yaklaşık 30 saniyede yatırım profilinizi oluşturun.
        </motion.div>
      </motion.div>
    </section>
  );
}

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};
