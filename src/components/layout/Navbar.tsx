"use client";

import { Menu, X } from "lucide-react";
import { useState } from "react";

import { navigation } from "@/data/navigation";
import { cn } from "@/lib/utils";

type NavbarProps = {
  compact?: boolean;
};

export function Navbar({ compact = false }: NavbarProps) {
  const [open, setOpen] = useState(false);

  return (
    <nav className="flex items-center">
      <div className="hidden items-center gap-1 lg:flex">
        {navigation.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className={cn(
              "rounded-full px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 hover:text-[var(--color-blue)]",
              compact && "text-white/78 hover:bg-white/10 hover:text-white",
            )}
          >
            {item.label}
          </a>
        ))}
      </div>

      <button
        type="button"
        className={cn(
          "inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-[var(--color-navy)] lg:hidden",
          compact && "border-white/15 text-white",
        )}
        aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        {open ? <X size={20} /> : <Menu size={20} />}
      </button>

      {open ? (
        <div className="absolute left-4 right-4 top-20 rounded-2xl border border-white/70 bg-white p-3 shadow-2xl shadow-slate-950/20 lg:hidden">
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="block rounded-xl px-4 py-3 text-sm font-semibold text-[var(--color-navy)] transition hover:bg-slate-100"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </div>
      ) : null}
    </nav>
  );
}
