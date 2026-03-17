import { PROFILE } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="border-t border-white/8 py-10">
      <div className="mx-auto max-w-6xl px-4">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div className="text-sm text-white/75">
            <span className="text-white/90">{PROFILE.name}</span> — Software Developer
          </div>
          <div className="text-sm text-white/60">
            Focused on AI, Systems, and Scalable Applications
          </div>
        </div>
      </div>
    </footer>
  );
}

