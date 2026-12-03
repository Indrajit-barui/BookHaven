import { BookOpen } from "lucide-react";

const Logo = () => {
  return (
    <a
      href="/"
      aria-label="BookHaven homepage"
      className="inline-flex items-center gap-2 group"
    >
      {/* Book Icon */}
      <BookOpen
        size={38}
        strokeWidth={1.8}
        className="text-terracotta transition-transform duration-300 group-hover:-rotate-6"
      />

      {/* Brand Name */}
      <span className="font-heading text-3xl font-bold tracking-tight">
        <span className="text-espresso">Book</span>
        <span className="text-terracotta">Haven</span>
      </span>
    </a>
  );
};

export default Logo;