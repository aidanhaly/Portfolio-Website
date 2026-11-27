const projects = [
  {
    title: "Rockbox Racing Plugin",
    year: "2026",
    description:
      "A pseudo-3D, OutRun-style racing game built from scratch in fixed-point C (no FPU) as a Rockbox firmware plugin for the SanDisk Sansa e200v2, an ARM-based handheld. Includes a perspective road renderer, curve physics, scroll-wheel steering and a full ARM cross-compilation toolchain.",
    tags: ["C", "Fixed-Point Math", "Embedded Systems", "ARM Cross-Compilation", "Rockbox"],
    video: "/projects/rockbox-racing.mp4",
    videoLabel: "Gameplay of the Rockbox racing plugin on a Sansa e200v2: a pseudo-3D road curving toward the horizon",
  },
  {
    title: "LiftLog: Workout Tracker PWA",
    year: "2025",
    description:
      "An offline-first progressive web app that replaced a shared family workout spreadsheet. Features PR detection, \"ghost\" weights from previous sessions, sparklines, a calendar heat map and service-worker caching, plus a Python parser that imported years of historical data.",
    tags: ["JavaScript", "PWA", "Supabase", "Python"],
  },
  {
    title: "Round Robin CPU Process Scheduler",
    year: "2026",
    description:
      "A CPU process scheduler simulating time-slicing and context switching, with queue-based data structures for process management.",
    tags: ["C", "Operating Systems", "Data Structures"],
  },
  {
    title: "KNN Animal Classifier",
    year: "2025",
    description:
      "Implemented a K-Nearest Neighbors algorithm in C to classify animals based on 16 binary features. A ground-up ML implementation exploring core algorithmic concepts.",
    tags: ["C", "Machine Learning", "Algorithms"],
  },
  {
    title: "Virtual Pet Game",
    year: "2025",
    description:
      "A pet simulation game built in Lua using the PICO-8 fantasy console engine. Features animation sequences, particle effects, and a full stat-tracking system.",
    tags: ["Lua", "PICO-8", "Game Dev"],
    link: "https://aidanhaly.itch.io",
    linkLabel: "Play on itch.io",
  },
  {
    title: "Music Playlist Manager",
    year: "2025",
    description:
      "A menu-driven C program using linked lists and file I/O to manage music playlists. Demonstrates solid understanding of data structures through real-world implementation.",
    tags: ["C", "Data Structures", "File I/O"],
  },
  {
    title: "Remote-Control Car",
    year: "2024",
    description:
      "Collaborated to design and build a Wi-Fi–controlled car operated through a fully custom mobile app, featuring multiple control modes and a sign-in system.",
    tags: ["Mobile App", "Robotics", "Electronics", "IoT"],
  },
  {
    title: "Futuristic City (Java)",
    year: "2023",
    description:
      "An animated futuristic cityscape using Java graphics with OOP principles. Dynamic sky, water, lights, and ferris wheel, all interactive via user input.",
    tags: ["Java", "OOP", "Graphics", "Animation"],
  },
];

export default function Projects() {
  return (
    <section className="pt-8 md:pt-4 pb-20 px-1">
      <p className="eyebrow mb-2">What I&apos;ve built</p>
      <h2 className="text-2xl md:text-3xl font-bold amber-text mb-8">
        Projects
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {projects.map((p, i) => (
          <div
            key={i}
            className={`panel panel-hover p-6 flex flex-col sm:flex-row gap-6 ${
              i === 0 ? "md:col-span-2" : ""
            }`}
          >
            {p.video && (
              <video
                src={p.video}
                aria-label={p.videoLabel}
                autoPlay
                muted
                loop
                playsInline
                className="h-72 w-auto self-start shrink-0 rounded border border-[color:var(--color-border)]"
              />
            )}
            <div className="flex-1 min-w-0 flex flex-col gap-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-lg font-bold amber-text">
                    {p.title}
                  </h3>
                  <p className="text-xs text-[color:var(--color-text-dim)]">
                    {p.year}
                  </p>
                </div>
                {p.link && (
                  <a
                    href={p.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-bracket shrink-0 text-xs"
                  >
                    {p.linkLabel} →
                  </a>
                )}
              </div>
              <p className="text-[color:var(--color-text)] text-sm leading-relaxed">
                {p.description}
              </p>
              <div className="flex flex-wrap gap-2 mt-auto">
                {p.tags.map((t) => (
                  <span key={t} className="tag">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
