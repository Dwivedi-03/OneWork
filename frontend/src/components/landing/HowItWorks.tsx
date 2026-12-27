import {
  ArrowRight,
  Layers3,
  Users,
  ChartNoAxesCombined,
} from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Create your workspace",
    description:
      "Set up your workspace in minutes. Organize your projects, tasks, files, and everything your team needs in one place.",
    icon: Layers3,
  },
  {
    number: "02",
    title: "Bring your team together",
    description:
      "Invite your teammates, assign responsibilities, share updates, and keep everyone connected and aligned.",
    icon: Users,
  },
  {
    number: "03",
    title: "Plan, manage and grow",
    description:
      "Track progress, manage deadlines, and understand your team's productivity with a clear view of your work.",
    icon: ChartNoAxesCombined,
  },
];

export default function HowItWorks() {
  return (
    <section id="solutions" className="bg-white py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* Section heading */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex rounded-full border border-violet-200 bg-violet-50 px-4 py-1.5 text-sm font-medium text-violet-700">
            How it works
          </span>

          <h2 className="mt-6 text-3xl font-semibold tracking-tight text-gray-950 sm:text-4xl lg:text-5xl">
            From scattered work to
            <span className="text-violet-600"> one clear workflow.</span>
          </h2>

          <p className="mt-5 text-base leading-7 text-gray-600 sm:text-lg">
            Getting organized shouldn&apos;t be complicated. OneWork makes it
            simple to bring your entire workflow together.
          </p>
        </div>

        {/* Steps */}
        <div className="relative mt-16 grid gap-8 md:grid-cols-3">

          {/* Connecting line */}
          <div className="absolute left-[16%] right-[16%] top-10 hidden border-t border-dashed border-violet-200 md:block" />

          {steps.map((step) => {
            const Icon = step.icon;

            return (
              <div
                key={step.number}
                className="relative rounded-2xl border border-gray-200 bg-white p-8 transition-all duration-300 hover:-translate-y-1 hover:border-violet-200 hover:shadow-xl hover:shadow-violet-100/50"
              >
                {/* Icon */}
                <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-2xl border border-violet-100 bg-violet-50 text-violet-600">
                  <Icon size={28} strokeWidth={1.7} />
                </div>

                {/* Step number */}
                <p className="mt-8 text-sm font-semibold tracking-widest text-violet-600">
                  STEP {step.number}
                </p>

                {/* Title */}
                <h3 className="mt-3 text-xl font-semibold text-gray-950">
                  {step.title}
                </h3>

                {/* Description */}
                <p className="mt-4 text-sm leading-7 text-gray-600">
                  {step.description}
                </p>

                <div className="mt-7 flex items-center gap-2 text-sm font-medium text-gray-400">
                  <span>OneWork</span>
                  <ArrowRight size={15} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}