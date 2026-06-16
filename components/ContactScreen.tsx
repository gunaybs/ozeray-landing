"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Icon from "./Icon";
import type { ContactInfo, ContactMethod } from "@/lib/lead";

const METHODS: { id: ContactMethod; label: string; icon: string }[] = [
  { id: "whatsapp", label: "WhatsApp", icon: "whatsapp" },
  { id: "phone", label: "Telefon", icon: "phone" },
  { id: "email", label: "E-posta", icon: "mail" },
];

export default function ContactScreen({
  onSubmit,
  onBack,
}: {
  onSubmit: (info: ContactInfo) => void;
  onBack: () => void;
}) {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [method, setMethod] = useState<ContactMethod>("whatsapp");
  const [touched, setTouched] = useState(false);

  const nameOk = fullName.trim().length >= 2;
  const phoneOk = phone.replace(/\D/g, "").length >= 7;
  const valid = nameOk && phoneOk;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setTouched(true);
    if (!valid) return;
    onSubmit({ fullName: fullName.trim(), phone: phone.trim(), email: email.trim(), preferredMethod: method });
  }

  return (
    <section className="mx-auto flex min-h-[100dvh] max-w-md flex-col px-6 pb-10 pt-8">
      <div className="mb-8 flex items-center gap-4">
        <button
          onClick={onBack}
          aria-label="Geri"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 text-cloud/70 transition hover:bg-white/5"
        >
          <Icon name="arrow" className="h-4 w-4 rotate-180" />
        </button>
        <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-aqua">
          <Icon name="check" className="h-4 w-4" />
          Cevaplar tamamlandı
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-1 flex-col"
      >
        <p className="eyebrow mb-3">Son adım</p>
        <h2 className="font-display text-3xl font-semibold leading-tight text-cloud">
          Yatırım profilinizi hazırlayabilmemiz için bilgilerinizi paylaşın.
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-cloud/70">
          Size uygun proje, fiyat aralığı ve ödeme planı bilgileri tercih
          ettiğiniz kanaldan paylaşılacaktır.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-4">
          <div>
            <input
              className="field"
              placeholder="Ad Soyad"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              autoComplete="name"
            />
            {touched && !nameOk && (
              <p className="mt-1.5 text-xs text-champagne-light">
                Lütfen adınızı ve soyadınızı girin.
              </p>
            )}
          </div>

          <div>
            <input
              className="field"
              placeholder="Telefon / WhatsApp"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              inputMode="tel"
              autoComplete="tel"
            />
            {touched && !phoneOk && (
              <p className="mt-1.5 text-xs text-champagne-light">
                Lütfen geçerli bir telefon numarası girin.
              </p>
            )}
          </div>

          <input
            className="field"
            placeholder="E-posta (opsiyonel)"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            inputMode="email"
            autoComplete="email"
          />

          <div>
            <p className="mb-2 text-xs uppercase tracking-[0.18em] text-muted">
              Tercih edilen iletişim yöntemi
            </p>
            <div className="grid grid-cols-3 gap-2">
              {METHODS.map((m) => {
                const active = method === m.id;
                return (
                  <button
                    type="button"
                    key={m.id}
                    onClick={() => setMethod(m.id)}
                    className={[
                      "flex flex-col items-center gap-1.5 rounded-2xl border px-2 py-3 text-xs font-medium transition-all duration-300",
                      active
                        ? "border-champagne/70 bg-champagne/10 text-champagne shadow-glow"
                        : "border-white/10 bg-white/[0.04] text-cloud/70 hover:bg-white/[0.07]",
                    ].join(" ")}
                  >
                    <Icon name={m.icon} className="h-5 w-5" />
                    {m.label}
                  </button>
                );
              })}
            </div>
          </div>

          <button type="submit" className="btn-primary mt-2 w-full text-base">
            Yatırım Profilimi Gör
            <Icon name="arrow" className="h-5 w-5" />
          </button>

          <p className="flex items-start gap-2 text-[11px] leading-relaxed text-muted">
            <Icon name="shield" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-aqua" />
            Bilgileriniz yalnızca Özeray Development projeleri hakkında sizinle
            iletişime geçmek için kullanılacaktır.
          </p>
        </form>
      </motion.div>
    </section>
  );
}
