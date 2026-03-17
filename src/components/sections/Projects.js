"use client";

import Reveal from "@/components/Reveal";
import { PROJECTS, TOP_PROJECTS } from "@/lib/data";
import { cn } from "@/lib/utils";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useMemo, useRef, useState } from "react";

function ProjectCard({ project, index }) {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const [spot, setSpot] = useState({ x: 50, y: 40 });
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const onMove = (e) => {
    if (reduce) return;
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    const x = ((e.clientX - r.left) / r.width) * 100;
    const y = ((e.clientY - r.top) / r.height) * 100;
    setSpot({ x, y });

    const px = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
    const py = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
    setTilt({
      rx: Math.max(-8, Math.min(8, -py * 6)),
      ry: Math.max(-10, Math.min(10, px * 8)),
    });
  };

  return (
    <Reveal delay={0.05 * index}>
      <motion.a
        ref={ref}
        href={project.live && project.live !== "NA" ? project.live : project.github}
        target="_blank"
        rel="noreferrer"
        onMouseMove={onMove}
        onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
        whileHover={reduce ? undefined : { y: -6 }}
        transition={{ duration: 0.25 }}
        className={cn(
          "group relative block overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6",
          "transition hover:border-white/18",
        )}
        style={
          reduce
            ? undefined
            : {
                transformStyle: "preserve-3d",
                transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
              }
        }
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition duration-300 group-hover:opacity-100"
          style={{
            background: `radial-gradient(420px circle at ${spot.x}% ${spot.y}%, rgba(56,189,248,0.14), transparent 55%)`,
          }}
        />

        <div className="relative flex items-start justify-between gap-4">
          <div>
            <div className="text-lg font-semibold tracking-tight">
              {project.title}
            </div>
            <p className="mt-2 text-sm text-white/70">{project.description}</p>
          </div>
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-black/20 text-white/70 transition group-hover:text-white group-hover:neon-ring">
            <ArrowUpRight className="h-5 w-5" />
          </span>
        </div>

        <div className="relative mt-5 flex flex-wrap gap-2">
          {project.tags.map((t) => (
            <span
              key={t}
              className="rounded-full border border-white/10 bg-black/20 px-3 py-1 text-xs text-white/70"
            >
              {t}
            </span>
          ))}
        </div>

        {project.impact ? (
          <div className="relative mt-5 rounded-2xl border border-white/10 bg-black/25 p-4 text-sm text-white/75">
            <div className="text-xs uppercase tracking-[0.22em] text-white/50">
              Impact
            </div>
            <div className="mt-2">{project.impact}</div>
          </div>
        ) : null}
      </motion.a>
    </Reveal>
  );
}

export default function Projects() {
  const projects = useMemo(() => {
    const top = PROJECTS.filter((p) => TOP_PROJECTS.includes(p.title));
    const rest = PROJECTS.filter((p) => !TOP_PROJECTS.includes(p.title));
    return [...top, ...rest];
  }, []);

  return (
    <section id="projects" className="py-16">
      <div className="mx-auto max-w-6xl px-4">
        <Reveal>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-white/50">
                Projects
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                Top projects first — impact-driven.
              </h2>
              <p className="mt-3 max-w-2xl text-sm text-white/70">
                Built around systems, real-time experiences, and explainable AI — optimized for fast recruiter scanning.
              </p>
            </div>
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/80 transition hover:neon-ring hover:text-white"
            >
              Want this level of engineering? Let’s talk.
            </a>
          </div>
        </Reveal>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {projects.map((p, i) => (
            <ProjectCard key={p.title} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

