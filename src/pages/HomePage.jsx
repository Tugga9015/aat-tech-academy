import { useEffect } from "react";
import { Link } from "react-router-dom";
import digitalGlobe from "../assets/digitalGlobe.webp";

const learningHighlights = [
  {
    number: "01",
    title: "Structured Learning",
    description:
      "Progress through carefully organised learning paths, from foundational concepts to advanced topics.",
    symbol: "01",
  },
  {
    number: "02",
    title: "Practical Experience",
    description:
      "Strengthen your understanding through practical exercises and hands-on activities.",
    symbol: "02",
  },
  {
    number: "03",
    title: "Real-World Projects",
    description:
      "Apply your knowledge by working on projects that demonstrate your developing skills.",
    symbol: "03",
  },
];

const schools = [
  {
    number: "01",
    symbol: "</>",
    title: "Software Development",
    description:
      "Learn to design, develop and build software applications through structured programming education and practical projects.",
    tags: ["Frontend", "Backend", "Full-stack"],
    tone: "bg-[#E7EDF4]",
  },
  {
    number: "02",
    symbol: "◇",
    title: "Cybersecurity",
    description:
      "Develop an understanding of digital security, security principles and responsible approaches to protecting systems and information.",
    tags: ["Security", "Protection", "Digital Safety"],
    tone: "bg-[#E4EAF1]",
  },
  {
    number: "03",
    symbol: "✳",
    title: "Artificial Intelligence",
    description:
      "Explore AI automation and learn how intelligent tools and automated workflows can support practical digital solutions.",
    tags: ["AI", "Automation", "Workflows"],
    tone: "bg-[#E8EDF2]",
  },
];

const courses = [
  {
    number: "01",
    category: "SOFTWARE DEVELOPMENT",
    title: "Frontend Development",
    description:
      "Learn to build responsive, accessible and interactive websites using modern frontend technologies.",
    detail: "Web interfaces & experiences",
  },
  {
    number: "02",
    category: "SOFTWARE DEVELOPMENT",
    title: "Backend Development",
    description:
      "Understand server-side programming, databases, APIs and the systems that power modern applications.",
    detail: "Servers, databases & APIs",
  },
  {
    number: "03",
    category: "SOFTWARE DEVELOPMENT",
    title: "Full-stack Development",
    description:
      "Develop both frontend and backend skills to understand and build complete web applications.",
    detail: "Complete web applications",
  },
  {
    number: "04",
    category: "DIGITAL SECURITY",
    title: "Cybersecurity",
    description:
      "Explore digital security principles, identify common security risks and learn responsible approaches to protecting systems and information.",
    detail: "Security principles & protection",
  },
  {
    number: "05",
    category: "EMERGING TECHNOLOGY",
    title: "AI Automation",
    description:
      "Learn how artificial intelligence and automated workflows can be used to develop practical digital solutions.",
    detail: "Intelligent tools & workflows",
  },
];

const curriculumStages = [
  {
    number: "01",
    label: "UNDERSTAND",
    title: "Learn & Understand",
    description:
      "Begin with essential concepts, terminology and foundational knowledge through clear, structured lessons.",
    activities: [
      "Structured lessons",
      "Concept explanations",
      "Knowledge checks",
    ],
  },
  {
    number: "02",
    label: "DEVELOP",
    title: "Practise & Strengthen",
    description:
      "Turn what you learn into practical ability through exercises, guided activities and meaningful assignments.",
    activities: [
      "Lesson practicals",
      "Module assignments",
      "Module examinations",
    ],
    featured: true,
  },
  {
    number: "03",
    label: "DEMONSTRATE",
    title: "Build & Demonstrate",
    description:
      "Bring your knowledge together through projects that demonstrate your understanding and developing abilities.",
    activities: [
      "Module projects",
      "Final course project",
      "Project assessment",
    ],
  },
];

const eyebrowClass =
  "text-xs font-bold uppercase tracking-[0.22em] text-[#24466B]";

const headingClass =
  "text-3xl font-bold leading-[1.13] tracking-tight text-[#172B43] sm:text-4xl lg:text-[3.25rem]";

const paragraphClass = "text-base leading-8 text-[#526477]";

const cardClass =
  "rounded-3xl border border-white/80 bg-[#F1F3F2] shadow-[0_12px_35px_rgba(36,70,107,0.055)]";

const primaryButton =
  "inline-flex items-center justify-center gap-3 rounded-full bg-[#24466B] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(36,70,107,0.16)] hover:bg-[#315B88] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#24466B]";

