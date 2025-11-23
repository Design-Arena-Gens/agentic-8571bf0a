"use client";

import { motion } from "framer-motion";
import clsx from "clsx";

const panelData = [
  {
    title: "Velvet Reverie",
    subtitle: "Slow Motion Texture",
    description:
      "A macro sweep glides over the velvet-red glass, caressing the soft touch finish as scattered light paints sensuous highlights.",
    accent: "texture",
    delay: 0.2
  },
  {
    title: "Auric Signature",
    subtitle: "Label Gleam",
    description:
      "The engraved gold insignia catches the spotlight, refracting molten hues across the bottle contours in a graceful orbit.",
    accent: "label",
    delay: 0.6
  },
  {
    title: "Royal Introduction",
    subtitle: "Box Opening",
    description:
      "The protective case unlocks with ceremonious poise, revealing the jewel within as gold dust swirls through the atmosphere.",
    accent: "reveal",
    delay: 1
  }
];

function CinematicPanels() {
  return (
    <section className="relative isolate overflow-hidden px-6 py-28 sm:px-12 lg:px-20">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-[#150107] to-black" />
      <div className="relative mx-auto max-w-6xl space-y-12">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true, amount: 0.2 }}
          className="space-y-6 text-center"
        >
          <p className="font-body text-sm uppercase tracking-[0.5em] text-regalGold/80">
            Ultra Real Slow Motion
          </p>
          <h2 className="font-display text-4xl text-[#f8efe2] sm:text-5xl">
            Cinematic Storytelling Frames
          </h2>
          <p className="mx-auto max-w-2xl text-balance text-[#f8efe2]/70">
            A trilogy of reverent passes captures the regal essence of Ameerat
            Al Arab, choreographed with soft depth of field and shimmering
            bokeh.
          </p>
        </motion.div>

        <div className="grid gap-10 lg:grid-cols-3">
          {panelData.map(({ title, subtitle, description, accent, delay }) => (
            <motion.article
              key={title}
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                delay,
                duration: 1.6,
                ease: [0.22, 1, 0.36, 1]
              }}
              viewport={{ once: true, amount: 0.2 }}
              className={clsx(
                "group relative overflow-hidden rounded-3xl border border-white/5 bg-[#120106]/70 p-8 shadow-[0_40px_140px_rgba(120,0,30,0.35)] backdrop-blur-xl",
                "before:absolute before:inset-0 before:bg-gradient-to-br before:opacity-0 before:transition before:duration-700 before:ease-out group-hover:before:opacity-100"
              )}
              data-accent={accent}
            >
              <div
                className={clsx(
                  "absolute inset-0 opacity-70 transition duration-700 ease-out group-hover:opacity-100",
                  accent === "texture" && "panel-glow--texture",
                  accent === "label" && "panel-glow--label",
                  accent === "reveal" && "panel-glow--reveal"
                )}
              />
              <div className="relative space-y-5">
                <div className="h-48 overflow-hidden rounded-2xl border border-white/10">
                  <div
                    className={clsx(
                      "h-full w-full origin-center scale-105 transition duration-[3500ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110",
                      "panel-visual",
                      `panel-visual--${accent}`
                    )}
                  />
                </div>
                <div className="space-y-3">
                  <h3 className="font-display text-2xl text-[#f8efe2]">
                    {title}
                  </h3>
                  <p className="font-body text-xs uppercase tracking-[0.4em] text-regalGold/80">
                    {subtitle}
                  </p>
                  <p className="text-sm leading-relaxed text-[#f8efe2]/75">
                    {description}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default CinematicPanels;
