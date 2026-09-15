const links = [
  {
    label: "GitHub",
    href: "https://github.com/aidanhaly",
    description: "See my code",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/aidan-haly-42691632b",
    description: "Connect with me",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    label: "itch.io",
    href: "https://aidanhaly.itch.io",
    description: "Play my games",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M3.13 1.338C2.08 1.96.02 4.328 0 4.95v1.03c0 1.303 1.22 2.45 2.325 2.45 1.33 0 2.436-1.102 2.436-2.41 0 1.308 1.07 2.41 2.4 2.41 1.328 0 2.362-1.102 2.362-2.41 0 1.308 1.106 2.41 2.435 2.41h.024c1.33 0 2.436-1.102 2.436-2.41 0 1.308 1.034 2.41 2.363 2.41 1.33 0 2.4-1.102 2.4-2.41 0 1.308 1.107 2.41 2.436 2.41C22.78 8.43 24 7.283 24 5.98V4.95c-.02-.622-2.08-2.99-3.13-3.612C19.3.596 4.28.596 3.13 1.338zM8.5 10.5v1.5H6v1.5H4.5V15H3v1.5H1.5V18H3v1.5h1.5v1.5h15v-1.5H21V18h1.5v-1.5H21V15h-1.5v-1.5H18V12h-2.5v-1.5h-7z" />
      </svg>
    ),
  },
  {
    label: "Email",
    href: "mailto:ahaly@uoguelph.ca",
    description: "ahaly@uoguelph.ca",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
];

export default function Contact() {
  return (
    <section className="pt-8 md:pt-4 pb-32 md:pb-24 px-1">
      <p className="eyebrow mb-2">Say hello</p>
      <h2 className="text-2xl md:text-3xl font-bold amber-text mb-4">
        Get in Touch
      </h2>
      <p className="text-[color:var(--color-text-dim)] leading-relaxed mb-8 max-w-lg text-sm">
        I&apos;m always open to interesting conversations, collaboration
        opportunities, or just a good tech chat. Reach out through any of
        these channels.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {links.map((l) => (
          <a
            key={l.label}
            href={l.href}
            target={l.href.startsWith("mailto") ? undefined : "_blank"}
            rel="noopener noreferrer"
            className="panel panel-hover flex items-center gap-4 p-5 text-left group"
          >
            <span className="text-[color:var(--color-amber)] group-hover:text-[color:var(--color-amber-bright)] transition-colors">
              {l.icon}
            </span>
            <div>
              <p className="font-semibold text-sm">{l.label}</p>
              <p className="text-[color:var(--color-text-dim)] text-xs">
                {l.description}
              </p>
            </div>
            <span className="ml-auto text-[color:var(--color-text-dim)] group-hover:text-[color:var(--color-amber)] transition-colors text-lg">
              →
            </span>
          </a>
        ))}
      </div>

      <div className="mt-16 text-[color:var(--color-text-dim)] text-xs">
        Built with Next.js &amp; Tailwind &middot; Aidan Haly &copy; 2026
      </div>
    </section>
  );
}
