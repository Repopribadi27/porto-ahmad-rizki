import { ArrowDownRight, ClipboardCheck, FileSearch, Gauge, QrCode } from "lucide-react";

/**
 * Seksi Keahlian Menonjol — pembuatan tools K3 untuk kemudahan kerja HSE.
 * Diletakkan tepat setelah hero agar HR langsung menangkap pembedanya:
 * Ahli K3 yang membangun alat digitalnya sendiri.
 */

const PETA = [
  {
    icon: ClipboardCheck,
    masalah: { id: "Inspeksi & IBPR masih kertas dan Excel tersebar", en: "Inspections & risk registers scattered across paper and spreadsheets" },
    alat: { id: "Tools K3 — 18 modul operasional", en: "Tools K3 — 18 operational modules" },
    mudah: { id: "Temuan, APAR, izin kerja, dan tenggat terpantau dalam satu sistem.", en: "Findings, extinguishers, permits, and deadlines tracked in one system." },
  },
  {
    icon: QrCode,
    masalah: { id: "Near miss tidak terlapor, bahaya baru ketahuan setelah insiden", en: "Near misses go unreported; hazards surface only after incidents" },
    alat: { id: "Near-Miss QR + Triage CAPA", en: "Near-Miss QR + CAPA Triage" },
    mudah: { id: "Pekerja melapor <1 menit via QR; petugas mentriage dan menutup CAPA-nya.", en: "Workers report in under a minute via QR; officers triage and close the CAPA." },
  },
  {
    icon: Gauge,
    masalah: { id: "Hitungan teknis K3 lambat dan rawan salah", en: "Technical HSE calculations are slow and error-prone" },
    alat: { id: "Kalkulator Rekayasa K3", en: "HSE Engineering Calculator" },
    mudah: { id: "Fall clearance, dosis bising, ISBB, ventilasi — hasil real-time berdasar regulasi.", en: "Fall clearance, noise dose, WBGT, ventilation — real-time, regulation-based." },
  },
  {
    icon: FileSearch,
    masalah: { id: "Audit SMK3 & investigasi berhenti di formulir", en: "SMK3 audits & investigations stall at form-filling" },
    alat: { id: "SMK3 Self-Assessment + Investigation Wizard", en: "SMK3 Self-Assessment + Investigation Wizard" },
    mudah: { id: "Skor, radar capaian, pohon 5 Why, dan fishbone tergambar otomatis.", en: "Scores, radar profile, 5-Why tree, and fishbone drawn automatically." },
  },
];

const BUKTI = [
  { angka: "18", label: { id: "Modul Tools K3 live", en: "Live Tools K3 modules" } },
  { angka: "6", label: { id: "Prototipe demo interaktif", en: "Interactive demo prototypes" } },
  { angka: "27", label: { id: "Regulasi Kemnaker terindeks", en: "Indexed Kemnaker regulations" } },
  { angka: "2", label: { id: "Domain produk sendiri", en: "Self-owned product domains" } },
];