const secondaryButton =
  "inline-flex items-center justify-center gap-3 rounded-full border border-[#24466B]/30 bg-[#F1F3F2]/65 px-7 py-3.5 text-sm font-semibold text-[#24466B] backdrop-blur-md hover:border-[#24466B] hover:bg-[#F1F3F2] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#24466B]";

function SectionHeading({ eyebrow, title, accent, description }) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <span className={eyebrowClass}>{eyebrow}</span>

      <h2 className={`mt-5 ${headingClass}`}>
        {title}
        {accent && <span className="mt-1 block text-[#24466B]">{accent}</span>}
      </h2>

      {description && (
        <p className={`mx-auto mt-6 max-w-2xl ${paragraphClass}`}>
          {description}
        </p>
      )}
    </div>
  );
}

function Arrow() {
  return (
    <span aria-hidden="true" className="inline-block">
      →
    </span>
  );
}

function HomePage() {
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

      {/* HERO */}
      <section
        className="relative isolate flex min-h-190 items-center overflow-hidden bg-cover bg-position-[65%_center] sm:min-h-screen sm:bg-right"
        style={{
          backgroundImage: `
            linear-gradient(
              90deg,
              rgba(220,229,239,0.98) 0%,
              rgba(220,229,239,0.94) 32%,
              rgba(220,229,239,0.76) 56%,
              rgba(220,229,239,0.18) 100%
            ),
            linear-gradient(
              0deg,
              rgba(196,210,226,0.42),
              rgba(220,229,239,0.02)
            ),
            url(${digitalGlobe})
          `,
        }}
      >
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_12%_48%,rgba(36,70,107,0.13),transparent_55%)]" />

        <div className="pointer-events-none absolute right-[8%] top-[25%] hidden h-72 w-72 rounded-full border border-white/30 lg:block" />
        <div className="pointer-events-none absolute right-[11%] top-[29%] hidden h-60 w-60 rounded-full border border-[#24466B]/10 lg:block" />

        <div className="relative mx-auto w-full max-w-7xl px-6 pb-24 pt-36 sm:pb-32">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-3 rounded-full border border-[#A9BDD2] bg-[#F1F3F2]/70 px-4 py-2.5 shadow-sm backdrop-blur-lg">
              <span className="h-2 w-2 rounded-full bg-[#24466B]" />

              <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#24466B] sm:text-sm">
                Practical Technology Education
              </span>
            </div>

            <h1 className="mt-8 text-[2.7rem] font-bold leading-[1.12] tracking-[-0.045em] text-[#172B43] sm:text-6xl lg:text-[4.5rem]">
              Learn Technology.
              <span className="mt-2 block text-[#24466B]">
                Build Real Skills.
              </span>
              <span className="mt-2 block">Shape the Future.</span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-[#526477] sm:text-lg">
              Build practical technology skills through structured learning,
              hands-on experience and real-world projects at AAT Tech Academy.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link to="/courses" className={primaryButton}>
                Explore Our Courses <Arrow />
              </Link>

              <Link to="/about" className={secondaryButton}>
                Discover Our Academy <Arrow />
              </Link>
            </div>

            <div className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-[#7895B5]/35 pt-7">
              <div>
                <p className="text-sm font-bold text-[#24466B]">Structured</p>
                <p className="mt-1 text-xs text-[#526477]">Learning pathways</p>
              </div>

              <div className="hidden h-9 w-px bg-[#7895B5]/45 sm:block" />

              <div>
                <p className="text-sm font-bold text-[#24466B]">Practical</p>
                <p className="mt-1 text-xs text-[#526477]">
                  Skills development
                </p>
              </div>

              <div className="hidden h-9 w-px bg-[#7895B5]/45 sm:block" />

              <div>
                <p className="text-sm font-bold text-[#24466B]">
                  Project-based
                </p>
                <p className="mt-1 text-xs text-[#526477]">
                  Learning experience
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="pointer-events-none absolute bottom-0 left-0 h-28 w-full bg-linear-to-t from-[#C4D2E2]/65 to-transparent" />
      </section>

      {/* PARENT COMPANY */}
      <section
        data-reveal
        className="relative overflow-hidden bg-[#C4D2E2] px-6 py-24 sm:py-32"
      >
        <div className="pointer-events-none absolute -right-36 top-0 h-96 w-96 rounded-full bg-[#F1F3F2]/45 blur-[110px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-[1fr_0.95fr]">
          <div>
            <span className={eyebrowClass}>The Parent Company</span>

            <h2 className={`mt-6 max-w-xl ${headingClass}`}>
              Technology, Innovation
              <span className="mt-1 block text-[#24466B]">
                & Digital Solutions.
              </span>
            </h2>

            <p className={`mt-7 max-w-xl ${paragraphClass}`}>
              AAT Tech Solutions is the parent company behind AAT Tech Academy,
              with a focus on technology, innovation and digital solutions.
              Through its Academy, it supports practical technology education
              and the development of real-world digital skills.
            </p>

            <button
              type="button"
              disabled
              aria-label="AAT Tech Solutions website coming soon"
              className="mt-9 inline-flex cursor-not-allowed items-center gap-3 rounded-full border border-[#9EB5CF] bg-[#F1F3F2]/55 px-7 py-4 text-sm font-semibold text-[#526477]/70"
            >
              AAT Tech Solutions Website
              <span aria-hidden="true">→</span>
            </button>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 rounded-[2.5rem] border border-white/50" />

            <div className="relative rounded-4xl border border-white/70 bg-[#DCE5EF]/65 p-5 shadow-[0_25px_65px_rgba(36,70,107,0.10)] backdrop-blur-lg sm:p-8">
              <div className="rounded-2xl border border-white/90 bg-[#F1F3F2] p-7 shadow-sm sm:p-9">
                <div className="flex items-center justify-between gap-4">
                  <span className={eyebrowClass}>Parent Company</span>

                  <span className="rounded-full bg-[#DCE5EF] px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-[#24466B]">
                    AAT Group
                  </span>
                </div>

                <h3 className="mt-5 text-2xl font-bold tracking-tight text-[#172B43] sm:text-3xl">
                  AAT Tech Solutions
                </h3>

                <p className="mt-3 text-sm leading-7 text-[#526477]">
                  Technology · Innovation · Digital Solutions
                </p>
              </div>

              <div className="relative flex h-16 items-center justify-center">
                <div className="absolute h-full w-px bg-[#7895B5]" />

                <div className="relative flex h-8 w-8 items-center justify-center rounded-full border border-[#9EB5CF] bg-[#DCE5EF] text-sm text-[#24466B]">
                  ↓
                </div>
              </div>

              <div className="rounded-2xl border border-[#9EB5CF] bg-[#DCE5EF] p-7 sm:p-9">
                <span className={eyebrowClass}>Education Initiative</span>

                <h3 className="mt-5 text-2xl font-bold tracking-tight text-[#24466B] sm:text-3xl">
                  AAT Tech Academy
                </h3>

                <p className="mt-3 text-sm leading-7 text-[#526477]">
                  Practical technology education and real-world skill
                  development.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ACADEMY INTRODUCTION */}
      <section
        data-reveal
        className="relative overflow-hidden bg-[#DCE5EF] px-6 py-24 sm:py-32"
      >
        <div className="pointer-events-none absolute -left-40 top-16 h-96 w-96 rounded-full bg-[#24466B]/[0.07] blur-[110px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <span className={eyebrowClass}>About the Academy</span>

            <h2 className={`mt-6 max-w-xl ${headingClass}`}>
              Education That Turns
              <span className="mt-1 block text-[#24466B]">
                Knowledge Into Skills.
              </span>
            </h2>

            <p className={`mt-7 max-w-xl ${paragraphClass}`}>
              AAT Tech Academy provides structured technology education designed
              to help learners progress from beginner to advanced levels.
              Through clear lessons, practical exercises and real-world
              projects, learners develop skills they can apply beyond the
              classroom.
            </p>

            <Link to="/about" className={`${primaryButton} mt-9`}>
              Discover the Academy <Arrow />
            </Link>
          </div>

          <div className="relative">
            <div className="absolute -left-5 top-10 hidden h-4/5 w-px bg-linear-to-b from-transparent via-[#7895B5] to-transparent sm:block" />

            <div className="space-y-4">
              {learningHighlights.map((item, index) => (
                <div
                  data-reveal
                  key={item.number}
                  className={`${cardClass} group relative flex gap-5 p-6 sm:gap-7 sm:p-8`}
                >
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#B5C6D8] bg-[#DCE5EF] text-sm font-bold text-[#24466B]">
                    {item.symbol}
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="text-lg font-bold text-[#172B43] sm:text-xl">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-sm leading-7 text-[#526477]">
                      {item.description}
                    </p>
                  </div>

                  <span className="absolute right-6 top-6 text-xs font-semibold text-[#9AAFC4]">
                    0{index + 1}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FOUNDER */}
      <section
        data-reveal
        className="relative overflow-hidden bg-[#C4D2E2] px-6 py-24 sm:py-32"
      >
        <div className="pointer-events-none absolute -left-40 top-10 h-96 w-96 rounded-full bg-[#F1F3F2]/45 blur-[110px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="mx-auto w-full max-w-md">
            <div className="relative isolate">
              <div className="absolute -right-4 -top-4 h-28 w-28 rounded-tr-[2.5rem] border-r border-t border-[#7895B5]/65" />

              <div className="absolute -bottom-4 -left-4 h-28 w-28 rounded-bl-[2.5rem] border-b border-l border-[#7895B5]/65" />

              <div className="relative aspect-4/5 overflow-hidden rounded-4xl border-2 border-[#7895B5]/60 bg-[#F1F3F2] shadow-[0_25px_65px_rgba(36,70,107,0.12)]">
                <div className="flex h-full flex-col items-center justify-center px-8 text-center">
                  <div className="flex h-24 w-24 items-center justify-center rounded-full border border-[#9EB5CF] bg-[#DCE5EF] text-3xl font-bold tracking-tight text-[#24466B]">
                    AA
                  </div>

                  <p className="mt-7 text-lg font-bold text-[#172B43]">
                    Founder Photograph
                  </p>

                  <p className="mt-2 max-w-xs text-sm leading-6 text-[#526477]">
                    Official Founder & CEO photograph will be added here.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-7 border-l-2 border-[#24466B] pl-5">
              <h3 className="text-2xl font-bold tracking-tight text-[#172B43]">
                Ahmadu Aminu
              </h3>

              <p className="mt-2 text-sm font-semibold text-[#24466B]">
                Founder & CEO, AAT Tech Solutions
              </p>
            </div>
          </div>

          <div>
            <span className={eyebrowClass}>Meet Our Founder</span>

            <h2 className={`mt-6 ${headingClass}`}>
              Building Opportunities
              <span className="mt-1 block text-[#24466B]">
                Through Technology.
              </span>
            </h2>

            <div className="mt-7 space-y-5 text-base leading-8 text-[#526477]">
              <p>
                Ahmadu Aminu is the Founder of AAT Tech Solutions and the
                founder of AAT Tech Academy.
              </p>

              <p>
                With a strong interest in technology, software development and
                emerging digital opportunities, he is committed to developing
                practical approaches to technology education.
              </p>

              <p>
                Through AAT Tech Academy, he is building a structured learning
                environment covering Frontend Development, Backend Development,
                Full-stack Development, Cybersecurity and AI Automation.
              </p>

              <p>
                His approach to education emphasises structured learning,
                practical exercises, meaningful assignments, project-based
                learning and continuous skills development.
              </p>
            </div>

            <div className="group relative mt-10 overflow-hidden rounded-3xl border border-white/80 bg-[#F1F3F2] p-7 shadow-[0_15px_40px_rgba(36,70,107,0.07)] focus-within:ring-2 focus-within:ring-[#24466B]/20 sm:p-9">
              <div className="pointer-events-none absolute -right-10 -top-12 h-36 w-36 rounded-full bg-[#DCE5EF]/70" />

              <div className="absolute right-5 top-1 text-7xl font-serif text-[#DCE5EF]">
                ”
              </div>

              <span className="relative text-xs font-bold uppercase tracking-[0.2em] text-[#24466B]">
                The Founder's Vision
              </span>

              <div className="relative mt-4 h-1 w-12 overflow-hidden rounded-full bg-[#DCE5EF]">
                <div className="h-full w-full origin-left rounded-full bg-[#24466B]" />
              </div>

              <p className="relative mt-5 text-lg font-medium leading-8 text-[#24466B] sm:text-xl">
                My vision is to build AAT Tech Academy into a respected
                technology education institution that makes practical,
                high-quality technology learning accessible to people determined
                to develop their skills and pursue opportunities in the digital
                world.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SCHOOLS */}
      <section
        data-reveal
        className="relative overflow-hidden bg-[#DCE5EF] px-6 py-24 sm:py-32"
      >
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Explore Our Schools"
            title="Find Your Path in"
            accent="Technology."
            description="Explore our specialised schools and discover learning opportunities designed to help you develop practical technology skills."
          />

          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {schools.map((school) => (
              <article
                data-reveal
                key={school.number}
                className={`${cardClass} group flex h-full flex-col overflow-hidden`}
              >
                <div
                  className={`${school.tone} relative flex h-48 items-center justify-center overflow-hidden`}
                >
                  <span className="absolute -right-7 -top-12 text-[10rem] font-bold text-[#24466B]/4.5">
                    {school.number}
                  </span>

                  <div className="relative flex h-20 w-20 items-center justify-center rounded-3xl border border-white/80 bg-[#F1F3F2]/80 text-3xl font-semibold text-[#24466B] shadow-sm">
                    {school.symbol}
                  </div>

                  <span className="absolute bottom-5 left-7 text-xs font-bold uppercase tracking-[0.2em] text-[#24466B]/70">
                    SCHOOL {school.number}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-7 sm:p-8">
                  <h3 className="text-xl font-bold tracking-tight text-[#172B43]">
                    {school.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-[#526477]">
                    {school.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {school.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-[#B5C6D8] bg-[#DCE5EF] px-3 py-1.5 text-xs font-medium text-[#24466B]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <Link
                    to="/schools"
                    className="group/link mt-8 inline-flex items-center gap-2 border-t border-[#DCE5EF] pt-5 text-sm font-bold text-[#24466B] hover:text-[#3B82F6]"
                  >
                    Explore School <Arrow />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* MISSION */}
      <section
        data-reveal
        className="relative overflow-hidden bg-[#C4D2E2] px-6 py-24 sm:py-32"
      >
        <div className="pointer-events-none absolute -right-36 top-0 h-96 w-96 rounded-full bg-[#F1F3F2]/45 blur-[110px]" />

        <div className="relative mx-auto max-w-5xl">
          <div className="text-center">
            <span className={eyebrowClass}>What Guides Us</span>

            <h2 className={`mt-6 ${headingClass}`}>Our Mission</h2>

            <div className="mx-auto mt-7 h-1 w-16 rounded-full bg-[#24466B]" />
          </div>

          <div className="group relative mt-12 overflow-hidden rounded-4xl border border-white/80 bg-[#F1F3F2] px-7 py-10 shadow-[0_20px_55px_rgba(36,70,107,0.08)] sm:px-12 sm:py-14">
            <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-[#DCE5EF]/65" />

            <span className="absolute -right-3 -top-12 text-[12rem] font-serif leading-none text-[#DCE5EF]">
              ”
            </span>

            <div className="relative max-w-3xl">
              <p className="text-lg font-medium leading-9 text-[#24466B] sm:text-xl sm:leading-10">
                Our mission is to deliver accessible, structured and
                high-quality technology education that equips learners with
                relevant digital skills, practical knowledge and real-world
                experience.
              </p>

              <div className="my-8 h-px w-full origin-left bg-[#C4D2E2]" />

              <p className="text-base leading-8 text-[#526477] sm:text-lg">
                Through carefully designed learning pathways, hands-on training
                and project-based learning, we aim to nurture capable, confident
                and responsible individuals who can apply their knowledge, adapt
                to technological advancements and contribute meaningfully to the
                evolving digital world.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* COURSES */}
      <section
        data-reveal
        className="relative overflow-hidden bg-[#DCE5EF] px-6 py-24 sm:py-32"
      >
        <div className="pointer-events-none absolute -left-40 top-10 h-96 w-96 rounded-full bg-[#24466B]/[0.07] blur-[110px]" />

        <div className="relative mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Our Programmes"
            title="Explore Our"
            accent="Courses."
            description="Discover structured learning programmes designed to help you build practical skills and develop your knowledge across different areas of technology."
          />

          <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {courses.map((course) => (
              <article
                data-reveal
                key={course.number}
                className={`${cardClass} group relative flex h-full flex-col overflow-hidden p-7 sm:p-8`}
              >
                <div className="absolute right-0 top-0 h-32 w-32 rounded-bl-full bg-[#DCE5EF]/70" />

                <div className="relative flex items-center justify-between gap-3">
                  <span className="text-[10px] font-bold tracking-[0.17em] text-[#24466B]">
                    {course.category}
                  </span>

                  <span className="text-sm font-bold text-[#9AAFC4]">
                    {course.number}
                  </span>
                </div>

                <h3 className="relative mt-9 text-2xl font-bold leading-tight tracking-tight text-[#172B43]">
                  {course.title}
                </h3>

                <p className="relative mt-4 text-sm leading-7 text-[#526477]">
                  {course.description}
                </p>

                <div className="relative mt-6 border-t border-[#DCE5EF] pt-5">
                  <p className="text-xs font-medium text-[#7890A9]">
                    {course.detail}
                  </p>
                </div>

                <Link
                  to="/courses"
                  className="group/link relative mt-7 inline-flex items-center gap-2 text-sm font-bold text-[#24466B] hover:text-[#3B82F6]"
                >
                  Explore Programme <Arrow />
                </Link>
              </article>
            ))}
          </div>

          <div className="mt-14 text-center">
            <Link to="/courses" className={primaryButton}>
              View All Courses <Arrow />
            </Link>
          </div>
        </div>
      </section>

      {/* CURRICULUM */}
      <section
        data-reveal
        className="relative overflow-hidden bg-[#C4D2E2] px-6 py-24 sm:py-32"
      >
        <div className="pointer-events-none absolute -right-36 top-10 h-96 w-96 rounded-full bg-[#F1F3F2]/45 blur-[110px]" />

        <div className="relative mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Our Curriculum"
            title="Your Learning Journey,"
            accent="Step by Step."
            description="Our programmes follow structured learning pathways that guide learners from understanding essential concepts to developing practical skills and demonstrating what they can do."
          />

          <div className="relative mt-20">
            <div className="absolute left-[16.66%] right-[16.66%] top-7 hidden h-px bg-[#7895B5]/60 md:block" />

            <div className="grid gap-8 md:grid-cols-3">
              {curriculumStages.map((stage) => (
                <article
                  data-reveal
                  key={stage.number}
                  className={`group relative rounded-3xl border p-7 sm:p-9 ${
                    stage.featured
                      ? "border-[#8FA9C5] bg-[#24466B] shadow-[0_25px_55px_rgba(36,70,107,0.19)]"
                      : "border-white/80 bg-[#F1F3F2] shadow-[0_15px_40px_rgba(36,70,107,0.06)]"
                  }`}
                >
                  <div className="relative z-10 mb-8 flex items-center justify-between">
                    <span
                      className={`flex h-14 w-14 items-center justify-center rounded-2xl border text-lg font-bold ${
                        stage.featured
                          ? "border-white/30 bg-white/10 text-white"
                          : "border-[#B5C6D8] bg-[#DCE5EF] text-[#24466B]"
                      }`}
                    >
                      {stage.number}
                    </span>

                    <span
                      className={`text-[10px] font-bold tracking-[0.16em] ${
                        stage.featured ? "text-[#DCE5EF]" : "text-[#7890A9]"
                      }`}
                    >
                      {stage.label}
                    </span>
                  </div>

                  <h3
                    className={`text-xl font-bold leading-snug ${
                      stage.featured ? "text-white" : "text-[#172B43]"
                    }`}
                  >
                    {stage.title}
                  </h3>

                  <p
                    className={`mt-4 text-sm leading-7 ${
                      stage.featured ? "text-[#E0E8F1]" : "text-[#526477]"
                    }`}
                  >
                    {stage.description}
                  </p>

                  <div
                    className={`mt-7 space-y-3 border-t pt-6 ${
                      stage.featured ? "border-white/20" : "border-[#DCE5EF]"
                    }`}
                  >
                    {stage.activities.map((activity) => (
                      <div key={activity} className="flex items-center gap-3">
                        <span
                          className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px] ${
                            stage.featured
                              ? "bg-white/15 text-white"
                              : "bg-[#DCE5EF] text-[#24466B]"
                          }`}
                        >
                          ✓
                        </span>

                        <span
                          className={`text-xs font-medium ${
                            stage.featured ? "text-[#E0E8F1]" : "text-[#526477]"
                          }`}
                        >
                          {activity}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div
                    className={`mt-8 h-1 w-12 rounded-full ${
                      stage.featured ? "bg-[#DCE5EF]" : "bg-[#24466B]"
                    }`}
                  />
                </article>
              ))}
            </div>
          </div>

          <div className="mx-auto mt-14 max-w-3xl rounded-2xl border border-white/70 bg-[#F1F3F2]/65 px-6 py-6 text-center backdrop-blur-sm">
            <p className="text-sm leading-7 text-[#526477]">
              Each stage builds on the previous one, helping learners develop
              understanding, strengthen practical abilities and demonstrate
              their progress through meaningful work.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

export default HomePage;
