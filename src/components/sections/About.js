"use client";

import Reveal from "@/components/Reveal";
import { PROFILE } from "@/lib/data";

export default function About() {
  return (
    <section id="about" className="py-16">
      <div className="mx-auto max-w-6xl px-4">
        <Reveal>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-white/50">
                About
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                Engineering-first. Product-minded.
              </h2>
            </div>
            <div className="glass rounded-2xl px-4 py-3 text-sm text-white/75">
              <span className="text-white/90">{PROFILE.name}</span> /{" "}
              {PROFILE.location}
            </div>
          </div>
        </Reveal>

        <div className="mt-8 grid gap-4 lg:grid-cols-[1.25fr_0.75fr]">
          <Reveal className="glass rounded-3xl p-6">
            <div className="space-y-4 text-[15px] leading-7 text-white/75 sm:text-base sm:leading-8">
              <p>
                I am a Computer Science undergraduate with a strong foundation in
                Data Structures, System Design, and Machine Learning.
              </p>
              <p>
                I specialize in building real-time applications, automation tools,
                and AI-driven systems with a focus on performance, scalability,
                and clean architecture.
              </p>
              <p>
                My goal is to create impactful software that combines strong
                engineering fundamentals with intelligent systems.
              </p>
            </div>
          </Reveal>

          <Reveal className="glass rounded-3xl p-6">
            <div className="text-xs uppercase tracking-[0.22em] text-white/50">
              Focus
            </div>
            <div className="mt-4 grid gap-2">
              {[
                "Real-time applications",
                "Automation workflows",
                "AI-driven systems",
                "Performance + scalability",
              ].map((t) => (
                <div
                  key={t}
                  className="rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white/75"
                >
                  {t}
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

