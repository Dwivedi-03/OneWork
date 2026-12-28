"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Circle,
  Clock3,
  FolderKanban,
  LayoutDashboard,
  Plus,
  Search,
  Sparkles,
  Users,
  Bell,
  MoreHorizontal,
} from "lucide-react";

const projects = [
  {
    name: "Website Redesign",
    color: "bg-violet-500",
    progress: 75,
  },
  {
    name: "Mobile Application",
    color: "bg-blue-500",
    progress: 45,
  },
  {
    name: "Marketing Campaign",
    color: "bg-emerald-500",
    progress: 90,
  },
];

const tasks = [
  {
    title: "Design homepage",
    project: "Website Redesign",
    completed: true,
  },
  {
    title: "Create user dashboard",
    project: "Mobile Application",
    completed: false,
  },
  {
    title: "Review team feedback",
    project: "Marketing Campaign",
    completed: false,
  },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-white"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[500px] w-[700px] -translate-x-1/2 rounded-full bg-violet-100/60 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-6 pb-24 pt-20 lg:px-8 lg:pt-28">

        {/* Hero Content */}
        <div className="mx-auto max-w-4xl text-center">

          {/* Announcement badge */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-8 inline-flex items-center gap-2 rounded-full border border-violet-200 bg-violet-50 px-4 py-2"
          >
            <Sparkles
              size={15}
              className="text-violet-600"
            />

            <span className="text-xs font-semibold text-violet-700 sm:text-sm">
              Introducing a better way to work
            </span>

            <ArrowUpRight
              size={14}
              className="text-violet-600"
            />
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-5xl leading-[1.08] font-bold tracking-tight text-gray-950 sm:text-6xl lg:text-7xl"
          >
            One Workspace.
            <br />

            <span className="bg-gradient-to-r from-violet-600 via-indigo-600 to-blue-600 bg-clip-text text-transparent">
              Everything Connected.
            </span>
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mx-auto mt-7 max-w-2xl text-base leading-8 text-gray-500 sm:text-lg"
          >
            Bring your projects, tasks, teams and conversations
            together. OneWork gives you everything you need
            to organize your workflow and achieve more.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <Link
              href="/signup"
              className="group flex w-full items-center justify-center gap-2 rounded-full bg-gray-950 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-gray-900/10 transition-all hover:-translate-y-1 hover:bg-violet-700 sm:w-auto"
            >
              Get Started

              <ArrowRight
                size={17}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>

            <Link
              href="#features"
              className="flex w-full items-center justify-center gap-2 rounded-full border border-gray-200 bg-white px-7 py-3.5 text-sm font-semibold text-gray-700 transition-all hover:border-gray-400 hover:bg-gray-50 sm:w-auto"
            >
              Explore Features
            </Link>
          </motion.div>

          {/* Trust message */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-7 flex items-center justify-center gap-2 text-xs text-gray-400"
          >
            <Check size={14} className="text-emerald-500" />
            Everything your team needs, in one place.
          </motion.div>
        </div>

        {/* Dashboard Preview */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.9,
            delay: 0.4,
            ease: "easeOut",
          }}
          className="relative mx-auto mt-20 max-w-6xl"
        >

          {/* Floating notification */}
          <div className="absolute -left-5 top-24 z-20 hidden rounded-xl border border-gray-200 bg-white p-4 shadow-xl shadow-gray-900/5 lg:block">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
                <Check size={18} />
              </div>

              <div>
                <p className="text-xs font-semibold text-gray-900">
                  Task completed
                </p>
                <p className="mt-1 text-[11px] text-gray-400">
                  Homepage design approved
                </p>
              </div>
            </div>
          </div>

          {/* Floating team card */}
          <div className="absolute -right-5 bottom-24 z-20 hidden rounded-xl border border-gray-200 bg-white p-4 shadow-xl shadow-gray-900/5 lg:block">
            <p className="mb-3 text-xs font-semibold text-gray-700">
              Team collaboration
            </p>

            <div className="flex -space-x-2">
              {["bg-violet-500", "bg-blue-500", "bg-amber-500", "bg-emerald-500"].map(
                (color, index) => (
                  <div
                    key={index}
                    className={`flex h-8 w-8 items-center justify-center rounded-full border-2 border-white text-[10px] font-bold text-white ${color}`}
                  >
                    {["A", "J", "M", "S"][index]}
                  </div>
                )
              )}
            </div>
          </div>

          {/* Dashboard */}
          <div className="overflow-hidden rounded-2xl border border-gray-800 bg-[#111318] shadow-2xl shadow-violet-900/15 sm:rounded-3xl">

            {/* Dashboard topbar */}
            <div className="flex h-14 items-center justify-between border-b border-white/10 px-4 sm:px-6">

              <div className="flex items-center gap-2">
                <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-violet-600">
                  <LayoutDashboard size={15} className="text-white" />
                </div>

                <span className="text-sm font-semibold text-white">
                  OneWork
                </span>
              </div>

              <div className="hidden items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-4 py-1.5 sm:flex">
                <Search size={13} className="text-gray-500" />
                <span className="text-xs text-gray-500">
                  Search anything...
                </span>
              </div>

              <div className="flex items-center gap-3">
                <Bell size={17} className="text-gray-400" />

                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-violet-600 text-[10px] font-bold text-white">
                  JD
                </div>
              </div>
            </div>

            <div className="flex min-h-[400px]">

              {/* Sidebar */}
              <aside className="hidden w-52 shrink-0 border-r border-white/10 p-4 sm:block">

                <p className="mb-4 px-2 text-[10px] font-semibold tracking-widest text-gray-500 uppercase">
                  Workspace
                </p>

                {[
                  { icon: LayoutDashboard, label: "Overview" },
                  { icon: FolderKanban, label: "Projects" },
                  { icon: Check, label: "My Tasks" },
                  { icon: Users, label: "Team Members" },
                  { icon: Clock3, label: "Calendar" },
                ].map((item, index) => (
                  <div
                    key={item.label}
                    className={`mb-1 flex items-center gap-3 rounded-lg px-3 py-2.5 text-xs ${
                      index === 0
                        ? "bg-violet-600/15 font-medium text-violet-400"
                        : "text-gray-400"
                    }`}
                  >
                    <item.icon size={15} />
                    {item.label}
                  </div>
                ))}

                <div className="mt-8 border-t border-white/10 pt-5">
                  <p className="px-2 text-[10px] font-semibold tracking-widest text-gray-500 uppercase">
                    Settings
                  </p>
                </div>
              </aside>

              {/* Dashboard Main Content */}
              <div className="min-w-0 flex-1 p-4 sm:p-7">

                {/* Welcome */}
                <div className="mb-7 flex items-center justify-between">
                  <div>
                    <p className="text-xs text-gray-400">
                      Monday, December 28
                    </p>

                    <h2 className="mt-2 text-lg font-semibold text-white sm:text-2xl">
                      Good morning, John 👋
                    </h2>

                    <p className="mt-1 text-xs text-gray-500">
                      Here&apos;s what&apos;s happening with your workspace.
                    </p>
                  </div>

                  <button className="hidden items-center gap-2 rounded-lg bg-violet-600 px-3 py-2 text-xs font-medium text-white sm:flex">
                    <Plus size={14} />
                    New Project
                  </button>
                </div>

                {/* Stats */}
                <div className="mb-7 grid grid-cols-2 gap-3 lg:grid-cols-4">

                  {[
                    { label: "Total Projects", value: "12", change: "+2 this month" },
                    { label: "Active Tasks", value: "24", change: "8 due soon" },
                    { label: "Completed", value: "86", change: "+12 this week" },
                    { label: "Team Members", value: "08", change: "All active" },
                  ].map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-xl border border-white/10 bg-white/[0.03] p-3 sm:p-4"
                    >
                      <p className="text-[10px] text-gray-500 sm:text-xs">
                        {stat.label}
                      </p>

                      <p className="mt-2 text-xl font-semibold text-white sm:text-2xl">
                        {stat.value}
                      </p>

                      <p className="mt-1 text-[9px] text-emerald-400 sm:text-[10px]">
                        {stat.change}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Projects and Tasks */}
                <div className="grid gap-4 lg:grid-cols-2">

                  {/* Projects */}
                  <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4">

                    <div className="mb-5 flex items-center justify-between">
                      <h3 className="text-xs font-semibold text-white sm:text-sm">
                        Active Projects
                      </h3>

                      <MoreHorizontal size={17} className="text-gray-500" />
                    </div>

                    <div className="space-y-5">
                      {projects.map((project) => (
                        <div key={project.name}>
                          <div className="mb-2 flex justify-between">
                            <span className="text-[11px] text-gray-300">
                              {project.name}
                            </span>

                            <span className="text-[10px] text-gray-500">
                              {project.progress}%
                            </span>
                          </div>

                          <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                            <div
                              className={`h-full rounded-full ${project.color}`}
                              style={{
                                width: `${project.progress}%`,
                              }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Tasks */}
                  <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4">

                    <div className="mb-5 flex items-center justify-between">
                      <h3 className="text-xs font-semibold text-white sm:text-sm">
                        Recent Tasks
                      </h3>

                      <MoreHorizontal size={17} className="text-gray-500" />
                    </div>

                    <div className="space-y-4">
                      {tasks.map((task) => (
                        <div
                          key={task.title}
                          className="flex items-start gap-3"
                        >
                          {task.completed ? (
                            <Check
                              size={15}
                              className="mt-0.5 rounded-full bg-emerald-500 p-0.5 text-white"
                            />
                          ) : (
                            <Circle
                              size={15}
                              className="mt-0.5 text-gray-500"
                            />
                          )}

                          <div>
                            <p className="text-[11px] text-gray-300">
                              {task.title}
                            </p>

                            <p className="mt-1 text-[10px] text-gray-500">
                              {task.project}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Bottom caption */}
        <p className="mt-8 text-center text-xs tracking-wide text-gray-400">
          Everything your team needs. Nothing you don&apos;t.
        </p>

      </div>
    </section>
  );
}