import Logo from "../common/Logo";
import { Globe, ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";
const LandingNavbar = () => {
  return (
    <header className="w-full px-6 py-5 md:px-12">

      <nav className="mx-auto flex max-w-7xl items-center justify-between">

        {/* Left: Logo */}
        <Logo />

        {/* Centre: Navigation Links */}
        <div className="hidden items-center gap-8 rounded-full border border-[#EDE4D9] bg-white/60 px-7 py-3 shadow-sm lg:flex">

          <a href="/" className="font-medium text-espresso hover:text-terracotta">
            Home
          </a>

          <a href="#categories" className="flex items-center gap-1 text-espresso hover:text-terracotta">
            Books & Categories
            <ChevronDown size={15} />
          </a>

          <a href="#collections" className="text-espresso hover:text-terracotta">
            Collections
          </a>

          <a href="#about" className="text-espresso hover:text-terracotta">
            About
          </a>

        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-3">

          {/* Language */}
          <button className="hidden items-center gap-2 text-sm font-medium text-espresso xl:flex">
            <Globe size={19} />
            English
            <ChevronDown size={14} />
          </button>

          {/* Login */}
          <button className="rounded-full border border-[#9D765F] px-5 py-2.5 font-medium text-espresso transition hover:bg-[#F1E7DC]">
            <Link to="/login"
           
            >
            Log In
            </Link>
          </button>

          {/* Get Started */}
          <button className="rounded-full bg-terracotta px-6 py-2.5 font-semibold text-white transition hover:bg-[#994526]">
            <Link
             to="/signup"
            
             >
           Get Started
            </Link>
          </button>

        </div>

      </nav>

    </header>
  );
};

export default LandingNavbar;