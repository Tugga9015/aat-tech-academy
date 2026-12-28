import { Link } from "react-router-dom";
import aatLogo from "../assets/aatLogo.png";

function PublicHeader() {
  const navClass =
    "relative shrink-0 text-sm font-medium text-[#172B43] transition-colors duration-300 hover:text-[#24466B] after:absolute after:-bottom-2 after:left-0 after:h-0.5 after:w-full after:origin-left after:scale-x-0 after:bg-[#24466B] after:transition-transform after:duration-300 hover:after:scale-x-100";

  const mobileNavClass =
    "shrink-0 text-xs font-medium text-[#172B43] transition-colors duration-300 hover:text-[#24466B]";

  return (
    <header className="fixed left-1/2 top-3 z-50 w-[94%] max-w-7xl -translate-x-1/2 rounded-full border border-white/45 bg-[#F1F3F2]/30 px-4 py-3 shadow-[0_8px_32px_rgba(23,43,67,0.09)] backdrop-blur-2xl sm:top-5 sm:px-5">
      <nav aria-label="Main navigation" className="flex flex-col gap-3">
        {/* Main Header Row */}
        <div className="flex items-center justify-between gap-3">
          {/* Official Academy Logo */}
          <Link
            to="/"
            aria-label="AAT Tech Academy homepage"
            className="flex shrink-0 items-center"
          >
            <img
              src={aatLogo}
              alt="AAT Tech Academy"
              className="h-10 w-auto object-contain sm:h-12"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-6 lg:flex xl:gap-7">
            <Link to="/" className={navClass}>
              Home
            </Link>

            <Link to="/about" className={navClass}>
              About
            </Link>

            <Link to="/schools" className={navClass}>
              Schools
            </Link>

            <Link to="/courses" className={navClass}>
              Courses
            </Link>

            <Link to="/contact" className={navClass}>
              Contact
            </Link>
          </div>

          {/* Account Actions */}
          <div className="flex shrink-0 items-center gap-3 sm:gap-4">
            <Link
              to="/login"
              className="text-xs font-semibold text-[#24466B] transition-colors hover:text-[#3B82F6] sm:text-sm"
            >
              Login
            </Link>

            <Link
              to="/register"
              className="rounded-full bg-[#24466B] px-3.5 py-2.5 text-xs font-semibold text-white shadow-sm transition-all duration-300 hover:bg-[#315B88] sm:px-5 sm:py-3 sm:text-sm"
            >
              Get Started
            </Link>
          </div>
        </div>

        {/* Mobile Navigation */}

        <div className="flex items-center justify-center gap-6 overflow-x-auto border-t border-[#24466B]/10 pt-2.5 scrollbar-hide lg:hidden">
          <Link to="/" className={mobileNavClass}>
            Home
          </Link>

          <Link to="/about" className={mobileNavClass}>
            About
          </Link>

          <Link to="/schools" className={mobileNavClass}>
            Schools
          </Link>

          <Link to="/courses" className={mobileNavClass}>
            Courses
          </Link>

          <Link to="/contact" className={mobileNavClass}>
            Contact
          </Link>
        </div>
      </nav>
    </header>
  );
}
export default PublicHeader;
