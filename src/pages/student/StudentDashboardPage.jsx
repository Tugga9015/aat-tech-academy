import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import aatLogo from "../../assets/aatLogo.png";
import { useTheme } from "../../context/ThemeContext";

const student = {
  fullName: "Student",
  programme: "Your Enrolled Programme",
  modules: null,
  completedModules: null,
  projects: null,
  progress: null,
  streakDays: null,
  weeklyGoal: 5,
  activeDaysThisWeek: null,
  finalProjectSubmitted: false,
  finalProjectApproved: false,
};

const announcements = [];
const upcomingTasks = [];
const achievements = [];
const recentNotifications = [];

function Icon({ children, size = 22, className = "" }) {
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
      className={className}
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

function ArrowIcon() {
  return (
    <Icon size={17}>
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </Icon>
  );
}

function SectionCard({ title, icon, children, action, className = "", dark }) {
  return (
    <section
      className={`group rounded-[26px] border p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-6 ${
        dark
          ? "border-slate-700/80 bg-linear-to-br from-[#1c2d43] via-[#1b3049] to-[#263e59] text-slate-100 shadow-black/20"
          : "border-white/80 bg-linear-to-br from-white via-[#F1F5FA] to-[#DCE5EF] text-[#172B43] shadow-[#24466B]/[0.07]"
      } ${className}`}
    >
      <div className="mb-5 flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <div
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
              dark
                ? "bg-linear-to-br from-[#304a68] to-[#243951] text-blue-200"
                : "bg-linear-to-br from-[#DCE5EF] to-[#C4D5E8] text-[#24466B]"
            }`}
          >
            {icon}
          </div>
          <h2 className="font-semibold">{title}</h2>
        </div>
        {action}
      </div>
      {children}
    </section>
  );
}

function EmptyState({ children, dark }) {
  return (
    <p
      className={`rounded-2xl border px-4 py-5 text-center text-sm ${
        dark
          ? "border-slate-700 bg-slate-800/70 text-slate-300"
          : "border-white/70 bg-linear-to-br from-[#F1F3F2] to-[#DCE6F0] text-[#526477]"
      }`}
    >
      {children}
    </p>
  );
}

function InteractiveLinkCard({ to, icon, title, description, dark }) {
  return (
    <Link
      to={to}
      className={`group flex items-center gap-4 rounded-2xl border p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-[#6C9ED3] ${
        dark
          ? "border-slate-700/80 bg-linear-to-br from-[#1c2d43] via-[#20364f] to-[#294563] text-slate-100 hover:border-blue-300/40"
          : "border-white/80 bg-linear-to-br from-white via-[#F1F3F2] to-[#DCE5EF] text-[#172B43] hover:border-[#9DB7D2]"
      }`}
    >
      <div
        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110 ${
          dark
            ? "bg-linear-to-br from-[#385675] to-[#263e59] text-blue-100"
            : "bg-linear-to-br from-[#C4D2E2] to-[#E2EAF2] text-[#24466B]"
        }`}
      >
        {icon}
      </div>
      <div className="min-w-0 flex-1">
        <h3 className="font-semibold">{title}</h3>
        <p
          className={`mt-1 text-xs leading-5 ${dark ? "text-slate-300" : "text-[#526477]"}`}
        >
          {description}
        </p>
      </div>
      <span
        className={`transition-transform duration-300 group-hover:translate-x-1 ${dark ? "text-blue-200" : "text-[#526477]"}`}
      >
        <ArrowIcon />
      </span>
    </Link>
  );
}

