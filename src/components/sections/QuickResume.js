"use client";

import Reveal from "@/components/Reveal";
import { PROFILE, SKILLS } from "@/lib/data";
import { Download } from "lucide-react";

function Pill({ children }) {
  return (
    <span className="rounded-full border border-white/10 bg-black/20 px-3 py-1.5 text-xs text-white/70">
      {children}
    </span>
  );
}

export default function QuickResume() {
  return (
    <section id="resume" className="py-16">
      <div className="mx-auto max-w-6xl px-4">
        <Reveal>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-white/50">
                Quick Resume
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                One screen. Fast scanning.
              </h2>
            </div>
            <a
              href={PROFILE.resumeHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-400/90 to-violet-400/85 px-4 py-3 text-sm font-semibold text-black transition hover:opacity-95"
            >
              Download Resume <Download className="h-4 w-4" />
            </a>
          </div>
        </Reveal>

        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          <Reveal className="glass rounded-3xl p-6">
            <div className="text-xs uppercase tracking-[0.22em] text-white/50">
              Languages
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {SKILLS.languages.map((s) => (
                <Pill key={s}>{s}</Pill>
              ))}
            </div>
          </Reveal>

          <Reveal className="glass rounded-3xl p-6">
            <div className="text-xs uppercase tracking-[0.22em] text-white/50">
              Frameworks
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {SKILLS.frameworks.map((s) => (
                <Pill key={s}>{s}</Pill>
              ))}
            </div>
          </Reveal>

          <Reveal className="glass rounded-3xl p-6">
            <div className="text-xs uppercase tracking-[0.22em] text-white/50">
              Tools
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {SKILLS.tools.map((s) => (
                <Pill key={s}>{s}</Pill>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

