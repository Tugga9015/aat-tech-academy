import { Link } from "react-router-dom";
import academyLogo from "../../assets/aatLogo.png";

function StudentIDCardPage() {
  const student = {
    fullName: "Student Name",
    studentId: "Pending Generation",
    programme: "Your Enrolled Programme",
    registrationDate: "Pending",
    photo: "",
  };

  return (
    <main className="min-h-screen bg-(--color-background) px-5 py-12 sm:py-16">
      <div className="mx-auto max-w-3xl">
        <div className="mb-10 text-center">
          <Link to="/" className="inline-flex items-center">
            <img
              src={academyLogo}
              alt="AAT Tech Academy"
              className="h-12 w-auto object-contain"
            />
          </Link>

          <p className="mt-8 text-xs font-bold uppercase tracking-[0.2em] text-(--color-primary)">
            Student Onboarding
          </p>

          <h1 className="mt-3 text-3xl font-bold tracking-tight text-(--color-text)">
            Student Identity Card
          </h1>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-(--color-muted)">
            Your official academy identification card.
          </p>
        </div>

        <section className="rounded-2xl border border-white/70 bg-(--color-surface) p-4 shadow-sm sm:p-8">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="font-bold text-(--color-text)">Card Preview</h2>

            <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-(--color-primary)">
              Design Preview
            </span>
          </div>

          {/* FRONT OF CARD */}
          <div className="mx-auto w-full max-w-140 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl">
            <div className="relative overflow-hidden bg-[#0B1428] px-5 py-4 sm:px-7">
              <div className="absolute -right-10 -top-16 h-36 w-36 rounded-full border border-white/10" />

              <div className="relative flex items-center justify-between gap-3">
                <img
                  src={academyLogo}
                  alt="AAT Tech Academy"
                  className="h-10 max-w-[65%] object-contain object-left"
                />

                <div className="text-right">
                  <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-blue-200 sm:text-[10px]">
                    Official
                  </p>
                  <p className="mt-1 text-[10px] font-bold uppercase tracking-wider text-white sm:text-xs">
                    Student ID
                  </p>
                </div>
              </div>

              <div className="absolute bottom-0 left-0 h-1 w-full bg-[#24466B]" />
            </div>

            <div className="flex gap-4 px-4 py-6 sm:gap-7 sm:px-7 sm:py-7">
              {/* STUDENT PHOTO */}
              <div className="w-[32%] max-w-36.25 shrink-0">
                <div className="aspect-4/5 overflow-hidden rounded-xl border-[3px] border-[#24466B] bg-slate-100">
                  {student.photo ? (
                    <img
                      src={student.photo}
                      alt="Student portrait"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.3"
                        className="h-12 w-12 text-slate-400"
                        aria-hidden="true"
                      >
                        <circle cx="12" cy="8" r="4" />
                        <path d="M4 21a8 8 0 0 1 16 0" />
                      </svg>
                    </div>
                  )}
                </div>

                <p className="mt-2 text-center text-[9px] font-bold uppercase tracking-wider text-[#24466B]">
                  Student
                </p>
              </div>

              {/* STUDENT DETAILS */}
              <div className="min-w-0 flex-1">
                <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#24466B] sm:text-[10px]">
                  Registered Learner
                </p>

                <h3 className="mt-2 wrap-break-word text-lg font-extrabold leading-tight text-[#172B43] sm:text-2xl">
                  {student.fullName}
                </h3>

                <div className="mt-5 space-y-3 sm:mt-6 sm:space-y-4">
                  <div>
                    <p className="text-[9px] font-bold uppercase tracking-wider text-slate-400 sm:text-[10px]">
                      Student ID Number
                    </p>
                    <p className="mt-1 wrap-break-word text-xs font-bold text-[#24466B] sm:text-sm">
                      {student.studentId}
                    </p>
                  </div>

                  <div>
                    <p className="text-[9px] font-bold uppercase tracking-wider text-slate-400 sm:text-[10px]">
                      Programme
                    </p>
                    <p className="mt-1 wrap-break-word text-xs font-semibold text-[#172B43] sm:text-sm">
                      {student.programme}
                    </p>
                  </div>

                  <div>
                    <p className="text-[9px] font-bold uppercase tracking-wider text-slate-400 sm:text-[10px]">
                      Registration Date
                    </p>
                    <p className="mt-1 text-xs font-semibold text-[#172B43] sm:text-sm">
                      {student.registrationDate}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between gap-2 bg-[#0B1428] px-5 py-3 sm:px-7">
              <p className="text-[9px] font-bold uppercase tracking-[0.15em] text-white sm:text-[10px]">
                AAT TECH ACADEMY
              </p>
              <p className="text-[9px] text-blue-200 sm:text-[10px]">
                Learn. Build. Grow.
              </p>
            </div>
          </div>

          {/* BACK OF CARD */}
          <div className="mx-auto mt-9 w-full max-w-140 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl">
            <div className="flex items-center justify-between gap-3 bg-[#0B1428] px-5 py-4 sm:px-7">
              <img
                src={academyLogo}
                alt="AAT Tech Academy"
                className="h-10 max-w-[60%] object-contain object-left"
              />

              <p className="text-right text-[10px] font-bold uppercase tracking-wider text-white sm:text-xs">
                Card Information
              </p>
            </div>

            <div className="grid grid-cols-[1fr_auto] items-center gap-5 px-5 py-6 sm:gap-8 sm:px-7 sm:py-8">
              <div>
                <h3 className="text-sm font-bold text-[#172B43] sm:text-base">
                  Student Identification
                </h3>

                <div className="mt-4 space-y-3 text-xs leading-5 text-slate-600 sm:text-sm sm:leading-6">
                  <p>
                    This card identifies the holder as a registered learner of
                    AAT Tech Academy.
                  </p>

                  <p>
                    It is intended for academy-related identification and
                    verification purposes.
                  </p>

                  <p>
                    If found, please return it through the academy's official
                    support channels.
                  </p>
                </div>
              </div>

              {/* QR PLACEHOLDER */}
              <div className="w-26.25 shrink-0 text-center sm:w-31.25">
                <div className="flex aspect-square items-center justify-center rounded-xl border border-dashed border-[#24466B]/40 bg-[#F1F3F2] p-3">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.3"
                    className="h-full w-full text-[#24466B]"
                    aria-hidden="true"
                  >
                    <rect x="3" y="3" width="7" height="7" rx="1" />
                    <rect x="14" y="3" width="7" height="7" rx="1" />
                    <rect x="3" y="14" width="7" height="7" rx="1" />
                    <path d="M14 14h3v3h-3zM20 14v2M14 20h2M19 19h2v2h-2z" />
                  </svg>
                </div>

                <p className="mt-2 text-[9px] font-bold uppercase tracking-wider text-[#24466B]">
                  Verify Student
                </p>

                <p className="mt-1 text-[9px] leading-4 text-slate-400">
                  QR code pending
                </p>
              </div>
            </div>

            <div className="border-t border-slate-200 bg-[#F1F3F2] px-5 py-4 text-center sm:px-7">
              <p className="text-[10px] font-bold text-[#24466B]">
                AAT TECH ACADEMY
              </p>
              <p className="mt-1 text-[9px] text-slate-500">
                Technology Education. Practical Excellence.
              </p>
            </div>
          </div>
        </section>

        {/* BACKEND NOTICE */}
        <div className="mt-6 rounded-xl border border-blue-200 bg-blue-50 px-5 py-4">
          <p className="text-sm font-bold text-(--color-primary)">
            Your official Student ID is not ready yet.
          </p>

          <p className="mt-2 text-sm leading-6 text-(--color-muted)">
            Your unique ID number, registered photograph and secure QR
            verification code will be added automatically when the academy
            backend generates your student record.
          </p>
        </div>

        <div className="mt-8 text-center">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-xl bg-(--color-primary) px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#193958]"
          >
            Return to Home
          </Link>
        </div>
      </div>
    </main>
  );
}

export default StudentIDCardPage;
