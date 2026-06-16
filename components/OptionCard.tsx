"use client";

import { motion } from "framer-motion";
import Icon from "./Icon";
import type { Option } from "@/lib/questions";

export default function OptionCard({
  option,
  selected,
  index,
  onSelect,
}: {
  option: Option;
  selected: boolean;
  index: number;
  onSelect: () => void;
}) {
  return (
    <motion.button
      type="button"
      onClick={onSelect}
      variants={{
        hidden: { opacity: 0, y: 18 },
        show: { opacity: 1, y: 0 },
      }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1], delay: index * 0.05 }}
      whileTap={{ scale: 0.98 }}
      animate={selected ? { scale: 1.03 } : { scale: 1 }}
      className={[
        "glass group flex w-full items-center gap-4 rounded-2xl px-4 py-4 text-left transition-all duration-300",
        selected
          ? "border-champagne/70 shadow-glow"
          : "hover:border-white/20 hover:bg-white/[0.07]",
      ].join(" ")}
    >
      <span
        className={[
          "flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border transition-colors duration-300",
          selected
            ? "border-champagne/50 bg-champagne/15 text-champagne"
            : "border-white/10 bg-white/5 text-aqua",
        ].join(" ")}
      >
        <Icon name={option.icon} className="h-6 w-6" />
      </span>

      <span className="flex-1 text-[15px] font-medium leading-snug text-cloud">
        {option.label}
      </span>

      <span
        className={[
          "flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-all duration-300",
          selected
            ? "border-champagne bg-champagne text-ink"
            : "border-white/20 text-transparent",
        ].join(" ")}
      >
        <Icon name="check" className="h-4 w-4" />
      </span>
    </motion.button>
  );
}
