"use client";

import Reveal from "@/components/Reveal";
import { TIMELINE } from "@/lib/data";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useMemo, useRef } from "react";

export default function Journey() {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const items = useMemo(() => TIMELINE, []);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "end 0.35"],
  });

  const h = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const glow = useTransform(scrollYProgress, [0, 1], [0.15, 0.7]);

  return (
    <section id="journey" ref={ref} className="py-16">
      <div className="mx-auto max-w-6xl px-4">
        <Reveal>
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-white/50">
              Journey
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              Timeline — fast to scan.
            </h2>
          </div>
        </Reveal>

        <div className="mt-8 grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <Reveal className="glass rounded-3xl p-6">
            <p className="text-sm leading-7 text-white/75">
              A clean, year-by-year view of what I learned and shipped — optimized
              for quick recruiter scanning.
            </p>
            <div className="mt-5 grid gap-3">
              <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                <div className="text-xs uppercase tracking-[0.22em] text-white/50">
                  Highlight
                </div>
                <div className="mt-2 text-sm text-white/80">
                  Strong fundamentals → real-time apps → ML + analytics systems.
                </div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                <div className="text-xs uppercase tracking-[0.22em] text-white/50">
                  Focus
                </div>
                <div className="mt-2 text-sm text-white/80">
                  Performance, scalability, clean architecture.
                </div>
              </div>
            </div>
          </Reveal>

          <div className="relative">
            <div className="absolute left-4 top-0 h-full w-px bg-white/10" />
            <motion.div
              aria-hidden="true"
              className="absolute left-4 top-0 w-px bg-gradient-to-b from-cyan-300/50 via-violet-300/45 to-transparent"
              style={reduce ? undefined : { height: h, opacity: glow }}
            />

            <div className="grid gap-4">
              {items.map((it, idx) => (
                <Reveal key={it.year} delay={0.04 * idx}>
                  <div className="relative pl-12">
                    <div className="absolute left-[9px] top-6 h-3 w-3 -translate-x-1/2 rounded-full bg-cyan-300/90 shadow-[0_0_14px_rgba(56,189,248,0.45)]" />
                    <div className="glass rounded-3xl p-6 transition hover:border-white/20 border border-white/10">
                      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                        <div className="font-mono text-xs text-cyan-200">
                          {it.year}
                        </div>
                        <div className="text-base font-semibold">
                          {it.title}
                        </div>
                      </div>
                      <ul className="mt-3 grid gap-2 text-sm text-white/75">
                        {(it.points || []).map((p) => (
                          <li key={p} className="flex gap-3">
                            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-white/40" />
                            <span className="leading-7">{p}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

