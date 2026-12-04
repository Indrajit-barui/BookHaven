import { useState } from "react";

import {
  Star,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowRight,

} from "lucide-react";

const LoginForm = () => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <section className="relative flex min-h-[750px] flex-1 items-center justify-center overflow-hidden bg-[#FFF9F1] px-6 py-10 sm:px-12">

      <div className="w-full max-w-[560px]">

        {/* Heading */}
        <div className="mb-10 text-center">

          <div className="mx-auto mb-7 flex w-fit items-center gap-2 rounded-full border border-[#EAD7C3] px-6 py-3 text-sm font-semibold tracking-wide text-[#9C421D]">

            <Star size={17} fill="currentColor" />

            LOG IN TO YOUR ACCOUNT

          </div>

          <h1 className="font-heading text-4xl font-bold leading-tight text-[#26150F] sm:text-5xl">

            Glad to see you

            <span className="block text-[#A94C22]">
              again.
            </span>

          </h1>

          <div className="mx-auto mt-3 h-[3px] w-48 rounded-full bg-[#A94C22]" />

          <p className="mx-auto mt-5 max-w-md text-base leading-relaxed text-[#75665D]">
            Log in to your account and pick up
            where you left off.
          </p>

        </div>


        {/* Login Form */}
        <form className="space-y-7">

          {/* Email */}
          <div>

            <label className="mb-3 flex items-center gap-3 font-semibold text-[#30221C]">

              <Mail size={23} className="text-[#A94C22]" />

              Email Address

            </label>

            <input
              type="email"
              placeholder="you@example.com"
              className="w-full rounded-xl border border-[#CFC2B5] bg-transparent px-5 py-4 outline-none transition focus:border-[#A94C22] focus:ring-2 focus:ring-[#A94C22]/10"
            />

          </div>


          {/* Password */}
          <div>

            <label className="mb-3 flex items-center gap-3 font-semibold text-[#30221C]">

              <LockKeyhole size={23} className="text-[#A94C22]" />

              Password

            </label>

            <div className="relative">

              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                className="w-full rounded-xl border border-[#CFC2B5] bg-transparent px-5 py-4 pr-12 outline-none transition focus:border-[#A94C22] focus:ring-2 focus:ring-[#A94C22]/10"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-[#75665D]"
              >
                {showPassword ? (
                  <EyeOff size={20} />
                ) : (
                  <Eye size={20} />
                )}
              </button>

            </div>

          </div>


          {/* Remember Me & Forgot Password */}
          <div className="flex flex-wrap items-center justify-between gap-3">

            <label className="flex cursor-pointer items-center gap-3 text-sm text-[#493A32]">

              <input
                type="checkbox"
                className="h-4 w-4 accent-[#A94C22]"
              />

              Remember me

            </label>

            <a
              href="/forgot-password"
              className="text-sm font-semibold text-[#A94C22] hover:underline"
            >
              Forgot Password?
            </a>

          </div>


          {/* Login Button */}
          <button
            type="submit"
            className="flex w-full items-center justify-center gap-3 rounded-full bg-[#AE4C1C] py-4 text-lg font-semibold text-white shadow-md transition hover:bg-[#923C16] hover:shadow-lg"
          >

            Log In

            <ArrowRight size={22} />

          </button>

        </form>


        {/* Divider */}
        <div className="my-8 flex items-center gap-4 text-sm text-[#75665D]">

          <div className="h-px flex-1 bg-[#CFC2B5]" />

          or continue with

          <div className="h-px flex-1 bg-[#CFC2B5]" />

        </div>


        {/* Social Login */}
        <div className="grid grid-cols-2 gap-3">

          <button
            type="button"
            className="flex items-center justify-center gap-2 rounded-full border border-[#CFC2B5] py-3 font-medium text-[#30221C] transition hover:bg-[#F5EBDD]"
          >

            <span className="text-xl font-bold text-[#4285F4]">
              G
            </span>

            Google

          </button>


          {/* <button
            type="button"
            className="flex items-center justify-center gap-2 rounded-full border border-[#CFC2B5] py-3 font-medium text-[#30221C] transition hover:bg-[#F5EBDD]"
          >

            <Github size={21} />

            GitHub

          </button> */}

        </div>


        {/* Signup Link */}
        <p className="mt-10 text-center text-[#493A32]">

          Don't have an account?

          <a
            href="/signup"
            className="ml-2 font-semibold text-[#A94C22] hover:underline"
          >
            Sign Up
          </a>

        </p>

      </div>

    </section>
  );
};

export default LoginForm;