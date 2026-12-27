"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Layers3,
  ArrowLeft,
  ArrowRight,
  Mail,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setSubmitted(true);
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
            <ShieldCheck size={16} />
            Your account security matters
          </span>

          <h1 className="mt-8 text-4xl font-semibold leading-tight tracking-tight xl:text-5xl">
            A fresh start is
            <span className="block text-violet-400">
              just one step away.
            </span>
          </h1>

          <p className="mt-6 max-w-lg text-base leading-8 text-gray-400">
            Forgot your password? Don&apos;t worry. We&apos;ll help you get
            back into your workspace and keep your team moving forward.
          </p>

          <div className="mt-10 space-y-5">
            {[
              "Simple password recovery",
              "Secure account verification",
              "Get back to your work quickly",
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
        </div>

        {/* Bottom */}
        <div className="relative z-10 flex items-center justify-between text-xs text-gray-500">
          <p>© {new Date().getFullYear()} OneWork</p>
          <p>One Workspace. Everything Connected.</p>
        </div>
      </section>

      {/* RIGHT SIDE - FORM */}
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

          {!submitted ? (
            <>
              {/* Icon */}
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-violet-100 bg-violet-50 text-violet-600">
                <Mail size={25} />
              </div>

              {/* Heading */}
              <div className="mt-8">
                <p className="text-sm font-semibold text-violet-600">
                  ACCOUNT RECOVERY
                </p>

                <h2 className="mt-3 text-3xl font-semibold tracking-tight text-gray-950">
                  Forgot your password?
                </h2>

                <p className="mt-3 text-sm leading-7 text-gray-500">
                  Enter the email address associated with your account.
                  We&apos;ll send you instructions to reset your password.
                </p>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="mt-9 space-y-6">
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
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    autoComplete="email"
                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition-all placeholder:text-gray-400 focus:border-violet-500 focus:ring-4 focus:ring-violet-500/10"
                  />
                </div>

                <button
                  type="submit"
                  className="group flex w-full items-center justify-center gap-2 rounded-xl bg-violet-600 px-5 py-3.5 text-sm font-semibold text-white transition-all hover:bg-violet-700 hover:shadow-lg hover:shadow-violet-200"
                >
                  Send Reset Instructions
                  <ArrowRight
                    size={17}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </button>
              </form>
            </>
          ) : (
            /* Success state */
            <div className="text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-green-50 text-green-600">
                <CheckCircle2 size={32} />
              </div>

              <h2 className="mt-7 text-3xl font-semibold tracking-tight text-gray-950">
                Check your inbox
              </h2>

              <p className="mt-4 text-sm leading-7 text-gray-500">
                If an account exists for{" "}
                <span className="font-semibold text-gray-800">
                  {email}
                </span>
                , password reset instructions will be sent to that address.
              </p>

              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-6 text-sm font-semibold text-violet-600 hover:text-violet-700"
              >
                Try another email
              </button>
            </div>
          )}

          {/* Back to login */}
          <Link
            href="/login"
            className="mt-10 flex items-center justify-center gap-2 text-sm font-medium text-gray-500 transition-colors hover:text-violet-600"
          >
            <ArrowLeft size={16} />
            Back to Sign In
          </Link>

          {/* Security note */}
          <div className="mt-12 flex items-center justify-center gap-2 text-xs text-gray-400">
            <ShieldCheck size={15} />
            Your account security is important to us.
          </div>
        </div>
      </section>
    </main>
  );
}