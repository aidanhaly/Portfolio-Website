const skillGroups = [
  {
    label: "Languages",
    skills: ["C", "Java", "Python", "JavaScript", "Node.js", "Lua", "Assembly", "Bash", "HTML", "CSS"],
  },
  {
    label: "AI & Performance",
    skills: ["Ryzen AI", "NPU Deployment", "LLM Tool-Calling / Agents", "Prompt Engineering", "Benchmarking", "KPI Analysis"],
  },
  {
    label: "Web & APIs",
    skills: ["REST API Design", "OAuth 2.0", "Microsoft Graph API", "Atlassian REST APIs", "Webhook & Polling Architecture"],
  },
  {
    label: "Tools & Platforms",
    skills: ["GitHub", "GitHub Actions", "JIRA", "Confluence", "Azure", "VS Code", "Eclipse", "Replit", "Linux", "Windows"],
  },
  {
    label: "Testing & QA",
    skills: ["Unit Testing (Jest)", "End-to-End Testing", "Automated Test Scripting", "Bug Reproduction", "CRB Troubleshooting", "Hardware Debugging"],
  },
  {
    label: "Systems & OS",
    skills: ["Windows", "Linux", "BIOS Updates", "Driver Installation", "Hardware Troubleshooting"],
  },
  {
    label: "Relevant Coursework",
    skills: ["Data Structures & Algorithms", "Microcomputing", "Object-Oriented Programming", "Linear Algebra"],
  },
];

export default function About() {
  return (
    <section className="pt-14 md:pt-16 pb-20 px-1">
      <p className="eyebrow mb-2">Who I am</p>
      <h2 className="text-2xl md:text-3xl font-bold amber-text mb-8">
        About Me
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        {/* Bio */}
        <div className="panel p-6 space-y-4 text-sm text-[color:var(--color-text)] leading-relaxed">
          <p>
            I&apos;m currently on a{" "}
            <span className="amber-text font-medium">16-month co-op</span>{" "}
            with <span className="amber-text font-medium">AMD</span>, most
            recently as a software developer on the CSENA team, building
            features for an internal AI assistant now used by roughly{" "}
            <span className="amber-text font-medium">200 people</span>. I
            came in without Node.js, REST API, or OAuth experience and
            picked all of it up on the job, shipping around 15,000 lines of
            production code and tests. My manager&apos;s term-end
            evaluation confirmed I met all five of my formal learning
            goals, spanning teamwork, communication, and independent
            problem-solving.
          </p>
          <p>
            I&apos;m a Computer Science student at the{" "}
            <span className="amber-text font-medium">
              University of Guelph
            </span>
            , specializing in Artificial Intelligence, with a 91% average
            and a spot on the{" "}
            <span className="amber-text font-medium">
              Dean&apos;s Honour List
            </span>
            .
          </p>
          <p>
            Outside of that, I build games and tinker with hardware for
            fun. I previously led the programming division of my high
            school robotics club and spent three summers as a camp
            counselor at Evolve Camps, both of which shaped how I
            communicate and lead within a team today.
          </p>

          <div className="pt-2 flex flex-col gap-2 text-xs border-t border-[color:var(--color-border)] mt-2 pt-4">
            <div className="flex items-center gap-3">
              <span className="text-[color:var(--color-amber)]">&gt;</span>
              <span className="text-[color:var(--color-text-dim)]">school</span>
              <span>University of Guelph, CS Co-op</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-[color:var(--color-amber)]">&gt;</span>
              <span className="text-[color:var(--color-text-dim)]">role</span>
              <span>Software Developer @ AMD (CSENA)</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-[color:var(--color-amber)]">&gt;</span>
              <span className="text-[color:var(--color-text-dim)]">focus</span>
              <span>AI, Full-Stack, Systems</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-[color:var(--color-amber)]">&gt;</span>
              <span className="text-[color:var(--color-text-dim)]">email</span>
              <a href="mailto:ahaly@uoguelph.ca" className="amber-text hover:underline">
                ahaly@uoguelph.ca
              </a>
            </div>
          </div>
        </div>

        {/* Skills */}
        <div id="skills" className="panel p-6">
          <div className="columns-1 sm:columns-2 gap-6">
            {skillGroups.map((g) => (
              <div key={g.label} className="mb-6 break-inside-avoid">
                <p className="text-xs font-bold amber-text tracking-widest uppercase mb-3">
                  {g.label}
                </p>
                <div className="flex flex-wrap gap-2">
                  {g.skills.map((s) => (
                    <span key={s} className="tag">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
