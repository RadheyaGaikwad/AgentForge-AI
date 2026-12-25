"use client";

import { motion } from "framer-motion";

interface ProgressTrackerProps {
  progress: number;
  activeAgentName?: string | null;
  statusLabel?: string;
}

const steps = [
  { label: "Planning", active: true },
  { label: "Architecture", active: true },
  { label: "Execution", active: true },
  { label: "Review", active: false },
  { label: "Completion", active: false },
];

export function ProgressTracker({ progress, activeAgentName, statusLabel }: ProgressTrackerProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
      className="rounded-[30px] border border-white/10 bg-[#0B1020]/70 p-6 shadow-[0_25px_90px_rgba(2,6,23,0.28)] backdrop-blur-2xl"
    >
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-white/40">Build Progress</p>
          <h2 className="mt-1 text-2xl font-semibold tracking-[-0.02em] text-white">Delivery pipeline</h2>
        </div>
        <div className="rounded-full border border-blue-200 bg-blue-50 px-3 py-1.5 text-[12px] font-medium text-blue-800">
          {Math.max(progress, 0)}% complete
        </div>
      </div>

      <div className="mt-4 text-[13px] text-slate-700">
        <span className="font-semibold text-slate-950">{statusLabel ?? "Preparing execution"}</span>
        {activeAgentName ? ` · ${activeAgentName}` : null}
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        {steps.map((step, index) => (
          <motion.div
            key={step.label}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.06, duration: 0.3 }}
            className={`rounded-full border px-4 py-2.5 text-[14px] font-medium transition-all ${
              step.active
                ? "border-blue-300 bg-blue-50 text-slate-950 shadow-[0_6px_18px_rgba(37,99,235,0.10)]"
                : "border-slate-200 bg-white text-slate-700"
            }`}
          >
            {step.label}
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}
