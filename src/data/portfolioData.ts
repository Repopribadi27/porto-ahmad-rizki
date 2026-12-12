export type Lang = "id" | "en";

export interface CaseStudy {
  id: string;
  category: "field" | "tech";
  year: string;
  tag: Record<Lang, string>;
  title: Record<Lang, string>;
  subtitle: Record<Lang, string>;
  location: string;
  image: string;
  imagePosition?: string;
  overview: Record<Lang, string>;
  hazards: Record<Lang, string[]>;
  controls: Record<Lang, string[]>;
  outcome: Record<Lang, string>;
  metrics: { label: Record<Lang, string>; value: string }[];
}

export interface HeroQueryAnswer {
  id: string;
  pill: Record<Lang, string>;
  prompt: Record<Lang, string>;
  answer: Record<Lang, string>;
}

export interface ShowcaseScenario {
  id: string;
  chip: Record<Lang, string>;
  hierarchyLabel: Record<Lang, string>;
  riskBefore: number;
  riskAfter: number;
  inputPreview: Record<Lang, string>;
  checks: Record<Lang, string[]>;
  calloutTop: Record<Lang, string>;
  calloutMidA: Record<Lang, string>;
  calloutMidB: Record<Lang, string>;
  statusLabel: Record<Lang, string>;
  exportFile: string;
  image: string;
  imagePosition?: string;
}

export interface FaqItem {
  q: Record<Lang, string>;
  a: Record<Lang, string>;
}

export const HERO_QUERIES: HeroQueryAnswer[] = [
  {
    id: "ak3u-smk3",
    pill: { id: "Kepatuhan SMK3 & AK3U", en: "SMK3 & AK3U Governance" },
    prompt: {
      id: "Bagaimana penerapan standar AK3U Kemenaker RI di operasional harian?",
      en: "How are AK3U Kemenaker RI standards applied in daily site operations?",
    },
    answer: {
      id: "Mengintegrasikan ketentuan UU No. 1/1970 dan PP No. 50/2012 langsung ke inspeksi harian, penyusunan IBPR/HIRADC, kontrol Izin Kerja (PTW), dan pelaporan P2K3 lintas sektor industri.",
      en: "Embedding Law No. 1/1970 and SMK3 PP 50/2012 directly into daily shift inspections, IBPR/HIRADC risk controls, Work Permits (PTW), and P2K3 management reporting.",
    },
  },
  {
    id: "permit-highrisk",
    pill: { id: "Izin Kerja (PTW) & Lifting", en: "High-Risk PTW & Lifting" },
    prompt: {
      id: "Bagaimana pengendalian pekerjaan berisiko tinggi agar bebas insiden?",
      en: "How are high-risk operations controlled for zero-incident execution?",
    },
    answer: {
      id: "Menerapkan verifikasi pra-kerja antara metode pelaksanaan dan kondisi aktual, mengunci syarat wajib PTW (bekerja di ketinggian, ruang terbatas, penggalian, pekerjaan panas, pengangkatan), serta menetapkan zona eksklusi kru.",
      en: "Conducting pre-task verification against live site conditions, enforcing strict Work Permits (hot work, confined space, height, excavation, lifting), and maintaining clear crew exclusion zones.",
    },
  },
  {
    id: "tools-k3-suite",
    pill: { id: "Platform Tools K3 (18 Modul)", en: "Tools K3 Suite (18 Modules)" },
    prompt: {
      id: "Apa dampak platform Tools K3 bagi efisiensi tim HSE / Safety Man?",
      en: "How does the 18-module Tools K3 web platform empower HSE officers?",
    },
    answer: {
      id: "Menghilangkan pencatatan tercecer lewat satu workspace digital: Skor Kesiapan K3 real-time, Checklist Shift 17 Titik, Kanban CAPA, Matriks IBPR 5×5, Kalkulator FR/SR PER.03/MEN/1998, hingga ekspor laporan P2K3.",
      en: "Eliminates scattered paperwork via one integrated hub: live Safety Readiness gauges, 17-point shift patrols, Kanban CAPA tracking, 5×5 IBPR matrices, PER.03/MEN/1998 stats, and P2K3 reporting.",
    },
  },
  {
    id: "ai-safety-ops",
    pill: { id: "AI Audit RKS & P2H", en: "AI RKS Audit & P2H" },
    prompt: {
      id: "Bagaimana Python & AI mempercepat identifikasi bahaya serta inspeksi alat?",
      en: "How do Python and AI accelerate hazard extraction and fleet readiness?",
    },
    answer: {
      id: "Alur kerja LLM Agent dan skrip Python mengekstrak klausul keselamatan K3 dari dokumen kontrak tebal menjadi ceklis JSA/Toolbox Meeting siap pakai, berdampingan dengan log kelayakan alat (P2H) dan kontrol APD.",
      en: "LLM Agent pipelines and Python scripts extract mandatory K3 requirements from dense specifications into structured JSA briefing checklists alongside pre-use equipment readiness (P2H) logs.",
    },
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "hazard-perimeter-k3",
    category: "field",
    year: "2025",
    tag: { id: "Operasional · Pengendalian Area Kritis", en: "Field Ops · Critical Zone Control" },
    title: {
      id: "Inspeksi Pengendalian Pekerjaan Berisiko & Proteksi Perimeter",
      en: "High-Risk Work Supervision & Perimeter Hazard Control",
    },
    subtitle: {
      id: "Penegakan Izin Kerja (PTW), Barikade Aman & Kepatuhan APD Penuh",
      en: "Work Permit Enforcement, Physical Barricading & Full PPE Compliance",
    },
    location: "Operasional Proyek Infrastruktur · 2025",
    image: "/images/hse-excavation.webp",
    imagePosition: "50% 38%",
    overview: {
      id: "Mengawal keselamatan operasional harian pada area kerja galian terbuka dan struktur berisiko tinggi serta menyusun laporan kesiapan keselamatan harian–mingguan. Memastikan stabilitas zona kerja, area bebas penumpukan berbahaya, serta kelayakan akses keluar-masuk pekerja.",
      en: "Supervised daily occupational safety across open-pit and high-risk work zones while delivering structured daily and weekly readiness reports—enforcing stable ground perimeters, surcharge-free edges, and verified access control.",
    },
    hazards: {
      id: [
        "Potensi ketidakstabilan area kerja terbuka dan risiko jatuh di tepi perimeter",
        "Penumpukan material yang memicu beban tepi berlebih dan hambatan jalur evakuasi",
        "Pekerja memasuki area berisiko tanpa otorisasi Izin Kerja & APD spesifik",
      ],
      en: [
        "Open-zone ground instability and unprotected perimeter fall exposure",
        "Improper spoil/material placement creating surcharge load and egress blockages",
        "Crew entry into restricted zones without valid Work Permits or required PPE",
      ],
    },
    controls: {
      id: [
        "Inspeksi visual menyeluruh kondisi zona kerja dan jalur aman sebelum shift dimulai",
        "Pemasangan barikade peringatan, zona steril perimeter, dan pemeriksaan APD wajib",
        "Verifikasi Izin Kerja Harian serta konsolidasi laporan K3 rutin bagi manajemen",
      ],
      en: [
        "Comprehensive pre-shift visual inspection of perimeter stability and safe access",
        "Warning barricading, exclusion demarcation, and mandatory pre-entry PPE audit",
        "Daily Permit-to-Work sign-off and consolidated readiness logs for management",
      ],
    },
    outcome: {
      id: "Seluruh tahapan pekerjaan berisiko terselesaikan tertib dengan rekor nol insiden dan kepatuhan Izin Kerja penuh.",
      en: "All critical phases completed with zero workplace incidents and full safety permit compliance.",
    },
    metrics: [
      { label: { id: "Pendekatan", en: "Framework" }, value: "PTW & HIRADC" },
      { label: { id: "Standar Kerja", en: "Compliance" }, value: "UU 1/1970 & SMKK" },
      { label: { id: "Capaian", en: "Record" }, value: "0 Insiden" },
    ],
  },
  {
    id: "rigging-exclusion",
    category: "field",
    year: "2025",
    tag: { id: "Keselamatan Operasi · Alat Berat & Angkat", en: "Heavy Ops · Lifting & Rigging" },
    title: {
      id: "Protokol Keselamatan Angkat Beban Berat & Zona Eksklusi Kru",
      en: "Heavy Lifting Protocol & Suspended-Load Crew Exclusion",
    },
    subtitle: {
      id: "Audit Metode Pra-Angkat, Pencegahan Pinch-Point & Pengaturan Zona Steril",
      en: "Pre-Lift Method Verification, Pinch-Point Mitigation & No-Go Zones",
    },
    location: "Operasi Lifting & Material Berat · 2025",
    image: "/images/hse-rigging.webp",
    imagePosition: "50% 25%",
    overview: {
      id: "Melakukan pencocokan silang antara dokumen metode kerja dan kondisi aktual lapangan sebelum operasi pengangkatan material struktur berat. Tujuannya mencegah manuver ulang beban menggantung yang membahayakan kru serta memastikan jalur angkat steril sepenuhnya.",
      en: "Cross-verified engineering lifting plans directly against live site conditions before crane and rigging mobilization—eliminating mid-air load adjustments above workers and locking down crew exclusion zones.",
    },
    hazards: {
      id: [
        "Paparan ayunan beban menggantung (suspended load) di sekitar lintasan pekerja",
        "Risiko titik jepit (pinch-point) tangan & tubuh saat penyetelan beban berat",
        "Hambatan penumpuan akibat ketidaksiapan landasan operasi alat angkat",
      ],
      en: [
        "Suspended load swing hazards intersecting active worker walkways",
        "Hand and body pinch-point injuries during heavy element alignment",
        "Unverified landing bearings forcing risky mid-lift rigging corrections",
      ],
    },
    controls: {
      id: [
        "Verifikasi kesiapan landasan tumpu & kesesuaian metode aman sebelum mobilisasi",
        "Penetapan zona eksklusi bebas personel di sepanjang radius ayunan boom & sling",
        "Komunikasi terkoordinasi signalman–operator hingga material terkunci aman",
      ],
      en: [
        "Pre-lift ground bearing inspection and lifting sequence sign-off",
        "Strict personnel exclusion radius enforced throughout crane swing arc",
        "Coordinated signalman-to-operator control until final safe load landing",
      ],
    },
    outcome: {
      id: "Operasi pengangkatan berat berjalan aman, terkoordinasi, serta bebas dari kejadian hampir celaka (0 near-miss).",
      en: "Heavy lifting sequence completed smoothly with zero near-misses or rigging incidents.",
    },
    metrics: [
      { label: { id: "Kontrol Utama", en: "Core Gate" }, value: "Zona Eksklusi" },
      { label: { id: "Verifikasi", en: "Check" }, value: "Pre-Lift Audit" },
      { label: { id: "Rekor K3", en: "Safety" }, value: "0 Near-Miss" },
    ],
  },
  {
    id: "ai-rks-hiradc",
    category: "tech",
    year: "2023–2026",
    tag: { id: "Safety Tech · AI & Python Automation", en: "Safety Tech · AI & Python" },
    title: {
      id: "AI Auditor Klausul Keselamatan RKS & Generator HIRADC Otomatis",
      en: "AI Safety Specification Auditor & Automated HIRADC Extractor",
    },
    subtitle: {
      id: "Otomasi Ekstraksi Syarat K3 Kontrak Menjadi Ceklis JSA & Toolbox Meeting",
      en: "Distilling Dense Spec Clauses Into Field-Ready JSA & Briefings",
    },
    location: "Inisiatif Digital HSE · Lintas Sektor",
    image: "/images/hse-audit.webp",
    imagePosition: "50% 42%",
    overview: {
      id: "Membangun alur kerja AI Agent (LLM) dan skrip Python untuk memindai dokumen RKS, SOP perusahaan, dan syarat kontrak tebal secara cepat—menghasilkan peta potensi bahaya HIRADC serta daftar periksa harian yang ringkas dan siap dibagikan saat Toolbox Meeting.",
      en: "Engineered LLM & Python pipelines to parse dense project specifications, SOPs, and regulatory books—automatically extracting mandatory K3 clauses into actionable HIRADC matrices and morning briefing sheets.",
    },
    hazards: {
      id: [
        "Persyaratan K3 spesifik & prosedur tanggap darurat terlewat di balik ratusan halaman",
        "Waktu patroli lapangan terkuras oleh penyusunan administrasi JSA secara manual",
        "Perbedaan pemahaman standar pengawasan antar tim lintas shift & subkontraktor",
      ],
      en: [
        "Critical safety clauses and emergency gates buried in lengthy documentation",
        "Field supervision hours drained by repetitive manual JSA drafting",
        "Inconsistent hazard communication across rotating shifts and contractors",
      ],
    },
    controls: {
      id: [
        "Pipeline LLM terstruktur yang mengekstrak klausul APD, PTW & aturan kritis otomatis",
        "Pemetaan bahaya berbasis Hierarki Pengendalian (PP 50/2012) ke format siap cetak",
        "Validasi Python guna mendeteksi item pencegahan yang belum terpenuhi pra-shift",
      ],
      en: [
        "Structured LLM parsing isolating mandatory PPE, PTW, and emergency standards",
        "Automated mapping onto Hierarchy of Controls ready for morning briefings",
        "Python validation flagging incomplete safety prerequisites before mobilization",
      ],
    },
    outcome: {
      id: "Persiapan materi Toolbox Meeting dan kepatuhan regulasi K3 di berbagai sektor menjadi jauh lebih cepat dan konsisten.",
      en: "Accelerated safety audit readiness and standardized cross-shift hazard briefings.",
    },
    metrics: [
      { label: { id: "Teknologi", en: "Stack" }, value: "LLM & Python" },
      { label: { id: "Keluaran", en: "Output" }, value: "HIRADC & JSA" },
      { label: { id: "Cakupan", en: "Scope" }, value: "Multi-Sektor" },
    ],
  },
  {
    id: "tools-k3-platform",
    category: "tech",
    year: "2024–2026",
    tag: { id: "Platform Web · Tools K3 (18 Modul)", en: "Web Platform · Tools K3 (18 Modules)" },
    title: {
      id: "Arsitektur Platform Web Tools K3 Terintegrasi untuk Tim HSE",
      en: "Tools K3 — Integrated 18-Module Web Workspace for HSE Teams",
    },
    subtitle: {
      id: "Digitalisasi Skor Kesiapan, Shift 17 Titik, IBPR 5×5 & Statistik PER.03/MEN/1998",
      en: "Digital Readiness Gauge, 17-Pt Patrols, 5×5 IBPR & Statutory Analytics",
    },
    location: "Aplikasi Web Lintas Industri (Offline & Cloud)",
    image: "/images/tools-k3/01-dashboard-dark-4k.webp?v=carbon1",
    imagePosition: "50% 0%",
    overview: {
      id: "Merancang dan mengembangkan sistem web terpadu bertajuk Tools K3 (18 modul aktif) bagi HSE Officer dan Safety Man di sektor konstruksi, manufaktur, energi, maupun pergudangan—memadukan telemetry real-time, inspeksi shift, PTW, APAR, hingga kalkulasi statistik kecelakaan Kemenaker.",
      en: "Designed and engineered the 18-module Tools K3 web platform empowering Safety Officers across construction, manufacturing, energy, and warehousing with live readiness scoring, daily shift checks, PTW tracking, and regulatory statistics.",
    },
    hazards: {
      id: [
        "Data temuan inspeksi, APAR kedaluwarsa, dan APD tercecer di berbagai spreadsheet terpisah",
        "Kesalahan hitung manual rumus Frequency Rate (FR) dan Severity Rate (SR) tahunan",
        "Keterlambatan deteksi temuan overdue dan masa berlaku Izin Kerja Berisiko Tinggi",
      ],
      en: [
        "Safety findings, APAR expiry dates, and PPE logs fragmented across isolated spreadsheets",
        "Manual calculation errors in annual Frequency Rate (FR) and Severity Rate (SR) compliance",
        "Delayed visibility on overdue CAPAs and active high-risk Work Permit expirations",
      ],
    },
    controls: {
      id: [
        "Pusat komando Skor Kesiapan K3 (0–100 PTS) lengkap dengan simulasi pemulihan poin",
        "18 modul terhubung dari Checklist Shift 17 Titik, Matriks IBPR 5×5 hingga Laporan P2K3",
        "Arsitektur Offline-First + Cloud Sync serta ekspor satu klik ke Excel & PDF siap cetak",
      ],
      en: [
        "Real-time 0–100 PTS Safety Readiness gauge with point-recovery simulator",
        "18 linked modules spanning 17-pt patrols, 5×5 IBPR matrices, and P2K3 reports",
        "Offline-First architecture paired with Cloud sync and one-click Excel/PDF exports",
      ],
    },
    outcome: {
      id: "Mendigitalkan seluruh siklus kepatuhan HSE harian hingga pelaporan manajemen tahunan sesuai 27 dasar hukum Kemenaker RI.",
      en: "Digitized end-to-end daily safety operations and management reporting aligned with 27 Indonesian K3 laws.",
    },
    metrics: [
      { label: { id: "Kapasitas", en: "Scale" }, value: "18 Modul K3" },
      { label: { id: "Kalkulasi", en: "Engine" }, value: "PER.03/MEN/1998" },
      { label: { id: "Mode Kerja", en: "Resilience" }, value: "Offline & Cloud" },
    ],
  },
];