function StudentDashboardPage() {
  const { pathname } = useLocation();
  const { theme } = useTheme();
  const dark = theme === "dark";

  const [activityPeriod, setActivityPeriod] = useState("This Week");
  const [assistantOpen, setAssistantOpen] = useState(false);
  const [selectedAchievement, setSelectedAchievement] = useState(null);

  const activeIndex = pathname.startsWith("/learning")
    ? 1
    : pathname.startsWith("/notifications")
      ? 2
      : pathname.startsWith("/profile")
        ? 3
        : 0;

  const projectSubmitted = student.finalProjectSubmitted;
  const projectApproved = student.finalProjectApproved;

  const certificateMessage = !projectSubmitted
    ? "Complete and submit your Final Course Project to unlock your completion dashboard."
    : !projectApproved
      ? "Your final project has been submitted. Your certificate will become available after approval."
      : "Your final project has been approved. Your certificate is ready.";

  const goalProgress =
    student.activeDaysThisWeek === null
      ? 0
      : Math.min((student.activeDaysThisWeek / student.weeklyGoal) * 100, 100);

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

  const weeklyActivity = [
    { day: "Mon", value: 0 },
    { day: "Tue", value: 0 },
    { day: "Wed", value: 0 },
    { day: "Thu", value: 0 },
    { day: "Fri", value: 0 },
    { day: "Sat", value: 0 },
    { day: "Sun", value: 0 },
  ];

  const statistics = [
    {
      label: "Modules",
      value: student.modules ?? "—",
      to: "/learning",
      icon: (
        <>
          <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21V5.5Z" />
          <path d="M8 7h8M8 10h6" />
        </>
      ),
    },
    {
      label: "Completed",
      value: student.completedModules ?? "—",
      to: "/learning",
      icon: (
        <>
          <circle cx="12" cy="12" r="9" />
          <path d="m7 12 3 3 7-7" />
        </>
      ),
    },
    {
      label: "Projects",
      value: student.projects ?? "—",
      to: "/learning",
      icon: (
        <path d="M3 7a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z" />
      ),
    },
  ];

  const textMain = dark ? "text-slate-100" : "text-[#172B43]";
  const textMuted = dark ? "text-slate-300" : "text-[#526477]";
  const accentText = dark ? "text-blue-200" : "text-[#24466B]";
  const softPanel = dark
    ? "border-slate-700/80 bg-gradient-to-br from-[#1c2d43] via-[#20364f] to-[#294563]"
    : "border-white/80 bg-gradient-to-br from-white via-[#F1F3F2] to-[#C4D2E2]";
  const iconPanel = dark
    ? "bg-gradient-to-br from-[#385675] to-[#263e59] text-blue-100"
    : "bg-gradient-to-br from-[#C4D2E2] to-[#E2EAF2] text-[#24466B]";
  const divider = dark ? "border-slate-700" : "border-[#C4D2E2]";

  return (
    <main
      className={`min-h-screen overflow-x-hidden px-4 pb-32 pt-5 transition-colors duration-300 sm:px-6 lg:px-10 ${
        dark
          ? "bg-linear-to-br from-[#101a2b] via-[#142238] to-[#1b2c42] text-slate-100"
          : "bg-linear-to-br from-[#DCE5EF] via-[#E5EBF2] to-[#C8D7E7] text-[#172B43]"
      }`}
    >
      <div className="mx-auto max-w-7xl">
        <header className="mb-10 flex items-center justify-between gap-4">
          <Link
            to="/dashboard"
            aria-label="Go to dashboard"
            className="inline-flex items-center rounded-xl transition-opacity hover:opacity-80"
          >
            <img
              src={aatLogo}
              alt="Academy logo"
              className="h-14 w-auto max-w-47.5 object-contain sm:h-16"
            />
          </Link>
          <Link
            to="/notifications"
            aria-label="Open notifications"
            className={`relative flex h-12 w-12 items-center justify-center rounded-full border shadow-md transition hover:-translate-y-1 hover:shadow-lg ${softPanel} ${accentText}`}
          >
            <Icon size={23}>
              <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
              <path d="M10 21h4" />
            </Icon>
          </Link>
        </header>

        <section className="mb-8">
          <p
            className={`mb-2 text-sm font-semibold tracking-[0.16em] ${textMuted}`}
          >
            STUDENT DASHBOARD
          </p>
          <h1
            className={`text-3xl font-bold tracking-tight sm:text-4xl ${textMain}`}
          >
            Welcome back, {student.fullName}!
          </h1>
          <p className={`mt-2 text-sm sm:text-base ${textMuted}`}>
            Here's your learning overview.
          </p>
        </section>

        <section
          className={`group relative mb-7 overflow-hidden rounded-[30px] border p-6 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl sm:p-8 ${dark ? "border-slate-700 bg-linear-to-br from-[#203650] via-[#294563] to-[#172a40] shadow-black/20" : "border-white/70 bg-linear-to-br from-[#F1F3F2] via-[#C4D2E2] to-[#AFC4DA] shadow-[#24466B]/10"}`}
        >
          <div className="relative z-10">
            <div className="mb-5 flex flex-wrap items-center gap-3">
              <span
                className={`rounded-full border px-4 py-2 text-xs font-bold tracking-wide ${dark ? "border-blue-200/20 bg-slate-900/30 text-blue-100" : "border-[#C4D2E2] bg-white/60 text-[#24466B]"}`}
              >
                CURRENT PROGRAMME
              </span>
              <span
                className={`rounded-full border px-4 py-2 text-xs font-semibold ${dark ? "border-emerald-300/20 bg-emerald-400/10 text-emerald-200" : "border-emerald-200/80 bg-emerald-50/80 text-emerald-700"}`}
              >
                Active
              </span>
            </div>
            <div className="flex flex-col justify-between gap-7 lg:flex-row lg:items-end">
              <div className="min-w-0 flex-1">
                <h2 className={`text-2xl font-bold sm:text-3xl ${textMain}`}>
                  {student.programme}
                </h2>
                <div className="mt-6 flex flex-wrap items-center gap-4">
                  <span className={`text-sm ${textMuted}`}>
                    Overall progress
                  </span>
                  <div
                    className={`h-3 min-w-32 flex-1 overflow-hidden rounded-full sm:max-w-md ${dark ? "bg-slate-900/50" : "bg-white/70"}`}
                  >
                    <div
                      className="h-full rounded-full bg-linear-to-r from-[#24466B] via-[#3B6D9C] to-[#8FB5DB] transition-all duration-700"
                      style={{ width: `${student.progress ?? 0}%` }}
                    />
                  </div>
                  <span className={`font-bold ${textMain}`}>
                    {student.progress === null ? "—" : `${student.progress}%`}
                  </span>
                </div>
              </div>
              <Link
                to="/learning"
                className="inline-flex shrink-0 items-center justify-center gap-3 rounded-full bg-linear-to-r from-[#24466B] to-[#376B9B] px-6 py-4 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-blue-300 focus:ring-offset-2"
              >
                Continue Learning <ArrowIcon />
              </Link>
            </div>
          </div>
          <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-blue-300/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-28 left-1/3 h-56 w-56 rounded-full bg-white/20 blur-3xl" />
        </section>

        <section className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {statistics.map((item) => (
            <Link
              key={item.label}
              to={item.to}
              className={`group flex items-center gap-5 rounded-[26px] border p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-blue-400 ${softPanel}`}
            >
              <div
                className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-full shadow-sm transition-transform duration-300 group-hover:scale-110 ${iconPanel}`}
              >
                <Icon size={29}>{item.icon}</Icon>
              </div>
              <div>
                <p className={`text-3xl font-bold ${textMain}`}>{item.value}</p>
                <p className={`text-sm ${textMuted}`}>{item.label}</p>
              </div>
              <span
                className={`ml-auto opacity-0 transition-all group-hover:translate-x-1 group-hover:opacity-100 ${accentText}`}
              >
                <ArrowIcon />
              </span>
            </Link>
          ))}
        </section>

        <section className="mb-7 grid grid-cols-1 gap-4 lg:grid-cols-2">
          <SectionCard
            dark={dark}
            title="Weekly Learning Activity"
            icon={
              <Icon size={23}>
                <rect x="3" y="5" width="18" height="16" rx="2" />
                <path d="M16 3v4M8 3v4M3 10h18" />
              </Icon>
            }
            action={
              <select
                value={activityPeriod}
                onChange={(event) => setActivityPeriod(event.target.value)}
                className={`rounded-full border px-3 py-2 text-xs outline-none focus:ring-2 focus:ring-blue-400 ${dark ? "border-slate-600 bg-slate-800 text-slate-100" : "border-[#C4D2E2] bg-white/80 text-[#24466B]"}`}
                aria-label="Activity period"
              >
                <option>This Week</option>
                <option>This Month</option>
              </select>
            }
          >
            <div
              className={`flex h-36 items-end justify-between gap-2 border-b px-1 ${divider}`}
            >
              {weeklyActivity.map((item) => (
                <div
                  key={item.day}
                  className="flex h-full flex-1 flex-col items-center justify-end gap-2"
                >
                  <div
                    className="w-full max-w-8 rounded-t-md bg-linear-to-t from-[#24466B] to-[#8FB5DB] transition-all duration-500"
                    style={{ height: `${Math.max(item.value, 4)}%` }}
                  />
                  <span className={`text-xs ${textMuted}`}>{item.day}</span>
                </div>
              ))}
            </div>
            <p className={`mt-4 text-xs ${textMuted}`}>
              {student.activeDaysThisWeek === null
                ? "Your learning activity will appear here once you begin studying."
                : `${student.activeDaysThisWeek} active learning days ${activityPeriod.toLowerCase()}.`}
            </p>
          </SectionCard>

          <SectionCard
            dark={dark}
            title="Learning Streak & Goals"
            icon={
              <Icon size={24}>
                <circle cx="12" cy="12" r="9" />
                <circle cx="12" cy="12" r="5" />
                <path d="m12 12 6-6" />
              </Icon>
            }
          >
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
              <div className="flex items-center gap-3 sm:w-1/2">
                <div
                  className={`flex h-14 w-14 items-center justify-center rounded-2xl ${iconPanel}`}
                >
                  <Icon size={29}>
                    <path d="M12 3c1.5 3 4 4 4 7a4 4 0 0 1-8 0c0-1.5.7-2.7 2-4 .2 2 1 2.5 2 3 .5-2 .3-4 0-6Z" />
                    <path d="M9 15a3 3 0 0 0 6 0" />
                  </Icon>
                </div>
                <div>
                  <p className={`text-3xl font-bold ${textMain}`}>
                    {student.streakDays ?? "—"}
                  </p>
                  <p className={`text-sm ${textMuted}`}>Day Streak</p>
                </div>
              </div>
              <div
                className={`border-t pt-5 sm:w-1/2 sm:border-l sm:border-t-0 sm:pl-6 sm:pt-0 ${divider}`}
              >
                <p className={`font-semibold ${textMain}`}>
                  Goal: {student.weeklyGoal} days/week
                </p>
                <div
                  className={`mt-4 h-3 overflow-hidden rounded-full ${dark ? "bg-slate-800" : "bg-[#DCE5EF]"}`}
                >
                  <div
                    className="h-full rounded-full bg-linear-to-r from-[#24466B] to-[#8FB5DB] transition-all duration-700"
                    style={{ width: `${goalProgress}%` }}
                  />
                </div>
                <p className={`mt-3 text-sm ${textMuted}`}>
                  {student.activeDaysThisWeek === null
                    ? "Your weekly goal progress will appear here."
                    : `${student.activeDaysThisWeek} of ${student.weeklyGoal} days completed.`}
                </p>
              </div>
            </div>
          </SectionCard>
        </section>

        <section className="mb-7 grid grid-cols-1 gap-4 lg:grid-cols-[1.05fr_0.95fr]">
          <SectionCard
            dark={dark}
            title="Upcoming Tasks"
            icon={
              <Icon size={23}>
                <rect x="5" y="3" width="14" height="18" rx="2" />
                <path d="M9 3v3h6V3M8 11h8M8 15h6" />
              </Icon>
            }
            action={
              <Link
                to="/learning"
                className={`flex items-center gap-1 text-xs font-semibold transition hover:gap-2 ${accentText}`}
              >
                View All <ArrowIcon />
              </Link>
            }
          >
            {upcomingTasks.length ? (
              <div className={`divide-y ${divider}`}>
                {upcomingTasks.map((task) => (
                  <Link
                    key={task.id}
                    to={task.to || "/learning"}
                    className={`flex items-center justify-between gap-3 rounded-xl px-2 py-4 transition ${dark ? "hover:bg-slate-700/50" : "hover:bg-white/60"}`}
                  >
                    <span className={`text-sm font-medium ${textMain}`}>
                      {task.title}
                    </span>
                    <span
                      className={`shrink-0 rounded-full px-3 py-2 text-xs ${dark ? "bg-slate-700 text-blue-100" : "bg-[#DCE5EF] text-[#24466B]"}`}
                    >
                      {task.due}
                    </span>
                  </Link>
                ))}
              </div>
            ) : (
              <EmptyState dark={dark}>
                No upcoming tasks to display right now.
              </EmptyState>
            )}
          </SectionCard>

          <section
            className={`group relative overflow-hidden rounded-[28px] border p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${dark ? "border-slate-700 bg-linear-to-br from-[#1c2d43] via-[#20364f] to-[#294563]" : "border-white/70 bg-linear-to-br from-[#F1F3F2] via-[#C4D2E2] to-[#AFC4DA]"}`}
          >
            <div className="relative z-10">
              <div className="mb-5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-xl ${iconPanel}`}
                  >
                    <Icon size={25}>
                      <circle cx="12" cy="8" r="5" />
                      <path d="m8 12-2 9 6-3 6 3-2-9" />
                    </Icon>
                  </div>
                  <h2 className={`font-semibold ${textMain}`}>
                    Certificate Access
                  </h2>
                </div>
                {!projectSubmitted && (
                  <Icon size={23} className={accentText}>
                    <rect x="4" y="10" width="16" height="11" rx="2" />
                    <path d="M8 10V7a4 4 0 0 1 8 0v3" />
                  </Icon>
                )}
              </div>
              <p
                className={`max-w-sm text-sm leading-6 ${dark ? "text-slate-300" : "text-[#24466B]"}`}
              >
                {certificateMessage}
              </p>
              {projectSubmitted ? (
                <Link
                  to="/course-completion"
                  className="mt-7 inline-flex items-center gap-2 rounded-full bg-linear-to-r from-[#24466B] to-[#376B9B] px-5 py-3 text-sm font-semibold text-white shadow-md transition hover:-translate-y-1 hover:shadow-lg"
                >
                  Open Completion Dashboard <ArrowIcon />
                </Link>
              ) : (
                <button
                  type="button"
                  disabled
                  className={`mt-7 inline-flex cursor-not-allowed items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold ${dark ? "bg-slate-700 text-slate-300" : "bg-white/60 text-[#526477]"}`}
                >
                  Certificate Locked{" "}
                  <Icon size={17}>
                    <rect x="4" y="10" width="16" height="11" rx="2" />
                    <path d="M8 10V7a4 4 0 0 1 8 0v3" />
                  </Icon>
                </button>
              )}
            </div>
          </section>
        </section>

        <section className="mb-7">
          <div className="mb-5">
            <p
              className={`text-xs font-semibold tracking-[0.15em] ${textMuted}`}
            >
              QUICK ACCESS
            </p>
            <h2 className={`mt-1 text-xl font-bold ${textMain}`}>
              Your Learning Space
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <InteractiveLinkCard
              dark={dark}
              to="/learning"
              title="My Programme"
              description="Access your enrolled modules and lessons."
              icon={
                <Icon size={24}>
                  <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21V5.5Z" />
                  <path d="M8 7h8M8 10h6" />
                </Icon>
              }
            />
            <InteractiveLinkCard
              dark={dark}
              to="/student-guide"
              title="Student Guide"
              description="Learn how to use your academy platform."
              icon={
                <Icon size={24}>
                  <circle cx="12" cy="12" r="9" />
                  <path d="M9.5 9a2.5 2.5 0 1 1 4.3 1.7c-1 .9-1.8 1.2-1.8 2.8M12 17h.01" />
                </Icon>
              }
            />
            <InteractiveLinkCard
              dark={dark}
              to="/student-id"
              title="Student ID"
              description="View your student identification card."
              icon={
                <Icon size={24}>
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <circle cx="8" cy="11" r="2" />
                  <path d="M5.5 16a3 3 0 0 1 5 0M13 10h5M13 14h5" />
                </Icon>
              }
            />
            <InteractiveLinkCard
              dark={dark}
              to="/profile"
              title="Help & Support"
              description="Get help with your account and learning."
              icon={
                <Icon size={24}>
                  <path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5Z" />
                </Icon>
              }
            />
          </div>
        </section>

        <section
          className={`mb-7 overflow-hidden rounded-[28px] border p-5 shadow-sm sm:p-6 ${dark ? "border-slate-700 bg-linear-to-br from-[#1d3048] via-[#243d58] to-[#172a40]" : "border-white/70 bg-linear-to-br from-[#DCE5EF] via-[#C4D2E2] to-[#AFC4DA]"}`}
        >
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
            <div className="flex items-center gap-4">
              <div
                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${iconPanel}`}
              >
                <Icon size={26}>
                  <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1m8.6 8.6 2.1 2.1m0-12.8-2.1 2.1m-8.6 8.6-2.1 2.1" />
                  <circle cx="12" cy="12" r="5" />
                </Icon>
              </div>
              <div>
                <h2 className={`font-bold ${textMain}`}>
                  Student AI Assistant
                </h2>
                <p className={`mt-1 text-sm ${textMuted}`}>
                  Get learning guidance and help understanding topics.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setAssistantOpen((open) => !open)}
              aria-expanded={assistantOpen}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-linear-to-r from-[#24466B] to-[#376B9B] px-5 py-3 text-sm font-semibold text-white shadow-md transition hover:-translate-y-1 hover:shadow-lg"
            >
              {assistantOpen ? "Close Assistant" : "Explore Assistant"}{" "}
              <ArrowIcon />
            </button>
          </div>
          {assistantOpen && (
            <div
              className={`mt-5 rounded-2xl border p-4 ${dark ? "border-slate-600 bg-slate-900/40" : "border-white/70 bg-white/65"}`}
            >
              <p
                className={`text-sm leading-6 ${dark ? "text-slate-200" : "text-[#24466B]"}`}
              >
                Your Student AI Assistant will help explain learning topics,
                guide your practice and support your understanding. It will not
                replace your own independent work.
              </p>
              <p className={`mt-3 text-xs ${textMuted}`}>
                The assistant will be available here when its platform feature
                is connected.
              </p>
            </div>
          )}
        </section>

        <section className="mb-7 grid grid-cols-1 gap-4 lg:grid-cols-[1.05fr_0.95fr]">
          <SectionCard
            dark={dark}
            title="Academy Announcements"
            icon={
              <Icon size={23}>
                <path d="m3 11 18-5-5 15-4-7-9-3Z" />
                <path d="m12 14 4-4" />
              </Icon>
            }
            action={
              <Link
                to="/notifications"
                className={`flex items-center gap-1 text-xs font-semibold transition hover:gap-2 ${accentText}`}
              >
                View All <ArrowIcon />
              </Link>
            }
          >
            {announcements.length ? (
              <div className="space-y-4">
                {announcements.map((announcement) => (
                  <Link
                    key={announcement.id}
                    to="/notifications"
                    className={`block rounded-xl p-3 transition ${dark ? "hover:bg-slate-700/50" : "hover:bg-white/60"}`}
                  >
                    <h3 className={`text-sm font-semibold ${textMain}`}>
                      {announcement.title}
                    </h3>
                    <p className={`mt-2 text-sm leading-5 ${textMuted}`}>
                      {announcement.message}
                    </p>
                  </Link>
                ))}
              </div>
            ) : (
              <EmptyState dark={dark}>
                No new academy announcements at the moment.
              </EmptyState>
            )}
          </SectionCard>

          <SectionCard
            dark={dark}
            title="Achievements"
            icon={
              <Icon size={23}>
                <path d="M8 21h8M12 17v4M7 4h10v6a5 5 0 0 1-10 0V4Z" />
                <path d="M7 6H4v2a4 4 0 0 0 4 4M17 6h3v2a4 4 0 0 1-4 4" />
              </Icon>
            }
          >
            {achievements.length ? (
              <div className="grid grid-cols-3 gap-3">
                {achievements.map((achievement) => (
                  <button
                    key={achievement.id}
                    type="button"
                    onClick={() => setSelectedAchievement(achievement)}
                    className={`rounded-2xl p-3 text-center transition-all duration-300 hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-blue-400 ${dark ? "hover:bg-slate-700/50" : "hover:bg-white/60"}`}
                  >
                    <div
                      className={`mx-auto mb-2 flex h-14 w-14 items-center justify-center rounded-2xl ${iconPanel}`}
                    >
                      <Icon size={27}>
                        <path d="m12 3 2.5 5 5.5.8-4 4 .9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-4L9.5 8 12 3Z" />
                      </Icon>
                    </div>
                    <p className={`text-xs font-medium ${textMuted}`}>
                      {achievement.title}
                    </p>
                  </button>
                ))}
              </div>
            ) : (
              <EmptyState dark={dark}>
                Your achievements will appear here as you reach learning
                milestones.
              </EmptyState>
            )}
          </SectionCard>
        </section>

        <SectionCard
          dark={dark}
          title="Recent Notifications"
          icon={
            <Icon size={23}>
              <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
              <path d="M10 21h4" />
            </Icon>
          }
          action={
            <Link
              to="/notifications"
              className={`flex items-center gap-1 text-xs font-semibold transition hover:gap-2 ${accentText}`}
            >
              View All <ArrowIcon />
            </Link>
          }
          className="mb-8"
        >
          {recentNotifications.length ? (
            <div className={`divide-y ${divider}`}>
              {recentNotifications.map((notification) => (
                <Link
                  key={notification.id}
                  to="/notifications"
                  className={`block rounded-xl px-3 py-4 transition ${dark ? "hover:bg-slate-700/50" : "hover:bg-white/60"}`}
                >
                  <p className={`font-semibold ${textMain}`}>
                    {notification.title}
                  </p>
                  <p className={`mt-1 text-sm ${textMuted}`}>
                    {notification.message}
                  </p>
                </Link>
              ))}
            </div>
          ) : (
            <EmptyState dark={dark}>
              You're all caught up. New notifications will appear here.
            </EmptyState>
          )}
        </SectionCard>
      </div>

      {selectedAchievement && (
        <div
          className="fixed inset-0 z-60 flex items-center justify-center bg-[#0B1428]/65 p-4 backdrop-blur-sm"
          onClick={() => setSelectedAchievement(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="achievement-title"
            className={`w-full max-w-sm rounded-[28px] border p-6 shadow-2xl ${dark ? "border-slate-600 bg-linear-to-br from-[#1c2d43] to-[#263e59]" : "border-white/70 bg-linear-to-br from-white to-[#F1F3F2]"}`}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mb-4 flex justify-center">
              <div
                className={`flex h-16 w-16 items-center justify-center rounded-2xl ${iconPanel}`}
              >
                <Icon size={32}>
                  <path d="m12 3 2.5 5 5.5.8-4 4 .9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-4L9.5 8 12 3Z" />
                </Icon>
              </div>
            </div>
            <h2
              id="achievement-title"
              className={`text-center text-xl font-bold ${textMain}`}
            >
              {selectedAchievement.title}
            </h2>
            <p className={`mt-3 text-center text-sm leading-6 ${textMuted}`}>
              {selectedAchievement.description ||
                "Congratulations on reaching this learning milestone."}
            </p>
            <button
              type="button"
              onClick={() => setSelectedAchievement(null)}
              className="mt-6 w-full rounded-full bg-linear-to-r from-[#24466B] to-[#376B9B] px-5 py-3 text-sm font-semibold text-white transition hover:shadow-lg"
            >
              Close
            </button>
          </div>
        </div>
      )}

      <nav
        aria-label="Student navigation"
        className={`fixed bottom-4 left-1/2 z-50 w-[94%] max-w-3xl -translate-x-1/2 rounded-full border p-2 shadow-2xl backdrop-blur-2xl backdrop-saturate-150 transition-colors duration-300 sm:bottom-6 ${dark ? "border-slate-600/80 bg-[#142238]/90 shadow-black/40" : "border-white/65 bg-white/55 shadow-[#24466B]/15"}`}
      >
        <div className="relative grid grid-cols-4">
          <div
            className={`pointer-events-none absolute inset-y-0 left-0 z-0 w-1/4 rounded-full border shadow-sm transition-transform duration-500 ease-out ${dark ? "border-blue-200/20 bg-blue-300/15" : "border-white/80 bg-white/65"}`}
            style={{ transform: `translateX(${activeIndex * 100}%)` }}
          />
          {navigationItems.map((item, index) => {
            const isActive = activeIndex === index;
            return (
              <Link
                key={item.to}
                to={item.to}
                aria-current={isActive ? "page" : undefined}
                className={`relative z-10 flex min-w-0 flex-col items-center justify-center gap-1 rounded-full px-1 py-2.5 transition-colors duration-300 ${isActive ? (dark ? "font-semibold text-blue-200" : "font-semibold text-[#24466B]") : dark ? "text-slate-400 hover:text-blue-200" : "text-[#526477] hover:text-[#24466B]"}`}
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

export default StudentDashboardPage;
