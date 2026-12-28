import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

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

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    // Backend submission will be connected later.
    // For now, prevent submission until the backend is ready.
  };

  return (
    <main className="overflow-hidden bg-[#DCE5EF] pt-28 text-[#172B43] sm:pt-32">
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
      <section className="px-6 pb-16 pt-14 sm:px-8 sm:pb-20 lg:px-10 lg:pt-20">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl" data-reveal>
            <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[#24466B]">
              Contact AAT Tech Academy
            </span>

            <h1 className="mt-5 text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Let's start a
              <span className="block text-[#24466B]">conversation.</span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-[#526477] sm:text-lg">
              Have a question about our programmes, learning experience or
              academy? Send us a message. We'd be glad to hear from you.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form and Information */}
      <section className="bg-[#C4D2E2] px-6 py-16 sm:px-8 sm:py-20 lg:px-10">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          {/* Contact Form */}
          <div
            data-reveal
            className="rounded-4xl border border-white/70 bg-[#F1F3F2] p-7 shadow-sm sm:p-10"
          >
            <div className="mb-8">
              <span className="text-sm font-semibold uppercase tracking-[0.16em] text-[#24466B]">
                Send an Enquiry
              </span>

              <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
                How can we help you?
              </h2>

              <p className="mt-3 text-sm leading-7 text-[#526477]">
                Complete the form below and we'll get back to you.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-sm font-semibold text-[#172B43]"
                >
                  Full Name
                </label>

                <input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  className="w-full rounded-xl border border-[#24466B]/15 bg-white px-4 py-3.5 text-sm text-[#172B43] outline-none transition placeholder:text-[#8A99A9] focus:border-[#24466B] focus:ring-2 focus:ring-[#24466B]/10"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-semibold text-[#172B43]"
                >
                  Email Address
                </label>

                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-[#24466B]/15 bg-white px-4 py-3.5 text-sm text-[#172B43] outline-none transition placeholder:text-[#8A99A9] focus:border-[#24466B] focus:ring-2 focus:ring-[#24466B]/10"
                />
              </div>

              <div>
                <label
                  htmlFor="subject"
                  className="mb-2 block text-sm font-semibold text-[#172B43]"
                >
                  Enquiry Subject
                </label>

                <select
                  id="subject"
                  name="subject"
                  required
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-[#24466B]/15 bg-white px-4 py-3.5 text-sm text-[#172B43] outline-none transition focus:border-[#24466B] focus:ring-2 focus:ring-[#24466B]/10"
                >
                  <option value="" disabled>
                    Select an enquiry subject
                  </option>
                  <option value="Programme Enquiry">Programme Enquiry</option>
                  <option value="Registration">Registration</option>
                  <option value="Learning Support">Learning Support</option>
                  <option value="Partnership">Partnership</option>
                  <option value="General Enquiry">General Enquiry</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm font-semibold text-[#172B43]"
                >
                  Your Message
                </label>

                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  required
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your enquiry here..."
                  className="w-full resize-y rounded-xl border border-[#24466B]/15 bg-white px-4 py-3.5 text-sm text-[#172B43] outline-none transition placeholder:text-[#8A99A9] focus:border-[#24466B] focus:ring-2 focus:ring-[#24466B]/10"
                />
              </div>

              <button
                type="submit"
                disabled
                className="inline-flex w-full cursor-not-allowed items-center justify-center gap-3 rounded-full bg-[#24466B] px-7 py-4 text-sm font-semibold text-white opacity-70 sm:w-auto"
              >
                Submit Enquiry
                <span aria-hidden="true">→</span>
              </button>

              <p className="text-xs leading-6 text-[#526477]">
                Online enquiry submission will become available when the
                academy's backend is connected.
              </p>
            </form>
          </div>

          {/* Contact Information */}
          <aside className="flex flex-col gap-6 lg:pt-4">
            <div data-reveal>
              <span className="text-sm font-semibold uppercase tracking-[0.16em] text-[#24466B]">
                Other Ways to Reach Us
              </span>

              <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
                Connect with the academy.
              </h2>

              <p className="mt-4 leading-8 text-[#526477]">
                You can also reach AAT Tech Academy through our official
                communication channels.
              </p>
            </div>

            {/* WhatsApp */}
            <a
              data-reveal
              href="https://wa.me/2349012275519"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-start gap-5 rounded-2xl border border-white/70 bg-[#F1F3F2] p-6 transition-shadow duration-300 hover:shadow-lg hover:shadow-[#172B43]/5"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#DCE5EF] text-xl text-[#24466B]">
                ◉
              </div>

              <div>
                <h3 className="font-semibold">WhatsApp Business</h3>

                <p className="mt-2 text-sm leading-6 text-[#526477]">
                  Chat with us through the academy's official WhatsApp Business
                  account.
                </p>

                <span className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-[#24466B]">
                  Chat with us <span aria-hidden="true">→</span>
                </span>
              </div>
            </a>

            {/* LinkedIn */}
            <a
              data-reveal
              href="https://www.linkedin.com/in/ahmaduaminu"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-start gap-5 rounded-2xl border border-white/70 bg-[#F1F3F2] p-6 transition-shadow duration-300 hover:shadow-lg hover:shadow-[#172B43]/5"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#DCE5EF] text-lg font-bold text-[#24466B]">
                in
              </div>

              <div>
                <h3 className="font-semibold">LinkedIn</h3>

                <p className="mt-2 text-sm leading-6 text-[#526477]">
                  Connect with us through our professional LinkedIn presence.
                </p>

                <span className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-[#24466B]">
                  Visit LinkedIn <span aria-hidden="true">→</span>
                </span>
              </div>
            </a>

            {/* Academy Information */}
            <div
              data-reveal
              className="rounded-2xl border border-[#24466B]/10 bg-[#DCE5EF]/70 p-6"
            >
              <h3 className="font-semibold text-[#172B43]">AAT Tech Academy</h3>

              <p className="mt-3 text-sm leading-7 text-[#526477]">
                A technology learning institution under AAT Tech Solutions,
                focused on structured learning, practical education and
                real-world digital skills.
              </p>
            </div>
          </aside>
        </div>
      </section>

      {/* Closing Section */}
      <section className="px-6 py-20 sm:px-8 sm:py-24 lg:px-10">
        <div
          data-reveal
          className="mx-auto max-w-5xl rounded-4xl border border-white/70 bg-[#F1F3F2] px-7 py-14 text-center shadow-sm sm:px-12 sm:py-16"
        >
          <span className="text-sm font-semibold uppercase tracking-[0.18em] text-[#24466B]">
            AAT Tech Academy
          </span>

          <h2 className="mx-auto mt-5 max-w-2xl text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
            Your technology learning journey starts here.
          </h2>

          <p className="mx-auto mt-5 max-w-xl leading-8 text-[#526477]">
            Explore our programmes and discover opportunities to develop
            practical technology skills.
          </p>

          <Link
            to="/courses"
            className="mt-8 inline-flex items-center justify-center rounded-full bg-[#24466B] px-8 py-4 text-sm font-semibold text-white transition-colors duration-300 hover:bg-[#172B43]"
          >
            Explore Our Programmes
            <span className="ml-2" aria-hidden="true">
              →
            </span>
          </Link>
        </div>
      </section>
    </main>
  );
}

export default ContactPage;