export const SHOWCASE_SCENARIOS: ShowcaseScenario[] = [
  {
    id: "ibpr-field",
    chip: { id: "Patroli Shift & IBPR", en: "Shift Patrol & IBPR" },
    hierarchyLabel: { id: "5 Hierarki K3: Eliminasi s.d. APD", en: "5-Tier Controls: Elimination to PPE" },
    riskBefore: 16,
    riskAfter: 3,
    inputPreview: {
      id: "checklist awal shift 17 titik: kondisi area kerja, isolasi energi/LOTO, barikade tepi & kepatuhan APD...",
      en: "17-point shift check: housekeeping, energy isolation/LOTO, perimeter barricades & full PPE gate...",
    },
    checks: {
      id: [
        "Verifikasi kondisi fisik area kerja, housekeeping & bebas potensi jatuh/runtuh",
        "Barikade perimeter, rambu peringatan K3, dan kelengkapan APD spesifik area aktif",
        "Pengesahan Izin Kerja (PTW) ditandatangani sebelum personel memasuki zona kerja",
      ],
      en: [
        "Physical work-zone stability, housekeeping & fall/collapse hazard screening passed",
        "Perimeter demarcation, warning signage & task-specific PPE compliance verified",
        "Active Permit-to-Work (PTW) authorized prior to crew deployment",
      ],
    },
    calloutTop: { id: "KENDALI AREA BERISIKO TINGGI", en: "HIGH-RISK ZONE SAFETY CONTROL" },
    calloutMidA: { id: "INSPEKSI FISIK 17 TITIK", en: "17-PT ZONE INSPECTION" },
    calloutMidB: { id: "IZIN KERJA AMAN AKTIF", en: "WORK PERMIT CLEARED" },
    statusLabel: { id: "Skor risiko turun 81% · Zona kerja aman beroperasi", en: "Risk score down 81% · Safe for operations" },
    exportFile: "HIRADC_Patroli_Shift_K3.pdf",
    image: "/images/hse-excavation.webp",
    imagePosition: "50% 38%",
  },
  {
    id: "lifting-ptw",
    chip: { id: "Operasi Angkat & Alat", en: "Lifting & Equipment K3" },
    hierarchyLabel: { id: "Zona Eksklusi & P2H Alat", en: "Exclusion & Pre-Use P2H" },
    riskBefore: 20,
    riskAfter: 4,
    inputPreview: {
      id: "audit pra-operasi alat angkat & P2H harian: sling/shackle layak, radius ayunan steril, rem & alarm aktif...",
      en: "pre-lift equipment P2H audit: rigging shackles certified, boom swing excluded, brakes & alarms pass...",
    },
    checks: {
      id: [
        "Log P2H harian peralatan angkat, hidrolik & aksesoris rigging dinyatakan laik fungsi",
        "Zona eksklusi bebas pekerja di bawah beban menggantung ditetapkan di lapangan",
        "Briefing koordinasi signalman–operator serta jalur bebas titik jepit terkunci",
      ],
      en: [
        "Daily heavy equipment P2H & certified rigging hardware verified operational",
        "Strict no-go crew exclusion zone enforced around suspended load swing arc",
        "Coordinated signalman-operator clearance minimizing pinch-point hazards",
      ],
    },
    calloutTop: { id: "KESELAMATAN RIGGING & ALAT BERAT", en: "CRANE, RIGGING & P2H GATE" },
    calloutMidA: { id: "LOG P2H & CEK RIGGING", en: "P2H & RIGGING CHECK" },
    calloutMidB: { id: "ZONA EKSKLUSI 100% STERIL", en: "EXCLUSION ZONE LOCKED" },
    statusLabel: { id: "Protokol JSA & P2H aktif · 0 near-miss", en: "JSA & P2H active · 0 near-misses" },
    exportFile: "JSA_Lifting_P2H_Checklist.pdf",
    image: "/images/hse-rigging.webp",
    imagePosition: "50% 25%",
  },
  {
    id: "ai-tools-k3",
    chip: { id: "AI Audit & Tools K3", en: "AI Audit & Tools K3" },
    hierarchyLabel: { id: "SMK3 & Otomasi Administrasi", en: "SMK3 & AI Automation" },
    riskBefore: 15,
    riskAfter: 2,
    inputPreview: {
      id: "ekstrak klausul wajib PP 50/2012 & RKS tebal via LLM/Python -> sinkronisasi otomatis ke modul Tools K3...",
      en: "extract mandatory PP 50/2012 clauses via LLM/Python -> sync directly into Tools K3 modules...",
    },
    checks: {
      id: [
        "Agen AI menyaring pasal keselamatan kritis, APD & aturan darurat dokumen RKS/SOP",
        "Integrasi jadwal P2H, masa berlaku APAR PER.04/1980 & stok APD dalam Tools K3",
        "Materi Toolbox Meeting pagi serta rekap statistik PER.03/MEN/1998 siap ekspor",
      ],
      en: [
        "AI agent extracts mandatory K3 clauses, PPE & emergency gates from spec PDFs",
        "Synced P2H schedules, APAR PER.04/1980 expiry & PPE stock in Tools K3",
        "Concise morning Toolbox packs and PER.03/MEN/1998 stats ready to export",
      ],
    },
    calloutTop: { id: "OTOMASI AUDIT SMK3 & TOOLS K3", en: "SMK3 AI AUDIT & TOOLS K3 SUITE" },
    calloutMidA: { id: "SPESIFIKASI RKS & SOP", en: "RAW SAFETY SPECS" },
    calloutMidB: { id: "MATRIKS HIRADC & TBM SIAP", en: "HIRADC & TBM READY" },
    statusLabel: { id: "Audit klausul SMK3 & sinkron Tools K3 selesai", en: "SMK3 clause audit & sync complete" },
    exportFile: "Laporan_SMK3_ToolsK3.json",
    image: "/images/hse-audit.webp",
    imagePosition: "50% 42%",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    q: {
      id: "Apakah Anda memiliki sertifikasi Ahli K3 Umum (AK3U) Kemenaker RI?",
      en: "Do you hold an official General OHS Expert (AK3U) Kemenaker RI certification?",
    },
    a: {
      id: "Ya. Saya merupakan lulusan sertifikasi Ahli K3 Umum (AK3U) Kementerian Ketenagakerjaan RI yang diselenggarakan oleh PJK3 resmi Mutiara Mutu Sertifikasi (mutiaramutusertifikasi.com), membekali saya landasan hukum UU No. 1/1970, SMK3 PP No. 50/2012, pengawasan K3 konstruksi, mekanik, lingkungan kerja, listrik, dan penanggulangan kebakaran.",
      en: "Yes. I completed the General OHS Expert (AK3U) Kemenaker RI certification program at accredited PJK3 Mutiara Mutu Sertifikasi (mutiaramutusertifikasi.com), grounding my supervision in Law No. 1/1970, SMK3 PP 50/2012, P2K3 governance, fire/electrical safety, and industrial hygiene.",
    },
  },
  {
    q: {
      id: "Apa saja kemampuan utama platform web Tools K3 yang Anda bangun?",
      en: "What does your self-built Tools K3 web platform solve for HSE teams?",
    },
    a: {
      id: "Tools K3 adalah sistem web terpadu berisi 18 modul yang saya rancang untuk mendukung pekerjaan HSE Officer & Safety Man lintas sektor: Skor Kesiapan K3 & Simulasi Pemulihan poin, Checklist Shift 17 Titik, Kanban Temuan CAPA, Matriks IBPR 5×5 interaktif, Kalkulator Statistik Kecelakaan (PER.03/MEN/1998), Izin Kerja (PTW), Register APAR (PER.04/MEN/1980), hingga 27 regulasi Kemnaker dalam mode terang maupun offline-first.",
      en: "Tools K3 is a 18-module Light/Dark web suite built to support HSE officers across industries: Readiness Score simulator, 17-pt Shift Checklist, Kanban CAPA tracker, interactive 5×5 IBPR matrices, PER.03/MEN/1998 FR/SR/ALTR calculators, High-Risk PTW slips, APAR expiry tracking, and 27 Indonesian K3 laws.",
    },
  },
  {
    q: {
      id: "Apakah pengalaman Anda cocok untuk sektor manufaktur, energi, maupun proyek konstruksi?",
      en: "Is your HSE background adaptable across construction, manufacturing, and energy sectors?",
    },
    a: {
      id: "Sangat cocok. Fondasi regulasi universal dari AK3U Kemenaker RI, ketajaman analisis fisik dari gelar S1 Teknik Sipil, pengalaman pengawasan K3 berisiko tinggi (PTW, alat berat, pekerjaan berisiko), serta sistem Tools K3 multi-sektor memudahkan saya beradaptasi cepat di pabrik manufaktur, konstruksi, pertambangan/energi, maupun pergudangan & logistik.",
      en: "Yes. With universal regulatory mastery from AK3U Kemenaker RI, analytical engineering training from Civil Engineering, hands-on high-risk supervision experience, and multi-sector Tools K3 architecture, I onboard quickly into construction, manufacturing, energy, and logistics environments.",
    },
  },
  {
    q: {
      id: "Mengapa kemampuan AI & Python menjadi keunggulan tambahan bagi perusahaan yang merekrut HSE Officer?",
      en: "How do Python and AI skills add value when hiring an HSE Officer?",
    },
    a: {
      id: "Banyak tim K3 tenggelam oleh pekerjaan administrasi manual dan spreadsheet terpisah. Dengan kemampuan membangun sistem digital seperti Tools K3 serta otomasi LLM + Python untuk menyaring klausul RKS/SOP menjadi JSA praktis, waktu tim keselamatan dapat diarahkan kembali ke patroli pencegahan aktif dan pembinaan pekerja di lapangan.",
      en: "Safety teams often lose valuable patrol hours to fragmented spreadsheets and manual document drafting. Combining hands-on inspection discipline with custom tooling like Tools K3 and Python/LLM clause extraction automates compliance prep and keeps safety presence high on the shop floor or site.",
    },
  },
  {
    q: {
      id: "Bagaimana kesiapan lokasi penempatan kerja dan wawancara saat ini?",
      en: "What is your current availability for placement and mobilization?",
    },
    a: {
      id: "Berdomisili di Tuban & Surabaya (Jawa Timur) dan sepenuhnya siap ditempatkan di berbagai wilayah operasional Indonesia (Jawa, Kalimantan, Sulawesi, Sumatra, dan sekitarnya) sesuai jadwal mobilisasi perusahaan, baik untuk peran Full-Time HSE / K3 Officer, Safety Supervisor, maupun Digital HSE Systems.",
      en: "Based in Tuban & Surabaya, East Java, and fully available for site or plant mobilization anywhere across Indonesia for HSE Officer, Safety Supervisor, or HSE Systems roles.",
    },
  },
];

