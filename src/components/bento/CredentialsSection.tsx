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
          className="text-2xl font-normal leading-tight tracking-[-0.03em] text-[#E2C2CA] [text-wrap:balance] sm:text-3xl lg:text-4xl"
        >
          {lang === "id" ? (
            <>
              Sertifikasi <strong className="font-semibold text-[#FFF9FA]">AK3U Kemenaker RI,</strong> Teknik Sipil &amp; Ekosistem Digital K3
            </>
          ) : (
            <>
              Accredited <strong className="font-semibold text-[#FFF9FA]">AK3U Kemenaker RI,</strong> Civil Engineering &amp; HSE Tooling
            </>
          )}
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-[#DEBAC2] [text-wrap:pretty] sm:text-base">
          {lang === "id"
            ? "Memadukan landasan hukum keselamatan kerja resmi, logika analisis bahaya fisik di lapangan, dan platform Tools K3 buatan sendiri."
            : "Uniting certified Indonesian OHS statutory governance, civil engineering hazard rigor, and bespoke operational safety software."}
        </p>
      </div>

      {/* ASYMMETRIC GARNET GLASS CREDENTIALS */}
      <div className="mt-8 space-y-5 md:mt-10">
        {/* FLAGSHIP PANEL: AK3U Kemenaker RI · Mutiara Mutu Sertifikasi + Executive HSE Portrait */}
        <article className="glass-obsidian bg-silk-sheen-panel hover-lift grid items-stretch gap-6 overflow-hidden rounded-[30px] p-5 sm:p-8 lg:grid-cols-12 lg:gap-8">
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#D5A7B1]/28 bg-[#59202F]/42 px-3 py-1 text-xs font-medium text-[#F6ECEE] backdrop-blur-md">
                <Award className="h-3.5 w-3.5 text-[#D5A7B1]" strokeWidth={2} />
                <span>AK3U Kemenaker RI · PJK3 Mutiara Mutu Sertifikasi</span>
              </div>

              <h3 className="mt-4 text-xl font-semibold tracking-[-0.02em] text-[#FFF9FA] sm:text-2xl lg:text-[1.75rem]">
                {lang === "id"
                  ? "Kompetensi Ahli K3 Umum Resmi Lintas Industri"
                  : "Certified General OHS Expert Governance"}
              </h3>

              <p className="mt-2.5 max-w-[60ch] text-sm leading-relaxed text-[#EAD7DC]">
                {lang === "id"
                  ? "Lulusan pembinaan dan sertifikasi resmi Ahli K3 Umum Kementerian Ketenagakerjaan RI bersama PJK3 Mutiara Mutu Sertifikasi. Mengawal penerapan UU No. 1/1970, audit SMK3 PP No. 50/2012, kelembagaan P2K3, hingga pengawasan K3 mekanik, listrik, kebakaran, dan konstruksi."
                  : "Graduate of the Ministry of Manpower (Kemenaker RI) AK3U certification at accredited PJK3 Mutiara Mutu Sertifikasi—enforcing Law No. 1/1970, SMK3 PP 50/2012 audits, P2K3 governance, and multi-sector workplace controls."}
              </p>

              <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {[
                  { code: "UU 1 / 1970", desc: "Keselamatan" },
                  { code: "PP 50 / 2012", desc: "Audit SMK3" },
                  { code: "PER.03 / 1998", desc: "Statistik K3" },
                  { code: "PER.04 / 1980", desc: "Sistem APAR" },
                ].map((law) => (
                  <div
                    key={law.code}
                    className="rounded-xl border border-[#D5A7B1]/18 bg-[#1B070D]/60 px-3 py-2"
                  >
                    <div className="font-mono text-[10px] font-semibold text-[#F6ECEE]">{law.code}</div>
                    <div className="mt-0.5 text-[11px] text-[#DEBAC2]">{law.desc}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href="https://mutiaramutusertifikasi.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="pressable glass-pill-dark inline-flex min-h-[42px] items-center gap-1.5 rounded-full px-4 text-xs font-medium"
              >
                <span>mutiaramutusertifikasi.com</span>
                <ExternalLink className="h-3.5 w-3.5 text-[#D5A7B1]" strokeWidth={1.85} />
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="pressable btn-bordeaux-pearl inline-flex min-h-[42px] items-center gap-1.5 rounded-full px-5 text-xs font-semibold"
              >
                <span>{lang === "id" ? "Ringkasan CV 1 Halaman" : "1-Page HRD Brief"}</span>
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="glass-inner relative flex h-[350px] flex-col justify-end overflow-hidden rounded-[24px] bg-[#260C14] sm:h-[385px] lg:min-h-[370px]">
              {/* Soft Garnet Studio Silk Vignette Mask so photo merges smoothly */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "radial-gradient(ellipse 80% 72% at 50% 38%, rgba(126, 53, 70, 0.25) 0%, rgba(42, 14, 22, 0.72) 64%, #1B070D 100%)",
                }}
              />

              {/* Velvet Bordeaux Silk Portrait Feather Blend */}
              <div
                className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
                style={{
                  WebkitMaskImage:
                    "radial-gradient(ellipse 88% 86% at 50% 42%, #000 50%, rgba(0, 0, 0, 0.5) 78%, transparent 100%)",
                  maskImage:
                    "radial-gradient(ellipse 88% 86% at 50% 42%, #000 50%, rgba(0, 0, 0, 0.5) 78%, transparent 100%)",
                }}
              >
                <img
                  src="/images/ahmad-hse-front.webp"
                  alt="Ahmad Rizki Syah Putra, S.T. — Ahli K3 Umum Kemenaker RI"
                  className="h-full w-full object-cover object-[50%_12%]"
                  loading="eager"
                  decoding="async"
                />
              </div>

              {/* Aged Bordeaux Rim Harmonizer Overlay */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-15"
                style={{
                  background:
                    "radial-gradient(ellipse 76% 74% at 50% 42%, transparent 48%, rgba(42, 14, 22, 0.52) 82%, rgba(27, 7, 13, 0.92) 100%)",
                }}
              />

              {/* Smooth Velvet Scrim Anchoring the Verified Card */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-32 bg-gradient-to-t from-[#1B070D] via-[#1B070D]/75 to-transparent"
              />

              {/* Floating Verified Credential Strip */}
              <div className="relative z-30 m-3 mt-auto flex items-center justify-between gap-2 rounded-2xl border border-[#D5A7B1]/25 bg-[#240B12]/85 px-3.5 py-2.5 backdrop-blur-md">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#F6ECEE] to-[#D5A7B1] text-[#2A0E16] shadow-xs">
                    <ShieldCheck className="h-4 w-4" strokeWidth={2.1} />
                  </span>
                  <div className="min-w-0">
                    <div className="truncate text-xs font-semibold text-[#FFF9FA]">
                      Ahmad Rizki Syah Putra, S.T.
                    </div>
                    <div className="truncate text-[10px] text-[#D5A7B1]">
                      AK3U Kemenaker RI · HSE Officer
                    </div>
                  </div>
                </div>
                <span className="shrink-0 rounded-full bg-[#F6ECEE] px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#2A0E16]">
                  VERIFIED
                </span>
              </div>
            </div>
          </div>
        </article>

        {/* SECONDARY 2-COL EDITORIAL SPLIT INSIDE ONE GARNET SHEET */}
        <div className="glass-obsidian grid grid-cols-1 overflow-hidden rounded-[28px] md:grid-cols-2 md:divide-x md:divide-[#D5A7B1]/16">
          <article className="flex flex-col justify-between p-6 sm:p-8">
            <div>
              <div className="flex items-center justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#D5A7B1]/25 bg-[#59202F]/40 text-[#F6ECEE]">
                  <GraduationCap className="h-5 w-5 text-[#D5A7B1]" strokeWidth={1.85} />
                </span>
                <span className="font-mono text-xs font-medium text-[#D5A7B1]">OKT 2026</span>
              </div>

              <h3 className="mt-5 text-lg font-semibold tracking-tight text-[#FFF9FA]">
                {lang === "id" ? "S1 Teknik Sipil & Kontrol Fisik Lapangan" : "B.Eng. Civil Engineering Rigor"}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#DEBAC2]">
                {lang === "id"
                  ? "Latar belakang rekayasa Teknik Sipil mempertajam inspeksi di titik sumber bahaya—validasi metode pengangkatan berat, stabilitas area kerja, izin PTW, serta zona eksklusi kru."
                  : "Civil engineering discipline elevates physical hazard inspection across heavy lifting plans, structural zone safety, PTW clearance, and zero-incident site execution."}
              </p>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-[#D5A7B1]/16 pt-4 text-xs">
              <span className="text-[#BA8693]">Tuban &amp; Surabaya · All Indonesia</span>
              <button
                type="button"
                onClick={onOpenResume}
                className="font-semibold text-[#F6ECEE] hover:text-white"
              >
                {lang === "id" ? "Lihat Kualifikasi →" : "View Credentials →"}
              </button>
            </div>
          </article>

          <article className="flex flex-col justify-between border-t border-[#D5A7B1]/16 p-6 sm:p-8 md:border-t-0">
            <div>
              <div className="flex items-center justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#D5A7B1]/25 bg-[#59202F]/40 text-[#F6ECEE]">
                  <Layers className="h-5 w-5 text-[#D5A7B1]" strokeWidth={1.85} />
                </span>
                <span className="font-mono text-xs font-semibold text-[#F6ECEE]">18 MODUL HSE</span>
              </div>

              <h3 className="mt-5 text-lg font-semibold tracking-tight text-[#FFF9FA]">
                {lang === "id" ? "Arsitek Platform Web Tools K3" : "Creator of Tools K3 Platform"}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#DEBAC2]">
                {lang === "id"
                  ? "Merancang aplikasi operasional Tools K3 (18 modul) bersama skrip Python/AI untuk memangkas kerja administratif Safety Man—dari IBPR 5×5, patroli 17 titik, PTW hingga laporan P2K3."
                  : "Built the 18-module Tools K3 workspace and Python/AI pipelines automating daily shift patrols, IBPR matrices, Work Permits, PER.03/MEN/1998 metrics, and P2K3 exports."}
              </p>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-[#D5A7B1]/16 pt-4 text-xs">
              <span className="text-[#BA8693]">Offline-First + Cloud Sync</span>
              <button
                type="button"
                onClick={onExploreTools}
                className="font-semibold text-[#F6ECEE] hover:text-white"
              >
                {lang === "id" ? "Lihat Galeri 4K →" : "Inspect 4K Gallery →"}
              </button>
            </div>
          </article>
        </div>
      </div>

      {/* CROSS-SECTOR HRD READINESS */}
      <div id="sektor" className="glass-obsidian mt-6 scroll-mt-24 overflow-hidden rounded-[28px]">
        <div className="flex flex-col justify-between gap-3 border-b border-[#D5A7B1]/16 px-5 py-5 sm:px-8 md:flex-row md:items-center">
          <div>
            <h3 className="text-lg font-semibold tracking-tight text-[#FFF9FA] sm:text-xl">
              {lang === "id"
                ? "Kesiapan Penempatan Lintas Sektor Industri"
                : "Cross-Industry Deployment Readiness"}
            </h3>
            <p className="mt-0.5 text-xs text-[#DEBAC2]">
              {lang === "id"
                ? "Adaptif untuk peran HSE Officer, Safety Supervisor, SMK3 Compliance, dan Digital HSE."
                : "Ready for HSE Officer, Safety Supervisor, SMK3 Compliance, and Digital HSE placements."}
            </p>
          </div>
          <div className="hidden items-center gap-2 text-xs font-medium text-[#EAD7DC] lg:flex">
            <span>Konstruksi</span>
            <span className="text-[#D5A7B1]/45">·</span>
            <span>Manufaktur</span>
            <span className="text-[#D5A7B1]/45">·</span>
            <span>Energi &amp; B3</span>
            <span className="text-[#D5A7B1]/45">·</span>
            <span>Logistik</span>
          </div>
        </div>

        {/* Desktop 4-Column Hairline Matrix */}
        <div className="hidden lg:grid lg:grid-cols-4 lg:divide-x lg:divide-[#D5A7B1]/16">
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
                  isActive
                    ? "bg-gradient-to-b from-[#7E3546]/22 to-[#59202F]/12"
                    : "hover:bg-[#59202F]/18"
                }`}
              >
                <div>
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors ${
                        isActive
                          ? "bg-gradient-to-br from-[#F6ECEE] to-[#D5A7B1] text-[#2A0E16] shadow-xs"
                          : "border border-[#D5A7B1]/22 bg-[#59202F]/35 text-[#F6ECEE]"
                      }`}
                    >
                      <Icon className="h-4 w-4" strokeWidth={1.85} />
                    </span>
                    <div className="text-sm font-semibold leading-snug text-[#FFF9FA]">
                      {sec.title[lang]}
                    </div>
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-[#DEBAC2]">{sec.focus[lang]}</p>
                </div>

                <div className="mt-5 font-mono text-[10px] font-medium text-[#D5A7B1]">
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
                      ? "bg-[#F6ECEE] text-[#2A0E16]"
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
                <ActiveSectorIcon className="h-4 w-4 text-[#D5A7B1]" strokeWidth={2} />
                <div className="text-sm font-semibold text-[#FFF9FA]">{activeSector.title[lang]}</div>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#EAD7DC]">
                {activeSector.focus[lang]}
              </p>
              <div className="mt-3 font-mono text-[10px] font-medium text-[#D5A7B1]">
                {activeSector.standards}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
