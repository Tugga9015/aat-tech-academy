import { Link } from "react-router-dom";
import aatLogo from "../assets/aatLogo.png";

function PublicFooter() {
  const footerLinkClass =
    "text-sm text-[#526477] transition-colors duration-300 hover:text-[#24466B]";

  return (
    <footer className="border-t border-[#24466B]/10 bg-[#C4D2E2]">
      <div className="mx-auto max-w-7xl px-6 pb-8 pt-16 sm:px-8 lg:px-10">
        {/* Main Footer Content */}
        <div className="grid gap-12 border-b border-[#24466B]/15 pb-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Academy Information */}
          <div className="lg:col-span-2">
            <Link to="/" className="inline-flex items-center">
              <img
                src={aatLogo}
                alt="AAT Tech Academy"
                className="h-14 w-auto object-contain"
              />
            </Link>

            <p className="mt-5 max-w-md text-sm leading-7 text-[#526477]">
              AAT Tech Academy is a technology learning institution under AAT
              Tech Solutions, focused on practical education, structured
              learning and the development of real-world digital skills.
            </p>

            <p className="mt-5 text-sm font-semibold text-[#24466B]">
              Learn. Build. Grow.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-bold text-[#172B43]">Explore</h3>

            <ul className="mt-5 space-y-4">
              <li>
                <Link to="/" className={footerLinkClass}>
                  Home
                </Link>
              </li>

              <li>
                <Link to="/about" className={footerLinkClass}>
                  About Us
                </Link>
              </li>

              <li>
                <Link to="/schools" className={footerLinkClass}>
                  Our Schools
                </Link>
              </li>

              <li>
                <Link to="/courses" className={footerLinkClass}>
                  Courses
                </Link>
              </li>

              <li>
                <Link to="/contact" className={footerLinkClass}>
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="text-sm font-bold text-[#172B43]">Get in Touch</h3>

            <ul className="mt-5 space-y-5">
              <li>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#526477]">
                  Email
                </p>

                <a
                  href="mailto:aaminutugga@gmail.com"
                  className={`${footerLinkClass} mt-2 inline-block break-all`}
                >
                  aaminutugga@gmail.com
                </a>
              </li>

              <li>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#526477]">
                  WhatsApp
                </p>

                <a
                  href="https://wa.me/2348067733527"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${footerLinkClass} mt-2 inline-block`}
                >
                  +234 806 773 3527
                </a>
              </li>

              <li>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#526477]">
                  LinkedIn
                </p>

                <a
                  href="https://www.linkedin.com/in/ahmaduaminu"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${footerLinkClass} mt-2 inline-block`}
                >
                  Connect with us
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="flex flex-col items-center justify-between gap-4 pt-7 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-[#526477]">
            &copy; {new Date().getFullYear()} AAT Tech Academy. All rights
            reserved.
          </p>

          <p className="text-xs font-medium text-[#526477]">
            An initiative of AAT Tech Solutions.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default PublicFooter;
