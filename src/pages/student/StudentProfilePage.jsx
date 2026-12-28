import { Link, useLocation } from "react-router-dom";
import { useTheme } from "../../context/ThemeContext";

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

function ProfileRow({ icon, title, description, value, dark, to, onClick }) {
  const content = (
    <>
      <div
        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
          dark
            ? "bg-linear-to-br from-[#385675] to-[#263e59] text-blue-100"
            : "bg-linear-to-br from-[#DCE5EF] to-[#C4D5E8] text-[#24466B]"
        }`}
      >
        {icon}
      </div>

      <div className="min-w-0 flex-1">
        <p
          className={`font-semibold ${dark ? "text-slate-100" : "text-[#172B43]"}`}
        >
          {title}
        </p>
        {description && (
          <p
            className={`mt-1 text-xs leading-5 ${dark ? "text-slate-400" : "text-[#526477]"}`}
          >
            {description}
          </p>
        )}
      </div>

      {value && (
        <span
          className={`max-w-[42%] truncate text-right text-sm ${dark ? "text-slate-300" : "text-[#526477]"}`}
        >
          {value}
        </span>
      )}

      <Icon
        size={18}
        className={dark ? "shrink-0 text-slate-400" : "shrink-0 text-[#7890A8]"}
      >
        <path d="m9 18 6-6-6-6" />
      </Icon>
    </>
  );

  const className = `flex w-full items-center gap-4 rounded-2xl p-3 text-left transition-all duration-200 ${
    dark ? "hover:bg-slate-700/50" : "hover:bg-white/70"
  }`;

  if (to) {
    return (
      <Link to={to} className={className}>
        {content}
      </Link>
    );
  }

  return (
    <button type="button" onClick={onClick} className={className}>
      {content}
    </button>
  );
}

function StudentProfilePage() {
  const { pathname } = useLocation();
  const { theme, toggleTheme } = useTheme();
  const dark = theme === "dark";

  const activeIndex = pathname.startsWith("/learning")
    ? 1
    : pathname.startsWith("/notifications")
      ? 2
      : pathname.startsWith("/profile")
        ? 3
        : 0;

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

  const panel = dark
    ? "border-slate-700/80 bg-gradient-to-br from-[#1c2d43] via-[#20364f] to-[#294563]"
    : "border-white/80 bg-gradient-to-br from-white via-[#F1F3F2] to-[#DCE5EF]";

  const heading = dark ? "text-slate-100" : "text-[#172B43]";
  const muted = dark ? "text-slate-300" : "text-[#526477]";
  const divider = dark ? "border-slate-700" : "border-[#DCE5EF]";

  return (
    <main
      className={`min-h-screen overflow-x-hidden px-4 pb-32 pt-5 transition-colors duration-300 sm:px-6 lg:px-10 ${
        dark
          ? "bg-linear-to-br from-[#101a2b] via-[#142238] to-[#1b2c42] text-slate-100"
          : "bg-linear-to-br from-[#DCE5EF] via-[#E5EBF2] to-[#C8D7E7] text-[#172B43]"
      }`}
    >
      <div className="mx-auto max-w-5xl">
        <header className="mb-8 flex items-center justify-between">
          <Link
            to="/dashboard"
            className={`text-sm font-semibold transition hover:opacity-70 ${dark ? "text-blue-200" : "text-[#24466B]"}`}
          >
            <span className="inline-flex items-center gap-2">
              <Icon size={19}>
                <path d="m15 18-6-6 6-6" />
              </Icon>
              Back to Dashboard
            </span>
          </Link>

          <span className={`text-xs font-semibold tracking-[0.15em] ${muted}`}>
            ACCOUNT SETTINGS
          </span>
        </header>

        <section
          className={`relative mb-6 overflow-hidden rounded-[30px] border p-6 shadow-lg transition-all duration-300 sm:p-8 ${dark ? "border-slate-700 bg-linear-to-br from-[#203650] via-[#294563] to-[#172a40]" : "border-white/80 bg-linear-to-br from-[#F1F3F2] via-[#C4D2E2] to-[#AFC4DA]"}`}
        >
          <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-blue-300/20 blur-3xl" />

          <div className="relative z-10 flex flex-col items-center gap-5 sm:flex-row sm:items-center">
            <div
              className={`flex h-28 w-28 shrink-0 items-center justify-center overflow-hidden rounded-full border-4 shadow-lg sm:h-32 sm:w-32 ${
                dark
                  ? "border-slate-500 bg-slate-700 text-blue-100"
                  : "border-white bg-linear-to-br from-[#DCE5EF] to-[#C4D2E2] text-[#24466B]"
              }`}
            >
              <Icon size={54}>
                <circle cx="12" cy="8" r="4" />
                <path d="M5 21a7 7 0 0 1 14 0" />
              </Icon>
            </div>

            <div className="min-w-0 flex-1 text-center sm:text-left">
              <p className={`text-xs font-semibold tracking-[0.16em] ${muted}`}>
                STUDENT PROFILE
              </p>
              <h1 className={`mt-2 text-2xl font-bold sm:text-3xl ${heading}`}>
                Student
              </h1>
              <p className={`mt-2 text-sm ${muted}`}>
                Your personal academy account
              </p>
              <div className="mt-4 flex flex-wrap justify-center gap-2 sm:justify-start">
                <span
                  className={`rounded-full px-4 py-2 text-xs font-semibold ${dark ? "bg-blue-300/10 text-blue-100" : "bg-white/65 text-[#24466B]"}`}
                >
                  Student ID: Not assigned
                </span>
                <span
                  className={`rounded-full px-4 py-2 text-xs font-semibold ${dark ? "bg-emerald-300/10 text-emerald-200" : "bg-emerald-50 text-emerald-700"}`}
                >
                  Academy Learner
                </span>
              </div>
            </div>

            <Link
              to="/profile/edit"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-linear-to-r from-[#24466B] to-[#376B9B] px-5 py-3 text-sm font-semibold text-white shadow-md transition hover:-translate-y-1 hover:shadow-lg"
            >
              <Icon size={17}>
                <path d="m16 4 4 4M4 20l4-.8L19 8a2.1 2.1 0 0 0-3-3L5 16l-1 4Z" />
              </Icon>
              Edit Profile
            </Link>
          </div>
        </section>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-6">
            <section
              className={`rounded-[26px] border p-5 shadow-sm sm:p-6 ${panel}`}
            >
              <div className="mb-4">
                <h2 className={`text-lg font-bold ${heading}`}>
                  Personal Information
                </h2>
                <p className={`mt-1 text-sm ${muted}`}>
                  Your account and contact details.
                </p>
              </div>

              <div className={`divide-y ${divider}`}>
                <ProfileRow
                  dark={dark}
                  title="Full name"
                  description="Your registered name"
                  value="Not provided"
                  icon={
                    <Icon>
                      <circle cx="12" cy="8" r="4" />
                      <path d="M5 21a7 7 0 0 1 14 0" />
                    </Icon>
                  }
                  to="/profile/edit"
                />
                <ProfileRow
                  dark={dark}
                  title="Email address"
                  description="Your account email"
                  value="Not provided"
                  icon={
                    <Icon>
                      <rect x="3" y="5" width="18" height="14" rx="2" />
                      <path d="m3 7 9 6 9-6" />
                    </Icon>
                  }
                  to="/profile/edit"
                />
                <ProfileRow
                  dark={dark}
                  title="Phone number"
                  description="Your contact number"
                  value="Not provided"
                  icon={
                    <Icon>
                      <path d="M7 3h10v18H7z" />
                      <path d="M11 18h2" />
                    </Icon>
                  }
                  to="/profile/edit"
                />
                <ProfileRow
                  dark={dark}
                  title="Country and region"
                  description="Your location details"
                  value="Not provided"
                  icon={
                    <Icon>
                      <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
                      <circle cx="12" cy="10" r="2.5" />
                    </Icon>
                  }
                  to="/profile/edit"
                />
              </div>
            </section>

            <section
              className={`rounded-[26px] border p-5 shadow-sm sm:p-6 ${panel}`}
            >
              <div className="mb-4">
                <h2 className={`text-lg font-bold ${heading}`}>
                  Learning Information
                </h2>
                <p className={`mt-1 text-sm ${muted}`}>
                  Your academy programme details.
                </p>
              </div>

              <div className={`divide-y ${divider}`}>
                <ProfileRow
                  dark={dark}
                  title="Enrolled programme"
                  description="Your current learning path"
                  value="Not assigned"
                  icon={
                    <Icon>
                      <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21V5.5Z" />
                      <path d="M8 7h8M8 10h6" />
                    </Icon>
                  }
                />
                <ProfileRow
                  dark={dark}
                  title="Student ID card"
                  description="View your academy identification"
                  icon={
                    <Icon>
                      <rect x="3" y="5" width="18" height="14" rx="2" />
                      <circle cx="8" cy="11" r="2" />
                      <path d="M13 10h5M13 14h5" />
                    </Icon>
                  }
                  to="/student-id"
                />
                <ProfileRow
                  dark={dark}
                  title="Learning dashboard"
                  description="View your learning progress"
                  icon={
                    <Icon>
                      <path d="M3 3v18h18" />
                      <path d="m7 14 4-4 4 3 6-7" />
                    </Icon>
                  }
                  to="/dashboard"
                />
              </div>
            </section>
          </div>

          <div className="space-y-6">
            <section
              className={`rounded-[26px] border p-5 shadow-sm sm:p-6 ${panel}`}
            >
              <div className="mb-4">
                <h2 className={`text-lg font-bold ${heading}`}>Preferences</h2>
                <p className={`mt-1 text-sm ${muted}`}>
                  Personalise your academy experience.
                </p>
              </div>

              <div
                className={`flex items-center gap-4 rounded-2xl p-3 ${dark ? "bg-slate-700/40" : "bg-white/55"}`}
              >
                <div
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${dark ? "bg-slate-600 text-blue-100" : "bg-[#DCE5EF] text-[#24466B]"}`}
                >
                  <Icon>
                    <circle cx="12" cy="12" r="4" />
                    <path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
                  </Icon>
                </div>

                <div className="min-w-0 flex-1">
                  <p className={`font-semibold ${heading}`}>Appearance</p>
                  <p className={`mt-1 text-xs ${muted}`}>
                    Choose light or dark mode.
                  </p>
                  <p
                    className={`mt-1 text-xs font-semibold ${dark ? "text-blue-200" : "text-[#24466B]"}`}
                  >
                    Current: {dark ? "Dark mode" : "Light mode"}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={toggleTheme}
                  aria-label={`Switch to ${dark ? "light" : "dark"} mode`}
                  aria-pressed={dark}
                  className={`relative h-7 w-14 shrink-0 rounded-full transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 ${
                    dark ? "bg-blue-400" : "bg-slate-300"
                  }`}
                >
                  <span
                    className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition-transform duration-300 ${
                      dark ? "translate-x+20" : "translate-x-1"
                    }`}
                  />
                </button>
              </div>

              <div
                className={`mt-3 rounded-2xl p-3 ${dark ? "bg-slate-700/40" : "bg-white/55"}`}
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${dark ? "bg-slate-600 text-blue-100" : "bg-[#DCE5EF] text-[#24466B]"}`}
                  >
                    <Icon>
                      <path d="M12 3v18M3 12h18" />
                      <circle cx="12" cy="12" r="8" />
                    </Icon>
                  </div>
                  <div>
                    <p className={`font-semibold ${heading}`}>
                      Theme preference
                    </p>
                    <p className={`mt-1 text-xs ${muted}`}>
                      Your choice is saved on this device.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            <section
              className={`rounded-[26px] border p-5 shadow-sm sm:p-6 ${panel}`}
            >
              <div className="mb-4">
                <h2 className={`text-lg font-bold ${heading}`}>
                  Support & Security
                </h2>
                <p className={`mt-1 text-sm ${muted}`}>
                  Get assistance and manage your account.
                </p>
              </div>

              <div className={`divide-y ${divider}`}>
                <ProfileRow
                  dark={dark}
                  title="Help & Support"
                  description="Get help with your account or learning"
                  icon={
                    <Icon>
                      <path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5Z" />
                    </Icon>
                  }
                  to="/help-support"
                />
                <ProfileRow
                  dark={dark}
                  title="Account security"
                  description="Manage your password and access"
                  icon={
                    <Icon>
                      <rect x="4" y="10" width="16" height="11" rx="2" />
                      <path d="M8 10V7a4 4 0 0 1 8 0v3" />
                    </Icon>
                  }
                  to="/account-security"
                />
                <ProfileRow
                  dark={dark}
                  title="Student Guide"
                  description="Learn how to use the academy"
                  icon={
                    <Icon>
                      <circle cx="12" cy="12" r="9" />
                      <path d="M9.5 9a2.5 2.5 0 1 1 4.3 1.7c-1 .9-1.8 1.2-1.8 2.8M12 17h.01" />
                    </Icon>
                  }
                  to="/student-guide"
                />
              </div>
            </section>

            <section
              className={`rounded-[26px] border p-5 shadow-sm sm:p-6 ${panel}`}
            >
              <h2 className={`text-lg font-bold ${heading}`}>Account</h2>
              <p className={`mt-1 text-sm ${muted}`}>
                Sign out of your academy account.
              </p>
              <Link
                to="/login"
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full border border-red-300/50 bg-red-500/10 px-5 py-3 text-sm font-semibold text-red-500 transition hover:bg-red-500/15 focus:outline-none focus:ring-2 focus:ring-red-400"
              >
                <Icon size={18}>
                  <path d="M10 17l5-5-5-5M15 12H3" />
                  <path d="M12 3h7a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-7" />
                </Icon>
                Log Out
              </Link>
            </section>
          </div>
        </div>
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
            style={{ transform: `translateX(${activeIndex * 100}%)` }}
          />

          {navigationItems.map((item, index) => {
            const isActive = activeIndex === index;

            return (
              <Link
                key={item.to}
                to={item.to}
                aria-current={isActive ? "page" : undefined}
                className={`relative z-10 flex min-w-0 flex-col items-center justify-center gap-1 rounded-full px-1 py-2.5 transition-colors duration-300 ${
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

export default StudentProfilePage;
