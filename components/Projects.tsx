const projects = [
  {
    title: "Virtual Pet Game",
    year: "2025",
    description:
      "A pet simulation game built in Lua using the PICO-8 fantasy console engine. Features animation sequences, particle effects, and a full stat-tracking system.",
    tags: ["Lua", "PICO-8", "Game Dev"],
    link: "https://aidanhaly.itch.io",
    linkLabel: "Play on itch.io",
    emoji: "🐾",
  },
  {
    title: "Remote-Control Car",
    year: "2024",
    description:
      "Collaborated to design and build a Wi-Fi–controlled car operated through a fully custom mobile app, featuring multiple control modes and a sign-in system.",
    tags: ["Mobile App", "Robotics", "Electronics", "IoT"],
    link: null,
    emoji: "🚗",
  },
  {
    title: "Music Playlist Manager",
    year: "2025",
    description:
      "A menu-driven C program using linked lists and file I/O to manage music playlists. Demonstrates solid understanding of data structures through real-world implementation.",
    tags: ["C", "Data Structures", "File I/O"],
    link: "https://github.com/aidanhaly",
    linkLabel: "GitHub",
    emoji: "🎵",
  },
  {
    title: "KNN Animal Classifier",
    year: "2025",
    description:
      "Implemented a K-Nearest Neighbors algorithm in C to classify animals based on 16 binary features. A ground-up ML implementation exploring core algorithmic concepts.",
    tags: ["C", "Machine Learning", "Algorithms"],
    link: "https://github.com/aidanhaly",
    linkLabel: "GitHub",
    emoji: "🧠",
  },
  {
    title: "Futuristic City (Java)",
    year: "2023",
    description:
      "An animated futuristic cityscape using Java graphics with OOP principles. Dynamic sky, water, lights, and ferris wheel, all interactive via user input.",
    tags: ["Java", "OOP", "Graphics", "Animation"],
    link: "https://github.com/aidanhaly",
    linkLabel: "GitHub",
    emoji: "🌆",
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
            className={`panel panel-hover p-6 flex flex-col gap-4 ${
              i === 0 ? "md:col-span-2" : ""
            }`}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-2xl">{p.emoji}</span>
                <h3 className="text-lg font-bold amber-text mt-2">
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
        ))}
      </div>
    </section>
  );
}
