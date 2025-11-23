"use client";

import { motion } from "framer-motion";
import Particles from "./Particles";

function BottleShowcase() {
  return (
    <section className="relative isolate flex min-h-screen flex-col justify-center overflow-hidden px-6 py-24 sm:px-12 lg:px-20">
      <Particles />
      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 2.4, ease: [0.22, 1, 0.36, 1] }}
        className="relative mx-auto flex w-full max-w-5xl flex-col items-center gap-12 text-center"
      >
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-4xl uppercase tracking-[0.6em] text-regalGold sm:text-5xl md:text-6xl lg:text-7xl"
        >
          Ameerat Al Arab
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 0.86, y: 0 }}
          transition={{ delay: 1, duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl text-balance font-body text-base leading-relaxed text-[#f8efe2]/80 sm:text-lg"
        >
          A regal tribute captured in luminous slow motion. Velvet textures,
          molten gold, and a sculpted presence crafted for the sovereign at
          heart.
        </motion.p>

        <div className="relative w-full max-w-4xl">
          <div className="absolute inset-0 -translate-y-10 bg-gradient-to-tr from-velvetRed/30 via-transparent to-transparent blur-[120px]" />

          <motion.div
            initial={{ opacity: 0, y: 45 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4, duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex flex-col items-center gap-10"
          >
            <div className="relative bottle veil">
              <div className="bottle__cap">
                <div className="bottle__cap-glow" />
                <div className="bottle__cap-engrave" />
              </div>
              <div className="bottle__neck" />
              <div className="bottle__shoulder" />
              <div className="bottle__body">
                <div className="bottle__texture" />
                <div className="bottle__label">
                  <span className="label__title">Ameerat</span>
                  <span className="label__subtitle">Al Arab</span>
                  <span className="label__subscript">عطر الأميرة</span>
                </div>
              </div>
              <div className="bottle__base" />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 0.9, y: 0 }}
              transition={{ delay: 2.2, duration: 1.4, ease: "easeOut" }}
              className="relative h-32 w-full max-w-3xl"
            >
              <div className="absolute inset-x-12 bottom-0 h-32 translate-y-10 rounded-full bg-gradient-to-t from-black/50 via-velvetRed/20 to-transparent blur-3xl" />
              <div className="reflect-surface" />
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 2.6, duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
            className="bottle-box veil"
          >
            <div className="bottle-box__lid" />
            <div className="bottle-box__body">
              <div className="bottle-box__gradient" />
              <div className="bottle-box__line" />
              <div className="bottle-box__label">Ameerat Al Arab</div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}

export default BottleShowcase;
