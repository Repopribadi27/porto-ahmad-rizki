import { useEffect, useState } from "react";
import { Expand, Play, X } from "lucide-react";
import { Parallax } from "@/components/Parallax";

/**
 * Seksi Prototipe Tools HSE — enam prototipe interaktif (Des 2026),
 * tema UI/UX berbeda-beda dalam satu keluarga Velvet Bordeaux.
 * Tangkapan layar HD asli 3840×2400 dari build lokal; klik untuk perbesar.
 */

interface Prototipe {
  slug: string;
  no: string;
  nama: { id: string; en: string };
  tema: { id: string; en: string };
  sinyal: string;
  deskripsi: { id: string; en: string };
  fitur: { id: string[]; en: string[] };
  dasar: string;
}

const PROTOTIPE: Prototipe[] = [
  {
    slug: "near-miss",
    no: "01",
    nama: { id: "Near-Miss QR + Triage CAPA", en: "Near-Miss QR + CAPA Triage" },
    tema: { id: "Papan Sinyal Budaya", en: "Culture Signal Board" },
    sinyal: "#E8A33D",
    deskripsi: {
      id: "Laporan observasi dan near miss via QR per area kerja, ditriage dengan matriks risiko 5×5, ditugaskan sebagai CAPA bertenggat, dan dipantau sebagai leading indicator — sinyal lemah ditangkap sebelum menjadi kecelakaan.",
      en: "Observation and near-miss reporting via per-area QR codes, triaged on a 5×5 risk matrix, assigned as dated CAPAs, and tracked as a leading indicator — weak signals caught before they become accidents.",
    },
    fitur: {
      id: ["Formulir QR anonim", "Matriks risiko 5×5", "Peta sinyal area", "Dasbor tren"],
      en: ["Anonymous QR form", "5×5 risk matrix", "Area signal map", "Trend dashboard"],
    },
    dasar: "SMK3 PP 50/2012 · ISO 45001",
  },
  {
    slug: "loto",
    no: "02",
    nama: { id: "LOTO Digital — Energy Isolation Planner", en: "Digital LOTO — Energy Isolation Planner" },
    tema: { id: "Industrial Lockout", en: "Industrial Lockout" },
    sinyal: "#F2C230",
    deskripsi: {
      id: "Register peralatan dan sumber energinya, checklist isolasi terpandu per titik, QR lock/tag, verifikasi nol energi berfoto, pelepasan berurutan terbalik, group lockout, dan audit trail yang tidak bisa diubah.",
      en: "Equipment and energy-source register, guided per-point isolation checklist, QR lock/tags, photo-verified zero-energy state, reverse-order release, group lockout, and an immutable audit trail.",
    },
    fitur: {
      id: ["Checklist terpandu", "Segel nol energi", "Group lockout", "Audit trail"],
      en: ["Guided checklist", "Zero-energy seal", "Group lockout", "Audit trail"],
    },
    dasar: "OSHA 1910.147 · Permenaker 38/2016",
  },
  {
    slug: "kalkulator",
    no: "03",
    nama: { id: "Kalkulator Rekayasa K3", en: "HSE Engineering Calculator" },
    tema: { id: "Engineering Instrument", en: "Engineering Instrument" },
    sinyal: "#3FA37C",
    deskripsi: {
      id: "Empat instrumen hitung real-time: jarak bebas jatuh, dosis kebisingan terhadap NAB 85 dBA, iklim kerja ISBB terhadap tabel ambang batas, dan ventilasi ruang terbatas — lengkap dengan rumus dan dasar regulasinya.",
      en: "Four real-time instruments: fall clearance, noise dose against the 85 dBA limit, WBGT heat stress against threshold tables, and confined-space ventilation — each with its formula and regulation basis.",
    },
    fitur: {
      id: ["Fall clearance", "Dosis kebisingan", "ISBB / WBGT", "Ventilasi ruang terbatas"],
      en: ["Fall clearance", "Noise dose", "WBGT heat stress", "Confined-space ventilation"],
    },
    dasar: "Permenaker 5/2018 · Permenaker 11/2023",
  },
  {
    slug: "smk3",
    no: "04",
    nama: { id: "SMK3 Self-Assessment", en: "SMK3 Self-Assessment" },
    tema: { id: "Audit Dossier", en: "Audit Dossier" },
    sinyal: "#B08A6A",
    deskripsi: {
      id: "Penilaian mandiri kriteria SMK3 per tingkat penerapan dengan penskoran otomatis, radar capaian lima elemen, daftar kesenjangan, catatan bukti objektif, dan laporan siap cetak untuk manajemen.",
      en: "Self-assessment of SMK3 criteria by implementation tier with automatic scoring, a five-element radar profile, gap list, objective evidence notes, and a print-ready management report.",
    },
    fitur: {
      id: ["Tiga tingkat penilaian", "Radar capaian", "Daftar kesenjangan", "Cetak laporan"],
      en: ["Three assessment tiers", "Radar profile", "Gap list", "Print report"],
    },
    dasar: "PP 50/2012",
  },
  {
    slug: "investigasi",
    no: "05",
    nama: { id: "Incident Investigation Wizard", en: "Incident Investigation Wizard" },
    tema: { id: "Case File Forensik", en: "Forensic Case File" },
    sinyal: "#C0392B",
    deskripsi: {
      id: "Dari kronologi kartu bukti, pohon 5 Why bercabang sampai akar sistemik, peta faktor fishbone 6M yang tergambar otomatis, sampai CAPA tertutup — cara berpikir penyelidik, bukan pengisi formulir.",
      en: "From evidence-card chronology and a branching 5-Why tree down to systemic roots, to an auto-drawn 6M fishbone and closed CAPAs — an investigator's way of thinking, not form-filling.",
    },
    fitur: {
      id: ["Kronologi bukti", "Pohon 5 Why", "Fishbone 6M", "CAPA & laporan"],
      en: ["Evidence chronology", "5-Why tree", "6M fishbone", "CAPA & report"],
    },
    dasar: "PP 50/2012 · ISO 45001",
  },
  {
    slug: "ai-spotter",
    no: "06",
    nama: { id: "AI Hazard Spotter", en: "AI Hazard Spotter" },
    tema: { id: "Vision Scan · Eksperimental", en: "Vision Scan · Experimental" },
    sinyal: "#E8939C",
    deskripsi: {
      id: "Demo eksperimental deteksi bahaya dari citra area kerja: bounding box berlabel, tingkat keyakinan, dan saran pengendalian mengikuti hierarki lima tingkat — manusia tetap penentu akhirnya.",
      en: "Experimental hazard-detection demo from work-area imagery: labelled bounding boxes, confidence levels, and control suggestions along the five-tier hierarchy — the human stays the final judge.",
    },
    fitur: {
      id: ["Pindai citra area", "Bounding box risiko", "Hierarki pengendalian", "Umpan balik tepat/tidak"],
      en: ["Area image scan", "Risk bounding boxes", "Control hierarchy", "Right/wrong feedback"],
    },
    dasar: "Hierarki pengendalian PP 50/2012",
  },
];

