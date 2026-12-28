import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

const countries = [
  "Nigeria",
  "Ghana",
  "Kenya",
  "South Africa",
  "Uganda",
  "Tanzania",
  "Rwanda",
  "Cameroon",
  "Egypt",
  "United States",
  "United Kingdom",
  "Canada",
  "Australia",
  "Germany",
  "France",
  "India",
  "Pakistan",
  "Bangladesh",
  "United Arab Emirates",
  "Saudi Arabia",
];

const countryCodes = [
  { country: "Nigeria", code: "+234" },
  { country: "Ghana", code: "+233" },
  { country: "Kenya", code: "+254" },
  { country: "South Africa", code: "+27" },
  { country: "Uganda", code: "+256" },
  { country: "Tanzania", code: "+255" },
  { country: "Rwanda", code: "+250" },
  { country: "Cameroon", code: "+237" },
  { country: "Egypt", code: "+20" },
  { country: "United States", code: "+1" },
  { country: "United Kingdom", code: "+44" },
  { country: "Canada", code: "+1" },
  { country: "Australia", code: "+61" },
  { country: "Germany", code: "+49" },
  { country: "France", code: "+33" },
  { country: "India", code: "+91" },
  { country: "Pakistan", code: "+92" },
  { country: "Bangladesh", code: "+880" },
  { country: "United Arab Emirates", code: "+971" },
  { country: "Saudi Arabia", code: "+966" },
];

const nigerianStates = [
  "Abia",
  "Adamawa",
  "Akwa Ibom",
  "Anambra",
  "Bauchi",
  "Bayelsa",
  "Benue",
  "Borno",
  "Cross River",
  "Delta",
  "Ebonyi",
  "Edo",
  "Ekiti",
  "Enugu",
  "Gombe",
  "Imo",
  "Jigawa",
  "Kaduna",
  "Kano",
  "Katsina",
  "Kebbi",
  "Kogi",
  "Kwara",
  "Lagos",
  "Nasarawa",
  "Niger",
  "Ogun",
  "Ondo",
  "Osun",
  "Oyo",
  "Plateau",
  "Rivers",
  "Sokoto",
  "Taraba",
  "Yobe",
  "Zamfara",
  "Federal Capital Territory",
];

