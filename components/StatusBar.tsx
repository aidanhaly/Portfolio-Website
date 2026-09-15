"use client";

import { usePathname } from "next/navigation";

const pageNames: Record<string, string> = {
  "/": "Profile & About",
  "/report": "Co-op Work Term Report",
  "/projects": "Projects",
  "/contact": "Contact",
};

export default function StatusBar() {
  const pathname = usePathname();
  const current = pageNames[pathname] ?? "Personal Website";

  return (
    <div className="fixed bottom-0 left-0 right-0 md:left-56 z-30 border-t border-[color:var(--color-border)] bg-[color:var(--color-bg)]/95 backdrop-blur-sm">
      <div className="px-4 md:px-8 py-2 flex items-center justify-between text-[0.65rem] tracking-wide text-[color:var(--color-text-dim)] overflow-x-auto whitespace-nowrap">
        <span className="hidden sm:inline">
          <span className="text-[color:var(--color-amber)]">[↑/↓]</span>{" "}
          Scroll &nbsp;&nbsp;
          <span className="text-[color:var(--color-amber)]">[R]</span>{" "}
          Report &nbsp;&nbsp;
          <span className="text-[color:var(--color-amber)]">[P]</span>{" "}
          Projects &nbsp;&nbsp;
          <span className="text-[color:var(--color-amber)]">[C]</span>{" "}
          Contact &nbsp;&nbsp;
          <span className="text-[color:var(--color-amber)]">[G]</span> GitHub
        </span>
        <span className="sm:hidden">{current}</span>
        <span className="text-[color:var(--color-amber)]">@aidanhaly</span>
      </div>
    </div>
  );
}
