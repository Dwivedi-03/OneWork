"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Layers3,
  Eye,
  EyeOff,
  ArrowRight,
  CheckCircle2,
  CircleCheck,
} from "lucide-react";

export default function SignupPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    setError("");
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (formData.password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    setError("Signup UI is ready. Backend integration is still pending.");
  };

  return (
    <main className="min-h-screen bg-white lg:grid lg:grid-cols-2">

      {/* LEFT SIDE - BRANDING */}
      <section className="relative hidden min-h-screen overflow-hidden bg-[#111116] p-12 text-white lg:flex lg:flex-col lg:justify-between xl:p-16">

        {/* Background glow */}
        <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-violet-600/20 blur-[120px]" />
        <div className="pointer-events-none absolute -bottom-40 right-0 h-96 w-96 rounded-full bg-blue-600/20 blur-[120px]" />

        {/* Logo */}
        <Link href="/" className="relative z-10 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-600">
            <Layers3 size={24} />
          </div>

          <span className="text-2xl font-bold tracking-tight">
            OneWork
          </span>
        </Link>

        {/* Main content */}
        <div className="relative z-10 max-w-xl">

          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-violet-300">
            <span className="h-2 w-2 rounded-full bg-violet-400" />
            Your workspace, reimagined
          </span>

          <h1 className="mt-8 text-4xl font-semibold leading-tight tracking-tight xl:text-5xl">
            Everything your team needs.
            <span className="block text-violet-400">
              All in one place.
            </span>
          </h1>

          <p className="mt-6 max-w-lg text-base leading-8 text-gray-400">
            Bring your projects, tasks, people, and ideas together.
            Build a workspace that keeps everyone moving forward.
          </p>

          {/* Benefits */}
          <div className="mt-10 space-y-5">
            {[
              "Manage projects and tasks effortlessly",
              "Keep your entire team connected",
              "Track progress and achieve more",
            ].map((item) => (
              <div key={item} className="flex items-center gap-3">
                <CheckCircle2
                  size={20}
                  className="shrink-0 text-violet-400"
                />
                <span className="text-sm text-gray-300">{item}</span>
              </div>
            ))}
          </div>

          {/* Decorative dashboard card */}
          <div className="mt-12 rounded-2xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-gray-300">
                Workspace overview
              </p>
              <span className="rounded-lg bg-green-400/10 px-3 py-1 text-xs text-green-400">
                Active
              </span>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-3">
              {[
                { label: "Projects", value: "12" },
                { label: "Tasks", value: "48" },
                { label: "Team", value: "08" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl border border-white/10 bg-white/[0.04] p-4"
                >
                  <p className="text-2xl font-semibold text-white">
                    {item.value}
                  </p>
                  <p className="mt-1 text-xs text-gray-500">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="relative z-10 flex items-center justify-between text-xs text-gray-500">
          <p>© {new Date().getFullYear()} OneWork</p>
          <p>One Workspace. Everything Connected.</p>
        </div>
      </section>

      {/* RIGHT SIDE - SIGNUP FORM */}
      <section className="flex min-h-screen items-center justify-center px-6 py-12 sm:px-12">

        <div className="w-full max-w-md">

          {/* Mobile logo */}
          <Link href="/" className="mb-12 flex items-center gap-2 lg:hidden">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-600 text-white">
              <Layers3 size={22} />
            </div>

            <span className="text-xl font-bold text-gray-950">
              OneWork
            </span>
          </Link>

          {/* Heading */}
          <div>
            <p className="text-sm font-semibold text-violet-600">
              GET STARTED
            </p>

            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-gray-950">
              Create your account
            </h2>

            <p className="mt-3 text-sm leading-6 text-gray-500">
              Start organizing your work and bring your team together.
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="mt-9 space-y-5">

            {/* Full name */}
            <div>
              <label
                htmlFor="name"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Full name
              </label>

              <input
                id="name"
                name="name"
                type="text"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={handleChange}
                required
                autoComplete="name"
                className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition-all placeholder:text-gray-400 focus:border-violet-500 focus:ring-4 focus:ring-violet-500/10"
              />
            </div>

            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Email address
              </label>

              <input
                id="email"
                name="email"
                type="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleChange}
                required
                autoComplete="email"
                className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition-all placeholder:text-gray-400 focus:border-violet-500 focus:ring-4 focus:ring-violet-500/10"
              />
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="password"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Password
              </label>

              <div className="relative">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Create a password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  autoComplete="new-password"
                  className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 pr-12 text-sm text-gray-900 outline-none transition-all placeholder:text-gray-400 focus:border-violet-500 focus:ring-4 focus:ring-violet-500/10"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700"
                >
                  {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>

              <p className="mt-2 text-xs text-gray-400">
                Must contain at least 8 characters.
              </p>
            </div>

            {/* Confirm password */}
            <div>
              <label
                htmlFor="confirmPassword"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Confirm password
              </label>

              <div className="relative">
                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Re-enter your password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  required
                  autoComplete="new-password"
                  className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 pr-12 text-sm text-gray-900 outline-none transition-all placeholder:text-gray-400 focus:border-violet-500 focus:ring-4 focus:ring-violet-500/10"
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowConfirmPassword(!showConfirmPassword)
                  }
                  aria-label={
                    showConfirmPassword ? "Hide password" : "Show password"
                  }
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700"
                >
                  {showConfirmPassword ? (
                    <EyeOff size={19} />
                  ) : (
                    <Eye size={19} />
                  )}
                </button>
              </div>
            </div>

            {/* Terms */}
            <div className="flex items-start gap-3">
              <input
                id="terms"
                type="checkbox"
                required
                className="mt-1 h-4 w-4 rounded border-gray-300 accent-violet-600"
              />

              <label
                htmlFor="terms"
                className="text-xs leading-5 text-gray-500"
              >
                I agree to the{" "}
                <Link href="#" className="font-medium text-violet-600">
                  Terms of Service
                </Link>{" "}
                and{" "}
                <Link href="#" className="font-medium text-violet-600">
                  Privacy Policy
                </Link>
                .
              </label>
            </div>

            {/* Error / message */}
            {error && (
              <p className="rounded-lg bg-violet-50 px-4 py-3 text-sm text-violet-700">
                {error}
              </p>
            )}

            {/* Submit */}
            <button
              type="submit"
              className="group flex w-full items-center justify-center gap-2 rounded-xl bg-violet-600 px-5 py-3.5 text-sm font-semibold text-white transition-all hover:bg-violet-700 hover:shadow-lg hover:shadow-violet-200"
            >
              Create Account
              <ArrowRight
                size={17}
                className="transition-transform group-hover:translate-x-1"
              />
            </button>
          </form>

          {/* Login link */}
          <p className="mt-8 text-center text-sm text-gray-500">
            Already have an account?{" "}
            <Link
              href="/login"
              className="font-semibold text-violet-600 hover:text-violet-700"
            >
              Sign in
            </Link>
          </p>

          {/* Security note */}
          <div className="mt-10 flex items-center justify-center gap-2 text-xs text-gray-400">
            <CircleCheck size={15} />
            Your workspace starts with a secure account.
          </div>
        </div>
      </section>
    </main>
  );
}