function ProfileSetupPage() {
  const [formData, setFormData] = useState({
    phoneCode: "+234",
    phone: "",
    country: "",
    region: "",
  });

  const [photo, setPhoto] = useState(null);
  const [photoPreview, setPhotoPreview] = useState("");
  const [error, setError] = useState("");

  const previewUrlRef = useRef(null);

  useEffect(() => {
    return () => {
      if (previewUrlRef.current) {
        URL.revokeObjectURL(previewUrlRef.current);
      }
    };
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
      ...(name === "country"
        ? {
            region: "",
            phoneCode:
              countryCodes.find((item) => item.country === value)?.code ||
              previous.phoneCode,
          }
        : {}),
    }));

    setError("");
  };

  const handlePhotoChange = (event) => {
    const selectedFile = event.target.files?.[0];

    if (!selectedFile) return;

    const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

    if (!allowedTypes.includes(selectedFile.type)) {
      setError("Please select a JPG, PNG or WebP image.");
      event.target.value = "";
      return;
    }

    if (selectedFile.size > 5 * 1024 * 1024) {
      setError("Your photograph must not exceed 5 MB.");
      event.target.value = "";
      return;
    }

    if (previewUrlRef.current) {
      URL.revokeObjectURL(previewUrlRef.current);
    }

    const newPreviewUrl = URL.createObjectURL(selectedFile);

    previewUrlRef.current = newPreviewUrl;

    setPhoto(selectedFile);
    setPhotoPreview(newPreviewUrl);
    setError("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setError("");

    if (!countries.includes(formData.country)) {
      setError("Please select a country from the available suggestions.");
      return;
    }

    if (!photo) {
      setError("Please upload your passport photograph.");
      return;
    }

    if (formData.phone.replace(/\D/g, "").length < 7) {
      setError("Please enter a valid phone number.");
      return;
    }

    // Profile saving and photo storage will be connected to the backend later.
  };

  return (
    <main className="min-h-screen bg-(--color-background) px-5 py-12 sm:py-16">
      <div className="mx-auto max-w-2xl">
        <div className="mb-8 text-center">
          <Link to="/" className="inline-flex items-center">
            <span className="text-2xl font-extrabold tracking-tight text-(--color-primary)">
              AAT <span className="text-(--color-text)">Tech Academy</span>
            </span>
          </Link>

          <p className="mt-8 text-sm font-semibold uppercase tracking-[0.18em] text-(--color-primary)">
            Student Onboarding
          </p>

          <h1 className="mt-3 text-3xl font-bold tracking-tight text-(--color-text)">
            Set Up Your Profile
          </h1>

          <p className="mx-auto mt-3 max-w-lg text-sm leading-7 text-(--color-muted)">
            Complete your student profile to help us maintain your academy
            records and prepare your student identification card.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-white/70 bg-(--color-surface) p-6 shadow-sm sm:p-8"
        >
          <div className="mb-8">
            <h2 className="text-lg font-bold text-(--color-text)">
              Profile Photograph
            </h2>

            <p className="mt-2 text-sm leading-6 text-(--color-muted)">
              Upload a clear photograph of yourself for your student profile and
              ID card.
            </p>

            <div className="mt-5 flex flex-col items-center gap-4 rounded-xl border border-dashed border-slate-300 bg-white/60 px-5 py-7">
              <div className="flex h-28 w-28 items-center justify-center overflow-hidden rounded-full border-4 border-slate-200 bg-slate-100">
                {photoPreview ? (
                  <img
                    src={photoPreview}
                    alt="Selected profile photograph preview"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    className="h-12 w-12 text-slate-400"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="8" r="4" />
                    <path d="M4 21a8 8 0 0 1 16 0" />
                  </svg>
                )}
              </div>

              <label
                htmlFor="profilePhoto"
                className="cursor-pointer rounded-lg bg-(--color-primary) px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#193958]"
              >
                {photo ? "Change Photograph" : "Upload Photograph"}
              </label>

              <input
                id="profilePhoto"
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handlePhotoChange}
                className="sr-only"
              />

              <p className="text-center text-xs text-(--color-muted)">
                JPG, PNG or WebP · Maximum size: 5 MB
              </p>

              {photo && (
                <p className="text-xs font-medium text-(--color-primary)">
                  Selected: {photo.name}
                </p>
              )}
            </div>
          </div>

          <div className="border-t border-slate-200 pt-7">
            <h2 className="text-lg font-bold text-(--color-text)">
              Contact Information
            </h2>

            <div className="mt-5 space-y-5">
              <div>
                <label
                  htmlFor="phoneCode"
                  className="mb-2 block text-sm font-semibold text-(--color-text)"
                >
                  Country Calling Code
                </label>

                <select
                  id="phoneCode"
                  name="phoneCode"
                  value={formData.phoneCode}
                  onChange={handleChange}
                  required
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-(--color-text) outline-none focus:border-(--color-primary) focus:ring-2 focus:ring-blue-900/10"
                >
                  {countryCodes.map((item) => (
                    <option key={item.country} value={item.code}>
                      {item.country} ({item.code})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="phone"
                  className="mb-2 block text-sm font-semibold text-(--color-text)"
                >
                  Phone Number
                </label>

                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Enter your phone number"
                  autoComplete="tel-national"
                  required
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-(--color-text) outline-none focus:border-(--color-primary) focus:ring-2 focus:ring-blue-900/10"
                />
              </div>
            </div>
          </div>

          <div className="mt-7 border-t border-slate-200 pt-7">
            <h2 className="text-lg font-bold text-(--color-text)">
              Location Information
            </h2>

            <div className="mt-5 space-y-5">
              <div>
                <label
                  htmlFor="country"
                  className="mb-2 block text-sm font-semibold text-(--color-text)"
                >
                  Country
                </label>

                <input
                  id="country"
                  name="country"
                  type="text"
                  list="countryOptions"
                  value={formData.country}
                  onChange={handleChange}
                  placeholder="Search or enter your country"
                  autoComplete="country-name"
                  required
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-(--color-text) outline-none focus:border-(--color-primary) focus:ring-2 focus:ring-blue-900/10"
                />

                <datalist id="countryOptions">
                  {countries.map((country) => (
                    <option key={country} value={country} />
                  ))}
                </datalist>
              </div>

              <div>
                <label
                  htmlFor="region"
                  className="mb-2 block text-sm font-semibold text-(--color-text)"
                >
                  {formData.country === "Nigeria"
                    ? "State / FCT"
                    : "State / Province / Region"}
                </label>

                {formData.country === "Nigeria" ? (
                  <select
                    id="region"
                    name="region"
                    value={formData.region}
                    onChange={handleChange}
                    required
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-(--color-text) outline-none focus:border-(--color-primary) focus:ring-2 focus:ring-blue-900/10"
                  >
                    <option value="">Select your state or FCT</option>

                    {nigerianStates.map((state) => (
                      <option key={state} value={state}>
                        {state}
                      </option>
                    ))}
                  </select>
                ) : (
                  <input
                    id="region"
                    name="region"
                    type="text"
                    value={formData.region}
                    onChange={handleChange}
                    placeholder="Enter your state, province or region"
                    required
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-(--color-text) outline-none focus:border-(--color-primary) focus:ring-2 focus:ring-blue-900/10"
                  />
                )}
              </div>
            </div>
          </div>

          {error && (
            <p
              role="alert"
              className="mt-6 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700"
            >
              {error}
            </p>
          )}

          <div className="mt-8">
            <button
              type="submit"
              className="w-full rounded-xl bg-(--color-primary) px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#193958]"
            >
              Save Profile and Continue
            </button>

            <p className="mt-4 text-center text-xs leading-5 text-(--color-muted)">
              Your profile information will be securely saved when backend
              integration is completed.
            </p>
          </div>
        </form>
      </div>
    </main>
  );
}

export default ProfileSetupPage;