const DAFTAR_SKILL = [
  {
    kelompok: { id: "K3 & Keselamatan Kerja", en: "HSE & Workplace Safety" },
    warna: "#E8939C",
    items: {
      id: ["Ahli K3 Umum (pembinaan Kemnaker)", "IBPR / HIRADC & penilaian risiko", "JSA & Izin Kerja (PTW)", "Audit SMK3 PP 50/2012", "Investigasi insiden (5 Why, Fishbone)", "K3 Konstruksi, Listrik & Kebakaran", "Kesehatan & lingkungan kerja (NAB)", "Basic First Aid & Fire Fighting", "Regulasi K3 Indonesia (27 regulasi terindeks)"],
      en: ["General HSE Expert (Kemnaker training)", "HIRADC & risk assessment", "JSA & Permit to Work", "SMK3 audit PP 50/2012", "Incident investigation (5 Why, Fishbone)", "Construction, Electrical & Fire Safety", "Occupational health & hygiene (OEL)", "Basic First Aid & Fire Fighting", "Indonesian HSE regulation (27 indexed)"],
    },
  },
  {
    kelompok: { id: "Fullstack Development", en: "Fullstack Development" },
    warna: "#D5A7B1",
    items: {
      id: ["React & TypeScript", "Next.js & Vite", "Tailwind CSS & desain UI/UX", "Supabase (Postgres, Auth, RLS)", "REST API & integrasi AI (Gemini, DeepSeek)", "Vercel deployment & domain/DNS", "Git & GitHub", "Animasi web (Motion, GSAP, parallax)", "PWA & antarmuka lapangan mobile-first"],
      en: ["React & TypeScript", "Next.js & Vite", "Tailwind CSS & UI/UX design", "Supabase (Postgres, Auth, RLS)", "REST APIs & AI integration (Gemini, DeepSeek)", "Vercel deployment & domain/DNS", "Git & GitHub", "Web animation (Motion, GSAP, parallax)", "PWA & mobile-first field interfaces"],
    },
  },
  {
    kelompok: { id: "Produk Tools K3", en: "HSE Tool Products" },
    warna: "#B08A6A",
    items: {
      id: ["Platform Tools K3 — 18 modul live", "6 prototipe HSE demo interaktif", "Sistem inspeksi & patroli QR", "Manajemen CAPA & tenggat otomatis", "Dasbor leading indicator", "Kalkulator rekayasa K3", "Digitalisasi formulir & laporan", "Desain tema UI berbeda per produk", "Dokumentasi & studi kasus produk"],
      en: ["Tools K3 platform — 18 live modules", "6 interactive HSE demo prototypes", "QR inspection & patrol systems", "CAPA & automatic deadline management", "Leading-indicator dashboards", "HSE engineering calculators", "Form & report digitalisation", "Distinct UI theme design per product", "Product documentation & case studies"],
    },
  },
];

