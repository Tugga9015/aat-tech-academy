import { useState } from "react";
import { Link } from "react-router-dom";

function ForgotPasswordPage() {
  const [email, setEmail] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    // Password reset email delivery will be connected to the backend later.
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-(--color-background) px-5 py-12">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <Link to="/" className="inline-flex items-center justify-center">
            <span className="text-2xl font-extrabold tracking-tight text-(--color-primary)">
              {/* AAT <span className="text-(--color-text)">Tech Academy</span> */}
            </span>
          </Link>
        </div>

        {/* Password Reset Form */}
        <div className="rounded-2xl border border-white/70 bg-(--color-surface) p-6 shadow-xl shadow-slate-900/5 sm:p-8">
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
              <rect x="3" y="10" width="18" height="11" rx="2" />
              <path d="M7 10V7a5 5 0 0 1 10 0v3" />
            </svg>
          </div>

          <h1 className="text-center text-2xl font-bold text-(--color-text)">
            Forgot Your Password?
          </h1>

          <p className="mt-3 text-center text-sm leading-6 text-(--color-muted)">
            Don't worry. Enter the email address associated with your account
            and we'll send you instructions to reset your password.
          </p>

          <form onSubmit={handleSubmit} className="mt-7 space-y-5">
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-semibold text-(--color-text)"
              >
                Email Address
              </label>

              <input
                id="email"
                name="email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="Enter your registered email"
                autoComplete="email"
                required
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-(--color-text) outline-none transition focus:border-(--color-primary) focus:ring-2 focus:ring-blue-900/10"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-linear-to-r from-(--color-primary) to-[#35699D]    px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#193958]"
            >
              Send Reset Instructions
            </button>
          </form>

          <div className="my-6 border-t border-slate-200" />

          <p className="text-center text-sm text-(--color-muted)">
            Remembered your password?{" "}
            <Link
              to="/login"
              className="font-bold text-(--color-primary) hover:underline"
            >
              Sign In
            </Link>
          </p>
        </div>

        <div className="mt-6 text-center">
          <Link
            to="/"
            className="text-sm font-medium text-(--color-primary) hover:underline"
          >
            ← Back to Home
          </Link>
        </div>
      </div>
    </main>
  );
}

export default ForgotPasswordPage;