export function PrototipeSection({ lang }: { lang: "id" | "en" }) {
  const [aktif, setAktif] = useState<Prototipe | null>(null);

  useEffect(() => {
    if (!aktif) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setAktif(null);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [aktif]);

  return (
    <section
      id="prototipe"
      aria-labelledby="prototipe-heading"
      className="glass-obsidian bg-silk-sheen-panel mt-14 scroll-mt-24 overflow-hidden rounded-[10px] p-4 sm:mt-24 sm:p-8 lg:p-10"
    >
      <div className="flex flex-col justify-between gap-5 border-b border-[#D5A7B1]/16 pb-6 lg:flex-row lg:items-end">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#D5A7B1]/80">
            {lang === "id" ? "Enam prototipe · Enam tema · Satu keluarga Bordeaux" : "Six prototypes · Six themes · One Bordeaux family"}
          </p>
          <h2
            id="prototipe-heading"
            className="mt-2 text-2xl font-normal leading-tight tracking-[-0.03em] text-[#E2C2CA] [text-wrap:balance] sm:text-3xl lg:text-4xl"
          >
            {lang === "id" ? (
              <>
                Prototipe <strong className="font-semibold text-[#FFF9FA]">Tools HSE</strong> — Di Luar Tools K3
              </>
            ) : (
              <>
                HSE Tool <strong className="font-semibold text-[#FFF9FA]">Prototypes</strong> — Beyond Tools K3
              </>
            )}
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#DEBAC2]">
            {lang === "id"
              ? "Enam prototipe interaktif yang saya rancang dan bangun sebagai fullstack developer berlatar Ahli K3: masing-masing dengan tema UI/UX sendiri, tetap dalam palet Velvet Bordeaux. Tangkapan layar HD asli dari build-nya — klik untuk memperbesar."
              : "Six interactive prototypes I designed and built as a fullstack developer with an HSE background: each with its own UI/UX theme, all within the Velvet Bordeaux palette. True HD captures from the builds — click to enlarge."}
          </p>
        </div>
        <p className="shrink-0 font-mono text-[11px] uppercase tracking-[0.18em] text-[#D5A7B1]/70">
          React · Tailwind · 3840×2400
        </p>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:gap-8">
        {PROTOTIPE.map((p, i) => (
          <article
            key={p.slug}
            className={`group overflow-hidden rounded-[10px] border border-[#D5A7B1]/16 bg-[#1B070D]/60 shadow-[inset_0_1px_0_rgba(246,236,238,.06),0_24px_60px_-28px_rgba(0,0,0,.8)] transition duration-300 hover:-translate-y-1 hover:border-[#D5A7B1]/32 ${i % 2 === 1 ? "md:mt-10" : ""}`}
          >
            <button
              type="button"
              onClick={() => setAktif(p)}
              className="relative block w-full cursor-zoom-in overflow-hidden text-left"
              aria-label={`${lang === "id" ? "Perbesar tangkapan" : "Enlarge capture"} ${p.nama[lang]}`}
            >
              <Parallax speed={0.03} max={10} mobileMax={4} className="will-change-transform">
                <img
                  src={`/images/prototipe/${p.slug}-1600.webp?v=px1`}
                  srcSet={`/images/prototipe/${p.slug}-480.webp?v=px1 480w, /images/prototipe/${p.slug}-1600.webp?v=px1 1600w`}
                  sizes="(max-width: 768px) 100vw, 50vw"
                  alt={`${p.nama[lang]} — ${p.tema[lang]}`}
                  loading="lazy"
                  className="aspect-[16/10] w-full scale-[1.04] object-cover object-top"
                />
              </Parallax>
              <span className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#1B070D]/85 to-transparent" />
              <span
                className="absolute left-3 top-3 rounded-[6px] border px-2 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] backdrop-blur-sm"
                style={{ color: p.sinyal, borderColor: `${p.sinyal}66`, background: "rgba(20,6,11,.78)" }}
              >
                {p.no} · {p.tema[lang]}
              </span>
              <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-[6px] bg-[#1B070D]/80 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#F6ECEE] opacity-0 backdrop-blur-sm transition duration-300 group-hover:opacity-100">
                <Expand className="h-3 w-3" aria-hidden />
                {lang === "id" ? "Perbesar" : "Enlarge"}
              </span>
            </button>

            <div className="p-5 sm:p-6">
              <h3 className="text-xl font-semibold leading-snug tracking-[-0.01em] text-[#FFF9FA] [font-family:Fraunces,Georgia,serif] sm:text-2xl">
                {p.nama[lang]}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#DEBAC2]">{p.deskripsi[lang]}</p>
              <ul className="mt-4 flex flex-wrap gap-1.5" aria-label={lang === "id" ? "Fitur utama" : "Key features"}>
                {p.fitur[lang].map((f) => (
                  <li
                    key={f}
                    className="rounded-[6px] border border-[#D5A7B1]/18 bg-[#59202F]/35 px-2 py-1 text-[11px] font-medium text-[#EAD7DC]"
                  >
                    {f}
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#D5A7B1]/12 pt-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#D5A7B1]/75">
                  {lang === "id" ? "Dasar" : "Basis"} · {p.dasar}
                </p>
                <a
                  href={`https://prototipe-hse-rizki.vercel.app/${p.slug}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-[8px] px-3.5 py-2 text-xs font-semibold text-[#1B070D] shadow-[0_10px_24px_-10px_rgba(213,167,177,.55)] transition duration-300 hover:-translate-y-0.5"
                  style={{ background: `linear-gradient(135deg, #F6ECEE, ${p.sinyal})` }}
                >
                  <Play className="h-3.5 w-3.5" strokeWidth={2.4} aria-hidden />
                  {lang === "id" ? "Coba Demo Live" : "Try Live Demo"}
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>

      <p className="mt-8 text-center font-mono text-[11px] uppercase tracking-[0.18em] text-[#D5A7B1]/65">
        {lang === "id"
          ? "Prototipe portofolio — demo interaktif, bukan pengganti penilaian Ahli K3"
          : "Portfolio prototypes — interactive demos, not a substitute for HSE professional judgement"}
      </p>

      {aktif && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={aktif.nama[lang]}
          className="fixed inset-0 z-[90] flex flex-col bg-[#120408]/96 p-3 backdrop-blur-md sm:p-6"
          onClick={() => setAktif(null)}
        >
          <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 pb-3">
            <p className="min-w-0 truncate text-sm font-semibold text-[#FFF9FA] sm:text-base">
              {aktif.no} · {aktif.nama[lang]}
              <span className="ml-2 font-mono text-[10px] font-normal uppercase tracking-[0.16em]" style={{ color: aktif.sinyal }}>
                {aktif.tema[lang]}
              </span>
            </p>
            <button
              type="button"
              onClick={() => setAktif(null)}
              className="shrink-0 rounded-[8px] border border-[#D5A7B1]/25 bg-[#2A0E16] p-2 text-[#F6ECEE] transition hover:bg-[#59202F]"
              aria-label={lang === "id" ? "Tutup" : "Close"}
            >
              <X className="h-5 w-5" aria-hidden />
            </button>
          </div>
          <div className="mx-auto flex w-full max-w-6xl flex-1 items-start justify-center overflow-auto" onClick={(e) => e.stopPropagation()}>
            <img
              src={`/images/prototipe/${aktif.slug}-4k.webp?v=px1`}
              alt={`${aktif.nama[lang]} — ${aktif.tema[lang]} (3840×2400)`}
              className="w-full rounded-[8px] border border-[#D5A7B1]/20 shadow-[0_32px_80px_-24px_rgba(0,0,0,.9)]"
            />
          </div>
        </div>
      )}
    </section>
  );
}
