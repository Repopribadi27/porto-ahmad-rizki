import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  Award,
  ExternalLink,
  Factory,
  Flame,
  GraduationCap,
  HardHat,
  Layers,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { HRD_SECTOR_READINESS, type Lang } from "@/data/portfolioData";

interface Props {
  lang: Lang;
  onExploreTools: () => void;
  onOpenResume: () => void;
}

const SECTOR_ICONS = [HardHat, Factory, Flame, Truck];
const EASE_OUT: [number, number, number, number] = [0.23, 1, 0.32, 1];

export function CredentialsSection({ lang, onExploreTools, onOpenResume }: Props) {
  const [activeSectorIdx, setActiveSectorIdx] = useState(0);
  const activeSector = HRD_SECTOR_READINESS[activeSectorIdx] ?? HRD_SECTOR_READINESS[0];
  const ActiveSectorIcon = SECTOR_ICONS[activeSectorIdx % SECTOR_ICONS.length];

  return (
    <section id="kredensial" aria-labelledby="credentials-heading" className="mt-16 scroll-mt-24 md:mt-24">
      <div className="mx-auto max-w-2xl text-center">
        <h2
          id="credentials-heading"
          className="text-2xl font-normal leading-tight tracking-[-0.03em] text-[#A1A1AA] [text-wrap:balance] sm:text-3xl lg:text-4xl"
        >
          {lang === "id" ? (
            <>
              Sertifikasi <strong className="font-semibold text-white">AK3U Kemenaker RI,</strong> Teknik Sipil &amp; Ekosistem Digital K3
            </>
          ) : (
            <>
              Accredited <strong className="font-semibold text-white">AK3U Kemenaker RI,</strong> Civil Engineering &amp; HSE Tooling
            </>
          )}
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA] [text-wrap:pretty] sm:text-base">
          {lang === "id"
            ? "Memadukan landasan hukum keselamatan kerja resmi, logika analisis bahaya fisik di lapangan, dan platform Tools K3 buatan sendiri."
            : "Uniting certified Indonesian OHS statutory governance, civil engineering hazard rigor, and bespoke operational safety software."}
        </p>
      </div>

      {/* ASYMMETRIC SMOKED GLASS CREDENTIALS */}
      <div className="mt-8 space-y-5 md:mt-10">
        {/* FLAGSHIP PANEL: AK3U Kemenaker RI · Mutiara Mutu Sertifikasi */}
        <article className="glass-obsidian bg-silk-sheen-panel hover-lift grid items-center gap-6 overflow-hidden rounded-[30px] p-5 sm:p-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.09] px-3 py-1 text-xs font-medium text-white backdrop-blur-md">
              <Award className="h-3.5 w-3.5 text-white" strokeWidth={2} />
              <span>AK3U Kemenaker RI · PJK3 Mutiara Mutu Sertifikasi</span>
            </div>

            <h3 className="mt-4 text-xl font-semibold tracking-[-0.02em] text-white sm:text-2xl">
              {lang === "id"
                ? "Kompetensi Ahli K3 Umum Resmi Lintas Industri"
                : "Certified General OHS Expert Governance"}
            </h3>

            <p className="mt-2.5 max-w-[60ch] text-sm leading-relaxed text-[#D4D4D8]">
              {lang === "id"
                ? "Lulusan pembinaan dan sertifikasi resmi Ahli K3 Umum Kementerian Ketenagakerjaan RI bersama PJK3 Mutiara Mutu Sertifikasi. Mengawal penerapan UU No. 1/1970, audit SMK3 PP No. 50/2012, kelembagaan P2K3, hingga pengawasan K3 mekanik, listrik, kebakaran, dan konstruksi."
                : "Graduate of the Ministry of Manpower (Kemenaker RI) AK3U certification at accredited PJK3 Mutiara Mutu Sertifikasi—enforcing Law No. 1/1970, SMK3 PP 50/2012 audits, P2K3 governance, and multi-sector workplace controls."}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <a
                href="https://mutiaramutusertifikasi.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="pressable glass-pill-dark inline-flex min-h-[42px] items-center gap-1.5 rounded-full px-4 text-xs font-medium"
              >
                <span>mutiaramutusertifikasi.com</span>
                <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.85} />
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="pressable inline-flex min-h-[42px] items-center gap-1.5 rounded-full bg-white px-5 text-xs font-semibold text-[#09090B] shadow-sm hover:bg-[#E4E4E7]"
              >
                <span>{lang === "id" ? "Ringkasan CV 1 Halaman" : "1-Page HRD Brief"}</span>
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="glass-inner rounded-[22px] p-5">
              <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-[#09090B] shadow-xs">
                    <ShieldCheck className="h-4 w-4" strokeWidth={2} />
                  </span>
                  <div>
                    <div className="text-xs font-semibold text-white">Mandat Pengawasan K3</div>
                    <div className="text-[11px] text-[#A1A1AA]">Standar Kemenaker RI</div>
                  </div>
                </div>
                <span className="rounded-full bg-white/12 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-white">
                  VERIFIED
                </span>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 text-xs">
                {[
                  { code: "UU 1 / 1970", desc: "Keselamatan & APD" },
                  { code: "PP 50 / 2012", desc: "Audit SMK3 Nasional" },
                  { code: "PER.03 / 1998", desc: "Statistik FR & SR" },
                  { code: "PER.04 / 1980", desc: "Sistem APAR & Api" },
                ].map((law) => (
                  <div key={law.code} className="border-l border-white/25 pl-2.5">
                    <div className="font-mono text-[11px] font-semibold text-white">{law.code}</div>
                    <div className="mt-0.5 text-[11px] text-[#A1A1AA]">{law.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </article>

        {/* SECONDARY 2-COL EDITORIAL SPLIT INSIDE ONE OBSIDIAN SHEET */}
        <div className="glass-obsidian grid grid-cols-1 overflow-hidden rounded-[28px] md:grid-cols-2 md:divide-x md:divide-white/10">
          <article className="flex flex-col justify-between p-6 sm:p-8">
            <div>
              <div className="flex items-center justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/12 bg-white/[0.07] text-white">
                  <GraduationCap className="h-5 w-5" strokeWidth={1.85} />
                </span>
                <span className="font-mono text-xs font-medium text-[#A1A1AA]">OKT 2026</span>
              </div>

              <h3 className="mt-5 text-lg font-semibold tracking-tight text-white">
                {lang === "id" ? "S1 Teknik Sipil & Kontrol Fisik Lapangan" : "B.Eng. Civil Engineering Rigor"}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                {lang === "id"
                  ? "Latar belakang rekayasa Teknik Sipil mempertajam inspeksi di titik sumber bahaya—validasi metode pengangkatan berat, stabilitas area kerja, izin PTW, serta zona eksklusi kru."
                  : "Civil engineering discipline elevates physical hazard inspection across heavy lifting plans, structural zone safety, PTW clearance, and zero-incident site execution."}
              </p>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4 text-xs">
              <span className="text-[#71717A]">Tuban &amp; Surabaya · All Indonesia</span>
              <button
                type="button"
                onClick={onOpenResume}
                className="font-semibold text-white hover:text-[#D4D4D8]"
              >
                {lang === "id" ? "Lihat Kualifikasi →" : "View Credentials →"}
              </button>
            </div>
          </article>

          <article className="flex flex-col justify-between border-t border-white/10 p-6 sm:p-8 md:border-t-0">
            <div>
              <div className="flex items-center justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/12 bg-white/[0.07] text-white">
                  <Layers className="h-5 w-5" strokeWidth={1.85} />
                </span>
                <span className="font-mono text-xs font-semibold text-white">18 MODUL HSE</span>
              </div>

              <h3 className="mt-5 text-lg font-semibold tracking-tight text-white">
                {lang === "id" ? "Arsitek Platform Web Tools K3" : "Creator of Tools K3 Platform"}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                {lang === "id"
                  ? "Merancang aplikasi operasional Tools K3 (18 modul) bersama skrip Python/AI untuk memangkas kerja administratif Safety Man—dari IBPR 5×5, patroli 17 titik, PTW hingga laporan P2K3."
                  : "Built the 18-module Tools K3 workspace and Python/AI pipelines automating daily shift patrols, IBPR matrices, Work Permits, PER.03/MEN/1998 metrics, and P2K3 exports."}
              </p>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4 text-xs">
              <span className="text-[#71717A]">Offline-First + Cloud Sync</span>
              <button
                type="button"
                onClick={onExploreTools}
                className="font-semibold text-white hover:text-[#D4D4D8]"
              >
                {lang === "id" ? "Lihat Galeri 4K →" : "Inspect 4K Gallery →"}
              </button>
            </div>
          </article>
        </div>
      </div>

      {/* CROSS-SECTOR HRD READINESS */}
      <div id="sektor" className="glass-obsidian mt-6 scroll-mt-24 overflow-hidden rounded-[28px]">
        <div className="flex flex-col justify-between gap-3 border-b border-white/10 px-5 py-5 sm:px-8 md:flex-row md:items-center">
          <div>
            <h3 className="text-lg font-semibold tracking-tight text-white sm:text-xl">
              {lang === "id"
                ? "Kesiapan Penempatan Lintas Sektor Industri"
                : "Cross-Industry Deployment Readiness"}
            </h3>
            <p className="mt-0.5 text-xs text-[#A1A1AA]">
              {lang === "id"
                ? "Adaptif untuk peran HSE Officer, Safety Supervisor, SMK3 Compliance, dan Digital HSE."
                : "Ready for HSE Officer, Safety Supervisor, SMK3 Compliance, and Digital HSE placements."}
            </p>
          </div>
          <div className="hidden items-center gap-2 text-xs font-medium text-[#D4D4D8] lg:flex">
            <span>Konstruksi</span>
            <span className="text-white/25">·</span>
            <span>Manufaktur</span>
            <span className="text-white/25">·</span>
            <span>Energi &amp; B3</span>
            <span className="text-white/25">·</span>
            <span>Logistik</span>
          </div>
        </div>

        {/* Desktop 4-Column Hairline Matrix */}
        <div className="hidden lg:grid lg:grid-cols-4 lg:divide-x lg:divide-white/10">
          {HRD_SECTOR_READINESS.map((sec, idx) => {
            const Icon = SECTOR_ICONS[idx % SECTOR_ICONS.length];
            const isActive = activeSectorIdx === idx;
            return (
              <button
                key={sec.id}
                type="button"
                onMouseEnter={() => setActiveSectorIdx(idx)}
                onClick={() => setActiveSectorIdx(idx)}
                className={`flex flex-col justify-between p-6 text-left transition-colors ${
                  isActive ? "bg-white/[0.06]" : "hover:bg-white/[0.03]"
                }`}
              >
                <div>
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors ${
                        isActive
                          ? "bg-white text-[#09090B]"
                          : "border border-white/12 bg-white/[0.06] text-white"
                      }`}
                    >
                      <Icon className="h-4 w-4" strokeWidth={1.85} />
                    </span>
                    <div className="text-sm font-semibold leading-snug text-white">
                      {sec.title[lang]}
                    </div>
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-[#A1A1AA]">{sec.focus[lang]}</p>
                </div>

                <div className="mt-5 font-mono text-[10px] font-medium text-[#D4D4D8]">
                  {sec.standards}
                </div>
              </button>
            );
          })}
        </div>

        {/* Mobile Interactive Snap-Scroll Tabs */}
        <div className="p-4 sm:p-6 lg:hidden">
          <div className="no-scrollbar flex snap-x gap-2 overflow-x-auto pb-2" role="tablist">
            {HRD_SECTOR_READINESS.map((sec, idx) => {
              const Icon = SECTOR_ICONS[idx % SECTOR_ICONS.length];
              const isSelected = activeSectorIdx === idx;
              return (
                <button
                  key={sec.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveSectorIdx(idx)}
                  className={`pressable inline-flex min-h-[40px] shrink-0 snap-start items-center gap-1.5 rounded-full px-3.5 text-xs font-semibold transition-colors ${
                    isSelected
                      ? "bg-white text-[#09090B]"
                      : "glass-pill-dark"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5 shrink-0" strokeWidth={1.9} />
                  <span className="whitespace-nowrap">{sec.title[lang].split("&")[0].trim()}</span>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeSector.id}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.16, ease: EASE_OUT }}
              className="glass-inner mt-3 rounded-2xl p-4"
            >
              <div className="flex items-center gap-2.5">
                <ActiveSectorIcon className="h-4 w-4 text-white" strokeWidth={2} />
                <div className="text-sm font-semibold text-white">{activeSector.title[lang]}</div>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#D4D4D8]">
                {activeSector.focus[lang]}
              </p>
              <div className="mt-3 font-mono text-[10px] font-medium text-[#A1A1AA]">
                {activeSector.standards}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
