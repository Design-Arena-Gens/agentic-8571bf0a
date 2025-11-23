"use client";

import { motion } from "framer-motion";

const timeline = [
  {
    title: "Establishing Orbit",
    duration: "0s — 4s",
    description:
      "Camera eases into a 45° three-quarter profile, revealing the sculpted silhouette while golden particles ignite the scene.",
    angle: "45°",
    depth: "f/1.2"
  },
  {
    title: "Velvet Glide",
    duration: "5s — 10s",
    description:
      "Macro dolly slides across the velvet red surface, showcasing the micro-fiber inspired glass treatment in sumptuous clarity.",
    angle: "Macro 15°",
    depth: "f/0.95"
  },
  {
    title: "Crown Illumination",
    duration: "11s — 18s",
    description:
      "Cap engraving catches a rim-lit cascade while the label blooms with radiant highlights circling the bottle in slow motion.",
    angle: "Top 35°",
    depth: "f/1.4"
  },
  {
    title: "Grand Reveal",
    duration: "19s — 26s",
    description:
      "Packaging unfurls in a levitating rotation, the reflective base doubling the spectacle in a mirrored crescendo.",
    angle: "Parallax Sweep",
    depth: "f/2.0"
  }
];

function CameraOrbit() {
  return (
    <section className="relative isolate overflow-hidden border-t border-white/5 bg-black/70 px-6 py-24 sm:px-12 lg:px-20">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(94,9,28,0.45),transparent_60%)]" />
      <div className="relative mx-auto max-w-6xl space-y-12">
        <motion.header
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true, amount: 0.3 }}
          className="text-center"
        >
          <p className="font-body text-sm uppercase tracking-[0.5em] text-regalGold/75">
            Camera Choreography
          </p>
          <h2 className="mt-4 font-display text-4xl text-[#f8efe2] sm:text-5xl">
            Immersive Orbit Timeline
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-[#f8efe2]/70">
            Each phase unfolds with sovereign grace, embracing parallax,
            lingering pans, and layered shadows for a royal cinematic cadence.
          </p>
        </motion.header>

        <div className="grid gap-8">
          {timeline.map((entry, index) => (
            <motion.div
              key={entry.title}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{
                delay: index * 0.2,
                duration: 1.2,
                ease: [0.22, 1, 0.36, 1]
              }}
              viewport={{ once: true, amount: 0.4 }}
              className="relative overflow-hidden rounded-3xl border border-white/5 bg-gradient-to-br from-[#130107]/85 via-[#25020a]/70 to-black/80 p-8 shadow-[0_32px_96px_rgba(120,0,35,0.35)] backdrop-blur-2xl"
            >
              <div className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-regalGold via-transparent to-transparent" />
              <div className="relative grid gap-6 md:grid-cols-[1fr_auto_auto] md:items-center">
                <div>
                  <h3 className="text-2xl font-semibold text-[#f8efe2]">
                    {entry.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#f8efe2]/75">
                    {entry.description}
                  </p>
                </div>
                <div className="flex flex-col gap-1 rounded-full border border-white/10 px-5 py-3 text-center text-xs uppercase tracking-[0.4em] text-regalGold/90">
                  <span>Angle</span>
                  <span className="text-base tracking-[0.2em] text-[#f8efe2]">
                    {entry.angle}
                  </span>
                </div>
                <div className="flex flex-col gap-1 rounded-full border border-white/10 px-5 py-3 text-center text-xs uppercase tracking-[0.4em] text-regalGold/90">
                  <span>Depth</span>
                  <span className="text-base tracking-[0.2em] text-[#f8efe2]">
                    {entry.depth}
                  </span>
                </div>
                <div className="md:col-span-3">
                  <div className="mt-6 h-px bg-gradient-to-r from-transparent via-regalGold/50 to-transparent" />
                  <p className="mt-3 text-xs uppercase tracking-[0.5em] text-regalGold/75">
                    {entry.duration}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default CameraOrbit;
