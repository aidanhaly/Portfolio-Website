import Link from "next/link";

export default function ProfileCard() {
  return (
    <section className="pt-8 md:pt-4">
      <p className="eyebrow mb-2">Profile</p>

      <div className="panel fade-up fade-up-delay-1 overflow-hidden">
        <div className="p-6 md:p-8 flex flex-col sm:flex-row gap-6">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/headshot-pixel.png"
            alt="Aidan Haly"
            className="shrink-0 w-24 h-24 sm:w-28 sm:h-28 rounded border border-[color:var(--color-border)] object-cover"
            style={{ imageRendering: "pixelated" }}
          />

          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h1 className="text-xl sm:text-2xl font-bold amber-text">
                @aidanhaly
                <span className="blink-cursor" />
              </h1>
              <p className="text-xs text-[color:var(--color-text-dim)]">
                Est. 2023 &middot; Univ. of Guelph
              </p>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-[color:var(--color-text)]">
              CS student, AI specialization &middot; Software Developer
              Co-op <span className="amber-text">@ AMD</span>. Building
              an internal AI assistant used by 200+ people, and its
              integration with AMD&apos;s project-management web app.
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              <Link href="/report" className="btn-bracket btn-bracket-primary">
                <span className="key">[R]</span> Read Report
              </Link>
              <Link href="/projects" className="btn-bracket">
                <span className="key">[P]</span> Projects
              </Link>
              <Link href="/contact" className="btn-bracket">
                <span className="key">[C]</span> Contact
              </Link>
              <a
                href="https://github.com/aidanhaly"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-bracket"
              >
                <span className="key">[G]</span> GitHub
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
