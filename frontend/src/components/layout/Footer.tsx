import Link from "next/link";
import {
  Layers3,
//   Github,
//   Linkedin,
//   Twitter,
  ArrowUpRight,
} from "lucide-react";

const footerLinks = {
  Product: [
    { label: "Features", href: "#features" },
    { label: "How It Works", href: "#solutions" },
    { label: "Dashboard", href: "/dashboard" },
    { label: "Get Started", href: "/signup" },
  ],

  Company: [
    { label: "About Us", href: "#about" },
    { label: "Our Vision", href: "#about" },
    { label: "Contact", href: "mailto:hello@onework.com" },
  ],

  Resources: [
    { label: "Documentation", href: "#" },
    { label: "Help Center", href: "#" },
    { label: "Privacy Policy", href: "#" },
    { label: "Terms & Conditions", href: "#" },
  ],
};

// const socialLinks = [
//   { icon: Github, href: "#", label: "GitHub" },
//   { icon: Linkedin, href: "#", label: "LinkedIn" },
//   { icon: Twitter, href: "#", label: "Twitter" },
// ];

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-white">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">

        <div className="grid gap-12 lg:grid-cols-5">

          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-600 text-white">
                <Layers3 size={20} />
              </div>

              <span className="text-xl font-bold tracking-tight text-gray-950">
                OneWork
              </span>
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-7 text-gray-500">
              One workspace for everything your team needs.
              Plan projects, manage tasks, collaborate with your
              team, and get more done together.
            </p>

            {/* Social links */}
            {/* <div className="mt-7 flex items-center gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon;

                return (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-gray-200 text-gray-500 transition-all hover:border-violet-200 hover:bg-violet-50 hover:text-violet-600"
                  >
                    <Icon size={18} />
                  </a>
                );
              })}
            </div> */}
          </div>

          {/* Navigation links */}
          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading}>
              <h3 className="text-sm font-semibold text-gray-950">
                {heading}
              </h3>

              <ul className="mt-5 space-y-4">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="group inline-flex items-center gap-1 text-sm text-gray-500 transition-colors hover:text-violet-600"
                    >
                      {link.label}
                      <ArrowUpRight
                        size={12}
                        className="opacity-0 transition-opacity group-hover:opacity-100"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-16 flex flex-col gap-4 border-t border-gray-200 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} OneWork. All rights reserved.
          </p>

          <p className="text-sm text-gray-500">
            Built for better teamwork.
          </p>
        </div>
      </div>
    </footer>
  );
}