export const MARQUEE_SAFETY_STANDARDS = [
  "AK3U Kemenaker RI",
  "UU No. 1 Tahun 1970",
  "SMK3 PP No. 50/2012",
  "PER.03/MEN/1998 (FR/SR)",
  "PER.04/MEN/1980 (APAR)",
  "Permenaker 5/2018 (NAB)",
  "IBPR / HIRADC 5×5",
  "Permit to Work (PTW)",
  "Job Safety Analysis (JSA)",
  "P2H & Alat Berat",
  "LOTO & Ruang Terbatas",
  "Tools K3 (18 Modul)",
];

export interface FieldPhoto {
  id: string;
  /** Varian utama (1080 px) untuk desktop / retina. */
  image: string;
  /** Varian ringan (540 px) untuk layar kecil. */
  imageSmall: string;
  width: number;
  height: number;
  chip: Record<Lang, string>;
  title: Record<Lang, string>;
  caption: Record<Lang, string>;
  alt: Record<Lang, string>;
}

export const FIELD_GALLERY: FieldPhoto[] = [
  {
    id: "inspection-checklist",
    image: "/images/field/01-inspection-checklist.webp",
    imageSmall: "/images/field/01-inspection-checklist-sm.webp",
    width: 1080,
    height: 1440,
    chip: { id: "Inspeksi K3", en: "HSE Inspection" },
    title: {
      id: "Verifikasi Checklist & Dokumen Izin Kerja",
      en: "Checklist & Permit Document Verification",
    },
    caption: {
      id: "Pemeriksaan langsung dokumen izin kerja dan checklist inspeksi sebelum pekerjaan berisiko tinggi dimulai.",
      en: "Hands-on review of permit documents and inspection checklists before high-risk work begins.",
    },
    alt: {
      id: "Petugas K3 berhelm putih memeriksa checklist izin kerja di area plant",
      en: "OSH officer in a white helmet reviewing a work permit checklist on site",
    },
  },
  {
    id: "site-patrol",
    image: "/images/field/02-site-patrol.webp",
    imageSmall: "/images/field/02-site-patrol-sm.webp",
    width: 1080,
    height: 1440,
    chip: { id: "Patroli Area", en: "Area Patrol" },
    title: {
      id: "Patroli Plant & Observasi Bahaya",
      en: "Plant Patrol & Hazard Observation",
    },
    caption: {
      id: "Penelusuran area kerja untuk mencatat kondisi tidak aman, akses terbatas, dan kesiapan jalur evakuasi.",
      en: "Walking the work area to log unsafe conditions, restricted access, and evacuation route readiness.",
    },
    alt: {
      id: "Petugas HSE berjaket merah berpatroli di area plant industri dengan dokumen di tangan",
      en: "HSE officer in a red jacket patrolling an industrial plant area holding documents",
    },
  },
  {
    id: "hse-officer",
    image: "/images/field/03-hse-officer.webp",
    imageSmall: "/images/field/03-hse-officer-sm.webp",
    width: 1080,
    height: 1440,
    chip: { id: "Identitas HSE", en: "HSE Identity" },
    title: {
      id: "Identifikasi Personel K3 di Area Kerja",
      en: "On-Site HSE Personnel Identification",
    },
    caption: {
      id: "Atribut HSE, helm bersertifikat, dan jalur komunikasi radio aktif sebagai penanda personel K3 yang mudah dikenali.",
      en: "HSE insignia, certified helmet, and a live radio channel keep safety personnel identifiable on the work front.",
    },
    alt: {
      id: "Tampak belakang petugas HSE berjaket merah dengan tulisan HSE dan helm proyek putih",
      en: "Rear view of an HSE officer in a red jacket with HSE lettering and a white hard hat",
    },
  },
];

