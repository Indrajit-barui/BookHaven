import { useState } from "react";
import {
  Star,
  UserRound,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowRight,
 
} from "lucide-react";

const SignupForm = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  return (
    <section className="relative flex min-h-[750px] flex-1 items-center justify-center overflow-hidden bg-[#FFF9F1] px-6 py-10 sm:px-12">

      <div className="w-full max-w-[560px]">

        {/* Heading */}
        <div className="mb-8 text-center">

          <div className="mx-auto mb-7 flex w-fit items-center gap-2 rounded-full border border-[#EAD7C3] px-6 py-3 text-sm font-semibold tracking-wide text-[#9C421D]">
            <Star size={17} fill="currentColor" />
            CREATE YOUR ACCOUNT
          </div>

          <h1 className="font-heading text-4xl font-bold leading-tight text-[#26150F] sm:text-5xl">
            Your next chapter
            <span className="block text-[#A94C22]">
              starts here.
            </span>
          </h1>

          <div className="mx-auto mt-3 h-[3px] w-48 rounded-full bg-[#A94C22]" />

        </div>

        {/* Signup Form */}
        <form className="space-y-5">

          {/* Full Name */}
          <div>
            <label className="mb-2 flex items-center gap-3 font-semibold text-[#30221C]">
              <UserRound className="text-[#A94C22]" size={23} />
              Full Name
            </label>

            <input
              type="text"
              placeholder="Enter your full name"
              className="w-full rounded-xl border border-[#CFC2B5] bg-transparent px-5 py-3.5 outline-none transition focus:border-[#A94C22] focus:ring-2 focus:ring-[#A94C22]/10"
            />
          </div>

          {/* Email */}
          <div>
            <label className="mb-2 flex items-center gap-3 font-semibold text-[#30221C]">
              <Mail className="text-[#A94C22]" size={23} />
              Email Address
            </label>

            <input
              type="email"
              placeholder="you@example.com"
              className="w-full rounded-xl border border-[#CFC2B5] bg-transparent px-5 py-3.5 outline-none transition focus:border-[#A94C22] focus:ring-2 focus:ring-[#A94C22]/10"
            />
          </div>

          {/* Password */}
          <div>
            <label className="mb-2 flex items-center gap-3 font-semibold text-[#30221C]">
              <LockKeyhole className="text-[#A94C22]" size={23} />
              Password
            </label>

            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Create a password"
                className="w-full rounded-xl border border-[#CFC2B5] bg-transparent px-5 py-3.5 pr-12 outline-none transition focus:border-[#A94C22] focus:ring-2 focus:ring-[#A94C22]/10"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-[#75665D]"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          {/* Confirm Password */}
          <div>
            <label className="mb-2 flex items-center gap-3 font-semibold text-[#30221C]">
              <LockKeyhole className="text-[#A94C22]" size={23} />
              Confirm Password
            </label>

            <div className="relative">
              <input
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Confirm your password"
                className="w-full rounded-xl border border-[#CFC2B5] bg-transparent px-5 py-3.5 pr-12 outline-none transition focus:border-[#A94C22] focus:ring-2 focus:ring-[#A94C22]/10"
              />

              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-[#75665D]"
              >
                {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          {/* Terms */}
          <div className="flex items-start gap-3 pt-1 text-sm text-[#493A32]">
            <input
              type="checkbox"
              className="mt-1 h-4 w-4 accent-[#A94C22]"
            />

            <p>
              I agree to the
              <a href="#" className="font-semibold text-[#A94C22]"> Terms & Conditions </a>
              and
              <a href="#" className="font-semibold text-[#A94C22]"> Privacy Policy.</a>
            </p>
          </div>

          {/* Create Account */}
          <button
            type="submit"
            className="flex w-full items-center justify-center gap-3 rounded-full bg-[#AE4C1C] py-4 text-lg font-semibold text-white shadow-md transition hover:bg-[#923C16] hover:shadow-lg"
          >
            Create Account
            <ArrowRight size={22} />
          </button>

        </form>

        {/* Divider */}
        <div className="my-7 flex items-center gap-4 text-sm text-[#75665D]">
          <div className="h-px flex-1 bg-[#CFC2B5]" />
          or sign up with
          <div className="h-px flex-1 bg-[#CFC2B5]" />
        </div>

        {/* Social Buttons */}
        <div className="grid grid-cols-2 gap-3">

          <button
            type="button"
            className="flex items-center justify-center gap-2 rounded-full border border-[#CFC2B5] py-3 font-medium text-[#30221C] transition hover:bg-[#F5EBDD]"
          >
            <span className="font-bold text-xl text-[#4285F4]">G</span>
            Google
          </button>
{/* 
          <button
            type="button"
            className="flex items-center justify-center gap-2 rounded-full border border-[#CFC2B5] py-3 font-medium text-[#30221C] transition hover:bg-[#F5EBDD]"
          >
            <Github size={21} />
            GitHub
          </button> */}

        </div>

        {/* Login Link */}
        <p className="mt-8 text-center text-[#493A32]">
          Already have an account?
          <a
            href="/login"
            className="ml-2 font-semibold text-[#A94C22] hover:underline"
          >
            Log In
          </a>
        </p>

      </div>
    </section>
  );
};

export default SignupForm;