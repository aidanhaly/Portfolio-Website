export default function WorkTermReport() {
  return (
    <section className="pt-8 md:pt-4 pb-20 px-1">
      <p className="eyebrow mb-2">Assignment</p>
      <h2 className="text-2xl md:text-3xl font-bold amber-text mb-6">
        Co-op Work Term Report
      </h2>

      <div className="panel">
        <div className="panel-header">
          <span>
            Work Term 1 (W-1) &middot; May 2026 to September 2026
          </span>
          <span>AMD &middot; Test &amp; Debug Engineer Co-op</span>
        </div>

        <div className="p-6 md:p-8 flex flex-col gap-10 text-sm leading-relaxed text-[color:var(--color-text)]">
          {/* Abstract / Introduction */}
          <div>
            <h3 className="amber-text font-bold mb-2 text-base">
              Abstract / Introduction
            </h3>
            <p>
              From May to September 2026, I completed my first co-op work
              term at AMD on the CSENA (Custom Software Engineering North
              America) team. During this term, I worked as a software
              developer on an internal AI assistant that can access internal
              information sources and users&apos; personal accounts to
              optimize various workflows. I spent the term doing genuine
              full-stack engineering: optimizing how I work with AI, owning
              features end-to-end, performing extensive testing, debugging
              production issues, and presenting completed work to my team
              and leadership.
            </p>

            <figure className="mt-4 rounded overflow-hidden border border-[color:var(--color-border)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/IMG_3971.jpg"
                alt="The incoming class of AMD interns"
                className="w-full h-auto block"
              />
              <figcaption className="px-3 py-2 text-xs text-[color:var(--color-text-dim)] border-t border-[color:var(--color-border)]">
                The incoming class of AMD interns, gathered in the atrium of
                AMD&apos;s Markham office at the start of the term, May 2026.
              </figcaption>
            </figure>
          </div>

          {/* About the employer */}
          <div>
            <h3 className="amber-text font-bold mb-2 text-base">
              About the Employer
            </h3>
            <p>
              AMD (Advanced Micro Devices) is a global semiconductor company
              designing CPUs, GPUs, and AI accelerators. This term I worked
              on the CSENA (Custom Software Engineering North America) team,
              building AI-assisted software for other AMD teams and working
              on the software and AI side of the business.
            </p>

            <figure className="mt-4 rounded overflow-hidden border border-[color:var(--color-border)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/team-photo.jpg"
                alt="The team I worked with at AMD"
                className="w-full h-auto block"
              />
              <figcaption className="px-3 py-2 text-xs text-[color:var(--color-text-dim)] border-t border-[color:var(--color-border)]">
                The CSENA team I worked with, photographed at AMD&apos;s
                office in July 2026.
              </figcaption>
            </figure>
          </div>

          {/* Goals */}
          <div>
            <h3 className="amber-text font-bold mb-2 text-base">
              Goals &amp; Learning Outcomes
            </h3>

            <blockquote className="manager-quote">
              &ldquo;Aidan has made excellent progress toward achieving his
              work-term learning goals. He has become a highly effective
              contributor within our agile development team&hellip;
              Overall, Aidan has met or exceeded his learning goals for this
              evaluation period.&rdquo;
              <cite>Manager, overall term evaluation</cite>
            </blockquote>

            <div className="flex flex-col gap-7 mt-5">
              {/* Goal 1 */}
              <div>
                <p className="font-semibold amber-text mb-1">
                  1. Teamwork
                </p>
                <p className="text-[color:var(--color-text-dim)] mb-2">
                  Actively contribute as a collaborative team member within a
                  Scrum environment: attend planning meetings, stay active in
                  team chats, and volunteer for tasks rather than waiting to
                  be assigned them.
                </p>
                <p>
                  I attended every weekly team sync and took part in our
                  Scrum sprints all term, presenting features and running
                  sprint demos, and volunteering for multiple features rather
                  than waiting to be assigned work. Partway through the term
                  I transitioned from working directly under my manager to
                  collaborating directly with the project&apos;s architect,
                  based in China, which meant navigating a cross-regional
                  working relationship for the first time.
                </p>
                <blockquote className="manager-quote">
                  &ldquo;He collaborates effectively with fellow developers,
                  project managers, and stakeholders&hellip; he established
                  strong working relationships and demonstrated
                  professionalism, responsiveness, and adaptability. He
                  contributes positively to team discussions and consistently
                  demonstrates respect, openness, and a collaborative
                  mindset.&rdquo;
                  <cite>Manager feedback</cite>
                </blockquote>
              </div>

              {/* Goal 2 */}
              <div>
                <p className="font-semibold amber-text mb-1">
                  2. Written Communication
                </p>
                <p className="text-[color:var(--color-text-dim)] mb-2">
                  Maintain clear, professional documentation of my
                  contributions throughout the term, via a personal log of
                  tasks completed, bugs found/resolved, and test cases
                  written.
                </p>
                <p>
                  Yes, I kept a weekly log of my contributions to the
                  codebase, along with general notes on things I was
                  learning, for the entire term with no gaps. That same habit
                  carried into my actual code, too: my manager specifically
                  noted that I maintained well-documented code.
                </p>
              </div>

              {/* Goal 3 */}
              <div>
                <p className="font-semibold amber-text mb-1">
                  3. Technological Literacy
                </p>
                <p className="text-[color:var(--color-text-dim)] mb-2">
                  Build practical fluency with AI-powered coding tools and
                  incorporate them into day-to-day engineering and testing
                  workflows.
                </p>
                <p>
                  The tools I used regularly were Claude, AMD&apos;s internal
                  chatbot, and Rovo, for generating code, accelerating
                  implementation, reviewing my own work, and getting oriented
                  in unfamiliar parts of the codebase.
                </p>
                <blockquote className="manager-quote">
                  &ldquo;Rather than accepting generated solutions blindly,
                  he carefully evaluates, validates, and improves the
                  generated code to ensure correctness and
                  maintainability&hellip; His adoption of modern AI-assisted
                  development workflows enabled him to accelerate
                  implementation while maintaining quality, allowing him to
                  contribute at a level that exceeded typical co-op student
                  expectations.&rdquo;
                  <cite>Manager feedback</cite>
                </blockquote>
              </div>

              {/* Goal 4 */}
              <div>
                <p className="font-semibold amber-text mb-1">
                  4. Problem Solving
                </p>
                <p className="text-[color:var(--color-text-dim)] mb-2">
                  Build confidence owning a problem end-to-end: independently
                  identify at least two problems or inefficiencies in the
                  project and follow through on investigating, proposing, and
                  resolving them without being assigned to do so.
                </p>
                <ul className="list-disc list-inside space-y-1.5">
                  <li>
                    When our tool was released to the broader organization, a
                    serious issue surfaced that blocked users from accessing
                    a vital information source, due to an authentication
                    failure. I identified the root cause as a networking and
                    firewall issue and took it through to a timely fix.
                  </li>
                  <li>
                    Separately, I identified a gap in how the assistant
                    pulled from certain information sources: it needed active
                    polling rather than relying on push updates. I researched
                    viable approaches given our architecture and IT
                    constraints, presented my findings to the team, and
                    implemented the polling solution myself.
                  </li>
                </ul>
                <blockquote className="manager-quote">
                  &ldquo;He stepped up and assumed greater ownership of his
                  work without requiring significant direction. He actively
                  identifies opportunities for improvement, proposes
                  solutions, and follows through to implementation&hellip; he
                  communicates concerns early, provides clear status updates,
                  and works collaboratively with the team to identify
                  solutions.&rdquo;
                  <cite>Manager feedback</cite>
                </blockquote>
              </div>

              {/* Goal 5 */}
              <div>
                <p className="font-semibold amber-text mb-1">
                  5. Oral Communication
                </p>
                <p className="text-[color:var(--color-text-dim)] mb-2">
                  Develop the habit of asking clear, well-formed, timely
                  questions during meetings and one-on-ones, to maximize
                  learning and minimize miscommunication.
                </p>
                <p>
                  It became second nature. I had one-on-one calls with the
                  architect multiple times a week on top of our weekly syncs,
                  and I ran the sprint demos myself, which meant fielding
                  questions live in front of the team.
                </p>
                <blockquote className="manager-quote">
                  &ldquo;Communication is one of Aidan&apos;s strongest
                  professional strengths. He communicates clearly and
                  effectively with both technical and non-technical
                  audiences&hellip; He provides timely updates on progress,
                  raises concerns early when risks or blockers arise, and
                  actively seeks clarification when needed.&rdquo;
                  <cite>Manager feedback</cite>
                </blockquote>
              </div>
            </div>
          </div>

          {/* Job description */}
          <div>
            <h3 className="amber-text font-bold mb-2 text-base">
              Job Description
            </h3>
            <p>
              Though my official title stayed Test &amp; Debug Engineer
              Co-op, this term I was staffed as a software developer on an
              internal AI assistant that pulls context from project-tracking
              and documentation tools plus company calendar and email, runs
              it through an internal LLM service, and publishes results back
              out automatically. It&apos;s now used by roughly 200 people
              internally. I owned features end-to-end: API client,
              business logic, the interface the AI model calls, and the
              automated tests for each. Across the term I contributed
              roughly 15,000 net lines of code and tests, split close to
              evenly between production code and test coverage, and fixed a
              number of production reliability bugs, including race
              conditions, silently-failing background jobs, and
              authentication edge cases. Coming in, I already understood
              software system design from my coursework, but Node.js, REST
              APIs, OAuth token-refresh flows, CI/CD pipeline internals, and
              multi-agent LLM tool-calling design were all new, and I
              learned them entirely on the job.
            </p>
          </div>

          {/* Conclusions */}
          <div>
            <h3 className="amber-text font-bold mb-2 text-base">
              Conclusions
            </h3>
            <p>
              By the end of the term, the assistant I contributed to was
              already supporting roughly 200 people&apos;s daily workflows at
              AMD, with my own work accounting for approximately 15,000
              lines split between production code and its test coverage,
              alongside several significant production bugs I diagnosed and
              resolved. The technical stack was almost entirely new to me:
              my coursework had prepared me for system design, but Node.js,
              REST APIs, OAuth, CI/CD pipelines, and coordinating multiple AI
              agents through tool-calling were all skills I developed on the
              job. On the professional side, my manager&apos;s evaluation
              confirmed that I met all five of my learning goals, spanning
              effective collaboration within a Scrum team, clear and
              proactive communication, and disciplined, judgment-driven use
              of AI development tools.
            </p>
          </div>

          {/* Acknowledgments */}
          <div>
            <h3 className="amber-text font-bold mb-2 text-base">
              Acknowledgments
            </h3>
            <p>
              I&apos;d like to thank my manager and mentor, Sin Chi, for the
              opportunity to work on this project and for the guidance,
              confidence, and continued support they provided throughout the
              term. I&apos;m also grateful to my whole team, who made this
              work term a genuinely great social and friendly experience,
              and to the intern friends I made along the way.
            </p>
          </div>
        </div>

        <div className="px-6 md:px-8 pb-6 flex flex-wrap gap-2">
          <span className="tag">AMD</span>
          <span className="tag">AI / LLM</span>
          <span className="tag">Node.js</span>
          <span className="tag">Full-Stack</span>
          <span className="tag">Co-op</span>
        </div>
      </div>
    </section>
  );
}
