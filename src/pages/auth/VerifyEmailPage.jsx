import { Link } from "react-router-dom";

function VerifyEmailPage() {
  // This will eventually come from the registration process.
  const email = "your email address";

  const handleResendEmail = () => {
    // Resending verification emails will be connected to the backend later.
  };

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
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 text-(--color-primary)">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              className="h-8 w-8"
              aria-hidden="true"
            >
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="m3 7 9 6 9-6" />
            </svg>
          </div>

          <h1 className="text-2xl font-bold text-(--color-text)">
            Verify Your Email
          </h1>

          <p className="mt-3 text-sm leading-6 text-(--color-muted)">
            We've sent a verification link to:
          </p>

          <p className="mt-2 break-all font-semibold text-(--color-primary)">
            {email}
          </p>

          <p className="mt-5 text-sm leading-6 text-(--color-muted)">
            Open the email and click the verification link to activate your AAT
            Tech Academy account.
          </p>

          <div className="mt-6 rounded-xl border border-blue-200 bg-blue-50 p-4 text-left">
            <p className="text-sm font-semibold text-(--color-primary)">
              Important
            </p>

            <p className="mt-2 text-sm leading-6 text-(--color-muted)">
              Your verification link:
            </p>

            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-(--color-muted)">
              <li>Expires after 5 minutes.</li>
              <li>Can only be used once.</li>
              <li>Must be used to activate your account.</li>
            </ul>
          </div>

          <p className="mt-6 text-sm leading-6 text-(--color-muted)">
            Didn't receive the email? Check your spam or junk folder.
          </p>

          <button
            type="button"
            onClick={handleResendEmail}
            className="mt-5 w-full rounded-xl border border-(--color-primary) px-5 py-3 text-sm font-semibold text-(--color-primary) transition-colors hover:bg-blue-50"
          >
            Resend Verification Email
          </button>

          <div className="my-6 border-t border-slate-200" />

          <Link
            to="/login"
            className="text-sm font-semibold text-(--color-primary) hover:underline"
          >
            Return to Sign In
          </Link>
        </div>

        <p className="mt-6 text-center text-xs text-(--color-muted)">
          AAT Tech Academy · AAT Tech Solutions
        </p>
      </div>
    </main>
  );
}

export default VerifyEmailPage;
