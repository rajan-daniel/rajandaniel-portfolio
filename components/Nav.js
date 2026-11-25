"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { nav, site } from "../data";

export default function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <nav className="relative z-[2] border-b border-line xl:sticky xl:top-0 xl:flex xl:h-screen xl:w-[260px] xl:shrink-0 xl:flex-col xl:self-start xl:border-b-0 xl:border-r">
      <div className="flex h-16 items-center justify-between px-5 xl:h-auto xl:px-3.5 xl:pb-6 xl:pt-5">
        <Link href="/" className="flex items-center gap-3">
          <span className="grid h-10 w-10 shrink-0 place-items-center bg-accent text-[16px] font-bold leading-none text-black">
            {site.initials}
          </span>
          <span>
            <span className="block text-[16px] font-bold leading-tight text-fg">{site.name}</span>
            <span className="block font-mono text-[11px] leading-[1.2] text-faint">{site.role}</span>
          </span>
        </Link>
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className="border border-line-strong bg-surface-2 px-4 py-2 font-mono text-[12px] font-bold uppercase tracking-[.1em] text-soft xl:hidden"
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      <div className={`${open ? "flex" : "hidden"} flex-col gap-1 px-2 pb-5 xl:flex xl:px-3.5 xl:pb-0`}>
        {nav.map(({ label, href }, i) => {
          const active = pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));

          return (
            <Link
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className={`flex h-12 min-w-0 items-center gap-3 border px-3 ${active ? "border-line-strong bg-surface-2 text-fg" : "border-transparent text-muted hover:text-fg"}`}
            >
              <span className={`font-mono text-[12px] font-bold ${active ? "text-accent" : "text-faint"}`}>{String(i + 1).padStart(2, "0")}</span>
              <span className="truncate text-[16px] font-semibold">{label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
