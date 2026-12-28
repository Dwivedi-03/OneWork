import {
  FolderKanban,
  CheckCircle2,
  Users,
  CalendarDays,
  Files,
  ChartNoAxesCombined,
  ArrowUpRight,
  ArrowRight,
  Clock3,
  MoreHorizontal,
} from "lucide-react";

const features = [
  {
    number: "01",
    title: "Project Management",
    description:
      "Plan, organize and track every project from a single workspace. Keep your team aligned and your goals within reach.",
    icon: FolderKanban,
    className: "lg:col-span-2",
    accent: "bg-violet-100 text-violet-600",
  },
  {
    number: "02",
    title: "Task Management",
    description:
      "Break complex projects into manageable tasks. Set priorities, assign responsibilities and track progress.",
    icon: CheckCircle2,
    className: "lg:col-span-1",
    accent: "bg-blue-100 text-blue-600",
  },
  {
    number: "03",
    title: "Team Collaboration",
    description:
      "Bring your people together. Share updates, communicate and work towards common goals.",
    icon: Users,
    className: "lg:col-span-1",
    accent: "bg-emerald-100 text-emerald-600",
  },
  {
    number: "04",
    title: "Smart Scheduling",
    description:
      "Stay ahead of deadlines with organized calendars, reminders and a clear view of what's coming next.",
    icon: CalendarDays,
    className: "lg:col-span-1",
    accent: "bg-orange-100 text-orange-600",
  },
  {
    number: "05",
    title: "File Management",
    description:
      "Keep important documents and project resources organized and accessible to your team.",
    icon: Files,
    className: "lg:col-span-1",
    accent: "bg-pink-100 text-pink-600",
  },
  {
    number: "06",
    title: "Productivity Analytics",
    description:
      "Understand your team's progress with clear insights into completed work, active projects and productivity.",
    icon: ChartNoAxesCombined,
    className: "lg:col-span-2",
    accent: "bg-indigo-100 text-indigo-600",
  },
];

export default function Features() {
  return (
    <section
      id="features"
      className="relative bg-[#fafafa] px-6 py-24 lg:px-8 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mx-auto mb-16 max-w-2xl text-center">

          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-violet-200 bg-violet-50 px-4 py-2">
            <span className="h-2 w-2 rounded-full bg-violet-600" />

            <span className="text-xs font-semibold text-violet-700">
              Everything in One Place
            </span>
          </div>

          <h2 className="text-3xl font-bold tracking-tight text-gray-950 sm:text-4xl lg:text-5xl">
            Everything you need.
            <br />

            <span className="text-gray-400">
              All in one workspace.
            </span>
          </h2>

          <p className="mt-6 text-base leading-8 text-gray-500">
            Stop switching between different tools.
            OneWork brings your projects, tasks,
            people and productivity together.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">

          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.number}
                className={`group relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-violet-200 hover:shadow-xl hover:shadow-violet-900/5 ${feature.className}`}
              >

                {/* Top Row */}
                <div className="mb-8 flex items-center justify-between">

                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-xl ${feature.accent}`}
                  >
                    <Icon size={23} />
                  </div>

                  <span className="text-xs font-semibold tracking-widest text-gray-300">
                    {feature.number}
                  </span>

                </div>

                {/* Content */}
                <h3 className="text-xl font-semibold tracking-tight text-gray-950">
                  {feature.title}
                </h3>

                <p className="mt-3 max-w-md text-sm leading-7 text-gray-500">
                  {feature.description}
                </p>

                {/* Bottom Link */}
                <div className="mt-7 flex items-center gap-2 text-sm font-semibold text-gray-700 transition-colors group-hover:text-violet-600">
                  Learn more

                  <ArrowRight
                    size={16}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </div>

              </div>
            );
          })}

        </div>

        {/* Bottom Message */}
        <div className="mt-12 flex flex-col items-center justify-between gap-5 rounded-2xl border border-gray-200 bg-white p-7 sm:flex-row sm:p-9">

          <div>
            <h3 className="text-lg font-semibold text-gray-950">
              One workspace. Countless possibilities.
            </h3>

            <p className="mt-2 text-sm text-gray-500">
              Everything your team needs to do its best work.
            </p>
          </div>

          <a
            href="/signup"
            className="flex shrink-0 items-center gap-2 rounded-full bg-gray-950 px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-violet-700"
          >
            Get Started
            <ArrowUpRight size={16} />
          </a>

        </div>

      </div>
    </section>
  );
}