export interface SiteMetric {
  id: string;
  value: number;
  /** Satuan yang mengikuti angka, mis. "%". */
  suffix?: string;
  label: Record<Lang, string>;
  detail: Record<Lang, string>;
}

/**
 * Angka ringkas yang seluruhnya berasal dari isi portofolio ini
 * (Tools K3 18 modul, 27 regulasi, patroli 17 titik, streak 14 hari,
 * kepatuhan APD, dan rekor near-miss), bukan klaim baru.
 */
export const SITE_METRICS: SiteMetric[] = [
  {
    id: "tools-modules",
    value: 18,
    label: { id: "Modul Tools K3", en: "Tools K3 Modules" },
    detail: { id: "Platform HSE operasional", en: "Operational HSE platform" },
  },
  {
    id: "regulations",
    value: 27,
    label: { id: "Regulasi RI Terindeks", en: "Indonesian Laws Indexed" },
    detail: { id: "Perpustakaan JDIH K3", en: "K3 legal reference library" },
  },
  {
    id: "shift-points",
    value: 17,
    label: { id: "Titik Inspeksi Harian", en: "Daily Inspection Points" },
    detail: { id: "Patroli 1-tangan + QR", en: "One-hand patrol + QR" },
  },
  {
    id: "patrol-streak",
    value: 14,
    label: { id: "Hari Streak Patroli", en: "Day Patrol Streak" },
    detail: { id: "Hold-to-verify harian", en: "Daily hold-to-verify" },
  },
  {
    id: "ppe-compliance",
    value: 100,
    suffix: "%",
    label: { id: "Kepatuhan APD", en: "PPE Compliance" },
    detail: { id: "Verifikasi pra-masuk area", en: "Verified before entry" },
  },
  {
    id: "near-miss",
    value: 0,
    label: { id: "Near-Miss Tercatat", en: "Logged Near-Miss" },
    detail: { id: "Zona eksklusi kru steril", en: "Sterile crew exclusion zone" },
  },
];

export interface MatrixCapability {
  id: string;
  label: string;
  sub: Record<Lang, string>;
}

export const COMPLIANCE_MATRIX: MatrixCapability[] = [
  { id: "ak3u", label: "AK3U Kemenaker", sub: { id: "Mutiara Mutu Sertifikasi", en: "Certified OHSE Expert" } },
  { id: "tools-k3", label: "Tools K3 (18 Modul)", sub: { id: "Aplikasi HSE Mandiri", en: "18-Module HSE Suite" } },
  { id: "smk3", label: "SMK3 PP 50/2012", sub: { id: "Audit & Tata Kelola P2K3", en: "SMK3 & P2K3 Governance" } },
  { id: "ibpr", label: "IBPR / HIRADC 5×5", sub: { id: "Penilaian Risiko Aktif", en: "Interactive 5×5 Risk" } },
  { id: "ptw", label: "Izin Kerja (PTW)", sub: { id: "Panas, Tinggi & Terbatas", en: "High-Risk Work Permits" } },
  { id: "stats98", label: "PER.03/MEN/1998", sub: { id: "Kalkulator FR / SR / ALTR", en: "Accident Rate Engine" } },
  { id: "shift17", label: "Shift Check 17 Titik", sub: { id: "Patroli 14-Hari Streak", en: "Daily Shift Inspection" } },
  { id: "apar", label: "APAR & APD", sub: { id: "PER.04/1980 & UU 1/1970", en: "Fire & PPE Control" } },
  { id: "p2h-loto", label: "P2H & Rigging", sub: { id: "Laik Alat & Zona Steril", en: "Fleet & Lifting Safety" } },
  { id: "python-llm", label: "Python & AI Agent", sub: { id: "Audit RKS & Otomasi", en: "AI Spec & RKS Parser" } },
];

export interface SectorFitItem {
  id: string;
  title: Record<Lang, string>;
  focus: Record<Lang, string>;
  standards: string;
}

export const HRD_SECTOR_READINESS: SectorFitItem[] = [
  {
    id: "construction",
    title: { id: "Konstruksi & Infrastruktur", en: "Construction & Infrastructure" },
    focus: {
      id: "Pengawasan pekerjaan berisiko tinggi, PTW galian/ketinggian, operasi crane & alat berat, serta penerapan SMKK proyek.",
      en: "High-risk work supervision, height/confined PTW, crane lifting exclusion zones, and project SMKK compliance.",
    },
    standards: "Permen PUPR · SMKK · HIRADC",
  },
  {
    id: "manufacturing",
    title: { id: "Manufaktur & Pabrik", en: "Manufacturing & Plant" },
    focus: {
      id: "Inspeksi harian lantai produksi (17 titik), pengendalian LOTO mesin, kelayakan APAR, housekeeping 5R & manajemen APD.",
      en: "Daily 17-point shop-floor patrols, LOTO machine isolation, fire extinguisher audits, 5R housekeeping & PPE.",
    },
    standards: "PP 50/2012 · NAB 85 dBA · P2K3",
  },
  {
    id: "energy",
    title: { id: "Energi, Migas & Area B3", en: "Energy, Oil & Gas / Hazmat" },
    focus: {
      id: "Izin kerja panas & ruang terbatas, pengelolaan bahan B3 & SDS, inspeksi alat angkat serta tanggap darurat cepat.",
      en: "Hot work & confined-space permitting, hazardous material B3 & SDS tracking, lifting audits, and emergency prep.",
    },
    standards: "PTW Kritis · MSDS/B3 · FR/SR",
  },
  {
    id: "logistics",
    title: { id: "Pergudangan & Logistik", en: "Warehousing & Logistics" },
    focus: {
      id: "Pemeriksaan pra-pakai forklift/armada (P2H), jalur pejalan kaki terpisah, pemantauan kelelahan shift & kesiapan APAR.",
      en: "Forklift & fleet daily pre-use checks (P2H), pedestrian segregation, shift fatigue controls & fire readiness.",
    },
    standards: "P2H Armada · Traffic Safety · APAR",
  },
];

export interface VerificationHighlight {
  id: string;
  scope: Record<Lang, string>;
  statement: Record<Lang, string>;
  source: string;
  role: Record<Lang, string>;
}

