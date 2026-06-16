"use client";

import { useMemo, useState, useCallback } from "react";
import { AnimatePresence } from "framer-motion";
import Background from "./Background";
import Hero from "./Hero";
import QuestionScreen from "./QuestionScreen";
import ContactScreen from "./ContactScreen";
import AnalysisScreen from "./AnalysisScreen";
import ResultScreen from "./ResultScreen";
import { QUESTIONS, TOTAL_STEPS, type Answers } from "@/lib/questions";
import { computeResult } from "@/lib/scoring";
import {
  buildLeadPayload,
  readAttribution,
  type ContactInfo,
} from "@/lib/lead";
import { track, answerEvent } from "@/lib/analytics";

type Stage = "hero" | "questions" | "contact" | "analysis" | "result";

export default function Guide() {
  const [stage, setStage] = useState<Stage>("hero");
  const [qIndex, setQIndex] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [contact, setContact] = useState<ContactInfo>();

  const result = useMemo(() => computeResult(answers), [answers]);

  const start = useCallback(() => {
    track("StartInvestmentGuide");
    track("ViewContent", { content_name: "Yatırım Rehberi" });
    setStage("questions");
  }, []);

  const handleSelect = useCallback(
    (optionId: string) => {
      const q = QUESTIONS[qIndex];
      setAnswers((prev) => ({ ...prev, [q.id]: optionId }));
      track(answerEvent(q.step), { question: q.id, answer: optionId });

      // app-like otomatik geçiş
      window.setTimeout(() => {
        if (qIndex < TOTAL_STEPS - 1) {
          setQIndex((i) => i + 1);
        } else {
          setStage("contact");
        }
      }, 320);
    },
    [qIndex]
  );

  const handleBack = useCallback(() => {
    if (qIndex === 0) {
      setStage("hero");
    } else {
      setQIndex((i) => i - 1);
    }
  }, [qIndex]);

  const submitContact = useCallback(
    (info: ContactInfo) => {
      setContact(info);
      track("SubmitContact", { method: info.preferredMethod });

      const payload = buildLeadPayload(info, answers, result, readAttribution());
      // Lead'i sunucuya yolla (Zoho); UX'i bloklamadan.
      fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        keepalive: true,
      }).catch(() => {
        /* sessizce geç; route yedek loglama yapar */
      });

      setStage("analysis");
    },
    [answers, result]
  );

  const finishAnalysis = useCallback(() => {
    track("ViewResult", {
      project: result.isAgent ? "agent-partner" : result.project?.id,
      profile: result.profile.id,
    });
    setStage("result");
  }, [result]);

  return (
    <main className="relative min-h-[100dvh]">
      <Background />
      <AnimatePresence mode="wait">
        {stage === "hero" && <Hero key="hero" onStart={start} />}

        {stage === "questions" && (
          <QuestionScreen
            key={`q-${qIndex}`}
            question={QUESTIONS[qIndex]}
            selectedOptionId={answers[QUESTIONS[qIndex].id]}
            onSelect={handleSelect}
            onBack={handleBack}
            canGoBack
          />
        )}

        {stage === "contact" && (
          <ContactScreen
            key="contact"
            onSubmit={submitContact}
            onBack={() => {
              setStage("questions");
              setQIndex(TOTAL_STEPS - 1);
            }}
          />
        )}

        {stage === "analysis" && (
          <AnalysisScreen key="analysis" onDone={finishAnalysis} />
        )}

        {stage === "result" && (
          <ResultScreen
            key="result"
            result={result}
            contact={contact}
            onWhatsApp={() =>
              track("ClickWhatsApp", {
                project: result.isAgent ? "agent-partner" : result.project?.id,
              })
            }
            onPriceList={() => {
              track("RequestPriceList", {
                project: result.isAgent ? "agent-partner" : result.project?.id,
              });
              openWhatsApp(
                `Merhaba, ${result.profile.name} profilim için ${
                  result.isAgent ? "Agent Partner Programı" : result.project?.name
                } fiyat listesini paylaşır mısınız?`
              );
            }}
            onBrochure={() => {
              track("RequestBrochure", {
                project: result.isAgent ? "agent-partner" : result.project?.id,
              });
              openWhatsApp(
                `Merhaba, ${
                  result.isAgent ? "Agent Partner Programı" : result.project?.name
                } proje broşürünü paylaşır mısınız?`
              );
            }}
          />
        )}
      </AnimatePresence>
    </main>
  );
}

function openWhatsApp(message: string) {
  // config'ten numara — burada import döngüsü olmaması için lazy okuma
  const phone =
    process.env.NEXT_PUBLIC_WHATSAPP_PHONE ?? "905488000000";
  window.open(
    `https://wa.me/${phone}?text=${encodeURIComponent(message)}`,
    "_blank",
    "noopener,noreferrer"
  );
}
