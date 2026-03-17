"use client";

import Reveal from "@/components/Reveal";
import { PROFILE, PROOF, WHY_HIRE_ME } from "@/lib/data";

function ProofChip({ label, value }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white/75">
      <div className="text-xs uppercase tracking-[0.22em] text-white/45">
        {label}
      </div>
      <div className="mt-1 text-white/80">{value}</div>
    </div>
  );
}

export default function WhyHireMe() {
  const dsaValue =
    PROOF.dsaSolved == null ? "Solved — DSA problems (add count)" : `Solved ${PROOF.dsaSolved}+ DSA problems`;
  const githubValue =
    PROOF.githubStreak == null ? "GitHub consistency (optional)" : `${PROOF.githubStreak} day streak`;

  return (
    <section aria-label="Why hire me" className="py-16">
      <div className="mx-auto max-w-6xl px-4">
        <Reveal>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-white/50">
                Why Hire Me
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                Strong fundamentals. Real impact.
              </h2>
            </div>
            <div className="text-sm text-white/60">
              {PROFILE.location}
            </div>
          </div>
        </Reveal>

        <div className="mt-8 grid gap-4 lg:grid-cols-2">
          <Reveal className="glass rounded-3xl p-6">
            <ul className="grid gap-3 text-sm text-white/75">
              {WHY_HIRE_ME.map((p) => (
                <li
                  key={p}
                  className="rounded-2xl border border-white/10 bg-black/20 px-4 py-3 transition hover:border-white/20"
                >
                  {p}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal className="glass rounded-3xl p-6">
            <div className="text-xs uppercase tracking-[0.22em] text-white/50">
              Proof (optional)
            </div>
            <div className="mt-4 grid gap-3">
              <ProofChip label="DSA" value={dsaValue} />
              <ProofChip label="GitHub" value={githubValue} />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

