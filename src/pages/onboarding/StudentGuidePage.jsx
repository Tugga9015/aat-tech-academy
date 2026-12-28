import { Link } from "react-router-dom";

const guideSections = [
  {
    number: "01",
    title: "Your Student Dashboard",
    description:
      "Your dashboard is your learning home. You can view your enrolled programme, learning progress, notifications and important updates.",
  },
  {
    number: "02",
    title: "Courses and Modules",
    description:
      "Your programme is organised into modules and lessons. Follow them in order and continue from where you last stopped.",
  },
  {
    number: "03",
    title: "Practicals and Assignments",
    description:
      "Apply what you learn through practical activities and assignments. Some activities are for practice, while projects may require formal assessment.",
  },
  {
    number: "04",
    title: "Module Examinations",
    description:
      "Complete your module examinations to demonstrate your understanding. The academy's passing mark is 75%.",
  },
  {
    number: "05",
    title: "Projects and Certificates",
    description:
      "Your final course project is an important part of completing your programme. Once it is approved, you can access your course completion certificate.",
  },
  {
    number: "06",
    title: "Help and Support",
    description:
      "If you need assistance, visit Profile → Help & Support to contact the academy support team.",
  },
];

function StudentGuidePage() {
  return (
    <main className="min-h-screen bg-(--color-background) px-5 py-12 sm:py-16">
      <div className="mx-auto max-w-4xl">
        <div className="mb-10 text-center">
          <Link to="/" className="inline-flex items-center">
            <span className="text-2xl font-extrabold tracking-tight text-(--color-primary)">
              AAT <span className="text-(--color-text)">Tech Academy</span>
            </span>
          </Link>

          <p className="mt-8 text-sm font-semibold uppercase tracking-[0.18em] text-(--color-primary)">
            Student Onboarding
          </p>

          <h1 className="mt-3 text-3xl font-bold tracking-tight text-(--color-text) sm:text-4xl">
            Welcome to Your Learning Journey
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-(--color-muted) sm:text-base">
            Before you get started, take a moment to understand how AAT Tech
            Academy works. This short guide will help you navigate your learning
            experience with confidence.
          </p>
        </div>

        <section className="rounded-2xl border border-white/70 bg-(--color-surface) p-6 shadow-sm sm:p-8">
          <div className="mb-7">
            <h2 className="text-xl font-bold text-(--color-text)">
              Getting Started at the Academy
            </h2>
            <p className="mt-2 text-sm leading-6 text-(--color-muted)">
              Here are the key areas you should know about as a student.
            </p>
          </div>

          <div className="space-y-6">
            {guideSections.map((section) => (
              <div
                key={section.number}
                className="flex gap-4 border-b border-slate-200 pb-6 last:border-0 last:pb-0"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-sm font-bold text-(--color-primary)">
                  {section.number}
                </div>

                <div>
                  <h3 className="font-bold text-(--color-text)">
                    {section.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-(--color-muted)">
                    {section.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-6 rounded-2xl border border-white/70 bg-(--color-surface) p-6 shadow-sm sm:p-8">
          <h2 className="text-lg font-bold text-(--color-text)">
            A Few Things to Remember
          </h2>

          <ul className="mt-4 space-y-3 text-sm leading-6 text-(--color-muted)">
            <li>
              <span className="font-semibold text-(--color-text)">•</span> Your
              lesson progress is saved so you can continue later.
            </li>
            <li>
              <span className="font-semibold text-(--color-text)">•</span> Work
              through your learning materials and activities consistently.
            </li>
            <li>
              <span className="font-semibold text-(--color-text)">•</span> Ask
              for support whenever you encounter a problem.
            </li>
            <li>
              <span className="font-semibold text-(--color-text)">•</span> Your
              final project must be approved before your certificate is made
              available.
            </li>
          </ul>
        </section>

        <div className="mt-8 text-center">
          <p className="mb-5 text-sm text-(--color-muted)">
            Ready to set up your student profile?
          </p>

          <Link
            to="/profile-setup"
            className="inline-flex w-full items-center justify-center rounded-xl bg-(--color-primary) px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#193958] sm:w-auto"
          >
            Continue to Profile Setup
            <span className="ml-2" aria-hidden="true">
              →
            </span>
          </Link>
        </div>
      </div>
    </main>
  );
}

export default StudentGuidePage;
