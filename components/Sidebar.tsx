"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

const GITHUB_URL = "https://github.com/aidanhaly";

const links = [
  {
    label: "Home",
    href: "/",
    icon: (
      <path d="M3 11.5 12 4l9 7.5M5 10v9a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1v-9" />
    ),
  },
  {
    label: "Work Term Report",
    href: "/report",
    icon: (
      <path d="M7 3h7l4 4v14a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Zm7 0v4h4M9 12h6M9 16h6M9 8h2" />
    ),
  },
  {
    label: "Projects",
    href: "/projects",
    icon: (
      <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z" />
    ),
  },
  {
    label: "Contact",
    href: "/contact",
    icon: (
      <path d="m3 6 8.5 6L20 6M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Z" />
    ),
  },
];

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey) return;

      const target = e.target as HTMLElement | null;
      if (target) {
        const tag = target.tagName;
        if (tag === "INPUT" || tag === "TEXTAREA" || target.isContentEditable) {
          return;
        }
      }

      switch (e.key.toLowerCase()) {
        case "r":
          router.push("/report");
          break;
        case "p":
          router.push("/projects");
          break;
        case "c":
          router.push("/contact");
          break;
        case "g":
          window.open(GITHUB_URL, "_blank", "noopener,noreferrer");
          break;
        case "m":
          setOpen((o) => !o);
          break;
        case "escape":
          setOpen(false);
          break;
        default:
          break;
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [router]);

  return (
    <>
      {/* Mobile top bar */}
      <div className="md:hidden fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 py-3 bg-[color:var(--color-bg)]/95 border-b border-[color:var(--color-border)]">
        <Link href="/" className="font-display text-2xl amber-text tracking-wide">
          AH<span className="blink-cursor" />
        </Link>
        <button
          onClick={() => setOpen((o) => !o)}
          className="btn-bracket"
          aria-label="Toggle navigation"
          aria-expanded={open}
        >
          <span className="key">[</span>
          {open ? "ESC" : "M"}
          <span className="key">]</span> Menu
        </button>
      </div>

      {open && (
        <div className="md:hidden fixed top-[49px] left-0 right-0 z-40 panel border-t-0 rounded-none">
          <nav className="flex flex-col p-2">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className={`px-3 py-2.5 text-sm rounded ${
                  pathname === l.href
                    ? "amber-text bg-[color:var(--color-bg-elev-2)]"
                    : "text-[color:var(--color-text-dim)]"
                }`}
              >
                {l.label}
              </Link>
            ))}
          </nav>
        </div>
      )}

      {/* Desktop sidebar */}
      <aside className="hidden md:flex fixed top-0 left-0 h-screen w-56 flex-col border-r border-[color:var(--color-border)] bg-[color:var(--color-bg)] z-40">
        <Link
          href="/"
          className="font-display text-3xl amber-text tracking-wide px-6 pt-7 pb-1"
        >
          AIDAN HALY
          <span className="blink-cursor" />
        </Link>
        <p className="px-6 pb-6 text-[0.65rem] tracking-[0.2em] uppercase text-[color:var(--color-text-dim)]">
          Personal Website
        </p>

        <nav className="flex-1 flex flex-col gap-1 px-3">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded text-sm transition-colors ${
                pathname === l.href
                  ? "amber-text bg-[color:var(--color-bg-elev-2)] border border-[color:var(--color-border)]"
                  : "text-[color:var(--color-text-dim)] hover:text-[color:var(--color-amber)] border border-transparent"
              }`}
            >
              <svg
                className="w-4 h-4 shrink-0"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.6}
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                {l.icon}
              </svg>
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="px-6 py-5 border-t border-[color:var(--color-border)] text-[0.65rem] tracking-widest uppercase text-[color:var(--color-text-dim)]">
          build 2026.11
        </div>
      </aside>
    </>
  );
}
