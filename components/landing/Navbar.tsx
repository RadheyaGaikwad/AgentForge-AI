"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";
import Link from "next/link";
import { NAV_LINKS } from "@/constants/navigation";
import { useNavbarScroll } from "@/hooks/useNavbarScroll";
import { cn } from "@/lib/cn";
import { MagneticButton } from "@/components/ui/TiltCard";

export function Navbar() {
  const scrolled = useNavbarScroll(40);

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 left-0 right-0 z-50 px-5 pt-5 md:px-8"
    >
      <nav
        className={cn(
          "mx-auto flex max-w-7xl items-center justify-between rounded-2xl border px-5 py-3 shadow-[0_12px_35px_rgba(15,23,42,0.12)] transition-all duration-500 md:px-6",
          scrolled
            ? "border-slate-200/90 bg-[#fffdf8]/95 backdrop-blur-2xl"
            : "border-slate-200/70 bg-[#fffdf8]/90 backdrop-blur-xl"
        )}
      >
        <Link href="#" className="group flex items-center gap-3">
          <div className="relative flex h-9 w-9 items-center justify-center">
            <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-indigo-500 to-cyan-400 opacity-80 blur-sm transition-opacity group-hover:opacity-100" />
            <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-cyan-400">
              <Sparkles className="h-4 w-4 text-white" strokeWidth={2} />
            </div>
          </div>
          <span className="text-[15px] font-semibold tracking-[-0.02em] text-slate-900">
            AgentForge
          </span>
        </Link>

        <div className="hidden items-center gap-0.5 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-lg px-4 py-2 text-[13px] font-medium text-slate-600 transition-all duration-300 hover:bg-slate-100 hover:text-slate-950"
            >
              {link.label}
            </a>
          ))}
        </div>

        <MagneticButton>
          <motion.a
            href="/dashboard"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="group flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2 text-[13px] font-semibold text-white shadow-[0_8px_20px_rgba(15,23,42,0.18)] transition-all hover:bg-blue-600"
          >
            Launch App
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </motion.a>
        </MagneticButton>
      </nav>
    </motion.header>
  );
}
