import { Link } from "react-router-dom";

function VerificationExpiredPage() {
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
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-amber-100 text-amber-700">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              className="h-8 w-8"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="9" />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 7v5l3 2"
              />
            </svg>
          </div>

          <h1 className="text-2xl font-bold text-(--color-text)">
            Verification Link Expired
          </h1>

          <p className="mt-4 text-sm leading-7 text-(--color-muted)">
            This verification link is no longer valid. It has been expired.
          </p>

          <p className="mt-3 text-sm leading-7 text-(--color-muted)">
            And verification link can only be used
            once.
          </p>

          <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-4 text-left">
            <p className="text-sm font-semibold text-amber-800">
              What should you do?
            </p>

            <p className="mt-2 text-sm leading-6 text-amber-800">
              Return to the verification page and request a new verification
              email. Use the latest link promptly.
            </p>
          </div>

          <Link
            to="/verify-email"
            className="mt-7 block w-full rounded-xl bg-(--color-primary) px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#193958]"
          >
            Return to Email Verification
          </Link>

          <div className="mt-6 border-t border-slate-200 pt-5">
            <Link
              to="/login"
              className="text-sm font-medium text-(--color-primary) hover:underline"
            >
              Return to Sign In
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

export default VerificationExpiredPage;
