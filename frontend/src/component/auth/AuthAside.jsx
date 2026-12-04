import { BookOpen } from "lucide-react";
import image1 from "../../assets/image/Reading-Nook.png"
const AuthAside = ({ title, description }) => {
  return (
    <aside
      className="relative hidden min-h-[750px] overflow-hidden rounded-l-[28px] bg-cover bg-center bg-no-repeat lg:flex lg:w-[43%]"
      style={{
  backgroundImage: `url(${image1})`,
}}
    >

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/30 to-black/10" />

      {/* Content */}
      <div className="relative z-10 flex w-full flex-col p-10 text-white">

        {/* Logo */}
        <div className="flex items-center gap-3">
         <BookOpen
           size={48}
           strokeWidth={1.5}
           className="text-[#F4C49A]"
         />

          <span className="font-heading text-3xl font-semibold text-[#FFF4E8]">
            BookHaven
          </span>
        </div>

        {/* Welcome Text */}
        <div className="my-auto max-w-sm">

          <h1 className="font-heading text-5xl font-bold leading-tight">
            {title}
          </h1>

          {/* Decorative underline */}
          <div className="mt-5 h-[3px] w-24 rounded-full bg-white" />

         <p className="mt-6 max-w-sm text-lg leading-relaxed text-white drop-shadow-md">
            {description}
        </p>

        </div>

      </div>

    </aside>
  );
};

export default AuthAside;