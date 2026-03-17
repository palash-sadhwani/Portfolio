"use client";

import { NAV_ITEMS, PROFILE } from "@/lib/data";
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useEffect, useMemo, useState } from "react";

function useActiveHash() {
  const [hash, setHash] = useState("");
  useEffect(() => {
    const onHash = () => setHash(window.location.hash || "");
    onHash();
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);
  return hash;
}

export default function Navbar() {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const blur = useTransform(scrollY, [0, 180], ["blur(0px)", "blur(14px)"]);
  const bg = useTransform(
    scrollY,
    [0, 180],
    ["rgba(0,0,0,0)", "rgba(0,0,0,0.72)"],
  );

  const activeHash = useActiveHash();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const items = useMemo(() => NAV_ITEMS, []);

  return (
    <motion.header
      className="fixed left-0 right-0 top-0 z-40"
      style={
        reduce
          ? undefined
          : {
              backdropFilter: blur,
              backgroundColor: bg,
            }
      }
    >
      <div className="mx-auto max-w-6xl px-4">
        <div className="flex h-16 items-center justify-between">
          <a
            href="#lab"
            className="group inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-medium text-white/90 hover:text-white"
            onClick={() => setOpen(false)}
          >
            <span className="relative flex h-2 w-2">
              <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-300/90 shadow-[0_0_12px_rgba(56,189,248,0.45)]" />
            </span>
            <span className="tracking-wide">{PROFILE.name}</span>
            <span className="hidden text-white/50 sm:inline">/ AI Lab</span>
          </a>

          <nav className="hidden items-center gap-1 md:flex">
            {items.map((it) => {
              const active = activeHash === it.href;
              return (
                <a
                  key={it.href}
                  href={it.href}
                  className={cn(
                    "rounded-full px-3 py-2 text-sm text-white/70 transition hover:text-white",
                    active && "bg-white/5 text-white neon-ring",
                  )}
                >
                  {it.label}
                </a>
              );
            })}
            <a
              href="#contact"
              className="ml-2 rounded-full bg-gradient-to-r from-cyan-400/90 to-violet-400/85 px-4 py-2 text-sm font-semibold text-black transition hover:opacity-95"
            >
              Contact
            </a>
          </nav>

          <button
            className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {open && (
          <div className="md:hidden pb-4">
            <div className="glass neon-ring rounded-2xl p-3">
              <div className="grid gap-1">
                {items.map((it) => (
                  <a
                    key={it.href}
                    href={it.href}
                    className="rounded-xl px-3 py-3 text-sm text-white/80 hover:bg-white/5"
                    onClick={() => setOpen(false)}
                  >
                    {it.label}
                  </a>
                ))}
                <a
                  href="#contact"
                  className="mt-1 rounded-xl bg-gradient-to-r from-cyan-400/90 to-violet-400/90 px-3 py-3 text-sm font-semibold text-black"
                  onClick={() => setOpen(false)}
                >
                  Let’s build
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </motion.header>
  );
}

