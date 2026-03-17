"use client";

import Reveal from "@/components/Reveal";
import { PROFILE } from "@/lib/data";
import { Check, Copy, Mail, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 1200);
    return () => clearTimeout(t);
  }, [copied]);

  const email = PROFILE.email;

  return (
    <section id="contact" className="py-16">
      <div className="mx-auto max-w-6xl px-4">
        <Reveal>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-white/50">
                Contact
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                Let’s build something people remember.
              </h2>
              <p className="mt-3 max-w-2xl text-sm text-white/70">
                I’m open to internships, placements, freelance, and startup
                opportunities—especially where design + engineering + AI meet.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="mt-8 grid gap-4 lg:grid-cols-[1fr_1fr]">
          <Reveal className="glass neon-ring rounded-3xl p-6">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white/5">
                <Sparkles className="h-5 w-5 text-violet-200" />
              </span>
              <div>
                <div className="text-base font-semibold">Quick pitch</div>
                <div className="text-sm text-white/70">
                  Copy/paste this into your email.
                </div>
              </div>
            </div>

            <div className="mt-4 rounded-2xl border border-white/10 bg-black/20 p-4 text-sm text-white/75">
              Hi Palash — I saw your 3D AI Lab portfolio. We’d love to chat about
              a role where you can build interactive UI + motion experiences. Are
              you available this week?
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              <a
                href={`mailto:${email}?subject=Opportunity%20for%20Palash&body=Hi%20Palash%20%E2%80%94%20I%20saw%20your%203D%20AI%20Lab%20portfolio...`}
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-400/90 to-violet-400/90 px-4 py-3 text-sm font-semibold text-black transition hover:opacity-95"
              >
                <Mail className="h-4 w-4" />
                Email me
              </a>
              <button
                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/80 transition hover:neon-ring hover:text-white"
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(email);
                    setCopied(true);
                  } catch {
                    setCopied(false);
                  }
                }}
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-cyan-200" /> Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" /> Copy email
                  </>
                )}
              </button>
            </div>
          </Reveal>

          <Reveal className="glass rounded-3xl p-6">
            <div className="text-sm text-white/70">
              <div className="text-xs uppercase tracking-[0.22em] text-white/50">
                Links
              </div>
              <div className="mt-4 grid gap-2">
                {PROFILE.socials.map((s) => (
                  <a
                    key={s.href}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-between rounded-2xl border border-white/10 bg-black/20 px-4 py-3 transition hover:neon-ring"
                  >
                    <span className="text-white/80 group-hover:text-white">
                      {s.label}
                    </span>
                    <span className="font-mono text-xs text-white/40">
                      {s.href.replace("https://", "")}
                    </span>
                  </a>
                ))}
              </div>
            </div>

            <div className="mt-6 rounded-2xl border border-white/10 bg-gradient-to-b from-cyan-400/8 via-transparent to-violet-400/8 p-4">
              <div className="text-xs uppercase tracking-[0.22em] text-white/50">
                Recruiter note
              </div>
              <p className="mt-2 text-sm text-white/70">
                This portfolio is intentionally optimized for fast scanning:
                strong headings, short sections, and memorable visuals.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