export const VERIFICATION_HIGHLIGHTS: VerificationHighlight[] = [
  {
    id: "ver-ak3u",
    scope: { id: "Sertifikasi AK3U · Kemenaker RI", en: "AK3U Certification · Kemenaker RI" },
    statement: {
      id: "Lulusan pelatihan dan pembinaan resmi Ahli K3 Umum (AK3U) Kemenaker RI melalui PJK3 Mutiara Mutu Sertifikasi — menguasai audit SMK3 PP 50/2012, tata kelola P2K3, serta regulasi K3 ketenagakerjaan lintas sektor.",
      en: "Completed accredited General OHS Expert (AK3U) Kemenaker RI certification via PJK3 Mutiara Mutu Sertifikasi — mastering SMK3 PP 50/2012 audits, P2K3 compliance, and workplace safety legislation.",
    },
    source: "Mutiara Mutu Sertifikasi (PJK3)",
    role: { id: "Ahli K3 Umum (AK3U) Kemenaker RI", en: "Certified General OHS Expert (AK3U)" },
  },
  {
    id: "ver-toolsk3",
    scope: { id: "Inovasi Digital · Tools K3 (18 Modul)", en: "Digital Suite · Tools K3 (18 Modules)" },
    statement: {
      id: "Membangun aplikasi web operasional Tools K3 berisi 18 modul terintegrasi untuk membantu HSE Officer mengelola Skor Kesiapan K3, Patroli 17 Titik, Matriks IBPR 5×5, Kalkulator PER.03/MEN/1998, hingga Laporan P2K3.",
      en: "Engineered the 18-module Tools K3 web platform enabling HSE professionals to track real-time Safety Readiness scores, 17-pt shift checks, 5×5 IBPR risks, PER.03/MEN/1998 metrics, and P2K3 reports.",
    },
    source: "Platform Operasional Tools K3",
    role: { id: "Full-Stack HSE Tooling · Offline & Cloud", en: "HSE Systems Architect · Offline + Cloud" },
  },
  {
    id: "ver-field-ops",
    scope: { id: "Pengawasan K3 Lapangan", en: "Field HSE Supervision" },
    statement: {
      id: "Berpengalaman langsung mengawal keselamatan pekerjaan lapangan berisiko tinggi, memverifikasi stabilitas area kerja dan kesesuaian metode angkat alat berat, menegakkan Izin Kerja (PTW) & kepatuhan APD penuh tanpa insiden.",
      en: "Hands-on site safety oversight guarding high-risk zones, verifying lifting and work-method compliance, and enforcing Work Permits & PPE discipline with zero workplace incidents.",
    },
    source: "Rekam Pengawasan Lapangan (2025)",
    role: { id: "Site Safety & Permit Enforcement · 0 Insiden", en: "Site Safety & PTW Control · 0 Incidents" },
  },
  {
    id: "ver-ai-automation",
    scope: { id: "Safety Tech · AI & Python", en: "Safety Tech · AI & Python" },
    statement: {
      id: "Merancang alur kerja LLM Agent dan skrip Python untuk menyaring pasal keselamatan kritis dari dokumen RKS/SOP tebal menjadi matriks HIRADC dan materi Toolbox Meeting ringkas yang siap diterapkan sebelum bekerja.",
      en: "Built LLM Agent and Python pipelines parsing mandatory K3 precautions out of thick RKS/SOP books into concise HIRADC matrices and ready-to-brief morning Toolbox sheets.",
    },
    source: "Otomasi Audit & Kepatuhan K3 (2023–2026)",
    role: { id: "AI Spec Auditor & Toolbox Generator", en: "AI Spec Auditor & Toolbox Generator" },
  },
];

export const HIERARCHY_OF_CONTROLS_5 = [
  {
    tier: "01",
    name: { id: "Eliminasi", en: "Elimination" },
    desc: { id: "Menghilangkan sumber bahaya sepenuhnya", en: "Physically remove the hazard" },
  },
  {
    tier: "02",
    name: { id: "Substitusi", en: "Substitution" },
    desc: { id: "Mengganti bahan atau metode ke risiko rendah", en: "Replace hazard with safer option" },
  },
  {
    tier: "03",
    name: { id: "Rekayasa Teknik", en: "Engineering Controls" },
    desc: { id: "Isolasi energi, pelindung mesin & LOTO", en: "Isolate crews via guards & LOTO" },
  },
  {
    tier: "04",
    name: { id: "Administratif", en: "Administrative Controls" },
    desc: { id: "Izin Kerja (PTW), SOP, rotasi & JSA/TBM", en: "PTW permits, SOPs, rotasi & JSA" },
  },
  {
    tier: "05",
    name: { id: "APD", en: "PPE" },
    desc: { id: "Helm, harness, respirator & proteksi akhir", en: "Last line: helmet, harness & gear" },
  },
] as const;

export interface ProcessStage {
  step: string;
  key: "discover" | "design" | "develop" | "deliver";
  title: Record<Lang, string>;
  description: Record<Lang, string>;
  bullets: Record<Lang, string[]>;
}

export const PROCESS_STAGES: ProcessStage[] = [
  {
    step: "01",
    key: "discover",
    title: {
      id: "Identifikasi Bahaya & Audit Regulasi",
      en: "Hazard Screening & Regulatory Mapping",
    },
    description: {
      id: "Menyisir syarat kontrak, SOP, serta kondisi aktual lingkungan kerja guna memetakan sumber bahaya fisik, kimia, mekanik, dan ergonomi sesuai standar Kemenaker RI.",
      en: "Screening project specifications, SOPs, and physical workspaces to map physical, mechanical, chemical, and operational hazards aligned with national OHS standards.",
    },
    bullets: {
      id: [
        "Kepatuhan hukum UU 1/1970 & PP 50/2012 (SMK3)",
        "Ekstraksi pasal keselamatan kritis RKS berbasis LLM",
        "Verifikasi kesesuaian metode kerja vs kondisi tapak",
        "Registrasi awal potensi bahaya di matriks IBPR 5×5",
      ],
      en: [
        "Compliance check against Law 1/1970 & SMK3 PP 50/2012",
        "LLM extraction of critical safety & emergency clauses",
        "Pre-task method vs live site condition verification",
        "Baseline hazard registration inside 5×5 IBPR matrix",
      ],
    },
  },
  {
    step: "02",
    key: "design",
    title: {
      id: "Pengendalian Risiko HIRADC & PTW",
      en: "HIRADC Hierarchy & Permit Controls",
    },
    description: {
      id: "Menerjemahkan skor bahaya ke dalam 5 Hierarki Pengendalian PP 50/2012, penetapan Izin Kerja (PTW) berisiko tinggi, zona eksklusi kru, dan briefing JSA harian.",
      en: "Applying the 5 Hierarchy of Controls (PP 50/2012) to define Work Permits (PTW), machinery/lifting exclusion zones, and clear morning JSA safety briefs.",
    },
    bullets: {
      id: [
        "Penerapan 5 Hierarki: Eliminasi, Substitusi, Rekayasa Teknik, Administratif & APD",
        "Sterilisasi radius angkat berat & pengendalian LOTO",
        "Penerbitan slip Izin Kerja Berisiko Tinggi (PTW)",
        "Briefing Toolbox Meeting fokus risiko shift harian",
      ],
      en: [
        "5-Tier Controls: Elimination, Substitution, Engineering, Admin & PPE",
        "Lifting exclusion radius & LOTO isolation protocols",
        "Issued high-risk Work Permits with safety prerequisites",
        "Targeted daily shift Toolbox Meeting briefs",
      ],
    },
  },
  {
    step: "03",
    key: "develop",
    title: {
      id: "Sistem Digital Tools K3 & Python P2H",
      en: "Tools K3 Suite & Python Automation",
    },
    description: {
      id: "Menghilangkan pencatatan tercecer dengan mengoperasikan platform Tools K3 (18 modul) dan skrip Python untuk patroli 17 titik, Kanban CAPA, P2H alat, dan statistik insiden.",
      en: "Eliminating scattered spreadsheets via the 18-module Tools K3 suite and Python utilities for 17-pt shift checks, Kanban CAPAs, equipment P2H, and accident rate math.",
    },
    bullets: {
      id: [
        "Checklist patroli awal shift 17 titik & streak 14 hari",
        "Log P2H harian alat & distribusi APD (UU 1/1970 Ps. 14c)",
        "Kalkulasi otomatis FR, SR, ALTR & Safe-T PER.03/1998",
        "Validasi Python & peringatan tenggat APAR/regulasi",
      ],
      en: [
        "17-point daily shift inspection & 14-day patrol streak",
        "Daily machinery P2H & traceable PPE distribution logs",
        "Automated PER.03/MEN/1998 FR, SR, ALTR & Safe-T math",
        "Python validation & automated expiry alerts",
      ],
    },
  },
  {
    step: "04",
    key: "deliver",
    title: {
      id: "Patroli Konsisten & Budaya Nol Insiden",
      en: "Consistent Patrols & Zero-Incident Reporting",
    },
    description: {
      id: "Memastikan temuan bahaya ditutup tepat waktu (CAPA), melakukan audit kepatuhan berkala, serta menyajikan laporan kinerja K3/P2K3 yang siap evaluasi pimpinan.",
      en: "Driving timely CAPA closure, periodic internal SMK3 compliance reviews, and clean management-ready safety performance reports.",
    },
    bullets: {
      id: [
        "Pelacakan tindak lanjut temuan CAPA hingga Close 100%",
        "Audit internal kepatuhan 27 regulasi Kemnaker RI",
        "Konsolidasi laporan K3 bulanan/tahunan P2K3 (PDF & Excel)",
        "Penegakan budaya kerja selamat dan nol kecelakaan kerja",
      ],
      en: [
        "Tracking corrective actions seamlessly to 100% closure",
        "Internal audit readiness across 27 statutory regulations",
        "Print-ready monthly/annual P2K3 reports (PDF & Excel)",
        "Sustaining proactive zero-incident safety performance",
      ],
    },
  },
];

export interface ToolsK3ModuleMeta {
  id: string;
  modCode: string;
  tabLabel: Record<Lang, string>;
  title: Record<Lang, string>;
  summary: Record<Lang, string>;
  bullets: Record<Lang, string[]>;
  metrics: { label: string; value: string }[];
  imageDesktop: string;
  imageDesktopDark: string;
  imageMobile?: string;
  imageMobileDark?: string;
}

