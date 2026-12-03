import { Star, ArrowRight } from "lucide-react";

const Hero = () => {
  return (
    <section className="flex flex-col items-center px-5 pt-12 text-center">

      {/* Small Badge */}
      <div className="mb-6 flex items-center gap-2 rounded-full border border-[#EAD8C8] px-5 py-3">
        <Star size={16} className="fill-terracotta text-terracotta" />

        <span className="text-sm font-semibold tracking-wider text-[#95502F]">
          A WORLD OF STORIES AWAITS
        </span>
      </div>

      {/* Main Heading */}
      <h1 className="max-w-4xl font-heading text-5xl font-bold leading-tight text-espresso md:text-7xl">

        Every Book Opens a

<span className="relative inline-block text-terracotta">
  New World.

  <svg
    className="absolute -bottom-3 left-1/2 w-full -translate-x-1/2"
    viewBox="0 0 350 18"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M3 12 C85 2, 170 3, 240 9 S320 14, 347 5"
      stroke="#B85C38"
      strokeWidth="3"
      strokeLinecap="round"
    />
  </svg>
</span>

      </h1>

      {/* Description */}
      <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted md:text-lg">
        Discover stories worth remembering. Explore different genres,
        find inspiring authors, and make your next favourite book
        part of your journey.
      </p>

      {/* Buttons */}
      <div className="mt-8 flex flex-wrap items-center justify-center gap-5">

        <button className="flex items-center gap-2 rounded-full bg-terracotta px-8 py-4 font-semibold text-white transition duration-300 hover:-translate-y-1 hover:bg-[#994526]">
          Start Exploring
          <ArrowRight size={18} />
        </button>

        <button className="rounded-full border border-[#A77B62] px-10 py-4 font-semibold text-espresso transition duration-300 hover:bg-[#F0E6DA]">
          Log In
        </button>

      </div>

    </section>
  );
};

export default Hero;