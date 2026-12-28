import { useState } from "react";
import { Link } from "react-router-dom";
import AuthLayout from "../../components/AuthLayout";

function RegisterPage() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    programme: "",
    experienceLevel: "",
    password: "",
    confirmPassword: "",
    acceptedTerms: false,
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: type === "checkbox" ? checked : value,
    }));

    setError("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (formData.password.length < 8) {
      setError("Your password must contain at least 8 characters.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Your passwords do not match.");
      return;
    }

    if (!formData.acceptedTerms) {
      setError("Please accept the Terms and Conditions.");
      return;
    }

    // Registration will be connected to the backend later.
  };

  const inputClasses =
    "w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10";

  const labelClasses = "mb-2 block text-sm font-semibold text-slate-700";

  return (
    <AuthLayout
      eyebrow="JOIN THE ACADEMY"
      title="Create your account"
      description="Start building practical technology skills with a structured learning path."
      footer={
        <>
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-bold text-blue-600 transition hover:text-blue-700"
          >
            Sign in
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Full Name */}
        <div>
          <label htmlFor="fullName" className={labelClasses}>
            Full Name
          </label>

          <input
            id="fullName"
            name="fullName"
            type="text"
            value={formData.fullName}
            onChange={handleChange}
            placeholder="Enter your full name"
            autoComplete="name"
            required
            className={inputClasses}
          />
        </div>

        {/* Email */}
        <div>
          <label htmlFor="email" className={labelClasses}>
            Email Address
          </label>

          <input
            id="email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="you@example.com"
            autoComplete="email"
            required
            className={inputClasses}
          />
        </div>

        {/* Programme */}
        <div>
          <label htmlFor="programme" className={labelClasses}>
            Choose Your Programme
          </label>

          <select
            id="programme"
            name="programme"
            value={formData.programme}
            onChange={handleChange}
            required
            className={inputClasses}
          >
            <option value="" disabled>
              Select a programme
            </option>
            <option value="frontend">Frontend Development</option>
            <option value="backend">Backend Development</option>
            <option value="fullstack">Full-stack Development</option>
            <option value="cybersecurity">Cybersecurity</option>
            <option value="ai-automation">AI Automation</option>
          </select>

          {formData.programme === "fullstack" && (
            <p className="mt-2 text-xs leading-5 text-slate-500">
              Full-stack Development includes both Frontend and Backend learning
              paths.
            </p>
          )}
        </div>

        {/* Experience */}
        <div>
          <label htmlFor="experienceLevel" className={labelClasses}>
            Learning Experience Level
          </label>

          <select
            id="experienceLevel"
            name="experienceLevel"
            value={formData.experienceLevel}
            onChange={handleChange}
            required
            className={inputClasses}
          >
            <option value="" disabled>
              Select your experience level
            </option>
            <option value="beginner">Beginner</option>
            <option value="experienced">Experienced</option>
          </select>

          <p className="mt-2 text-xs leading-5 text-slate-500">
            This helps us understand your starting point and learning needs.
          </p>
        </div>

        {/* Password */}
        <div>
          <label htmlFor="password" className={labelClasses}>
            Password
          </label>

          <div className="relative">
            <input
              id="password"
              name="password"
              type={showPassword ? "text" : "password"}
              value={formData.password}
              onChange={handleChange}
              placeholder="Create a password"
              autoComplete="new-password"
              minLength={8}
              required
              className={`${inputClasses} pr-20`}
            />

            <button
              type="button"
              onClick={() => setShowPassword((previous) => !previous)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-500 hover:text-blue-600"
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>

          <p className="mt-2 text-xs text-slate-500">
            Use at least 8 characters.
          </p>
        </div>

        {/* Confirm Password */}
        <div>
          <label htmlFor="confirmPassword" className={labelClasses}>
            Confirm Password
          </label>

          <div className="relative">
            <input
              id="confirmPassword"
              name="confirmPassword"
              type={showConfirmPassword ? "text" : "password"}
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Enter your password again"
              autoComplete="new-password"
              required
              className={`${inputClasses} pr-20`}
            />

            <button
              type="button"
              onClick={() => setShowConfirmPassword((previous) => !previous)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-500 hover:text-blue-600"
            >
              {showConfirmPassword ? "Hide" : "Show"}
            </button>
          </div>
        </div>

        {/* Terms */}
        <div className="flex items-start gap-3">
          <input
            id="acceptedTerms"
            name="acceptedTerms"
            type="checkbox"
            checked={formData.acceptedTerms}
            onChange={handleChange}
            required
            className="mt-1 h-4 w-4 shrink-0 cursor-pointer accent-[#24466B]"
          />

          <label
            htmlFor="acceptedTerms"
            className="text-xs leading-6 text-slate-500"
          >
            I agree to the AAT Tech Academy Terms and Conditions and acknowledge
            the Privacy Policy.
          </label>
        </div>

        {/* Error */}
        {error && (
          <p
            role="alert"
            className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
          >
            {error}
          </p>
        )}

        {/* Submit */}
        <button
          type="submit"
          className="w-full rounded-xl bg-[#24466B] px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-900/15 transition duration-200 hover:-translate-y-0.5 hover:bg-[#193958] hover:shadow-xl"
        >
          Create Account
        </button>
      </form>
    </AuthLayout>
  );
}

export default RegisterPage;
