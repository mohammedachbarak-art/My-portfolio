"use client";

import { motion } from "framer-motion";

const headline = "Precision in Every Lens";
const words = headline.split(" ");

const headlineContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.2
    }
  }
};

const headlineWord = {
  hidden: {
    opacity: 0,
    y: 26,
    filter: "blur(14px)"
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.9,
      ease: [0.22, 1, 0.36, 1]
    }
  }
};

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(125,198,255,0.35),_transparent_55%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,_rgba(244,249,255,0.55)_0%,_rgba(244,249,255,0.9)_48%,_rgba(244,249,255,1)_100%)]" />
      </div>

      <header className="fixed left-1/2 top-6 z-20 flex -translate-x-1/2 items-center gap-6 rounded-full border border-white/60 bg-white/50 px-6 py-2 text-[10px] font-semibold uppercase tracking-[0.35em] text-slate-600 shadow-[0_20px_70px_rgba(15,23,42,0.12)] backdrop-blur-2xl">
        <span className="text-slate-900">Glass and Lens</span>
        <nav className="hidden items-center gap-6 text-[10px] font-semibold tracking-[0.25em] text-slate-500 md:flex">
          <a className="transition hover:text-slate-900" href="#technology">
            Technology
          </a>
          <a className="transition hover:text-slate-900" href="#production">
            Production
          </a>
          <a className="transition hover:text-slate-900" href="#portal">
            B2B Portal
          </a>
        </nav>
      </header>

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col gap-16 px-6 pb-24 pt-36 lg:flex-row lg:items-center">
        <div className="flex-1">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-3 rounded-full border border-white/60 bg-white/55 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.3em] text-slate-600 shadow-glass backdrop-blur-xl"
          >
            <span className="h-2 w-2 rounded-full bg-blue-400 shadow-[0_0_12px_rgba(96,165,250,0.8)]" />
            Optical Manufacturing · Fes
          </motion.div>

          <motion.h1
            className="mt-8 text-4xl font-semibold leading-[1.02] tracking-tight text-slate-900 sm:text-5xl lg:text-6xl"
            variants={headlineContainer}
            initial="hidden"
            animate="visible"
          >
            {words.map((word) => (
              <motion.span
                key={word}
                variants={headlineWord}
                className="mr-3 inline-block"
              >
                {word}
              </motion.span>
            ))}
          </motion.h1>

          <motion.p
            className="mt-6 max-w-xl text-base leading-relaxed text-slate-600"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            Medical-grade lens production engineered for micron-level accuracy,
            controlled refraction, and clinical consistency at scale.
          </motion.p>

          <motion.div
            className="mt-10 flex flex-wrap items-center gap-4"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <button className="rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-white shadow-[0_18px_45px_rgba(15,23,42,0.2)] transition hover:-translate-y-1 hover:bg-slate-800">
              Request B2B Access
            </button>
            <button className="rounded-full border border-slate-900/20 bg-white/60 px-6 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-slate-700 backdrop-blur-xl transition hover:-translate-y-1 hover:border-slate-900/40">
              View Capabilities
            </button>
          </motion.div>

          <div className="mt-12 grid gap-6 text-sm text-slate-600 sm:grid-cols-3">
            {[
              ["0.01 mm", "Precision Tolerance"],
              ["48 hr", "Rapid Prototyping"],
              ["ISO 13485", "Medical Compliance"]
            ].map(([value, label]) => (
              <div key={label} className="rounded-2xl border border-white/70 bg-white/60 p-4 backdrop-blur-xl">
                <div className="text-xl font-semibold text-slate-900">{value}</div>
                <div className="mt-1 text-[11px] uppercase tracking-[0.24em] text-slate-500">
                  {label}
                </div>
              </div>
            ))}
          </div>
        </div>

        <motion.div
          className="relative flex-1"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="absolute -inset-6 rounded-[32px] bg-[radial-gradient(circle_at_top,_rgba(125,198,255,0.4),_transparent_65%)] blur-2xl" />
          <div className="relative rounded-[28px] border border-white/70 bg-white/60 p-8 shadow-[0_30px_120px_rgba(15,23,42,0.18)] backdrop-blur-2xl">
            <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.3em] text-slate-500">
              <span>Optical Stack</span>
              <span className="rounded-full border border-blue-200/60 bg-blue-50/60 px-3 py-1 text-[10px] text-blue-500">
                Live Preview
              </span>
            </div>
            <div className="mt-8 space-y-6">
              {[
                ["Index 1.67", "High-refraction clarity"],
                ["BlueShield AR", "Clinical-grade coating"],
                ["HydraSeal", "Anti-fog + scratch"]
              ].map(([title, desc]) => (
                <div
                  key={title}
                  className="rounded-2xl border border-white/70 bg-white/70 p-4 shadow-[inset_0_0_40px_rgba(255,255,255,0.6)]"
                >
                  <div className="text-sm font-semibold text-slate-900">{title}</div>
                  <div className="mt-1 text-xs text-slate-500">{desc}</div>
                </div>
              ))}
            </div>
            <div className="mt-10 rounded-2xl border border-slate-200 bg-slate-900 px-5 py-4 text-white">
              <div className="text-[10px] uppercase tracking-[0.3em] text-blue-200">
                Output Consistency
              </div>
              <div className="mt-2 text-2xl font-semibold">
                99.92% pass rate
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
