"use client";

import { PROFILE } from "@/lib/data";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, Sparkles } from "lucide-react";
import { useMemo, useRef } from "react";
import AiLabCanvas from "@/components/three/AiLabCanvas";

export default function Hero() {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });

  const titleY = useTransform(scrollYProgress, [0, 1], [0, -32]);
  const cardY = useTransform(scrollYProgress, [0, 1], [0, -56]);
  const fade = useTransform(scrollYProgress, [0, 1], [1, 0.2]);

  const chips = useMemo(
    () => ["AI Systems", "Real-time Applications", "Performance-focused"],
    [],
  );

  return (
    <section id="lab" ref={ref} className="relative pt-24">
      <div className="mx-auto max-w-6xl px-4">
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <motion.div
            style={reduce ? undefined : { y: titleY, opacity: fade }}
            className="relative"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-white/70">
              <Sparkles className="h-4 w-4 text-cyan-300" />
              <span>Welcome to my AI Lab portfolio</span>
              <span className="text-white/40">— scroll to run the demo</span>
            </div>

            <h1 className="mt-5 text-balance text-5xl font-semibold leading-[1.02] tracking-tight sm:text-6xl">
              <span className="bg-gradient-to-r from-cyan-200 via-white to-white bg-clip-text text-transparent">
                Palash Sadhwani
              </span>
            </h1>

            <p className="mt-4 max-w-xl text-pretty text-lg text-white/70 sm:text-xl">
              {PROFILE.role}. {PROFILE.tagline}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="rounded-full bg-gradient-to-r from-cyan-400/90 to-violet-400/85 px-5 py-3 text-sm font-semibold text-black transition hover:opacity-95"
              >
                View projects
              </a>
              <a
                href="#contact"
                className="rounded-full border border-white/12 bg-white/5 px-5 py-3 text-sm font-semibold text-white/90 transition hover:bg-white/8"
              >
                Contact
              </a>
              <a
                href="#journey"
                className="rounded-full px-3 py-3 text-sm text-white/60 hover:text-white"
              >
                My journey →
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-2">
              {chips.map((c) => (
                <span
                  key={c}
                  className="rounded-full border border-white/10 bg-black/20 px-3 py-1.5 text-xs text-white/75"
                >
                  {c}
                </span>
              ))}
            </div>

            <div className="mt-10 hidden items-center gap-2 text-xs text-white/50 sm:flex">
              <ArrowDown className="h-4 w-4" />
              <span>Scroll to explore the lab modules</span>
            </div>
          </motion.div>

          <motion.div
            style={reduce ? undefined : { y: cardY }}
            className="relative"
          >
            <div className="glass relative overflow-hidden rounded-3xl p-3">
              <div className="absolute inset-0 bg-gradient-to-b from-cyan-400/6 via-transparent to-violet-400/6" />
              <div className="relative h-[420px] w-full rounded-2xl">
                <AiLabCanvas />
              </div>
              <div className="relative mt-3 flex items-center justify-between gap-3 px-1 pb-1">
                <div className="text-xs text-white/60">
                  <span className="text-white/80">3D Scene</span>{" "}
                  <span className="text-white/40">/ React Three Fiber</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-white/50">
                  <span className="h-1.5 w-1.5 rounded-full bg-cyan-300/90 shadow-[0_0_12px_rgba(56,189,248,0.45)]" />
                  <span>click to scan</span>
                </div>
              </div>
            </div>

            <div className="pointer-events-none absolute -inset-10 -z-10 rounded-[40px] bg-gradient-to-r from-cyan-400/8 to-violet-400/8 blur-2xl" />
          </motion.div>
        </div>
      </div>

      <div className="mt-14 border-t border-white/8" />
    </section>
  );
}

