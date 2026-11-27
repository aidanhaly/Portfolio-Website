const skillGroups = [
  {
    label: "Languages",
    skills: ["C", "Java", "Python", "JavaScript", "TypeScript", "SQL", "Lua", "Assembly", "Bash", "HTML/CSS"],
  },
  {
    label: "Frameworks",
    skills: ["Node.js/Express", "Vue 3/Nuxt", "FastAPI"],
  },
  {
    label: "AI & Performance",
    skills: ["LLM tool-calling and agents", "Multi-agent orchestration", "MCP", "Prompt engineering", "Ryzen AI NPU deployment", "Benchmarking"],
  },
  {
    label: "Web, Cloud & APIs",
    skills: ["REST API design", "OAuth 2.0", "Microsoft Graph API", "Microsoft Entra ID", "SharePoint", "Azure App Service", "Atlassian REST APIs", "Webhook and polling architecture"],
  },
  {
    label: "Testing & QA",
    skills: ["Jest (built a 3,000-test suite)", "Vitest", "pytest", "End-to-end testing", "Test automation", "Bug reproduction", "Hardware debugging"],
  },
  {
    label: "Tools",
    skills: ["Git/GitHub", "GitHub Actions", "JIRA", "Confluence", "VS Code", "Postman", "Linux", "Windows"],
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
            picked all of it up on the job. Since then I&apos;ve designed
            and built the assistant&apos;s integration with AMD&apos;s
            project-management web app, from the secure service-to-service
            connection between the two to the chat panel inside it,
            shipping around{" "}
            <span className="amber-text font-medium">15,000 lines</span> of
            production code and tests, and building the test suite from
            scratch to about{" "}
            <span className="amber-text font-medium">3,000 tests</span>. My
            mentor&apos;s term-end evaluation confirmed I met all five
            of my formal learning goals, spanning teamwork, communication,
            and independent problem-solving.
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
            </span>{" "}
            in both first and second year.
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
