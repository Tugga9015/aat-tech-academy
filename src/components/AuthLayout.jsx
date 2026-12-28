import { Link } from "react-router-dom";

function AuthLayout({ eyebrow, title, description, children, footer }) {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#071426] px-4 py-8 sm:px-6">
      {/* Background lighting */}
      <div className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-blue-500/20 blur-[100px]" />
      <div className="pointer-events-none absolute -bottom-32 -right-20 h-96 w-96 rounded-full bg-cyan-400/15 blur-[100px]" />

      <div className="relative grid w-full max-w-6xl overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-2xl shadow-black/30 backdrop-blur-xl lg:min-h-175 lg:grid-cols-2">
        {/* Left showcase panel */}
        <aside className="relative hidden flex-col justify-between overflow-hidden bg-linear-to-br from-[#102d50] via-[#0b2039] to-[#071426] p-12 text-white lg:flex">
          <div className="absolute -right-20 top-20 h-64 w-64 rounded-full border border-blue-300/10" />
          <div className="absolute -right-10 top-32 h-44 w-44 rounded-full border border-blue-300/10" />
          <div className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-blue-500/10 blur-3xl" />

          <Link to="/" className="relative z-10 inline-flex w-fit items-center">
            <span className="text-2xl font-extrabold tracking-tight">
              AAT <span className="text-blue-300">Tech Academy</span>
            </span>
          </Link>

          <div className="relative z-10 max-w-md">
            <span className="mb-5 inline-block rounded-full border border-blue-300/20 bg-blue-300/10 px-4 py-2 text-xs font-semibold tracking-[0.2em] text-blue-200">
              LEARN · BUILD · GROW
            </span>

            <h1 className="text-4xl font-bold leading-tight xl:text-5xl">
              Your next chapter in{" "}
              <span className="text-blue-300">technology</span> starts here.
            </h1>

            <p className="mt-6 max-w-sm text-sm leading-7 text-blue-100/65">
              Develop practical skills, work on meaningful projects and build
              the confidence to create your future in technology.
            </p>

            <div className="mt-10 space-y-5">
              {[
                "Structured technology learning paths",
                "Practical projects and assignments",
                "Track your learning progress",
              ].map((feature) => (
                <div key={feature} className="flex items-center gap-3">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-400/15 text-sm text-blue-300">
                    ✓
                  </span>
                  <span className="text-sm text-blue-100/80">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          <p className="relative z-10 text-xs text-blue-100/40">
            &copy; {new Date().getFullYear()} AAT Tech Academy. All rights reserved.
          </p>
        </aside>

        {/* Form panel */}
        <section className="flex items-center justify-center bg-white/95 px-5 py-10 sm:px-10 lg:px-12">
          <div className="w-full max-w-md">
            <Link
              to="/"
              className="mb-9 inline-flex text-xl font-extrabold tracking-tight text-[#24466B] lg:hidden"
            >
              AAT <span className="ml-1 text-slate-800">Tech Academy</span>
            </Link>

            <div className="mb-8">
              <span className="text-xs font-bold tracking-[0.18em] text-blue-600">
                {eyebrow}
              </span>

              <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900">
                {title}
              </h2>

              <p className="mt-3 text-sm leading-6 text-slate-500">
                {description}
              </p>
            </div>

            {children}

            {footer && (
              <div className="mt-7 border-t border-slate-200 pt-6 text-center text-sm text-slate-500">
                {footer}
              </div>
            )}

            <div className="mt-6 text-center">
              <Link
                to="/"
                className="text-sm font-medium text-slate-500 transition hover:text-blue-600"
              >
                ← Back to Home
              </Link>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

export default AuthLayout;
