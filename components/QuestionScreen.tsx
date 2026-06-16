"use client";

import { motion } from "framer-motion";
import ProgressBar from "./ProgressBar";
import OptionCard from "./OptionCard";
import Icon from "./Icon";
import type { Question } from "@/lib/questions";
import { TOTAL_STEPS } from "@/lib/questions";

export default function QuestionScreen({
  question,
  selectedOptionId,
  onSelect,
  onBack,
  canGoBack,
}: {
  question: Question;
  selectedOptionId?: string;
  onSelect: (optionId: string) => void;
  onBack: () => void;
  canGoBack: boolean;
}) {
  return (
    <section className="mx-auto flex min-h-[100dvh] max-w-md flex-col px-6 pb-10 pt-8">
      <div className="mb-8 flex items-center gap-4">
        {canGoBack && (
          <button
            onClick={onBack}
            aria-label="Geri"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 text-cloud/70 transition hover:bg-white/5"
          >
            <Icon name="arrow" className="h-4 w-4 rotate-180" />
          </button>
        )}
        <div className="flex-1">
          <ProgressBar step={question.step} total={TOTAL_STEPS} />
        </div>
      </div>

      <motion.div
        key={question.id}
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -40 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-1 flex-col"
      >
        <p className="eyebrow mb-3">Soru {question.step}</p>
        <h2 className="font-display text-3xl font-semibold leading-tight text-cloud">
          {question.title}
        </h2>

        <motion.div
          className="mt-8 flex flex-col gap-3"
          variants={{ show: { transition: { staggerChildren: 0.06 } } }}
          initial="hidden"
          animate="show"
        >
          {question.options.map((opt, i) => (
            <OptionCard
              key={opt.id}
              option={opt}
              index={i}
              selected={selectedOptionId === opt.id}
              onSelect={() => onSelect(opt.id)}
            />
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
