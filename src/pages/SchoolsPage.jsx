import { useEffect } from "react";
import { Link } from "react-router-dom";

const schools = [
  {
    number: "01",
    category: "Software Development",
    title: "Build the digital experiences of tomorrow.",
    description:
      "Explore the principles of building websites, applications and software systems through structured learning and practical development.",
    programmes: [
      "Frontend Development",
      "Backend Development",
      "Full-stack Development",
    ],
    accent: "bg-[#24466B]",
    label: "Development",
  },
  {
    number: "02",
    category: "Cybersecurity",
    title: "Understand the world of digital security.",
    description:
      "Develop an understanding of cybersecurity principles, digital threats, security practices and the importance of protecting information systems.",
    programmes: ["Cybersecurity"],
    accent: "bg-[#526477]",
    label: "Security",
  },
  {
    number: "03",
    category: "AI & Automation",
    title: "Explore intelligent technology and automation.",
    description:
      "Discover how artificial intelligence and automation can be applied to solve problems, improve workflows and create useful digital solutions.",
    programmes: ["AI Automation"],
    accent: "bg-[#315B88]",
    label: "Innovation",
  },
];

function SectionHeading({ eyebrow, title, description, centered = false }) {
  return (
    <div
      data-reveal
      className={`max-w-2xl ${centered ? "mx-auto text-center" : ""}`}
    >
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#24466B]">
        {eyebrow}
      </p>

      <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight text-[#172B43] sm:text-4xl">
        {title}
      </h2>

      {description && (
        <p className="mt-5 text-sm leading-8 text-[#526477] sm:text-base">
          {description}
        </p>
      )}
    </div>
  );
}

function SchoolsPage() {
  useEffect(() => {
    const revealElements = document.querySelectorAll("[data-reveal]");

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      revealElements.forEach((element) => {
        element.classList.add("is-visible");
      });

      return;
    }

    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            currentObserver.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px",
      },
    );

    revealElements.forEach((element) => {
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <main className="overflow-hidden bg-[#DCE5EF] text-[#172B43]">
      <style>{`
        [data-reveal] {
          opacity: 0;
          transform: translateY(18px);
          transition:
            opacity 700ms ease,
            transform 700ms ease;
        }

        [data-reveal].is-visible {
          opacity: 1;
          transform: translateY(0);
        }

        @media (prefers-reduced-motion: reduce) {
          [data-reveal] {
            opacity: 1;
            transform: none;
            transition: none;
          }
        }
      `}</style>

      {/* Hero */}
      <section className="relative px-6 pb-20 pt-40 sm:px-8 sm:pb-28 sm:pt-48">
        <div className="pointer-events-none absolute -right-24 top-24 h-80 w-80 rounded-full border border-[#24466B]/10" />
        <div className="pointer-events-none absolute -right-12 top-36 h-56 w-56 rounded-full border border-[#24466B]/10" />

        <div className="relative mx-auto max-w-7xl">
          <div className="max-w-3xl" data-reveal>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#24466B]">
              Explore Our Schools
            </p>

            <h1 className="mt-6 text-4xl font-semibold leading-[1.15] tracking-tight text-[#172B43] sm:text-5xl lg:text-6xl">
              Find your direction in the world of technology.
            </h1>

            <p className="mt-7 max-w-2xl text-base leading-8 text-[#526477] sm:text-lg">
              Discover different areas of technology through structured
              programmes designed to help you understand concepts, develop
              practical skills and apply what you learn.
            </p>

            <Link
              to="/courses"
              className="mt-9 inline-flex items-center justify-center rounded-full bg-[#24466B] px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors duration-300 hover:bg-[#315B88]"
            >
              Explore All Courses
            </Link>
          </div>

          <div data-reveal className="mt-16 border-t border-[#24466B]/15 pt-7">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#526477]">
              Three areas of learning
            </p>

            <div className="mt-5 flex flex-wrap gap-x-10 gap-y-4">
              {schools.map((school) => (
                <div key={school.number} className="flex items-center gap-3">
                  <span className="text-sm font-bold text-[#24466B]">
                    {school.number}
                  </span>

                  <span className="text-sm font-medium text-[#172B43]">
                    {school.category}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Schools Introduction */}
      <section className="bg-[#F1F3F2] px-6 py-20 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Our Academic Structure"
            title="Different disciplines. One learning destination."
            description="AAT Tech Academy brings together three technology learning areas. Each school represents a distinct field, with programmes organised around its subject area."
          />
        </div>
      </section>

      {/* School Cards */}
      <section className="bg-[#DCE5EF] px-6 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-7 lg:grid-cols-3">
            {schools.map((school) => (
              <article
                key={school.number}
                data-reveal
                className="flex flex-col overflow-hidden rounded-[1.75rem] border border-white/70 bg-[#F1F3F2] shadow-[0_12px_35px_rgba(23,43,67,0.04)] transition-shadow duration-300 hover:shadow-[0_20px_45px_rgba(23,43,67,0.09)]"
              >
                {/* Card Header */}
                <div
                  className={`${school.accent} relative overflow-hidden px-7 py-9 text-white`}
                >
                  <div className="pointer-events-none absolute -right-10 -top-12 h-40 w-40 rounded-full border border-white/15" />
                  <div className="pointer-events-none absolute -right-4 -top-6 h-28 w-28 rounded-full border border-white/15" />

                  <div className="relative flex items-center justify-between">
                    <span className="text-sm font-semibold tracking-widest text-white/70">
                      {school.number}
                    </span>

                    <span className="rounded-full border border-white/25 px-3 py-1 text-xs font-medium text-white/85">
                      {school.label}
                    </span>
                  </div>

                  <h2 className="relative mt-12 text-2xl font-semibold tracking-tight sm:text-3xl">
                    {school.category}
                  </h2>
                </div>

                {/* Card Content */}
                <div className="flex flex-1 flex-col p-7">
                  <h3 className="text-xl font-semibold leading-snug text-[#172B43]">
                    {school.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-[#526477]">
                    {school.description}
                  </p>

                  <div className="mt-8 border-t border-[#24466B]/10 pt-6">
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#24466B]">
                      Available Programmes
                    </p>

                    <ul className="mt-5 space-y-4">
                      {school.programmes.map((programme) => (
                        <li
                          key={programme}
                          className="flex items-center gap-3 text-sm font-medium text-[#172B43]"
                        >
                          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#DCE5EF] text-xs text-[#24466B]">
                            ✓
                          </span>

                          {programme}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    to="/courses"
                    className="mt-9 inline-flex items-center justify-between border-t border-[#24466B]/10 pt-5 text-sm font-semibold text-[#24466B] transition-colors duration-300 hover:text-[#3B82F6]"
                  >
                    Explore Programmes
                    <span className="text-lg">→</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Learning Philosophy */}
      <section className="bg-[#F1F3F2] px-6 py-20 sm:px-8 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:items-center">
          <SectionHeading
            eyebrow="The AAT Learning Experience"
            title="Learn with structure. Develop with purpose."
            description="Our programmes follow a structured learning approach that helps learners progress through lessons, practical activities, assessments and projects."
          />

          <div
            data-reveal
            className="rounded-[1.75rem] border border-[#24466B]/10 bg-[#DCE5EF] p-8 sm:p-10"
          >
            <div className="space-y-7">
              {[
                {
                  number: "01",
                  title: "Understand",
                  description:
                    "Learn concepts through organised lessons and explanations.",
                },
                {
                  number: "02",
                  title: "Practise",
                  description:
                    "Strengthen understanding through practical activities and assignments.",
                },
                {
                  number: "03",
                  title: "Apply",
                  description:
                    "Demonstrate your knowledge through projects and assessments.",
                },
              ].map((step) => (
                <div key={step.number} className="flex gap-5">
                  <span className="text-sm font-bold text-[#24466B]">
                    {step.number}
                  </span>

                  <div>
                    <h3 className="font-semibold text-[#172B43]">
                      {step.title}
                    </h3>

                    <p className="mt-2 text-sm leading-7 text-[#526477]">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="bg-[#24466B] px-6 py-20 text-white sm:px-8 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl" data-reveal>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/65">
              Take the Next Step
            </p>

            <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
              Discover a programme that moves you forward.
            </h2>

            <p className="mt-5 text-sm leading-7 text-white/75">
              Explore the available courses at AAT Tech Academy and begin
              building your knowledge in technology.
            </p>

            <Link
              to="/courses"
              className="mt-8 inline-flex items-center justify-center rounded-full bg-[#F1F3F2] px-8 py-4 text-sm font-semibold text-[#24466B] transition-colors duration-300 hover:bg-white"
            >
              View All Courses
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

export default SchoolsPage;
