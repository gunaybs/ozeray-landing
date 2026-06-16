"use client";

import { motion } from "framer-motion";

/**
 * Ambient premium zemin: derin gece-mavisi radial gradient üzerinde
 * çok yavaş hareket eden iki ışık kümesi + ince altın çizgi dokusu.
 * Abartısız, sakin; "luxury investment" hissi verir.
 */
export default function Background() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-ink-radial">
      <motion.div
        className="absolute -top-1/3 left-1/2 h-[70vh] w-[70vh] -translate-x-1/2 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(95,211,196,0.16), transparent 60%)",
        }}
        animate={{ x: ["-50%", "-42%", "-50%"], y: [0, 24, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-[-20%] right-[-10%] h-[60vh] w-[60vh] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(201,163,91,0.18), transparent 60%)",
        }}
        animate={{ x: [0, -30, 0], y: [0, -20, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />
      {/* ince grain / vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_55%,rgba(0,0,0,0.55))]" />
    </div>
  );
}
