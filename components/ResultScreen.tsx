"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Icon from "./Icon";
import type { ScoreResult } from "@/lib/scoring";
import type { ContactInfo } from "@/lib/lead";
import { buildWhatsAppLink } from "@/lib/lead";
import { AGENT_OUTCOME, PHONE_DISPLAY, WHATSAPP_PHONE, CONTACT_EMAIL } from "@/lib/config";

export default function ResultScreen({
  result,
  contact,
  onWhatsApp,
  onPriceList,
  onBrochure,
}: {
  result: ScoreResult;
  contact?: ContactInfo;
  onWhatsApp: () => void;
  onPriceList: () => void;
  onBrochure: () => void;
}) {
  const isAgent = result.isAgent;
  const title = isAgent ? AGENT_OUTCOME.name : result.project!.name;
  const image = isAgent ? AGENT_OUTCOME.image : result.project!.image;
  const tagline = isAgent ? AGENT_OUTCOME.tagline : result.project!.tagline;
  const description = isAgent ? AGENT_OUTCOME.description : result.project!.description;
  const reasons = isAgent ? AGENT_OUTCOME.reasons : result.project!.reasons;
  const location = isAgent ? "Kuzey Kıbrıs" : result.project!.location;

  const waLink = buildWhatsAppLink(result, contact);

  return (
    <section className="mx-auto max-w-md px-6 pb-16 pt-10">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center"
      >
        <p className="eyebrow mb-2">Yatırım Profiliniz</p>
        <h1 className="font-display text-3xl font-semibold text-cloud">
          {result.profile.name}
        </h1>
        <p className="mx-auto mt-2 max-w-xs text-sm text-cloud/70">
          {result.profile.blurb}
        </p>
      </motion.div>

      {/* Proje kart reveal */}
      <motion.div
        initial={{ opacity: 0, rotateX: 12, y: 30 }}
        animate={{ opacity: 1, rotateX: 0, y: 0 }}
        transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformPerspective: 1000 }}
        className="glass mt-7 overflow-hidden rounded-3xl shadow-card"
      >
        <div className="relative h-52 w-full">
          <Image src={image} alt={title} fill sizes="(max-width:480px) 100vw" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-5">
            <div className="mb-2 flex items-center gap-2 text-xs text-cloud/80">
              <Icon name="pin" className="h-4 w-4 text-aqua" />
              {location}
            </div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-champagne">
              Size En Uygun {isAgent ? "Fırsat" : "Özeray Projesi"}
            </p>
            <h2 className="font-display text-3xl font-semibold text-cloud">{title}</h2>
          </div>
        </div>

        <div className="p-5">
          <p className="text-sm font-medium text-aqua">{tagline}</p>

          {!isAgent && (
            <div className="mt-3 flex flex-wrap gap-2">
              <Tag>{result.project!.lifestyleTag}</Tag>
              <Tag>{result.project!.investmentTag}</Tag>
            </div>
          )}

          <p className="mt-4 text-sm leading-relaxed text-cloud/75">{description}</p>

          <p className="mt-6 mb-3 text-[11px] uppercase tracking-[0.2em] text-champagne">
            Neden bu {isAgent ? "fırsat" : "proje"}?
          </p>
          <ul className="flex flex-col gap-2.5">
            {reasons.map((r, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + i * 0.1 }}
                className="flex items-start gap-2.5 text-sm leading-snug text-cloud/80"
              >
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-aqua/15 text-aqua">
                  <Icon name="check" className="h-3.5 w-3.5" />
                </span>
                {r}
              </motion.li>
            ))}
          </ul>
        </div>
      </motion.div>

      {/* CTA'lar — WhatsApp ana, telefon ikincil, e-posta üçüncül */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="mt-7 flex flex-col gap-3"
      >
        <a
          href={waLink}
          target="_blank"
          rel="noopener noreferrer"
          onClick={onWhatsApp}
          className="btn-primary w-full bg-[#25D366] text-white hover:bg-[#28e070]"
        >
          <Icon name="whatsapp" className="h-5 w-5" />
          WhatsApp&apos;tan Bilgi Al
        </a>

        <div className="grid grid-cols-2 gap-3">
          <button onClick={onPriceList} className="btn-ghost w-full text-sm">
            <Icon name="list" className="h-4 w-4 text-champagne" />
            Fiyat Listesi
          </button>
          <button onClick={onBrochure} className="btn-ghost w-full text-sm">
            <Icon name="doc" className="h-4 w-4 text-champagne" />
            Broşür İste
          </button>
        </div>

        <div className="mt-1 flex items-center justify-center gap-5 text-xs text-muted">
          <a href={`tel:${WHATSAPP_PHONE}`} className="flex items-center gap-1.5 hover:text-cloud">
            <Icon name="phone" className="h-3.5 w-3.5" />
            {PHONE_DISPLAY}
          </a>
          <a href={`mailto:${CONTACT_EMAIL}`} className="flex items-center gap-1.5 hover:text-cloud">
            <Icon name="mail" className="h-3.5 w-3.5" />
            E-posta
          </a>
        </div>

        <p className="mt-3 text-center text-[11px] leading-relaxed text-muted">
          Danışmanımız fiyat listesi ve ödeme planı detaylarını tercih ettiğiniz
          kanaldan kısa sürede paylaşacaktır. Hiçbir satın alma yükümlülüğünüz yoktur.
        </p>
      </motion.div>
    </section>
  );
}

function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-cloud/80">
      {children}
    </span>
  );
}
