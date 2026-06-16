"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const STEPS = [
  "Tercihleriniz analiz ediliyor...",
  "Yatırım profiliniz oluşturuluyor...",
  "Size en uygun Özeray projesi seçiliyor...",
];

/** ~2.7sn süren premium analiz animasyonu. Bitince onDone tetiklenir. */
export default function AnalysisScreen({ onDone }: { onDone: () => void }) {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setIdx(1), 900),
      setTimeout(() => setIdx(2), 1800),
      setTimeout(onDone, 2700),
    ];
    return () => timers.forEach(clearTimeout);
  }, [onDone]);

  // Kuzey Kıbrıs üzerinde "ışık noktaları" — soyut konum işaretleri
  const points = [
    { x: 28, y: 42 },
    { x: 52, y: 30 },
    { x: 70, y: 52 },
    { x: 44, y: 64 },
    { x: 82, y: 38 },
  ];

  return (
    <section className="mx-auto flex min-h-[100dvh] max-w-md flex-col items-center justify-center px-6 text-center">
      <div className="relative mb-12 h-56 w-full max-w-sm">
        {/* harita çizgisi (soyut rota) */}
        <svg viewBox="0 0 100 80" className="h-full w-full">
          <motion.path
            d="M20 50 Q 40 20 55 35 T 85 30"
            fill="none"
            stroke="rgba(95,211,196,0.5)"
            strokeWidth="0.6"
            strokeDasharray="1 2"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2.4, ease: "easeInOut" }}
          />
          {points.map((p, i) => (
            <g key={i}>
              <motion.circle
                cx={p.x}
                cy={p.y}
                r="1.6"
                fill="#C9A35B"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: [0, 1.4, 1], opacity: 1 }}
                transition={{ delay: 0.3 + i * 0.3, duration: 0.6 }}
              />
              <motion.circle
                cx={p.x}
                cy={p.y}
                r="1.6"
                fill="none"
                stroke="#C9A35B"
                strokeWidth="0.4"
                initial={{ scale: 1, opacity: 0.8 }}
                animate={{ scale: 4, opacity: 0 }}
                transition={{
                  delay: 0.3 + i * 0.3,
                  duration: 1.6,
                  repeat: Infinity,
                }}
              />
            </g>
          ))}
        </svg>

        {/* dönen altın halka */}
        <motion.div
          className="absolute left-1/2 top-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-champagne/30 border-t-champagne"
          animate={{ rotate: 360 }}
          transition={{ duration: 1.4, repeat: Infinity, ease: "linear" }}
        />
      </div>

      <AnimatePresence mode="wait">
        <motion.p
          key={idx}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.4 }}
          className="font-display text-2xl font-medium text-cloud"
        >
          {STEPS[idx]}
        </motion.p>
      </AnimatePresence>

      <div className="mt-6 flex gap-1.5">
        {STEPS.map((_, i) => (
          <span
            key={i}
            className={[
              "h-1.5 w-1.5 rounded-full transition-colors duration-300",
              i <= idx ? "bg-champagne" : "bg-white/15",
            ].join(" ")}
          />
        ))}
      </div>
    </section>
  );
}
