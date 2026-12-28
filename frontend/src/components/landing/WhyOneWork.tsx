import {
  Check,
  Layers3,
  Workflow,
  Users,
  Target,
  Zap,
} from "lucide-react";

const benefits = [
  {
    icon: Layers3,
    title: "Everything in one place",
    description:
      "Keep projects, tasks, files, and conversations connected instead of switching between multiple tools.",
  },
  {
    icon: Workflow,
    title: "A smoother workflow",
    description:
      "Move from planning to execution with a clear workflow that helps your team stay organized.",
  },
  {
    icon: Users,
    title: "Better team collaboration",
    description:
      "Give everyone a shared space to communicate, collaborate, and stay on the same page.",
  },
  {
    icon: Target,
    title: "Clear goals and progress",
    description:
      "Understand what's happening across your projects and keep your team focused on priorities.",
  },
];

const highlights = [
  "One connected workspace",
  "Organized projects and tasks",
  "Better team visibility",
  "Simplified daily workflow",
];

export default function WhyOneWork() {
  return (
    <section id="about" className="overflow-hidden bg-[#fafafa] py-24 sm:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2 lg:px-8">

        {/* Left content */}
        <div>
          <span className="inline-flex rounded-full border border-violet-200 bg-violet-50 px-4 py-1.5 text-sm font-medium text-violet-700">
            Why OneWork
          </span>

          <h2 className="mt-6 text-3xl font-semibold tracking-tight text-gray-950 sm:text-4xl lg:text-5xl">
            Less switching.
            <br />
            <span className="text-violet-600">More meaningful work.</span>
          </h2>

          <p className="mt-6 max-w-xl text-base leading-8 text-gray-600">
            Your team&apos;s work shouldn&apos;t be scattered across different
            applications. OneWork brings your everyday workflow together
            so you can spend less time managing tools and more time
            getting things done.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {highlights.map((item) => (
              <div key={item} className="flex items-center gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-violet-100 text-violet-600">
                  <Check size={14} strokeWidth={2.5} />
                </span>

                <span className="text-sm font-medium text-gray-700">
                  {item}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-10 flex items-center gap-3">
            <Zap size={20} className="text-violet-600" />
            <p className="text-sm font-medium text-gray-700">
              One workspace. One connected experience.
            </p>
          </div>
        </div>

        {/* Right content */}
        <div className="grid gap-4 sm:grid-cols-2">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;

            return (
              <div
                key={benefit.title}
                className={`rounded-2xl border border-gray-200 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-violet-200 hover:shadow-lg hover:shadow-violet-100/40 ${
                  index % 2 === 1 ? "sm:translate-y-8" : ""
                }`}
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
                  <Icon size={23} strokeWidth={1.7} />
                </div>

                <h3 className="mt-6 text-lg font-semibold text-gray-950">
                  {benefit.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-gray-600">
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}