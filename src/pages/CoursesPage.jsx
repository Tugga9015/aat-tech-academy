import { useEffect } from "react";
import { Link } from "react-router-dom";

const programmes = [
  {
    number: "01",
    category: "Software Development",
    title: "Frontend Development",
    description:
      "Learn how to build the visual and interactive parts of websites. Develop an understanding of web technologies, responsive interfaces and modern frontend development.",
    focus: [
      "HTML, CSS and JavaScript",
      "React development",
      "Responsive web design",
      "Practical projects",
    ],
    accent: "bg-[#24466B]",
    tag: "Web Development",
  },
  {
    number: "02",
    category: "Software Development",
    title: "Backend Development",
    description:
      "Explore the server-side foundations of software applications, including application logic, databases, APIs and backend development.",
    focus: [
      "Server-side development",
      "Node.js and Express",
      "Databases and PostgreSQL",
      "APIs and application security",
    ],
    accent: "bg-[#526477]",
    tag: "Server-Side Development",
  },
  {
    number: "03",
    category: "Software Development",
    title: "Full-stack Development",
    description:
      "Bring frontend and backend development together. Build an understanding of how complete web applications are designed and developed.",
    focus: [
      "Frontend development",
      "Backend development",
      "Database integration",
      "Full-stack projects",
    ],
    accent: "bg-[#315B88]",
    tag: "Complete Web Development",
  },
  {
    number: "04",
    category: "Cybersecurity",
    title: "Cybersecurity",
    description:
      "Develop an understanding of digital security, cybersecurity principles, common threats and the practices used to protect systems and information.",
    focus: [
      "Security fundamentals",
      "Understanding digital threats",
      "System and network security",
      "Security practices",
    ],
    accent: "bg-[#526477]",
    tag: "Digital Security",
  },
  {
    number: "05",
    category: "Artificial Intelligence",
    title: "AI Automation",
    description:
      "Explore artificial intelligence and automation, and understand how intelligent tools and automated workflows can support real-world tasks.",
    focus: [
      "Artificial intelligence fundamentals",
      "AI-powered tools",
      "Workflow automation",
      "Practical automation projects",
    ],
    accent: "bg-[#24466B]",
    tag: "Intelligent Technology",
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

function CoursesPage() {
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

      {/* Hero Section */}
      <section className="relative px-6 pb-20 pt-40 sm:px-8 sm:pb-28 sm:pt-48">
        <div className="pointer-events-none absolute -right-28 top-24 h-80 w-80 rounded-full border border-[#24466B]/10" />
        <div className="pointer-events-none absolute -right-12 top-36 h-56 w-56 rounded-full border border-[#24466B]/10" />

        <div className="relative mx-auto max-w-7xl">
          <div className="max-w-3xl" data-reveal>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#24466B]">
              AAT Tech Academy Programmes
            </p>

            <h1 className="mt-6 text-4xl font-semibold leading-[1.15] tracking-tight text-[#172B43] sm:text-5xl lg:text-6xl">
              Learn technology. Develop skills. Build possibilities.
            </h1>

            <p className="mt-7 max-w-2xl text-base leading-8 text-[#526477] sm:text-lg">
              Discover technology programmes designed around structured lessons,
              practical activities, assessments and projects. Find a learning
              path that matches your interests.
            </p>

            <Link
              to="/contact"
              className="mt-9 inline-flex items-center justify-center rounded-full bg-[#24466B] px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors duration-300 hover:bg-[#315B88]"
            >
              Enquire About Our Programmes
            </Link>
          </div>

          <div data-reveal className="mt-16 border-t border-[#24466B]/15 pt-7">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#526477]">
              Explore five learning programmes
            </p>

            <div className="mt-5 flex flex-wrap gap-x-9 gap-y-4">
              {programmes.map((programme) => (
                <div key={programme.number} className="flex items-center gap-3">
                  <span className="text-sm font-bold text-[#24466B]">
                    {programme.number}
                  </span>

                  <span className="text-sm font-medium text-[#172B43]">
                    {programme.title}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="bg-[#F1F3F2] px-6 py-20 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Our Programmes"
            title="Find the area of technology you want to explore."
            description="Each programme focuses on a different area of technology. Explore their learning focus and discover the knowledge and skills each pathway is designed to develop."
          />
        </div>
      </section>

      {/* Programme Catalogue */}
      <section className="bg-[#DCE5EF] px-6 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {programmes.map((programme) => (
              <article
                key={programme.number}
                data-reveal
                className="flex flex-col overflow-hidden rounded-[1.75rem] border border-white/70 bg-[#F1F3F2] shadow-[0_12px_35px_rgba(23,43,67,0.04)] transition-shadow duration-300 hover:shadow-[0_20px_45px_rgba(23,43,67,0.09)]"
              >
                {/* Programme Card Header */}
                <div
                  className={`${programme.accent} relative overflow-hidden px-7 py-8 text-white`}
                >
                  <div className="pointer-events-none absolute -right-10 -top-12 h-36 w-36 rounded-full border border-white/15" />
                  <div className="pointer-events-none absolute -right-4 -top-6 h-24 w-24 rounded-full border border-white/15" />

                  <div className="relative flex items-center justify-between gap-3">
                    <span className="text-sm font-semibold tracking-widest text-white/70">
                      {programme.number}
                    </span>

                    <span className="rounded-full border border-white/25 px-3 py-1 text-[10px] font-medium text-white/85 sm:text-xs">
                      {programme.tag}
                    </span>
                  </div>

                  <p className="relative mt-10 text-xs font-medium text-white/65">
                    {programme.category}
                  </p>

                  <h2 className="relative mt-3 text-2xl font-semibold tracking-tight">
                    {programme.title}
                  </h2>
                </div>

                {/* Programme Details */}
                <div className="flex flex-1 flex-col p-7">
                  <p className="text-sm leading-7 text-[#526477]">
                    {programme.description}
                  </p>

                  <div className="mt-7 border-t border-[#24466B]/10 pt-6">
                    <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#24466B]">
                      Learning Focus
                    </h3>

                    <ul className="mt-5 space-y-3">
                      {programme.focus.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-sm text-[#172B43]"
                        >
                          <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#DCE5EF] text-[10px] font-bold text-[#24466B]">
                            ✓
                          </span>

                          <span className="leading-6">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    to="/contact"
                    className="mt-8 inline-flex items-center justify-between border-t border-[#24466B]/10 pt-5 text-sm font-semibold text-[#24466B] transition-colors duration-300 hover:text-[#3B82F6]"
                  >
                    Enquire About This Programme
                    <span className="text-lg">→</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Free Learning Section */}
      <section className="bg-[#C4D2E2] px-6 py-20 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <div
            data-reveal
            className="overflow-hidden rounded-4xl border border-white/60 bg-[#F1F3F2] p-8 shadow-[0_15px_45px_rgba(23,43,67,0.05)] sm:p-12 lg:p-14"
          >
            <div className="grid gap-10 lg:grid-cols-[1fr_0.85fr] lg:items-center">
              <div>
                <span className="inline-flex rounded-full border border-[#24466B]/15 bg-[#DCE5EF] px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-[#24466B]">
                  Free Learning Access
                </span>

                <h2 className="mt-6 text-3xl font-semibold leading-tight tracking-tight text-[#172B43] sm:text-4xl">
                  Quality technology education, without lesson fees.
                </h2>

                <p className="mt-5 max-w-xl text-sm leading-8 text-[#526477] sm:text-base">
                  At AAT Tech Academy, all course lessons and learning content
                  are free. Learners can access the available modules, practical
                  activities, assignments and examinations without paying
                  tuition fees for the learning content.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  "All course lessons",
                  "All learning modules",
                  "Practical exercises",
                  "Module assignments",
                  "Module examinations",
                  "Learning resources",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 rounded-2xl border border-[#24466B]/10 bg-white/80 p-4"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#DCE5EF] text-sm font-bold text-[#24466B]">
                      ✓
                    </span>

                    <span className="text-sm font-medium text-[#172B43]">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Learning Approach */}
      <section className="bg-[#F1F3F2] px-6 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="How Learning Works"
            title="A structured approach to developing your skills."
            description="Our learning programmes combine different learning activities to help learners build understanding and demonstrate what they have learned."
            centered
          />

          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {[
              {
                number: "01",
                title: "Learn",
                description:
                  "Follow organised modules and lessons that introduce and explain important concepts.",
              },
              {
                number: "02",
                title: "Practise",
                description:
                  "Work through practical activities, assignments and module assessments.",
              },
              {
                number: "03",
                title: "Build",
                description:
                  "Apply your knowledge through projects and a final course project.",
              },
            ].map((step) => (
              <article
                key={step.number}
                data-reveal
                className="rounded-3xl border border-[#24466B]/10 bg-[#DCE5EF] p-8"
              >
                <span className="text-sm font-bold tracking-widest text-[#24466B]">
                  {step.number}
                </span>

                <h3 className="mt-7 text-xl font-semibold text-[#172B43]">
                  {step.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-[#526477]">
                  {step.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Closing Section */}
      <section className="bg-[#24466B] px-6 py-20 text-white sm:px-8 sm:py-24">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-9 lg:flex-row lg:items-center">
          <div className="max-w-2xl" data-reveal>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/65">
              Begin Your Learning Journey
            </p>

            <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
              The right learning path starts with a decision to begin.
            </h2>

            <p className="mt-5 text-sm leading-7 text-white/75">
              Have questions about our programmes? Get in touch with AAT Tech
              Academy to learn more.
            </p>
          </div>

          <div data-reveal>
            <Link
              to="/contact"
              className="inline-flex shrink-0 items-center justify-center rounded-full bg-[#F1F3F2] px-8 py-4 text-sm font-semibold text-[#24466B] transition-colors duration-300 hover:bg-white"
            >
              Contact the Academy
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

export default CoursesPage;