export const TOOLS_K3_SPOTLIGHTS: ToolsK3ModuleMeta[] = [
  {
    id: "dashboard",
    modCode: "MODUL 01 · KOMANDO KESIAPAN",
    tabLabel: { id: "Dashboard & Skor", en: "Readiness Hub" },
    title: {
      id: "Ikhtisar Keselamatan K3 & Gauge Kesiapan 0–100 PTS",
      en: "HSE Command Overview & Safety Readiness Gauge",
    },
    summary: {
      id: "Tampilan terbaru Universal HSE OS (4K UHD Mode Gelap & Terang) lengkap dengan Skor Kesiapan K3, Hold-to-Verify Patroli 14 Hari, Tim Lapangan 84 personel, dan pintasan Tanggap Darurat.",
      en: "Updated Universal HSE OS overview (4K Dark & Light Modes) uniting real-time Safety Readiness scoring, 14-day Hold-to-Verify patrol matrix, 84-worker crew sync, and emergency quick-actions.",
    },
    bullets: {
      id: [
        "Filter multi-area kerja (Produksi, Gudang, B3, Maintenance, Proyek)",
        "Grafik Aktivitas & Observasi, Tim Lapangan 84 personel & Hold-to-Verify Patroli",
        "Tombol cepat catat temuan (N), Panduan Darurat (E), LTI & Handover WA",
      ],
      en: [
        "Multi-zone filtering across Production, Warehouse, B3, and Site areas",
        "Activity stem telemetry, 84-crew shift roster & Hold-to-Verify Patrol",
        "Keyboard-first shortcuts: Quick Hazard (N), Emergency (E) & WA Handover",
      ],
    },
    metrics: [
      { label: "Resolusi", value: "3840×2400" },
      { label: "Skor Maks", value: "100 PTS" },
      { label: "Navigasi", value: "Universal OS" },
    ],
    imageDesktop: "/images/tools-k3/01-dashboard-light-4k.webp?v=carbon1",
    imageDesktopDark: "/images/tools-k3/01-dashboard-dark-4k.webp?v=carbon1",
    imageMobile: "/images/tools-k3/mobile-01-dashboard-light-hd.webp?v=carbon1",
    imageMobileDark: "/images/tools-k3/mobile-01-dashboard-dark-hd.webp?v=carbon1",
  },
  {
    id: "ibpr",
    modCode: "MODUL 06 · MANAJEMEN RISIKO",
    tabLabel: { id: "Matriks IBPR 5×5", en: "5×5 IBPR Matrix" },
    title: {
      id: "Identifikasi Bahaya & Matriks Risiko Interaktif (5×5)",
      en: "Hazard Identification & Interactive 5×5 IBPR Matrix",
    },
    summary: {
      id: "Tangkapan layar asli 4K modul Register IBPR/HIRADC sekaligus simulator klik-sel matriks Frekuensi × Keparahan untuk memfilter daftar bahaya mengacu Hierarki PP 50/2012.",
      en: "True 4K capture of the live 5×5 IBPR Registry paired with interactive cell filtering across Frequency × Severity levels and PP 50/2012 control tiers.",
    },
    bullets: {
      id: [
        "Kategori risiko otomatis (Rendah, Sedang, Tinggi, Ekstrim) dari sel 5×5",
        "Referensi langsung 5 Hierarki Pengendalian (Eliminasi sampai APD)",
        "Terhubung ke daftar bahaya operasional dan ekspor Excel audit",
      ],
      en: [
        "Automatic risk tiering (Low, Medium, High, Extreme) via 5×5 click filter",
        "Structured 5-tier PP 50/2012 Hierarchy of Controls breakdown",
        "Linked hazard registry with instant Excel audit export",
      ],
    },
    metrics: [
      { label: "Matriks", value: "25 Sel Aktif" },
      { label: "Regulasi", value: "PP 50/2012" },
      { label: "Ekspor", value: "Excel Siap" },
    ],
    imageDesktop: "/images/tools-k3/02-ibpr-light-4k.webp?v=carbon1",
    imageDesktopDark: "/images/tools-k3/02-ibpr-dark-4k.webp?v=carbon1",
    imageMobile: "/images/tools-k3/mobile-02-ibpr-light-hd.webp?v=carbon1",
    imageMobileDark: "/images/tools-k3/mobile-02-ibpr-dark-hd.webp?v=carbon1",
  },
  {
    id: "shift17",
    modCode: "MODUL 03 · INSPEKSI HARIAN QR",
    tabLabel: { id: "Patroli 17 Titik QR", en: "17-Pt QR Patrol" },
    title: {
      id: "Checklist Awal Shift 17 Titik, QR Checkpoint & Mode 1-Tangan",
      en: "17-Point Shift Inspection, QR Checkpoint & One-Hand Field Mode",
    },
    summary: {
      id: "Pembaruan lapangan terkini: dirancang khusus untuk ponsel satu tangan di lapangan—lengkap dengan QR Checkpoint Area, foto NG ber-cap waktu/GPS, watchlist shift kemarin, dan auto-draft offline.",
      en: "Latest field update tailored for one-handed mobile patrols: QR Area Checkpoints, GPS/timestamped NG evidence, shift carryover watchlists, and offline auto-drafting.",
    },
    bullets: {
      id: [
        "Mode Patroli (1-Tangan) & QR Checkpoint Area untuk verifikasi titik inspeksi",
        "Foto NG inline ber-cap waktu & GPS plus daftar pantau (watchlist) shift lalu",
        "Pelacakan konsistensi 14 hari beruntun terhubung langsung ke Kanban CAPA",
      ],
      en: [
        "One-Hand Patrol Mode paired with QR Area Checkpoints for site validation",
        "Inline GPS/timestamped NG photos plus prior-shift carryover watchlists",
        "14-day streak accountability routing non-conforming items straight to CAPA",
      ],
    },
    metrics: [
      { label: "Patroli", value: "17 Titik" },
      { label: "Mobile UX", value: "Mode 1-Tangan" },
      { label: "Checkpoint", value: "QR + GPS" },
    ],
    imageDesktop: "/images/tools-k3/05-patroli-shift-light-4k.webp?v=carbon1",
    imageDesktopDark: "/images/tools-k3/05-patroli-shift-dark-4k.webp?v=carbon1",
  },
  {
    id: "temuan",
    modCode: "MODUL 04 · TEMUAN & CAPA",
    tabLabel: { id: "Kanban CAPA", en: "CAPA Kanban" },
    title: {
      id: "Temuan Bahaya Action Tracking Kanban & Impor CSV",
      en: "Hazard Findings Kanban Board & Action Tracking",
    },
    summary: {
      id: "Tampilan nyata Kanban Board Open → Proses → Close lengkap dengan penanda overdue, kategori risiko IBPR otomatis, serta tombol cepat Catat Temuan & Ekspor Excel.",
      en: "Authentic capture of the Open → In-Progress → Closed Kanban tracker with overdue SLA flags, automatic IBPR risk tiers, and instant CSV/Excel workflows.",
    },
    bullets: {
      id: [
        "Pelacakan tenggat overdue & kategori risiko otomatis dari matriks IBPR 5×5",
        "Dua mode kerja: Kanban Board visual & Tabel terstruktur dengan ekspor Excel",
        "Terhubung langsung ke temuan NG dari patroli harian shift 17 titik",
      ],
      en: [
        "Real-time overdue alerts paired with automatic 5×5 IBPR risk badges",
        "Seamless switching between Kanban lanes and sortable audit tables",
        "Linked straight from daily 17-point shift non-conforming (NG) items",
      ],
    },
    metrics: [
      { label: "Alur CAPA", value: "Open → Close" },
      { label: "Tampilan", value: "Kanban & Tabel" },
      { label: "Ekspor", value: "CSV & Excel" },
    ],
    imageDesktop: "/images/tools-k3/04-temuan-light-4k.webp?v=carbon1",
    imageDesktopDark: "/images/tools-k3/04-temuan-dark-4k.webp?v=carbon1",
  },
  {
    id: "statistik",
    modCode: "MODUL 05 · PER.03/MEN/1998",
    tabLabel: { id: "Statistik FR / SR", en: "FR / SR Stats" },
    title: {
      id: "Statistik Kecelakaan Kerja Otomatis (PER.03/MEN/1998)",
      en: "Automated Accident Statistics Engine (PER.03/MEN/1998)",
    },
    summary: {
      id: "Dokumentasi 4K modul Statistik Kecelakaan lengkap dengan kurva tren multi-tahun, serta kalkulator live FR, SR, ALTR, Incidence Rate, dan Safe-T Score.",
      en: "Full 4K view of the multi-year FR/SR trend screen alongside an interactive live calculator computing official FR, SR, ALTR, and Safe-T Score math.",
    },
    bullets: {
      id: [
        "Rumus baku Kemenaker: FR = (Kasus×1.000.000)/Jam & SR = (Hari×1.000.000)/Jam",
        "Menghitung ALTR (SR/FR) dan Incidence Rate (%) bebas human error",
        "Kurva perbandingan performa keselamatan kerja multi-tahun",
      ],
      en: [
        "Official Kemenaker formulas for Frequency Rate (FR) and Severity Rate (SR)",
        "Instant ALTR (SR/FR) and Incidence Rate (%) accuracy",
        "Multi-year workplace safety performance curve and Safe-T Score",
      ],
    },
    metrics: [
      { label: "Formula", value: "FR · SR · ALTR" },
      { label: "Standar", value: "PER.03/1998" },
      { label: "Grafik", value: "Tren Tahunan" },
    ],
    imageDesktop: "/images/tools-k3/03-statistik-light-4k.webp?v=carbon1",
    imageDesktopDark: "/images/tools-k3/03-statistik-dark-4k.webp?v=carbon1",
  },
  {
    id: "ptw-apar",
    modCode: "MODUL 09 & 10 · SARANA",
    tabLabel: { id: "APAR & Izin Kerja", en: "APAR & PTW" },
    title: {
      id: "Register Masa APAR (PER.04/MEN/1980) & Izin Kerja PTW",
      en: "Fire Extinguisher Registry (PER.04/1980) & Work Permits",
    },
    summary: {
      id: "Tangkapan layar 4K Register APAR real-time dengan pengingat kedaluwarsa isi ulang mengacu PER.04/MEN/1980, disertai simulasi Izin Kerja Berisiko Tinggi (PTW).",
      en: "Crisp 4K view of live fire extinguisher expiry alerts built on PER.04/MEN/1980 rules, paired with interactive High-Risk Work Permit checklists.",
    },
    bullets: {
      id: [
        "Peringatan hitung mundur isi ulang APAR (Baik / Mendekati / Lewat Tenggat)",
        "Standar acuan PER.04/MEN/1980: jarak maks 15 m, tinggi pasang 125 cm",
        "Terintegrasi kendali izin kerja panas, ketinggian, ruang terbatas & listrik",
      ],
      en: [
        "Automatic extinguisher refill countdowns & service status tracking",
        "PER.04/MEN/1980 spacing (15m max) and signage height rules embedded",
        "Unified clearance tracking for Hot Work, Height & Confined Space PTW",
      ],
    },
    metrics: [
      { label: "Standar Api", value: "PER.04/1980" },
      { label: "Izin Kerja", value: "5 PTW Kritis" },
      { label: "Ekspor", value: "Excel & Slip" },
    ],
    imageDesktop: "/images/tools-k3/06-apar-light-4k.webp?v=carbon1",
    imageDesktopDark: "/images/tools-k3/06-apar-dark-4k.webp?v=carbon1",
  },
  {
    id: "regulasi",
    modCode: "MODUL 14 · JDIH KEMNAKER RI",
    tabLabel: { id: "27 Regulasi RI", en: "27 K3 Laws" },
    title: {
      id: "Perpustakaan 27 Dasar Hukum K3 RI & Tautan JDIH Resmi",
      en: "Verified 27 Statutory K3 Laws Repository & JDIH Links",
    },
    summary: {
      id: "Referensi hukum terkurasi berisi 27 peraturan resmi ketenagakerjaan Indonesia (UU 1/1970, PP 50/2012, Permenaker & Kepmenaker) lengkap dengan filter instan dan tautan JDIH.",
      en: "Curated digital library indexing 27 official Indonesian occupational safety decrees (Laws, Government Regulations & Ministerial Decrees) with instant category filters.",
    },
    bullets: {
      id: [
        "Klasifikasi cepat UU, PP, Permenaker, Kepmenaker & regulasi pendukung",
        "Tautan rujukan JDIH Kemnaker RI untuk audit kepatuhan hukum harian",
        "Terhubung penuh ke kalender kewajiban berkala (MCU, P2K3 & NAB)",
      ],
      en: [
        "Instant filtering across Statutory Laws, Decrees & Ministerial rules",
        "Direct Kemenaker JDIH links for immediate compliance referencing",
        "Synced with periodic legal calendars for MCU, P2K3 & NAB limits",
      ],
    },
    metrics: [
      { label: "Pustaka", value: "27 Regulasi" },
      { label: "Sumber", value: "JDIH Kemnaker" },
      { label: "Filter", value: "UU / PP / Per" },
    ],
    imageDesktop: "/images/tools-k3/07-regulasi-light-4k.webp?v=carbon1",
    imageDesktopDark: "/images/tools-k3/07-regulasi-dark-4k.webp?v=carbon1",
  },
  {
    id: "analitik",
    modCode: "MODUL 16 · ANALITIK & TREN",
    tabLabel: { id: "Analitik Proaktif", en: "Proactive Trends" },
    title: {
      id: "Analitik Proaktif vs Reaktif & Grafik Kinerja Tahunan",
      en: "Proactive vs Reactive Control Analytics & Annual Trends",
    },
    summary: {
      id: "Menampilkan grafik tren insiden tahunan nyata, rasio kendali proaktif vs reaktif, persentase APAR sehat, serta filter area dan triwulan (TW 1–4).",
      en: "Full 4K view tracking annual LTI trendlines, proactive prevention vs reactive burden ratio, APAR health rate, and quarterly area breakdowns.",
    },
    bullets: {
      id: [
        "Perbandingan rasio aksi pencegahan (Inspeksi & TBM) vs beban reaktif",
        "Filter cepat rentang TW 1–4, 1 Tahun, serta filter multi-area operasional",
        "Mendukung laporan audit tahunan P2K3 siap cetak Excel & PDF",
      ],
      en: [
        "Balances preventive activity ratio (Patrol & TBM) vs corrective workload",
        "Interactive Q1–Q4 and annual filters across all plant & site areas",
        "Feeds management-ready P2K3 PDF/Excel reports in one click",
      ],
    },
    metrics: [
      { label: "Rasio", value: "Proaktif / React" },
      { label: "Periode", value: "TW 1 – TW 4" },
      { label: "Arsitektur", value: "Offline + Cloud" },
    ],
    imageDesktop: "/images/tools-k3/08-analitik-light-4k.webp?v=carbon1",
    imageDesktopDark: "/images/tools-k3/08-analitik-dark-4k.webp?v=carbon1",
  },
];

