import { Link, useLocation } from "react-router-dom";
import { useTheme } from "../../context/ThemeContext";

function Icon({ children, size = 22 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

const programmes = [
  {
    id: "frontend",
    title: "Frontend Development",
    category: "Web Development",
    modules: 28,
    description:
      "Learn to build responsive, accessible and interactive websites.",
    skills: ["HTML", "CSS", "JavaScript", "React", "Bootstrap"],
    accent: "from-blue-500 to-sky-400",
    icon: (
      <>
        <path to="/Learning/frontend" />
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <path d="M3 9h18M8 6.5h.01M11 6.5h.01" />
        <path d="m9 13-2 2 2 2m6-4 2 2-2 2m-2-5-2 6" />
      </>
    ),
  },
  {
    id: "backend",
    title: "Backend Development",
    category: "Software Development",
    modules: 26,
    description: "Understand servers, databases, APIs and application logic.",
    skills: ["Node.js", "Express", "PostgreSQL", "APIs"],
    accent: "from-indigo-500 to-violet-400",
    icon: (
      <>
        <path to="/Learning/backend" />
        <rect x="3" y="4" width="18" height="6" rx="2" />
        <rect x="3" y="14" width="18" height="6" rx="2" />
        <path d="M7 7h.01M7 17h.01M11 7h6m-6 10h6" />
      </>
    ),
  },
  {
    id: "fullstack",
    title: "Full-Stack Development",
    category: "Complete Web Development",
    modules: 21,
    description:
      "Combine frontend and backend skills to build complete applications.",
    skills: ["Frontend", "Backend", "Databases", "DevOps"],
    accent: "from-cyan-500 to-blue-500",
    icon: (
      <>
        <path to="/Learning/fullstack" />
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <path d="M3 9h18M12 9v11M7 6.5h.01M10 6.5h.01" />
      </>
    ),
  },
  {
    id: "cybersecurity",
    title: "Cybersecurity",
    category: "Digital Security",
    modules: 22,
    description:
      "Explore digital security, threats, defensive practices and safe systems.",
    skills: ["Security Basics", "Networking", "Linux", "Defence"],
    accent: "from-emerald-500 to-teal-400",
    icon: (
      <>
        <path to="/Learning/cybersecurity" />
        <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />
        <path d="m9 12 2 2 4-4" />
      </>
    ),
  },
  {
    id: "ai-automation",
    title: "AI Automation",
    category: "Artificial Intelligence",
    modules: 24,
    description:
      "Learn how AI tools and automation workflows can solve practical problems.",
    skills: ["AI Tools", "Automation", "Workflows", "Integrations"],
    accent: "from-fuchsia-500 to-purple-400",
    icon: (
      <>
        <path to="/Learning/ai-automation" />
        <path d="M12 3v3m0 12v3M3 12h3m12 0h3" />
        <path d="m5.6 5.6 2.1 2.1m8.6 8.6 2.1 2.1m0-12.8-2.1 2.1m-8.6 8.6-2.1 2.1" />
        <circle cx="12" cy="12" r="5" />
      </>
    ),
  },
];

const navigationItems = [
  {
    to: "/dashboard",
    label: "Dashboard",
    icon: (
      <>
        <path d="m3 10 9-7 9 7" />
        <path d="M5 9v11h14V9" />
        <path d="M9 20v-6h6v6" />
      </>
    ),
  },
  {
    to: "/learning",
    label: "Learning",
    icon: (
      <>
        <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21V5.5Z" />
        <path d="M8 7h8M8 10h6" />
      </>
    ),
  },
  {
    to: "/notifications",
    label: "Notifications",
    icon: (
      <>
        <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
        <path d="M10 21h4" />
      </>
    ),
  },
  {
    to: "/profile",
    label: "Profile",
    icon: (
      <>
        <circle cx="12" cy="8" r="4" />
        <path d="M5 21a7 7 0 0 1 14 0" />
      </>
    ),
  },
];

function StudentLearningPage() {
  const { pathname } = useLocation();
  const { theme } = useTheme();
  const dark = theme === "dark";

  const heading = dark ? "text-slate-100" : "text-[#172B43]";
  const muted = dark ? "text-slate-400" : "text-[#526477]";

  const cardStyle = dark
    ? "border-slate-700/80 bg-gradient-to-br from-[#1c2d43] via-[#20364f] to-[#294563]"
    : "border-white/80 bg-gradient-to-br from-white via-[#F1F3F2] to-[#DCE5EF]";

  const activeIndex = pathname.startsWith("/learning") ? 1 : 0;

  return (
    <main
      className={`min-h-screen overflow-x-hidden px-4 pb-32 pt-6 transition-colors duration-300 sm:px-6 lg:px-10 ${
        dark
          ? "bg-linear-to-br from-[#101a2b] via-[#142238] to-[#1b2c42] text-slate-100"
          : "bg-linear-to-br from-[#DCE5EF] via-[#E5EBF2] to-[#C8D7E7] text-[#172B43]"
      }`}
    >
      <div className="mx-auto max-w-6xl">
        <header className="mb-8">
          <Link
            to="/dashboard"
            className={`mb-7 inline-flex items-center gap-2 text-sm font-semibold ${
              dark ? "text-blue-200" : "text-[#24466B]"
            }`}
          >
            <Icon size={18}>
              <path d="m15 18-6-6 6-6" />
            </Icon>
            Dashboard
          </Link>

          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className={`text-xs font-semibold tracking-[0.18em] ${muted}`}>
                AAT TECH ACADEMY
              </p>
              <h1 className={`mt-2 text-3xl font-bold sm:text-4xl ${heading}`}>
                My Learning
              </h1>
              <p className={`mt-3 max-w-xl text-sm leading-6 ${muted}`}>
                Explore your programmes and continue building practical
                technology skills, one module at a time.
              </p>
            </div>

            <div className={`rounded-2xl border px-5 py-4 ${cardStyle}`}>
              <p className={`text-xs ${muted}`}>Available programmes</p>
              <p className={`mt-1 text-2xl font-bold ${heading}`}>05</p>
            </div>
          </div>
        </header>

        <section
          className={`mb-8 rounded-[28px] border p-6 shadow-sm sm:p-8 ${cardStyle}`}
        >
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br from-[#24466B] to-[#3B82F6] text-white">
              <Icon size={28}>
                <path d="M12 3v12m-5-5 5 5 5-5" />
                <path d="M5 17v3h14v-3" />
              </Icon>
            </div>

            <div className="flex-1">
              <h2 className={`text-lg font-bold ${heading}`}>
                Your learning journey starts here
              </h2>
              <p className={`mt-2 text-sm leading-6 ${muted}`}>
                Choose a programme to explore its learning path. Your actual
                progress will appear here when student learning records are
                connected.
              </p>
            </div>

            <Link
              to="/Learning/Programmes"
              className="inline-flex shrink-0 items-center justify-center rounded-full bg-[#24466B] px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#315D89] focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2"
            >
              Explore Courses
            </Link>
          </div>
        </section>

        <section>
          <div className="mb-5">
            <h2 className={`text-xl font-bold ${heading}`}>Your Programmes</h2>
            <p className={`mt-1 text-sm ${muted}`}>
              Five practical technology learning paths.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            {programmes.map((programme) => (
              <article
                key={programme.id}
                className={`group flex flex-col overflow-hidden rounded-[26px] border shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl ${
                  dark
                    ? "border-slate-700/80 bg-[#1b2d43]"
                    : "border-white/80 bg-[#F1F3F2]"
                }`}
              >
                <div className={`h-1.5 bg-linear-to-r ${programme.accent}`} />

                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <div className="mb-5 flex items-start justify-between gap-3">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-linear-to-br ${programme.accent} text-white shadow-sm`}
                    >
                      <Icon size={25}>{programme.icon}</Icon>
                    </div>

                    <span
                      className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                        dark
                          ? "bg-slate-700 text-slate-300"
                          : "bg-[#DCE5EF] text-[#24466B]"
                      }`}
                    >
                      {programme.modules} Modules
                    </span>
                  </div>

                  <p
                    className={`text-xs font-semibold uppercase tracking-wider ${muted}`}
                  >
                    {programme.category}
                  </p>

                  <h3 className={`mt-2 text-xl font-bold ${heading}`}>
                    {programme.title}
                  </h3>

                  <p className={`mt-3 min-h-12 text-sm leading-6 ${muted}`}>
                    {programme.description}
                  </p>

                  <div className="mt-5">
                    <p className={`mb-3 text-xs font-semibold ${heading}`}>
                      Learning areas
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {programme.skills.map((skill) => (
                        <span
                          key={skill}
                          className={`rounded-lg px-2.5 py-1.5 text-xs ${
                            dark
                              ? "bg-slate-700/80 text-slate-300"
                              : "bg-white text-[#526477]"
                          }`}
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div
                    className={`mt-6 border-t pt-4 ${
                      dark ? "border-slate-700" : "border-[#DCE5EF]"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className={`text-xs ${muted}`}>
                        Learning progress
                      </span>
                      <span className={`text-xs font-semibold ${muted}`}>
                        Not started
                      </span>
                    </div>

                    <div
                      className={`mt-2 h-2 overflow-hidden rounded-full ${
                        dark ? "bg-slate-700" : "bg-[#DCE5EF]"
                      }`}
                    >
                      <div className="h-full w-0 rounded-full" />
                    </div>

                    <p className={`mt-3 text-xs leading-5 ${muted}`}>
                      Progress will update as you complete lessons and modules.
                    </p>
                  </div>

                  <Link
                    to="/Learning/"
                    className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-linear-to-r from-[#24466B] to-[#376B9B] px-5 py-3 text-sm font-semibold text-white transition hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2"
                  >
                    View Programme Information
                    <Icon size={17}>
                      <path d="M5 12h14m-6-6 6 6-6 6" />
                    </Icon>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>

      <nav
        aria-label="Student navigation"
        className={`fixed bottom-4 left-1/2 z-50 w-[94%] max-w-3xl -translate-x-1/2 rounded-full border p-2 shadow-2xl backdrop-blur-2xl backdrop-saturate-150 transition-colors duration-300 sm:bottom-6 ${
          dark
            ? "border-slate-600/80 bg-[#142238]/90 shadow-black/40"
            : "border-white/65 bg-white/55 shadow-[#24466B]/15"
        }`}
      >
        <div className="relative grid grid-cols-4">
          <div
            className={`pointer-events-none absolute inset-y-0 left-0 z-0 w-1/4 rounded-full border shadow-sm transition-transform duration-500 ease-out ${
              dark
                ? "border-blue-200/20 bg-blue-300/15"
                : "border-white/80 bg-white/65"
            }`}
            style={{
              transform: `translateX(${activeIndex * 100}%)`,
            }}
          />

          {navigationItems.map((item, index) => {
            const isActive = index === activeIndex;

            return (
              <Link
                key={item.to}
                to={item.to}
                aria-current={isActive ? "page" : undefined}
                className={`relative z-10 flex min-w-0 flex-col items-center justify-center gap-1 rounded-full px-1 py-2.5 transition-colors ${
                  isActive
                    ? dark
                      ? "font-semibold text-blue-200"
                      : "font-semibold text-[#24466B]"
                    : dark
                      ? "text-slate-400 hover:text-blue-200"
                      : "text-[#526477] hover:text-[#24466B]"
                }`}
              >
                <Icon size={22}>{item.icon}</Icon>
                <span className="text-[10px] sm:text-xs">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </main>
  );
}

export default StudentLearningPage;
