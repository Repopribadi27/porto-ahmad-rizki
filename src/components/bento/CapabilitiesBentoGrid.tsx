import {
  Activity,
  ArrowUpRight,
  Award,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  Cpu,
  FileCheck2,
  HardHat,
  Layers,
  Lock,
  Radar,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import { COMPLIANCE_MATRIX, type Lang } from "@/data/portfolioData";

interface Props {
  lang: Lang;
  onContact: () => void;
  onInspectCases: () => void;
}

const MATRIX_ICONS = [
  Award,
  Layers,
  ShieldCheck,
  Radar,
  FileCheck2,
  HardHat,
  Lock,
  Activity,
  ClipboardCheck,
  Terminal,
  Cpu,
];

export function CapabilitiesBentoGrid({ lang, onContact, onInspectCases }: Props) {
  return (
    <section aria-labelledby="matrix-heading" className="mt-16 space-y-16 md:mt-24 md:space-y-24">
      {/* COMPLIANCE & SAFETY CAPABILITY MATRIX */}
      <div>
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2
              id="matrix-heading"
              className="text-2xl font-normal tracking-[-0.03em] text-[#C4C9D1] sm:text-3xl"
            >
              {lang === "id" ? (
                <>
                  Disiplin <strong className="font-semibold text-[#F4F5F6]">Lapangan &amp; Sistem K3</strong> Terintegrasi
                </>
              ) : (
                <>
                  Integrated <strong className="font-semibold text-[#F4F5F6]">Field Safety &amp; Systems</strong> Discipline
                </>
              )}
            </h2>
            <p className="mt-2 max-w-xl text-sm text-[#B9BEC6]">
              {lang === "id"
                ? "Menggabungkan pengawasan keselamatan fisik Teknik Sipil dengan perangkat otomasi HIRADC dan inspeksi alat berat."
                : "Combining civil engineering site hazard control with structured HIRADC automation and pre-shift P2H logging."}
            </p>
          </div>

          <button
            type="button"
            onClick={onContact}
            className="pressable btn-bordeaux-pearl inline-flex min-h-[42px] shrink-0 items-center gap-1.5 self-start rounded-[20px] px-5 text-xs font-semibold sm:self-auto"
          >
            <span>{lang === "id" ? "Diskusikan Peran HSE" : "Discuss HSE Role"}</span>
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.1} />
          </button>
        </div>

        <div className="glass-obsidian mt-7 grid grid-cols-1 divide-y divide-[#A8ADB6]/16 overflow-hidden rounded-[20px] sm:grid-cols-2 sm:divide-x sm:divide-y lg:grid-cols-5">
          {COMPLIANCE_MATRIX.map((cell, idx) => {
            const Icon = MATRIX_ICONS[idx % MATRIX_ICONS.length];
            return (
              <div
                key={cell.id}
                className="group flex flex-row items-center justify-between gap-3 p-4 transition-colors hover:bg-[#333943]/22 sm:flex-col sm:items-start sm:p-5"
              >
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-[#A8ADB6]/22 bg-[#333943]/38 text-[#E6E7E9] transition-colors group-hover:border-[#E6E7E9]/45 group-hover:bg-[#454B55] group-hover:text-white">
                    <Icon className="h-4 w-4" strokeWidth={1.75} />
                  </span>
                  <span className="text-sm font-semibold tracking-tight text-[#F4F5F6]">
                    {cell.label}
                  </span>
                </div>
                <div className="text-right text-xs text-[#B9BEC6] sm:mt-2 sm:text-left">
                  {cell.sub[lang]}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ASYMMETRIC 2 + 3 GARNET GLASS STUDIO BENTO GRID */}
      <div>
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <h2 className="max-w-xl text-2xl font-normal leading-snug tracking-[-0.03em] text-[#C4C9D1] sm:text-3xl">
            {lang === "id" ? (
              <>
                Bukan sekadar teori kelas. Komitmen pengawasan{" "}
                <strong className="font-semibold text-[#F4F5F6]">keselamatan terukur</strong> di titik kerja.
              </>
            ) : (
              <>
                Not just classroom theory. Active commitment to{" "}
                <strong className="font-semibold text-[#F4F5F6]">measurable site safety</strong> in execution.
              </>
            )}
          </h2>

          <button
            type="button"
            onClick={onInspectCases}
            className="pressable btn-bordeaux-pearl inline-flex min-h-[42px] shrink-0 items-center gap-1.5 self-start rounded-[20px] px-5 text-xs font-semibold sm:self-auto"
          >
            <span>{lang === "id" ? "Telusuri Bukti Lapangan" : "Explore Field Cases"}</span>
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.1} />
          </button>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-5 lg:grid-cols-6">
          {/* WIDE CARD 1 (Col Span 3): Layered Field Photography Composition */}
          <div className="glass-obsidian hover-lift spot-glow flex flex-col rounded-[20px] p-4 lg:col-span-3">
            <div className="bg-silk-sheen-panel relative flex h-52 items-center justify-center overflow-hidden rounded-[20px] border border-[#A8ADB6]/18 px-3 sm:h-60 sm:px-4">
              <div className="relative z-10 flex items-center justify-center gap-2 sm:gap-3">
                <div className="-rotate-6 overflow-hidden rounded-[8px] border border-[#A8ADB6]/25 bg-[#10131A] p-1 shadow-beautiful-md transition-transform duration-300 hover:rotate-0">
                  <img
                    src="/images/hse-excavation.webp"
                    alt={lang === "id" ? "Inspeksi galian dan sheet pile di lapangan" : "Excavation and sheet pile field inspection"}
                    width={1600}
                    height={900}
                    className="h-24 w-20 rounded-xl object-cover object-[30%_50%] grayscale-[15%] sm:h-36 sm:w-28"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="py-1 text-center font-mono text-[8px] font-medium text-[#E6E7E9] sm:text-[9px]">
                    PTW &amp; SITE
                  </div>
                </div>

                <div className="z-20 -translate-y-1.5 overflow-hidden rounded-[8px] border border-[#E6E7E9]/30 bg-[#10131A] p-1 shadow-beautiful-lg sm:-translate-y-2">
                  <img
                    src="/images/hse-rigging.webp"
                    alt={lang === "id" ? "Pengawasan operasi angkat dan hook crane" : "Lifting operation and crane hook supervision"}
                    width={1600}
                    height={900}
                    className="h-28 w-24 rounded-xl object-cover object-[48%_50%] sm:h-40 sm:w-32"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="flex items-center justify-center gap-1 rounded-b-xl bg-[#E6E7E9] py-1 font-mono text-[8px] font-bold text-[#171A21] sm:text-[9px]">
                    <ShieldCheck className="h-3 w-3 text-[#454B55]" strokeWidth={2.2} />
                    <span>RIGGING P2H</span>
                  </div>
                </div>

                <div className="rotate-6 overflow-hidden rounded-[8px] border border-[#A8ADB6]/25 bg-[#10131A] p-1 shadow-beautiful-md transition-transform duration-300 hover:rotate-0">
                  <img
                    src="/images/hse-hero.webp"
                    alt={lang === "id" ? "Inspeksi struktur baja dengan tablet digital" : "Steel structure inspection with digital tablet"}
                    width={1376}
                    height={768}
                    className="h-24 w-20 rounded-xl object-cover object-[38%_50%] grayscale-[15%] sm:h-36 sm:w-28"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="py-1 text-center font-mono text-[8px] font-medium text-[#E6E7E9] sm:text-[9px]">
                    APD 100%
                  </div>
                </div>
              </div>
            </div>

            <div className="px-2 pt-5 pb-2">
              <h3 className="text-lg font-semibold text-[#F4F5F6]">
                {lang === "id" ? "Mitigasi Bahaya di Titik Kerja" : "Hazard Mitigation at the Source"}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#B9BEC6]">
                {lang === "id"
                  ? "Menggabungkan analisis keteknikan Sipil dan standar AK3U Kemenaker RI guna mendeteksi risiko mekanik, pekerjaan berisiko tinggi, dan operasi alat sejak pra-kerja."
                  : "Pairing civil engineering analysis with AK3U regulatory rigor to catch mechanical, height, lifting, and operational risks ahead of execution."}
              </p>
            </div>
          </div>

          {/* WIDE CARD 2 (Col Span 3): Verification Garnet Glass Envelope */}
          <div className="glass-obsidian hover-lift spot-glow flex flex-col rounded-[20px] p-4 lg:col-span-3">
            <div className="bg-silk-sheen-panel relative flex h-56 items-center justify-center overflow-hidden rounded-[20px] border border-[#A8ADB6]/18 p-5 sm:h-60">
              <div className="glass-inner relative z-10 w-full max-w-[300px] rounded-[8px] p-5 text-center">
                <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-[#E6E7E9] to-[#A8ADB6] text-[#171A21] shadow-md">
                  <CheckCircle2 className="h-5 w-5" strokeWidth={2.1} />
                </div>
                <div className="mt-3 text-sm font-semibold text-[#F4F5F6]">
                  {lang === "id" ? "Rekap Kepatuhan & Audit K3" : "HSE Compliance & Audit Log"}
                </div>
                <div className="mt-1 text-xs text-[#A8ADB6]">
                  SMK3 PP 50/2012 · Harian &amp; Mingguan
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-center gap-1.5">
                  <span className="rounded-[20px] bg-[#E6E7E9] px-2.5 py-1 font-mono text-[10px] font-bold text-[#171A21]">
                    0 Near-Miss
                  </span>
                  <span className="glass-pill-dark rounded-[20px] px-2.5 py-1 font-mono text-[10px]">
                    PTW Aktif
                  </span>
                  <span className="glass-pill-dark rounded-[20px] px-2.5 py-1 font-mono text-[10px]">
                    SMKK Ready
                  </span>
                </div>
              </div>
            </div>

            <div className="px-2 pt-5 pb-2">
              <h3 className="text-lg font-semibold text-[#F4F5F6]">
                {lang === "id" ? "Pelaporan & Kepatuhan Tertib" : "Structured HSE Compliance Reporting"}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#B9BEC6]">
                {lang === "id"
                  ? "Menyusun catatan inspeksi harian, kepatuhan APD, pengendalian izin PTW, dan pelaporan kesiapan K3 harian–mingguan yang rapi untuk audit manajemen."
                  : "Delivering daily permit inspections, PPE records, and consolidated weekly safety readiness reports ready for leadership audits."}
              </p>
            </div>
          </div>

          {/* BOTTOM CARD 3 (Col Span 2): Orbiting Tool & Safety Constellation */}
          <div className="glass-obsidian hover-lift spot-glow flex flex-col rounded-[20px] p-4 lg:col-span-2">
            <div className="bg-silk-sheen-panel relative flex h-48 items-center justify-center overflow-hidden rounded-[20px] border border-[#A8ADB6]/18">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute h-36 w-36 rounded-full border border-dashed border-[#A8ADB6]/30"
              />
              <div className="relative z-10 grid grid-cols-3 items-center gap-3">
                <span className="glass-inner flex h-10 w-10 items-center justify-center rounded-xl text-[#A8ADB6]">
                  <Terminal className="h-4 w-4" strokeWidth={1.75} />
                </span>
                <span className="glass-inner flex h-10 w-10 -translate-y-2 items-center justify-center rounded-xl text-[#E6E7E9]">
                  <FileCheck2 className="h-4 w-4" strokeWidth={1.75} />
                </span>
                <span className="glass-inner flex h-10 w-10 items-center justify-center rounded-xl text-[#A8ADB6]">
                  <Cpu className="h-4 w-4" strokeWidth={1.75} />
                </span>
                <span className="glass-inner flex h-10 w-10 items-center justify-center rounded-xl text-[#A8ADB6]">
                  <Compass className="h-4 w-4" strokeWidth={1.75} />
                </span>
                <span className="flex h-12 w-12 items-center justify-center rounded-[8px] bg-gradient-to-br from-[#E6E7E9] to-[#A8ADB6] font-mono text-xs font-bold text-[#171A21] shadow-[0_0_24px_rgba(126,53,70,0.45)]">
                  K3
                </span>
                <span className="glass-inner flex h-10 w-10 items-center justify-center rounded-xl text-[#A8ADB6]">
                  <Radar className="h-4 w-4" strokeWidth={1.75} />
                </span>
              </div>
            </div>

            <div className="px-2 pt-4 pb-1">
              <h3 className="text-base font-semibold text-[#F4F5F6]">
                {lang === "id" ? "Ekstraksi LLM & Python" : "LLM & Python Extraction"}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#B9BEC6]">
                {lang === "id"
                  ? "Alur kerja AI terarah untuk memfilter klausul kontrak RKS/SOP menjadi item pengendalian HIRADC yang praktis."
                  : "Custom Python and AI pipelines extracting mandatory K3 standards straight out of complex project specifications."}
              </p>
            </div>
          </div>

          {/* BOTTOM CARD 4 (Col Span 2): JSA & Toolbox Briefing System UI */}
          <div className="glass-obsidian hover-lift spot-glow flex flex-col rounded-[20px] p-4 lg:col-span-2">
            <div className="bg-silk-sheen-panel relative flex h-48 items-center justify-center overflow-hidden rounded-[20px] border border-[#A8ADB6]/18 p-4">
              <div className="glass-inner relative z-10 w-full max-w-[235px] rounded-[8px] p-4">
                <div className="flex items-center justify-between border-b border-[#A8ADB6]/16 pb-2">
                  <span className="font-mono text-[10px] font-semibold text-[#A8ADB6]">
                    JSA BRIEFING SHEET
                  </span>
                  <ClipboardCheck className="h-3.5 w-3.5 text-[#E6E7E9]" strokeWidth={2} />
                </div>
                <div className="mt-2.5 flex items-baseline gap-2">
                  <span className="text-2xl font-bold tracking-tight text-[#F4F5F6]">17 Pt</span>
                  <span className="text-xs font-medium text-[#B9BEC6]">Shift Readiness</span>
                </div>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  <span className="rounded-[20px] bg-[#E6E7E9] px-2.5 py-0.5 font-mono text-[9px] font-bold text-[#171A21]">
                    APD Check
                  </span>
                  <span className="glass-pill-dark rounded-[20px] px-2.5 py-0.5 font-mono text-[9px]">
                    PTW / LOTO
                  </span>
                </div>
              </div>
            </div>

            <div className="px-2 pt-4 pb-1">
              <h3 className="text-base font-semibold text-[#F4F5F6]">
                {lang === "id" ? "Briefing Pagi yang Jelas" : "Clear Morning JSA Briefs"}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#B9BEC6]">
                {lang === "id"
                  ? "Menyajikan poin risiko harian dalam format ringkas dan visual agar seluruh kru lapangan paham zona aman sebelum bekerja."
                  : "Structuring critical daily hazards into clear visual briefing cards so crews act safely before work begins."}
              </p>
            </div>
          </div>

          {/* BOTTOM CARD 5 (Col Span 2): Real 4K Dark IBPR Preview Frame */}
          <div className="glass-obsidian hover-lift spot-glow flex flex-col rounded-[20px] p-4 lg:col-span-2">
            <div className="bg-silk-sheen-panel relative flex h-48 items-center justify-center overflow-hidden rounded-[20px] border border-[#A8ADB6]/18 p-2.5">
              <div className="relative h-full w-full overflow-hidden rounded-[8px] border border-[#A8ADB6]/25 bg-[#0B0D11] shadow-beautiful-lg">
                <img
                  src="/images/tools-k3/02-ibpr-dark-4k.webp?v=carbon1"
                  alt="Matriks IBPR 5x5 — Tools K3 Dark 4K"
                  width={3840}
                  height={2400}
                  className="h-full w-full object-cover object-top"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>

            <div className="px-2 pt-4 pb-1">
              <h3 className="text-base font-semibold text-[#F4F5F6]">
                {lang === "id" ? "Matriks Risiko 5×5 & Audit" : "5×5 IBPR & Audit Suite"}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#B9BEC6]">
                {lang === "id"
                  ? "Platform Tools K3 18 modul memantau matriks risiko 5×5, patroli 17 titik, APAR, hingga kalkulasi statistik PER.03/MEN/1998."
                  : "18-module HSE suite unifying interactive 5×5 risk matrices, shift patrols, extinguisher alerts, and accident metrics."}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
