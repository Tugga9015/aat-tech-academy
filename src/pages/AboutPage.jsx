import { useEffect } from "react";
import { Link } from "react-router-dom";

const approachItems = [
  {
    number: "01",
    title: "Structured Learning",
    description:
      "Learning paths are organised into clear stages and modules, helping learners understand what they are studying and what comes next.",
  },
  {
    number: "02",
    title: "Practical Education",
    description:
      "Lessons are supported by practical activities and assignments that help learners apply concepts instead of relying on theory alone.",
  },
  {
    number: "03",
    title: "Project-Based Growth",
    description:
      "Learners work towards meaningful projects that encourage problem-solving, independent thinking and the application of technical skills.",
  },
];

const learningAreas = [
  {
    number: "01",
    title: "Technology Foundations",
    description:
      "Build an understanding of important concepts and the tools used across different areas of technology.",
  },
  {
    number: "02",
    title: "Technical Development",
    description:
      "Progress through guided lessons, practical exercises and assessments designed around each learning programme.",
  },
  {
    number: "03",
    title: "Real-World Application",
    description:
      "Apply what you learn through projects that encourage creativity, confidence and independent problem-solving.",
  },
];

function SectionHeading({ eyebrow, title, description, centered = false }) {
  return (
    <div className={`max-w-2xl ${centered ? "mx-auto text-center" : ""}`}>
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

function AboutPage() {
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
          transition: opacity 700ms ease, transform 700ms ease;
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
        <div className="pointer-events-none absolute -right-32 top-24 h-80 w-80 rounded-full border border-[#24466B]/10" />

        <div className="pointer-events-none absolute -right-20 top-36 h-56 w-56 rounded-full border border-[#24466B]/10" />

        <div className="relative mx-auto max-w-7xl">
          <div data-reveal className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#24466B]">
              About AAT Tech Academy
            </p>

            <h1 className="mt-6 text-4xl font-semibold leading-[1.15] tracking-tight text-[#172B43] sm:text-5xl lg:text-6xl">
              Building skills for a world shaped by technology.
            </h1>

            <p className="mt-7 max-w-2xl text-base leading-8 text-[#526477] sm:text-lg">
              We believe technology education should be more than learning
              concepts. It should help people understand, create, solve problems
              and develop the skills to participate in a digital world.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                to="/courses"
                className="inline-flex items-center justify-center rounded-full bg-[#24466B] px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors duration-300 hover:bg-[#315B88] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#24466B]"
              >
                Explore Our Courses
              </Link>

              <Link
                to="/contact"
                className="inline-flex items-center justify-center rounded-full border border-[#24466B]/25 px-7 py-3.5 text-sm font-semibold text-[#24466B] transition-colors duration-300 hover:bg-white/50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#24466B]"
              >
                Get in Touch
              </Link>
            </div>
          </div>

          <div
            data-reveal
            className="mt-16 grid gap-4 border-t border-[#24466B]/15 pt-7 sm:grid-cols-3"
          >
            <div>
              <p className="text-sm font-semibold text-[#172B43]">Structured</p>

              <p className="mt-2 text-sm text-[#526477]">
                Organised learning paths
              </p>
            </div>

            <div>
              <p className="text-sm font-semibold text-[#172B43]">Practical</p>

              <p className="mt-2 text-sm text-[#526477]">
                Learning through application
              </p>
            </div>

            <div>
              <p className="text-sm font-semibold text-[#172B43]">
                Project-Based
              </p>

              <p className="mt-2 text-sm text-[#526477]">
                Skills developed through projects
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Who We Are */}
      <section className="bg-[#F1F3F2] px-6 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-20">
          <div data-reveal>
            <SectionHeading
              eyebrow="Who We Are"
              title="An academy built around meaningful technology education."
            />
          </div>

          <div
            data-reveal
            className="space-y-6 text-sm leading-8 text-[#526477] sm:text-base"
          >
            <p>
              AAT Tech Academy is a technology learning institution focused on
              helping learners develop practical and relevant digital skills
              through structured education.
            </p>

            <p>
              Our programmes cover different areas of technology, providing
              learners with guided learning experiences that combine
              explanations, practical activities, assessments and projects.
            </p>

            <p>
              We aim to make technology education more organised, understandable
              and meaningful, especially for people developing their skills and
              exploring opportunities in the digital world.
            </p>
          </div>
        </div>
      </section>

      {/* Parent Company */}
      <section className="bg-[#C4D2E2] px-6 py-20 sm:px-8 sm:py-24">
        <div data-reveal className="mx-auto max-w-7xl">
          <div className="rounded-4xl border border-white/60 bg-[#F1F3F2]/65 p-8 shadow-[0_15px_45px_rgba(23,43,67,0.05)] sm:p-12 lg:p-16">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#24466B]">
              Our Foundation
            </p>

            <div className="mt-7 grid gap-10 lg:grid-cols-[1fr_auto_1fr] lg:items-center">
              <div>
                <h2 className="text-2xl font-semibold tracking-tight text-[#172B43] sm:text-3xl">
                  AAT Tech Solutions
                </h2>

                <p className="mt-4 text-sm leading-7 text-[#526477]">
                  The parent company behind AAT Tech Academy, providing the
                  broader organisational foundation for its technology education
                  initiative.
                </p>
              </div>

              <div className="flex items-center justify-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#24466B]/20 bg-white/70">
                  <span className="text-xl text-[#24466B]">↓</span>
                </div>
              </div>

              <div className="rounded-2xl border border-[#24466B]/10 bg-white/75 p-7">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#24466B]">
                  Education Initiative
                </p>

                <h3 className="mt-3 text-2xl font-semibold text-[#172B43]">
                  AAT Tech Academy
                </h3>

                <p className="mt-3 text-sm leading-7 text-[#526477]">
                  Focused on structured technology education and practical
                  digital skills development.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Learning Philosophy */}
      <section className="bg-[#DCE5EF] px-6 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <div data-reveal>
            <SectionHeading
              eyebrow="Our Learning Philosophy"
              title="Education that goes beyond theory."
              description="We believe effective technology education should help learners understand concepts, practise their skills and apply their knowledge with purpose."
              centered
            />
          </div>

          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {approachItems.map((item) => (
              <article
                data-reveal
                key={item.number}
                className="rounded-3xl border border-white/70 bg-[#F1F3F2] p-8 shadow-[0_12px_35px_rgba(23,43,67,0.04)]"
              >
                <span className="text-sm font-semibold tracking-widest text-[#24466B]">
                  {item.number}
                </span>

                <h3 className="mt-8 text-xl font-semibold text-[#172B43]">
                  {item.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-[#526477]">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Learning Journey */}
      <section className="bg-[#F1F3F2] px-6 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <div data-reveal>
              <SectionHeading
                eyebrow="The Learning Experience"
                title="A clear path from understanding to application."
                description="Our learning approach is designed to guide learners through a progressive experience, from understanding foundational concepts to applying their knowledge."
              />
            </div>

            <div className="space-y-0">
              {learningAreas.map((item) => (
                <div
                  data-reveal
                  key={item.number}
                  className="relative flex gap-6 border-b border-[#24466B]/15 py-7 first:pt-0 last:border-b-0"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#24466B]/20 bg-[#DCE5EF] text-xs font-bold text-[#24466B]">
                    {item.number}
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-[#172B43]">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-[#526477]">
                      {item.description}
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
        <div
          data-reveal
          className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-9 lg:flex-row lg:items-center"
        >
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/65">
              Start Your Journey
            </p>

            <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
              Your next chapter in technology can start here.
            </h2>

            <p className="mt-5 max-w-xl text-sm leading-7 text-white/75">
              Explore our learning programmes and discover a structured way to
              develop your digital skills.
            </p>
          </div>

          <Link
            to="/courses"
            className="inline-flex shrink-0 items-center justify-center rounded-full bg-[#F1F3F2] px-8 py-4 text-sm font-semibold text-[#24466B] transition-colors duration-300 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            Discover Our Courses
          </Link>
        </div>
      </section>
    </main>
  );
}

export default AboutPage;
