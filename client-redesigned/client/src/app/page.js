"use client";

import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import ThemeToggle from "@/components/ThemeToggle";

export default function Home() {
  const { user } = useAuth();
  const homeHref = user ? (user.role === "admin" ? "/admin" : "/dashboard") : "/";

  return (
    <main className="min-h-screen bg-app">
      <header className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-between">
        <Link href={homeHref} className="font-display text-lg font-semibold text-main">
          Society<span className="text-accent">Tracker</span>
        </Link>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          {user ? (
            <Link
              href={user.role === "admin" ? "/admin" : "/dashboard"}
              className="btn-primary text-sm"
            >
              Go to dashboard
            </Link>
          ) : (
            <>
              <Link href="/login" className="px-4 py-2 text-sm font-medium text-muted hover:text-main transition">
                Login
              </Link>
              <Link href="/register" className="btn-primary text-sm">
                Get Started
              </Link>
            </>
          )}
        </div>
      </header>

      {/* Hero: two columns — copy on the left, an actual case record on the
          right, so the product's own artifact does the persuading. */}
      <section className="max-w-6xl mx-auto px-6 pt-12 pb-20 grid md:grid-cols-2 gap-14 items-center">
        <div className="animate-fade-in">
          <div className="flex items-center gap-3 mb-6">
            <span className="font-mono text-xs tracking-wider text-muted uppercase">Society Operations</span>
            <span className="h-px flex-1 max-w-16" style={{ background: "var(--border)" }} />
            <span className="font-mono text-xs tracking-wider text-muted uppercase">Resident Portal</span>
          </div>
          <h1 className="font-display text-4xl md:text-5xl font-semibold text-main tracking-tight leading-[1.15]">
            Every maintenance issue,
            <br />
            on the record.
          </h1>
          <p className="mt-5 text-base text-muted max-w-md leading-relaxed">
            Residents file a complaint with a photo. Admins triage, prioritise, and
            close it out. Every status change is logged, timestamped, and visible
            to both sides — no phone calls required.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <Link href={user ? homeHref : "/register"} className="btn-primary text-center">
              {user ? "Go to dashboard" : "Create an account"}
            </Link>
            {!user && (
              <Link href="/login" className="btn-secondary text-center">
                I already have one
              </Link>
            )}
          </div>
        </div>

        {/* Sample case record */}
        <div className="animate-fade-in flex justify-center md:justify-end">
          <div
            className="card-ledger card w-full max-w-sm p-5 relative"
            style={{ "--spine": "#3b82c4" }}
          >
            <div className="flex items-center justify-between mb-3">
              <span className="case-id">CASE #PLM-0142</span>
              <span className="tag text-sky-800 border-sky-300 dark:text-sky-300 dark:border-sky-700">In Progress</span>
            </div>
            <h3 className="font-display font-semibold text-main mb-1">Plumbing — Block C, Flat 3B</h3>
            <p className="text-sm text-muted leading-relaxed mb-5">
              Kitchen sink drain is blocked and backing up. Photo attached.
            </p>

            <div className="space-y-0">
              {[
                { label: "Filed", detail: "Mon, 10:14 am", done: true },
                { label: "Assigned to plumber", detail: "Mon, 2:40 pm", done: true },
                { label: "Resolved", detail: "Pending", done: false },
              ].map((step, i, arr) => (
                <div key={step.label} className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <span
                      className="w-2.5 h-2.5 rounded-full mt-1"
                      style={{ background: step.done ? "var(--accent)" : "var(--border)" }}
                    />
                    {i < arr.length - 1 && (
                      <span className="w-px flex-1 my-0.5" style={{ background: "var(--border)" }} />
                    )}
                  </div>
                  <div className="pb-4">
                    <p className="text-sm text-main font-medium leading-none">{step.label}</p>
                    <p className="text-xs text-muted mt-1">{step.detail}</p>
                  </div>
                </div>
              ))}
            </div>

            <div
              className="absolute -top-3 -right-3 w-16 h-16 rounded-full flex items-center justify-center text-center font-mono text-[0.55rem] font-semibold uppercase leading-tight rotate-12"
              style={{ border: "1.5px solid var(--accent)", color: "var(--accent)", background: "var(--surface)" }}
            >
              On&nbsp;track
            </div>
          </div>
        </div>
      </section>

      {/* Lifecycle strip — mirrors the actual three states a complaint moves
          through, so numbering here encodes something real. */}
      <section className="border-t" style={{ borderColor: "var(--border)" }}>
        <div className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-3 gap-10">
          {[
            {
              n: "01",
              title: "File with proof",
              body: "Pick a category, describe the issue, attach a photo. The admin sees exactly what you see.",
            },
            {
              n: "02",
              title: "Track every change",
              body: "Priority and status updates are logged with a timestamp and note — nothing happens off the record.",
            },
            {
              n: "03",
              title: "Close it out",
              body: "Once resolved, the full history stays attached to the case for future reference.",
            },
          ].map((f) => (
            <div key={f.n}>
              <span className="font-mono text-sm text-accent">{f.n}</span>
              <h3 className="font-display font-semibold text-main mt-2 mb-2">{f.title}</h3>
              <p className="text-sm text-muted leading-relaxed">{f.body}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