export interface ToolsK3ModuleGroup {
  id: string;
  label: Record<Lang, string>;
  count: number;
  modules: { code: string; name: Record<Lang, string>; note: Record<Lang, string> }[];
}

export const TOOLS_K3_GROUPS: ToolsK3ModuleGroup[] = [
  {
    id: "utama",
    label: { id: "Grup 1 · Utama", en: "Group 1 · Core" },
    count: 1,
    modules: [
      {
        code: "01",
        name: { id: "Dashboard Telemetri & Skor K3", en: "Telemetry & Readiness Dashboard" },
        note: { id: "Gauge 100 PTS, simulasi pemulihan +25 PTS & alarm prioritas", en: "100-pt readiness gauge & +25pt recovery simulation" },
      },
    ],
  },
  {
    id: "operasional",
    label: { id: "Grup 2 · Operasional", en: "Group 2 · Operations" },
    count: 6,
    modules: [
      { code: "02", name: { id: "Inspeksi K3 Terstruktur", en: "Structured K3 Inspection" }, note: { id: "Template Umum, APAR, APD, Mesin & Ketinggian", en: "Multi-template checks auto-linked to CAPA" } },
      { code: "03", name: { id: "Inspeksi Harian (17 Titik)", en: "Daily Shift Patrol (17-Pt)" }, note: { id: "Mode 1-Tangan, QR Checkpoint Area, foto NG GPS & streak 14 hari", en: "One-Hand Mode, QR Area Checkpoints, GPS NG photo & 14-day streak" } },
      { code: "04", name: { id: "Temuan & Tindak Lanjut", en: "Hazards & CAPA Tracking" }, note: { id: "Tampilan Tabel & Kanban + import/export CSV", en: "Kanban & table tracker with overdue flags" } },
      { code: "05", name: { id: "Kecelakaan & Statistik", en: "Accident Statistics" }, note: { id: "Rumus FR, SR, ALTR & Safe-T PER.03/MEN/1998", en: "Automated PER.03/MEN/1998 metrics" } },
      { code: "06", name: { id: "Register IBPR Matriks 5×5", en: "5×5 IBPR Risk Matrix" }, note: { id: "Filter sel interaktif & 5 Hierarki PP 50/2012", en: "Click-to-filter matrix & control hierarchy" } },
      { code: "07", name: { id: "Toolbox Meeting (TBM)", en: "Toolbox Meeting & Safety Talk" }, note: { id: "Log materi bahaya, jumlah peserta & ekspor CSV", en: "Attendance logs, briefing focus & exports" } },
    ],
  },
  {
    id: "sarana",
    label: { id: "Grup 3 · Sarana & Kepatuhan", en: "Group 3 · Compliance" },
    count: 6,
    modules: [
      { code: "08", name: { id: "APD — Stok & Distribusi", en: "PPE Inventory & Issue" }, note: { id: "Berdasarkan UU 1/1970 Ps. 14c + log distribusi", en: "Live stock inventory & worker distribution" } },
      { code: "09", name: { id: "Izin Kerja Berisiko Tinggi", en: "High-Risk Permit (PTW)" }, note: { id: "Panas, ketinggian, galian, ruang terbatas & slip", en: "Hot work, confined space & printable slips" } },
      { code: "10", name: { id: "Register & Masa APAR", en: "Extinguisher Registry" }, note: { id: "Standar PER.04/MEN/1980 + countdown isi ulang", en: "PER.04/MEN/1980 spacing & expiry alerts" } },
      { code: "11", name: { id: "Rekap Man Power Harian", en: "Workforce Attendance Log" }, note: { id: "Kehadiran vs absensi terhubung rasio proteksi", en: "Daily headcount synced to readiness KPI" } },
      { code: "12", name: { id: "Kepatuhan Regulasi Berkala", en: "Periodic Legal Calendar" }, note: { id: "MCU, rapat P2K3 Permenaker 13/2025 & NAB 85 dBA", en: "MCU, P2K3 & industrial hygiene reminders" } },
      { code: "13", name: { id: "Audit Internal & Eksternal", en: "SMK3 Internal Audits" }, note: { id: "Jadwal auditor, ruang lingkup & rekap temuan", en: "Audit scopes, findings & verification log" } },
    ],
  },
  {
    id: "laporan",
    label: { id: "Grup 4 · Laporan & Sistem", en: "Group 4 · System & Reports" },
    count: 5,
    modules: [
      { code: "14", name: { id: "Program Kerja K3 Tahunan", en: "Annual Safety Work Plan" }, note: { id: "Pelacakan progres, target PIC & status realisasi", en: "Annual program progress bar & PIC tracker" } },
      { code: "15", name: { id: "Perpustakaan 27 Regulasi", en: "27 Verified K3 Laws" }, note: { id: "UU, PP, Permenaker terhubung JDIH Kemnaker RI", en: "Indexed Indonesian statutory legal texts" } },
      { code: "16", name: { id: "Analitik Proaktif vs Reaktif", en: "Proactive vs Reactive Trends" }, note: { id: "Filter TW 1–4, rasio pencegahan & insight otomatis", en: "Quarterly ratio breakdown & auto insights" } },
      { code: "17", name: { id: "Laporan K3 Siap Cetak", en: "Print-Ready HSE Report" }, note: { id: "Konsolidasi laporan P2K3 ekspor Excel & PDF cetak", en: "Executive annual/monthly P2K3 PDF/Excel" } },
      { code: "18", name: { id: "Multi-Sektor & Backup JSON", en: "Multi-Sector & Cloud Sync" }, note: { id: "Profil Konstruksi/Industri, tema terang/gelap & backup", en: "Industry sector presets, themes & JSON backup" } },
    ],
  },
];

