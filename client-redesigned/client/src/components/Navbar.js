"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  const { user, logout } = useAuth();
  const pathname = usePathname();

  if (!user) return null;

  const links =
    user.role === "admin"
      ? [
          { href: "/admin", label: "Dashboard" },
          { href: "/admin/complaints", label: "Complaints" },
          { href: "/admin/notices", label: "Notices" },
        ]
      : [
          { href: "/dashboard", label: "My Complaints" },
          { href: "/complaints/new", label: "Raise Complaint" },
          { href: "/notices", label: "Notices" },
        ];

  const homeHref = user.role === "admin" ? "/admin" : "/dashboard";

  return (
    <nav
      className="sticky top-0 z-40 border-b"
      style={{ background: "var(--surface)", borderColor: "var(--border)" }}
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
        {/* Logo → landing page */}
        <Link href="/" className="font-display text-lg font-semibold text-main shrink-0">
          Society<span className="text-accent">Tracker</span>
        </Link>

        {/* Center nav links */}
        <div className="hidden md:flex items-center gap-1 h-16">
          {links.map((l) => {
            const active = pathname === l.href;
            return (
              <Link
                key={l.href}
                href={l.href}
                className="h-16 flex items-center px-3.5 text-sm font-medium border-b-2 transition"
                style={
                  active
                    ? { borderColor: "var(--accent)", color: "var(--accent)" }
                    : { borderColor: "transparent", color: "var(--text-muted)" }
                }
              >
                {l.label}
              </Link>
            );
          })}
        </div>

        {/* Right cluster: toggle, user chip, logout */}
        <div className="flex items-center gap-2 shrink-0">
          <ThemeToggle />

          <div
            className="hidden sm:flex items-center gap-2 pl-1.5 pr-3 py-1"
            style={{ borderLeft: "1px solid var(--border)" }}
          >
            <span
              className="w-6 h-6 rounded flex items-center justify-center text-xs font-semibold"
              style={{ border: "1px solid var(--accent)", color: "var(--accent)" }}
            >
              {user.name?.charAt(0).toUpperCase()}
            </span>
            <span className="text-sm text-main">{user.name}</span>
          </div>

          <button
            onClick={logout}
            className="px-3 py-1.5 text-sm font-medium rounded transition text-red-700 dark:text-red-400 hover:bg-red-500/10"
          >
            Logout
          </button>
        </div>
      </div>

      {/* Mobile links row */}
      <div
        className="md:hidden flex items-center gap-1 px-4 pb-2 overflow-x-auto border-t"
        style={{ borderColor: "var(--border)" }}
      >
        {links.map((l) => {
          const active = pathname === l.href;
          return (
            <Link
              key={l.href}
              href={l.href}
              className="px-3 py-1.5 text-sm font-medium rounded whitespace-nowrap transition border-b-2"
              style={
                active
                  ? { borderColor: "var(--accent)", color: "var(--accent)" }
                  : { borderColor: "transparent", color: "var(--text-muted)" }
              }
            >
              {l.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
