import { motion } from "motion/react";
import {
  Activity,
  BookOpen,
  ClipboardCheck,
  Layers,
  ShieldCheck,
  TriangleAlert,
  type LucideIcon,
} from "lucide-react";

import { NumberTicker } from "@/components/ui/number-ticker";
import { SITE_METRICS, type Lang } from "@/data/portfolioData";

interface MetricsBandProps {
  lang: Lang;
}

const EASE_OUT: [number, number, number, number] = [0.23, 1, 0.32, 1];

const METRIC_ICONS: Record<string, LucideIcon> = {
  "tools-modules": Layers,
  regulations: BookOpen,
  "shift-points": ClipboardCheck,
  "patrol-streak": Activity,
  "ppe-compliance": ShieldCheck,
  "near-miss": TriangleAlert,
};

/**
 * Section 3 — Rekam jejak angka.
 *
 * Enam kartu kaca berisi angka yang seluruhnya diambil dari isi portofolio ini.
 * Angka dianimasikan naik saat masuk viewport, sementara nilai sebenarnya tetap
 * tersedia sebagai teks untuk pembaca layar dan mesin pencari.
 */
export function MetricsBand({ lang }: MetricsBandProps) {
  return (
    <section id="angka" aria-labelledby="angka-heading" className="mt-16 scroll-mt-24 md:mt-24">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="min-w-0">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.07] px-3 py-1 font-mono text-[10px] font-semibold tracking-wider text-[#D4D4D8] uppercase">
            <Activity className="h-3 w-3" strokeWidth={2} aria-hidden="true" />
            {lang === "id" ? "Rekam Jejak Angka" : "Track Record in Numbers"}
          </span>
          <h2
            id="angka-heading"
            className="mt-3 text-2xl font-normal leading-tight tracking-[-0.03em] text-[#A1A1AA] [text-wrap:balance] sm:text-3xl lg:text-4xl"
          >
            {lang === "id" ? (
              <>
                Angka yang <strong className="font-semibold text-white">bisa diaudit</strong>, bukan klaim
              </>
            ) : (
              <>
                Numbers you can <strong className="font-semibold text-white">audit</strong>, not claims
              </>
            )}
          </h2>
        </div>

        <p className="max-w-[16rem] font-mono text-[10.5px] leading-relaxed tracking-wide text-[#71717A] uppercase sm:text-right">
          {lang === "id"
            ? "Diambil langsung dari isi portofolio ini"
            : "Sourced directly from this portfolio"}
        </p>
      </div>

      <ul className="mt-7 grid grid-cols-2 items-stretch gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {SITE_METRICS.map((metric, idx) => {
          const Icon = METRIC_ICONS[metric.id] ?? ShieldCheck;
          return (
            <motion.li
              key={metric.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, ease: EASE_OUT, delay: idx * 0.06 }}
              className="glass-inner hover-lift flex flex-col justify-between rounded-[20px] p-4"
            >
              <span
                aria-hidden="true"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/[0.14] bg-white/[0.07] text-white"
              >
                <Icon className="h-3.5 w-3.5" strokeWidth={2} />
              </span>

              <div className="mt-4">
                <div className="flex items-baseline text-white">
                  <span className="sr-only">{`${metric.value}${metric.suffix ?? ""}`}</span>
                  <span
                    aria-hidden="true"
                    className="text-[1.75rem] leading-none font-semibold tracking-[-0.03em]"
                  >
                    <NumberTicker value={metric.value} delay={0.1 + idx * 0.06} />
                  </span>
                  {metric.suffix ? (
                    <span
                      aria-hidden="true"
                      className="ml-0.5 text-sm font-semibold text-[#A1A1AA]"
                    >
                      {metric.suffix}
                    </span>
                  ) : null}
                </div>
                <div className="mt-2 text-[12px] leading-snug font-medium text-[#E4E4E7]">
                  {metric.label[lang]}
                </div>
                <div className="mt-1 text-[10.5px] leading-snug text-[#71717A]">
                  {metric.detail[lang]}
                </div>
              </div>
            </motion.li>
          );
        })}
      </ul>
    </section>
  );
}