export interface SpotlightHazard {
  id: string;
  code: string;
  level: Record<Lang, string>;
  zone: Record<Lang, string>;
  hazard: Record<Lang, string>;
  control: Record<Lang, string>;
}

/**
 * Enam pekerjaan berisiko tinggi yang izin kerjanya sudah dibahas di bagian
 * lain portofolio ini, kini disajikan sebagai daftar bahaya + kendali wajib.
 */
export const SPOTLIGHT_HAZARDS: SpotlightHazard[] = [
  {
    id: "height",
    code: "H-01",
    level: { id: "Risiko Tinggi", en: "High Risk" },
    zone: { id: "Bekerja di Ketinggian", en: "Work at Height" },
    hazard: {
      id: "Jatuh dari platform, tangga, atau tepi lantai tanpa pengaman tepi.",
      en: "Fall from platforms, ladders, or unprotected floor edges.",
    },
    control: {
      id: "Full body harness terankur ganda, pengaman tepi, dan verifikasi titik jangkar sebelum naik.",
      en: "Double-lanyard full body harness, edge protection, and anchor-point verification before ascent.",
    },
  },
  {
    id: "confined",
    code: "H-02",
    level: { id: "Risiko Kritis", en: "Critical Risk" },
    zone: { id: "Ruang Terbatas", en: "Confined Space" },
    hazard: {
      id: "Defisiensi oksigen dan akumulasi gas beracun atau mudah terbakar di dasar ruang.",
      en: "Oxygen deficiency and toxic or flammable gas build-up at the bottom of the space.",
    },
    control: {
      id: "Uji atmosfer sebelum dan selama masuk, izin masuk tertulis, pengawas standby, dan blower ventilasi.",
      en: "Atmospheric testing before and during entry, written entry permit, standby attendant, and ventilation blower.",
    },
  },
  {
    id: "excavation",
    code: "H-03",
    level: { id: "Risiko Tinggi", en: "High Risk" },
    zone: { id: "Penggalian", en: "Excavation" },
    hazard: {
      id: "Longsor dinding galian dan kejatuhan material ke dalam parit terbuka.",
      en: "Excavation wall collapse and material falling into an open trench.",
    },
    control: {
      id: "Shoring atau sloping sesuai jenis tanah, rambu batas aman, dan tangga keluar setiap 7,5 meter.",
      en: "Shoring or sloping matched to soil type, safe-edge barricades, and an exit ladder every 7.5 metres.",
    },
  },
  {
    id: "hotwork",
    code: "H-04",
    level: { id: "Risiko Tinggi", en: "High Risk" },
    zone: { id: "Pekerjaan Panas", en: "Hot Work" },
    hazard: {
      id: "Percikan las memicu kebakaran pada material sekitar atau gas yang tertinggal.",
      en: "Welding sparks igniting surrounding material or residual flammable gas.",
    },
    control: {
      id: "Izin kerja panas, fire watcher selama dan 30 menit sesudah kerja, APAR siap, dan uji gas area.",
      en: "Hot work permit, a fire watcher during work and 30 minutes after, charged extinguishers, and area gas testing.",
    },
  },
  {
    id: "lifting",
    code: "H-05",
    level: { id: "Risiko Tinggi", en: "High Risk" },
    zone: { id: "Pengangkatan", en: "Lifting Operation" },
    hazard: {
      id: "Kegagalan rigging, beban melebihi load chart, atau ayunan beban ke area orang.",
      en: "Rigging failure, load exceeding the chart, or load swing into a manned area.",
    },
    control: {
      id: "Rencana pengangkatan, verifikasi load chart, tali tag line, dan zona eksklusi kru di bawah beban.",
      en: "Lift plan, load-chart verification, tag lines, and a crew exclusion zone under the load.",
    },
  },
  {
    id: "loto",
    code: "H-06",
    level: { id: "Risiko Kritis", en: "Critical Risk" },
    zone: { id: "Listrik & LOTO", en: "Electrical & LOTO" },
    hazard: {
      id: "Energi tersisa dan start ulang tak terduga saat mesin sedang diperbaiki.",
      en: "Residual energy and unexpected restart while machinery is under repair.",
    },
    control: {
      id: "Lockout tagout pada sumber energi, uji tegangan nol, dan pelepasan energi tersimpan sebelum bekerja.",
      en: "Lockout tagout at the energy source, zero-voltage verification, and stored-energy release before work.",
    },
  },
];

export interface ControlLayer {
  id: string;
  index: string;
  name: Record<Lang, string>;
  summary: Record<Lang, string>;
  points: Record<Lang, string[]>;
}

/** Hirarki pengendalian risiko, disusun sebagai tumpukan dari yang terkuat. */
export const CONTROL_LAYERS: ControlLayer[] = [
  {
    id: "elimination",
    index: "01",
    name: { id: "Eliminasi", en: "Elimination" },
    summary: {
      id: "Bahaya dihapus dari desain pekerjaan sebelum ada orang yang terpapar.",
      en: "The hazard is removed from the work design before anyone is exposed.",
    },
    points: {
      id: [
        "Kerjakan dari permukaan tanah, bukan dari ketinggian.",
        "Pindahkan jalur orang agar tidak melewati area alat bergerak.",
      ],
      en: [
        "Perform the task from ground level instead of at height.",
        "Reroute foot traffic away from moving plant.",
      ],
    },
  },
  {
    id: "substitution",
    index: "02",
    name: { id: "Substitusi", en: "Substitution" },
    summary: {
      id: "Sumber bahaya diganti dengan bahan, alat, atau metode yang lebih aman.",
      en: "The hazard source is swapped for a safer material, tool, or method.",
    },
    points: {
      id: [
        "Bahan kimia toksik diganti alternatif yang lebih ramah dan kurang berbahaya.",
        "Pekerjaan manual berisiko diganti alat bantu mekanis yang lebih terkendali.",
      ],
      en: [
        "Toxic chemicals replaced with friendlier, less hazardous alternatives.",
        "Risky manual work replaced with better-controlled mechanical aids.",
      ],
    },
  },
  {
    id: "engineering",
    index: "03",
    name: { id: "Rekayasa", en: "Engineering" },
    summary: {
      id: "Bahaya diisolasi secara fisik saat eliminasi dan substitusi belum mencukupi.",
      en: "The hazard is physically isolated when elimination and substitution are not enough.",
    },
    points: {
      id: [
        "Pengaman tepi, guard mesin, dan interlock pada pintu akses.",
        "Ventilasi paksa, penahan galian, dan penangkal petir.",
      ],
      en: [
        "Edge protection, machine guards, and interlocks on access doors.",
        "Forced ventilation, excavation supports, and lightning protection.",
      ],
    },
  },
  {
    id: "administrative",
    index: "04",
    name: { id: "Administratif", en: "Administrative" },
    summary: {
      id: "Perilaku kerja diarahkan lewat aturan, izin, dan pengawasan terukur.",
      en: "Work behaviour is directed through rules, permits, and measured supervision.",
    },
    points: {
      id: [
        "Izin kerja, JSA, dan toolbox meeting sebelum tugas dimulai.",
        "Rotasi shift panas, rambu batas, dan inspeksi 17 titik per shift.",
      ],
      en: [
        "Work permits, JSA, and toolbox meetings before the task begins.",
        "Heat shift rotation, boundary signage, and 17-point per-shift inspections.",
      ],
    },
  },
  {
    id: "ppe",
    index: "05",
    name: { id: "Alat Pelindung Diri", en: "Personal Protective Equipment" },
    summary: {
      id: "Lapis terakhir yang menahan sisa risiko saat empat lapis di atas sudah maksimal.",
      en: "The final layer absorbing residual risk once the four layers above are exhausted.",
    },
    points: {
      id: [
        "Helm, harness, kulit pelindung, dan respirator sesuai hasil uji gas.",
        "Kepatuhan APD diverifikasi sebelum masuk area kerja, bukan sesudah insiden.",
      ],
      en: [
        "Helmets, harnesses, protective clothing, and respirators matched to gas test results.",
        "PPE compliance verified before entering the work area, not after an incident.",
      ],
    },
  },
];

export interface TechSheetRow {
  label: Record<Lang, string>;
  value: string;
}

/** Ringkasan teknis kualifikasi; seluruh nilainya sudah ada di bagian lain situs. */
export const TECH_SHEET_ROWS: TechSheetRow[] = [
  { label: { id: "Sertifikasi", en: "Certification" }, value: "Ahli K3 Umum (AK3U) — Kemenaker RI" },
  { label: { id: "Lembaga", en: "Issuing Body" }, value: "Mutiara Mutu Sertifikasi" },
  { label: { id: "Dasar Hukum", en: "Legal Basis" }, value: "UU No. 1/1970 · PP No. 50/2012" },
  { label: { id: "Statistik K3", en: "K3 Statistics" }, value: "PER.03/MEN/1998 (FR / SR)" },
  { label: { id: "Matriks Risiko", en: "Risk Matrix" }, value: "IBPR / HIRADC 5×5" },
  { label: { id: "Platform", en: "Platform" }, value: "Tools K3 — 18 modul" },
  { label: { id: "Perpustakaan", en: "Library" }, value: "27 regulasi RI terindeks" },
  { label: { id: "Inspeksi", en: "Inspection" }, value: "17 titik per shift" },
  { label: { id: "Pelaporan", en: "Reporting" }, value: "P2K3 — ekspor PDF & Excel" },
];
