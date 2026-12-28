import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

export default function CTA() {
  return (
    <section className="bg-white px-6 py-24 sm:py-28">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-[#111116] px-6 py-20 text-center sm:px-12 lg:py-24">

        {/* Background decoration */}
        <div className="pointer-events-none absolute -left-32 -top-32 h-80 w-80 rounded-full bg-violet-600/20 blur-[100px]" />
        <div className="pointer-events-none absolute -bottom-32 -right-20 h-80 w-80 rounded-full bg-blue-600/20 blur-[100px]" />

        {/* Content */}
        <div className="relative z-10 mx-auto max-w-3xl">

          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-violet-300">
            <Sparkles size={22} />
          </div>

          <h2 className="mt-8 text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Ready to bring your
            <span className="block text-violet-400">
              work together?
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-gray-400 sm:text-lg">
            Stop switching between disconnected tools.
            Start building a more organized, connected, and productive
            workspace with OneWork.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">

            <Link
              href="/signup"
              className="group inline-flex items-center gap-2 rounded-xl bg-white px-7 py-3.5 text-sm font-semibold text-gray-950 transition-all hover:bg-violet-100"
            >
              Get Started for Free
              <ArrowRight
                size={17}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>

            <Link
              href="#features"
              className="rounded-xl border border-white/15 px-7 py-3.5 text-sm font-medium text-white transition-colors hover:bg-white/10"
            >
              Explore Features
            </Link>

          </div>

          <p className="mt-8 text-xs text-gray-500">
            One workspace. Everything connected.
          </p>
        </div>
      </div>
    </section>
  );
}