export function SignatureSkillSection({
  lang,
  onExplore,
}: {
  lang: "id" | "en";
  onExplore: (id: string) => void;
}) {
  return (
    <section
      id="keahlian"
      aria-labelledby="keahlian-heading"
      className="glass-obsidian bg-silk-sheen-panel beam-border sheen-auto mt-14 scroll-mt-24 overflow-hidden rounded-[10px] p-4 sm:mt-20 sm:p-8 lg:p-10"
    >
      <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#D5A7B1]/80">
        {lang === "id" ? "Keahlian Menonjol · HSE × Fullstack" : "Signature Skill · HSE × Fullstack"}
      </p>
      <h2
        id="keahlian-heading"
        className="mt-2 max-w-3xl text-2xl font-normal leading-tight tracking-[-0.03em] text-[#E2C2CA] [text-wrap:balance] sm:text-3xl lg:text-4xl"
      >
        {lang === "id" ? (
          <>
            Saya tidak hanya menjalankan K3 —{" "}
            <strong className="font-semibold text-[#FFF9FA]">saya membangun alatnya</strong> agar kerja HSE lebih mudah
          </>
        ) : (
          <>
            I don't just run HSE —{" "}
            <strong className="font-semibold text-[#FFF9FA]">I build its tools</strong> so HSE work gets easier
          </>
        )}
      </h2>
      <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#DEBAC2] sm:text-base">
        {lang === "id"
          ? "Kebanyakan praktisi K3 berhenti di prosedur dan formulir. Saya mengubah masalah harian HSE menjadi perangkat lunak yang benar-benar dipakai: dirancang dari pengalaman lapangan dan regulasi Indonesia, dibangun fullstack (React, TypeScript, Supabase), dan diterbitkan live — bukan sekadar konsep di slide."
          : "Most HSE practitioners stop at procedures and forms. I turn everyday HSE problems into software that actually gets used: designed from field experience and Indonesian regulation, built fullstack (React, TypeScript, Supabase), and shipped live — not slideware."}
      </p>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {PETA.map((p) => (
          <article
            key={p.alat.id}
            className="rounded-[10px] border border-[#D5A7B1]/16 bg-[#1B070D]/60 p-5 shadow-[inset_0_1px_0_rgba(246,236,238,.06),0_24px_60px_-28px_rgba(0,0,0,.8)] transition duration-300 hover:-translate-y-1 hover:border-[#D5A7B1]/32"
          >
            <div className="flex items-start gap-3">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[8px] border border-[#D5A7B1]/25 bg-[#59202F]/50 text-[#F6ECEE]">
                <p.icon className="h-5 w-5" strokeWidth={1.85} aria-hidden />
              </span>
              <div className="min-w-0">
                <p className="text-sm leading-snug text-[#DEBAC2]">
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#D5A7B1]/75">
                    {lang === "id" ? "Masalah HSE" : "HSE problem"} ·{" "}
                  </span>
                  {p.masalah[lang]}
                </p>
                <h3 className="mt-1.5 text-lg font-semibold leading-snug text-[#FFF9FA] [font-family:Fraunces,Georgia,serif]">
                  {p.alat[lang]}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-[#EAD7DC]">{p.mudah[lang]}</p>
              </div>
            </div>
          </article>
        ))}
      </div>

      <h3 className="mt-10 font-mono text-[11px] uppercase tracking-[0.22em] text-[#D5A7B1]/85">
        {lang === "id" ? "Daftar Skill Saya" : "My Skill Inventory"}
      </h3>
      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        {DAFTAR_SKILL.map((g, gi) => (
          <div
            key={g.kelompok.id}
            className="rise-in rounded-[10px] border border-[#D5A7B1]/14 bg-[#1B070D]/55 p-5 transition duration-300 hover:-translate-y-1 hover:border-[#D5A7B1]/32"
            style={{ animationDelay: `${gi * 0.12}s` }}
          >
            <p className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.16em]" style={{ color: g.warna }}>
              <span aria-hidden className="pulse-dot inline-block h-2 w-2 rounded-full" style={{ background: g.warna }} />
              {g.kelompok[lang]}
            </p>
            <ul className="mt-3.5 flex flex-col gap-2">
              {g.items[lang].map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm leading-snug text-[#EAD7DC] transition duration-200 hover:translate-x-0.5 hover:text-[#FFF9FA]">
                  <span aria-hidden className="mt-[7px] h-1 w-1 shrink-0 rounded-full" style={{ background: g.warna }} />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-8 grid grid-cols-2 divide-[#D5A7B1]/16 border-y border-[#D5A7B1]/16 sm:grid-cols-4 sm:divide-x">
        {BUKTI.map((b) => (
          <div key={b.label.id} className="px-4 py-4 text-center sm:py-5">
            <div className="font-mono text-2xl font-bold tabular-nums text-[#F6ECEE] sm:text-3xl">{b.angka}</div>
            <div className="mt-1 text-[11px] leading-snug text-[#DEBAC2]">{b.label[lang]}</div>
          </div>
        ))}
      </div>

      <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
        <button
          type="button"
          onClick={() => onExplore("tools-k3")}
          className="pressable btn-bordeaux-pearl inline-flex min-h-[46px] items-center justify-center gap-2 rounded-[10px] px-5 text-sm font-semibold"
        >
          {lang === "id" ? "Lihat Platform Tools K3" : "See the Tools K3 Platform"}
          <ArrowDownRight className="h-4 w-4" strokeWidth={2.1} aria-hidden />
        </button>
        <button
          type="button"
          onClick={() => onExplore("prototipe")}
          className="pressable glass-pill-dark btn-shine inline-flex min-h-[46px] items-center justify-center gap-2 rounded-[10px] px-5 text-sm font-medium"
        >
          {lang === "id" ? "Coba 6 Prototipe HSE" : "Try the 6 HSE Prototypes"}
          <ArrowDownRight className="h-4 w-4 text-[#D5A7B1]" strokeWidth={2.1} aria-hidden />
        </button>
        <p className="flex items-center font-mono text-[10px] uppercase tracking-[0.16em] text-[#D5A7B1]/70 sm:ml-2">
          React · TypeScript · Tailwind · Supabase · Vercel
        </p>
      </div>
    </section>
  );
}
