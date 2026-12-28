import { Link } from "react-router-dom";

function VerificationSuccessPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-(--color-background) px-5 py-12">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <Link to="/" className="inline-flex items-center justify-center">
            <span className="text-2xl font-extrabold tracking-tight text-(--color-primary)">
              AAT <span className="text-(--color-text)">Tech Academy</span>
            </span>
          </Link>
        </div>

        <div className="rounded-2xl border border-white/70 bg-(--color-surface) p-6 text-center shadow-xl shadow-slate-900/5 sm:p-8">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="h-8 w-8"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m5 12 4 4L19 6"
              />
            </svg>
          </div>

          <h1 className="text-2xl font-bold text-(--color-text)">
            Email Verified Successfully!
          </h1>

          <p className="mt-4 text-sm leading-7 text-(--color-muted)">
            Your email address has been verified and your AAT Tech Academy
            account is now activated.
          </p>

          <p className="mt-3 text-sm leading-7 text-(--color-muted)">
            You're one step closer to beginning your technology learning
            journey. Sign in to continue with your student onboarding.
          </p>

          <Link
            to="/login"
            className="mt-7 block w-full rounded-xl bg-(--color-primary) px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#193958]"
          >
            Continue to Sign In
          </Link>

          <div className="mt-6 border-t border-slate-200 pt-5">
            <Link
              to="/"
              className="text-sm font-medium text-(--color-primary) hover:underline"
            >
              Back to Home
            </Link>
          </div>
        </div>

        <p className="mt-6 text-center text-xs text-(--color-muted)">
          AAT Tech Academy · AAT Tech Solutions
        </p>
      </div>
    </main>
  );
}

export default VerificationSuccessPage;
