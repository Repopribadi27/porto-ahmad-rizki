import { Suspense, lazy, useEffect, useMemo, useRef, useState } from "react";
import Lenis from "lenis";
import { AnimatePresence, MotionConfig, motion, useScroll, useTransform } from "motion/react";
import {
  ArrowUp,
  ArrowUpRight,
  Award,
  Check,
  ChevronUp,
  Copy,
  FileText,
  Layers,
  Play,
  Plus,
  Search,
  ShieldCheck,
} from "lucide-react";

import { Marquee } from "@/components/ui/marquee";
import { BlurFade } from "@/components/ui/blur-fade";
import { NumberTicker } from "@/components/ui/number-ticker";
import { GlassSurface } from "@/components/ui/GlassSurface";
import Magnet from "@/components/reactbits/Magnet/Magnet";
import { Navbar, type NavItem } from "@/components/Navbar";
import { IntroSplash } from "@/components/IntroSplash";
import { HeroBentoVisuals } from "@/components/bento/HeroBentoVisuals";
import { CredentialsSection } from "@/components/bento/CredentialsSection";
import { SignatureSkillSection } from "@/components/bento/SignatureSkillSection";
import { CapabilitiesBentoGrid } from "@/components/bento/CapabilitiesBentoGrid";
const ToolsK3Showcase = lazy(() =>
  import("@/components/bento/ToolsK3Showcase").then((m) => ({ default: m.ToolsK3Showcase }))
);
const PrototipeSection = lazy(() =>
  import("@/components/bento/PrototipeSection").then((m) => ({ default: m.PrototipeSection }))
);
import { EndorsementCarousel } from "@/components/bento/EndorsementCarousel";
import { CaseStudiesSection } from "@/components/bento/CaseStudiesSection";
import { MetricsBand } from "@/components/bento/MetricsBand";
import { SectionRail, type RailSection } from "@/components/SectionRail";
import { BorderBeam } from "@/components/ui/border-beam";
import { Parallax } from "@/components/Parallax";

const QueryConsole = lazy(() =>
  import("@/components/bento/QueryConsole").then((m) => ({ default: m.QueryConsole }))
);
const SpotlightInspection = lazy(() =>
  import("@/components/bento/SpotlightInspection").then((m) => ({ default: m.SpotlightInspection }))
);
const ControlStack = lazy(() =>
  import("@/components/bento/ControlStack").then((m) => ({ default: m.ControlStack }))
);
const TechSheet = lazy(() =>
  import("@/components/bento/TechSheet").then((m) => ({ default: m.TechSheet }))
);

const FieldGallery = lazy(() =>
  import("@/components/bento/FieldGallery").then((m) => ({ default: m.FieldGallery }))
);
import { ProcessTimelineVisuals } from "@/components/bento/ProcessTimelineVisuals";
const CaseStudyModal = lazy(() =>
  import("@/components/Modals").then((m) => ({ default: m.CaseStudyModal }))
);
const ContactModal = lazy(() =>
  import("@/components/Modals").then((m) => ({ default: m.ContactModal }))
);
const ResumeBriefModal = lazy(() =>
  import("@/components/Modals").then((m) => ({ default: m.ResumeBriefModal }))
);
const CommandPaletteModal = lazy(() =>
  import("@/components/Modals").then((m) => ({ default: m.CommandPaletteModal }))
);
import {
  FAQ_ITEMS,
  MARQUEE_SAFETY_STANDARDS,
  SHOWCASE_SCENARIOS,
  type CaseStudy,
  type Lang,
} from "@/data/portfolioData";

const EASE_EXPO: [number, number, number, number] = [0.23, 1, 0.32, 1];
const EMAIL_ADDRESS = "ahmadrizkisyahputra1209@gmail.com";
const WHATSAPP_URL =
  "https://wa.me/6289523651632?text=Halo%20Ahmad%20Rizki%2C%20saya%20melihat%20portofolio%20K3%20%26%20HSE%20Anda.";

export default function App() {
  const [lang, setLang] = useState<Lang>("id");
  const [heroFilter, setHeroFilter] = useState("");
  const [heroMode, setHeroMode] = useState<"hse" | "tools">("hse");
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [checkedGates, setCheckedGates] = useState<Record<string, boolean>>({});
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [activeStudy, setActiveStudy] = useState<CaseStudy | null>(null);
  const [contactOpen, setContactOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [wibTime, setWibTime] = useState("");
  const [isTouchOrReduced, setIsTouchOrReduced] = useState(false);
  const [finePointer, setFinePointer] = useState(true);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const heroGlowRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();
  const watermarkX = useTransform(scrollYProgress, [0.82, 1], [36, -36]);
  const heroRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const blobY1 = useTransform(heroProgress, [0, 1], [0, 64]);
  const blobY2 = useTransform(heroProgress, [0, 1], [0, -48]);
  const [showIntro, setShowIntro] = useState(
    () =>
      !(
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ),
  );

  useEffect(() => {
    if (!showIntro) return;
    const t = window.setTimeout(() => setShowIntro(false), 1250);
    return () => window.clearTimeout(t);
  }, [showIntro]);

  useEffect(() => {
    if (!finePointer) return;
    const onMove = (e: PointerEvent) => {
      const el = (e.target as HTMLElement | null)?.closest?.(
        ".spot-glow",
      ) as HTMLElement | null;
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [finePointer]);

  const handleHeroPointer = (e: React.PointerEvent<HTMLElement>) => {
    if (!finePointer || !heroGlowRef.current) return;
    const r = e.currentTarget.getBoundingClientRect();
    heroGlowRef.current.style.background = `radial-gradient(560px circle at ${e.clientX - r.left}px ${e.clientY - r.top}px, rgba(255,255,255,0.075), transparent 65%)`;
  };

  useEffect(() => {
    const hoverQuery = window.matchMedia("(hover: none), (pointer: coarse)");
    const pointerQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncPrefs = () => {
      setIsTouchOrReduced(hoverQuery.matches || motionQuery.matches);
      setFinePointer(pointerQuery.matches);
    };
    syncPrefs();
    hoverQuery.addEventListener("change", syncPrefs);
    pointerQuery.addEventListener("change", syncPrefs);
    motionQuery.addEventListener("change", syncPrefs);
    return () => {
      hoverQuery.removeEventListener("change", syncPrefs);
      pointerQuery.removeEventListener("change", syncPrefs);
      motionQuery.removeEventListener("change", syncPrefs);
    };
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 750);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionQuery.matches) return;

    const lenis = new Lenis({
      duration: 1.0,
      smoothWheel: true,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    const formatWib = () => {
      try {
        return new Intl.DateTimeFormat("en-GB", {
          timeZone: "Asia/Jakarta",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(new Date());
      } catch {
        return "08:00";
      }
    };
    setWibTime(formatWib());
    const id = window.setInterval(() => setWibTime(formatWib()), 30000);
    return () => window.clearInterval(id);
  }, []);

  const anyModalOpen = Boolean(activeStudy) || contactOpen || resumeOpen || commandOpen;

  useEffect(() => {
    if (!anyModalOpen) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = previousOverflow;
      if (previouslyFocused && typeof previouslyFocused.focus === "function") {
        previouslyFocused.focus({ preventScroll: true });
      }
    };
  }, [anyModalOpen]);

  useEffect(() => {
    if (!toastMsg) return;
    const t = window.setTimeout(() => setToastMsg(null), 2800);
    return () => window.clearTimeout(t);
  }, [toastMsg]);

  const showToast = (msg: string) => setToastMsg(msg);

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(EMAIL_ADDRESS);
      } else {
        const tmp = document.createElement("textarea");
        tmp.value = EMAIL_ADDRESS;
        tmp.setAttribute("readonly", "");
        tmp.style.position = "fixed";
        tmp.style.opacity = "0";
        document.body.appendChild(tmp);
        tmp.select();
        document.execCommand("copy");
        document.body.removeChild(tmp);
      }
      setCopiedEmail(true);
      showToast(lang === "id" ? "Email K3 tersalin ke clipboard" : "HSE email copied to clipboard");
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      showToast(EMAIL_ADDRESS);
    }
  };

  const scrollToSection = (id: string) => {
    if (id === "top") {
      window.scrollTo({ top: 0, behavior: isTouchOrReduced ? "auto" : "smooth" });
      return;
    }
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: isTouchOrReduced ? "auto" : "smooth", block: "start" });
    }
  };

  const navLinks: NavItem[] = [
    { id: "kredensial", label: { id: "Kredensial", en: "Credentials" } },
    { id: "lapangan", label: { id: "Lapangan", en: "Field" } },
    { id: "tools-k3", label: { id: "Tools K3", en: "Tools K3" } },
    { id: "prototipe", label: { id: "Prototipe", en: "Prototypes" } },
    { id: "karya", label: { id: "Studi Kasus", en: "Case Studies" } },
    { id: "profil", label: { id: "Rekam K3", en: "Track Record" } },
    { id: "sistem", label: { id: "Alur K3", en: "Process" } },
  ];

  const railSections: RailSection[] = useMemo(
    () => [
      { id: "keahlian", label: lang === "id" ? "Keahlian Menonjol" : "Signature Skill" },
      { id: "kredensial", label: lang === "id" ? "Kredensial" : "Credentials" },
      { id: "angka", label: lang === "id" ? "Rekam Angka" : "Numbers" },
      { id: "lapangan", label: lang === "id" ? "Lapangan" : "Field" },
      { id: "senter", label: lang === "id" ? "Senter Inspeksi" : "Inspection Torch" },
      { id: "lapis", label: lang === "id" ? "Lapis Kendali" : "Control Layers" },
      { id: "tools-k3", label: "Tools K3" },
      { id: "prototipe", label: lang === "id" ? "Prototipe HSE" : "HSE Prototypes" },
      { id: "karya", label: lang === "id" ? "Studi Kasus" : "Case Studies" },
      { id: "profil", label: lang === "id" ? "Rekam K3" : "Track Record" },
      { id: "sistem", label: lang === "id" ? "Alur K3" : "Process" },
      { id: "lembar", label: lang === "id" ? "Lembar Teknis" : "Tech Sheet" },
      { id: "tanya", label: lang === "id" ? "Tanya-Jawab" : "Q&A" },
      { id: "faq", label: "FAQ" },
    ],
    [lang],
  );

  const handleSelectHeroScenario = (idx: number) => {
    setScenarioIdx(idx);
    scrollToSection("sistem");
  };

  const toggleGate = (idx: number) => {
    const activeScId = SHOWCASE_SCENARIOS[scenarioIdx]?.id ?? "ibpr-field";
    const key = `${activeScId}-${idx}`;
    setCheckedGates((prev) => ({
      ...prev,
      [key]: prev[key] === undefined ? false : !prev[key],
    }));
  };

  // Interactive Signature Smoked Glass Checklist Items (Visual match to Reference UI!)
  const glassWidgetItems = useMemo(() => {
    const hseList = [
      { id: "h1", label: lang === "id" ? "Sertifikasi AK3U Kemenaker RI" : "AK3U Kemenaker Certification", target: "kredensial" },
      { id: "h2", label: lang === "id" ? "Audit SMK3 PP 50/2012 & P2K3" : "SMK3 PP 50/2012 & P2K3 Audit", target: "kredensial" },
      { id: "h3", label: lang === "id" ? "Kendali Izin Kerja PTW & LOTO" : "High-Risk PTW & LOTO Control", target: "karya" },
      { id: "h4", label: lang === "id" ? "Matriks Risiko IBPR / HIRADC 5×5" : "5×5 IBPR / HIRADC Risk Matrix", target: "tools-k3" },
      { id: "h5", label: lang === "id" ? "Kalkulator Statistik PER.03/MEN/1998" : "PER.03/MEN/1998 FR/SR Engine", target: "tools-k3" },
      { id: "h6", label: lang === "id" ? "Inspeksi Shift 17 Titik & P2H Alat" : "17-Pt Daily Patrol & P2H Fleet", target: "sistem" },
      { id: "h7", label: lang === "id" ? "Senter Inspeksi Bahaya" : "Hazard Inspection Torch", target: "senter" },
      { id: "h8", label: lang === "id" ? "Hirarki Lapis Kendali Risiko" : "Risk Control Hierarchy Stack", target: "lapis" },
      { id: "h9", label: lang === "id" ? "Lembar Teknis K3 Monokrom" : "Monochrome K3 Technical Sheet", target: "lembar" },
      { id: "h10", label: lang === "id" ? "Ringkas CV 1 Halaman Siap Cetak" : "Printable 1-Page HRD Brief", action: () => setResumeOpen(true) },
      { id: "h8", label: lang === "id" ? "Rekam Jejak Angka K3" : "Track Record in Numbers", target: "angka" },
      { id: "h9", label: lang === "id" ? "Tanya-Jawab Rekruter & K3" : "Recruiter & K3 Q&A", target: "tanya" },
    ];
    const toolsList = [
      { id: "t1", label: lang === "id" ? "Galeri Asli 4K (Dark & Light Mode)" : "Authentic 4K Gallery (Dark & Light)", target: "tools-k3" },
      { id: "t2", label: lang === "id" ? "Gauge Skor Kesiapan K3 (+25 PTS)" : "Safety Readiness Gauge (+25 PTS)", target: "tools-k3" },
      { id: "t3", label: lang === "id" ? "Kanban Temuan Bahaya CAPA" : "CAPA Findings Kanban Tracker", target: "tools-k3" },
      { id: "t4", label: lang === "id" ? "Register APAR PER.04/MEN/1980" : "PER.04/MEN/1980 APAR Expiry Log", target: "tools-k3" },
      { id: "t5", label: lang === "id" ? "Otomasi RKS & SOP via Python AI" : "Python + LLM Spec Clause Auditor", target: "sistem" },
      { id: "t6", label: lang === "id" ? "Perpustakaan 27 Regulasi RI" : "27 Indonesian K3 Laws Indexed", target: "tools-k3" },
      { id: "t7", label: lang === "id" ? "Ekspor Laporan P2K3 Excel & PDF" : "P2K3 Management PDF/Excel Export", target: "tools-k3" },
    ];
    const base = heroMode === "hse" ? hseList : toolsList;
    if (!heroFilter.trim()) return base;
    return base.filter((i) => i.label.toLowerCase().includes(heroFilter.toLowerCase()));
  }, [heroMode, heroFilter, lang]);

  return (
    <MotionConfig reducedMotion="user">
      <div
        id="top"
        className="bg-obsidian-silk relative min-h-screen text-[#FFF9FA] selection:bg-[#7E3546]/45 selection:text-[#F6ECEE]"
      >
        <AnimatePresence>{showIntro && <IntroSplash />}</AnimatePresence>

        {/* Keyboard-only shortcut past the floating navbar */}
        <a href="#main" className="skip-link">
          {lang === "id" ? "Lewati ke konten utama" : "Skip to main content"}
        </a>

        {/* Subtle Film Grain Dithering Preventing Silk Gradient Banding */}
        <div aria-hidden="true" className="silk-noise-overlay pointer-events-none fixed inset-0 z-0" />

        {/* FLOATING GARNET GLASS CAPSULE NAVBAR */}
        <Navbar
          lang={lang}
          onChangeLang={setLang}
          navLinks={navLinks}
          onNavigate={scrollToSection}
          onOpenContact={() => setContactOpen(true)}
          onOpenResume={() => setResumeOpen(true)}
          onOpenCommand={() => setCommandOpen(true)}
        />

        <a
          href="#main"
          className="pressable sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:inline-flex focus:min-h-[40px] focus:items-center focus:rounded-[10px] focus:bg-white focus:px-4 focus:text-sm focus:font-semibold focus:text-[#09090B]"
        >
          {lang === "id" ? "Lewati ke konten utama" : "Skip to main content"}
        </a>

        <SectionRail
          sections={railSections}
          ariaLabel={lang === "id" ? "Navigasi bagian halaman" : "Page section navigation"}
        />

        <main
          id="main"
          tabIndex={-1}
          className="relative z-10 mx-auto w-full max-w-[1160px] overflow-x-clip px-4 pt-4 focus:outline-none sm:px-6 sm:pt-8 lg:px-8 lg:pt-12"
        >
          {/* SECTION 1: EDITORIAL HERO + SIGNATURE GARNET LIQUID GLASS WIDGET */}
          <section ref={heroRef} aria-labelledby="hero-heading" className="relative" onPointerMove={handleHeroPointer}>
            <motion.div aria-hidden="true" style={{ y: blobY1 }} className="pointer-events-none absolute top-[-90px] left-[-120px] h-[340px] w-[340px]">
              <div className="aurora-blob inset-0 h-full w-full bg-white/[0.055]" />
            </motion.div>
            <motion.div aria-hidden="true" style={{ y: blobY2 }} className="pointer-events-none absolute top-[150px] right-[-110px] h-[300px] w-[300px]">
              <div className="aurora-blob inset-0 h-full w-full bg-white/[0.04]" style={{ animationDelay: "-6s" }} />
            </motion.div>
            <div ref={heroGlowRef} aria-hidden="true" className="pointer-events-none absolute inset-0 z-0" />
            <div className="relative z-10 grid items-center gap-6 lg:grid-cols-12 lg:gap-12">
              {/* Left Editorial Copy (7 Cols) */}
              <div className="min-w-0 lg:col-span-7">
                <BlurFade delay={0.05} offset={10}>
                <div className="inline-flex items-center gap-2 rounded-[10px] border border-[#D5A7B1]/28 bg-[#59202F]/40 px-3 py-1 text-[11px] font-medium text-[#F6ECEE] backdrop-blur-md sm:px-3.5 sm:py-1.5 sm:text-xs">
                  <Award className="h-3.5 w-3.5 shrink-0 text-[#D5A7B1]" strokeWidth={2} />
                  <span>
                    {lang === "id"
                      ? "Ahli K3 Umum (AK3U) Kemenaker RI · Mutiara Mutu Sertifikasi"
                      : "AK3U Kemenaker RI Certified · Mutiara Mutu Sertifikasi"}
                  </span>
                </div>
                </BlurFade>

                <BlurFade delay={0.13} offset={12}>
                <h1
                  id="hero-heading"
                  className="mt-4 text-[1.95rem] font-normal leading-[1.1] tracking-[-0.035em] text-[#E2C2CA] [text-wrap:balance] sm:mt-5 sm:text-5xl lg:text-[3.4rem]"
                >
                  {lang === "id" ? (
                    <>
                      <strong className="font-bold text-[#FFF9FA]">Keselamatan Kerja</strong> Terukur.{" "}
                      <span
                        aria-hidden="true"
                        className="mx-1 inline-flex h-9 w-9 -translate-y-0.5 -rotate-3 items-center justify-center rounded-xl border border-[#FFF9FA]/45 bg-[#F6ECEE] text-[#7E3546] shadow-beautiful-md align-middle sm:h-11 sm:w-11 sm:-translate-y-1 sm:rounded-[8px]"
                      >
                        <ShieldCheck className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={2.2} />
                      </span>{" "}
                      Standar <strong className="font-bold text-[#FFF9FA]">HSE Universal</strong>
                    </>
                  ) : (
                    <>
                      <strong className="font-bold text-[#FFF9FA]">Measurable</strong> Workplace Safety.{" "}
                      <span
                        aria-hidden="true"
                        className="mx-1 inline-flex h-9 w-9 -translate-y-0.5 -rotate-3 items-center justify-center rounded-xl border border-[#FFF9FA]/45 bg-[#F6ECEE] text-[#7E3546] shadow-beautiful-md align-middle sm:h-11 sm:w-11 sm:-translate-y-1 sm:rounded-[8px]"
                      >
                        <ShieldCheck className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={2.2} />
                      </span>{" "}
                      Higher <strong className="font-bold text-[#FFF9FA]">HSE Standards</strong>
                    </>
                  )}
                </h1>
                </BlurFade>

                <BlurFade delay={0.21} offset={10}>
                <p className="mt-3 max-w-[56ch] text-sm leading-relaxed text-[#E2C2CA] [text-wrap:pretty] sm:mt-4 sm:text-base">
                  {lang === "id"
                    ? "Ahmad Rizki Syah Putra, S.T. — Ahli K3 Umum & fullstack developer. S1 Teknik Sipil dengan kompetensi IBPR/HIRADC, Izin Kerja (PTW), dan audit SMK3 PP 50/2012, sekaligus pencipta platform Tools K3 (18 modul) dan 6 prototipe tools HSE interaktif untuk digitalisasi keselamatan kerja."
                    : "Ahmad Rizki Syah Putra, B.Eng. — HSE specialist and fullstack developer uniting HIRADC risk engineering, high-risk PTW governance, SMK3 PP 50/2012 audits, the self-built 18-module Tools K3 platform, and six interactive HSE tool prototypes."}
                </p>
                </BlurFade>


                <BlurFade delay={0.25} offset={10}>
                {/* Strip Skill Menonjol — HSE x Fullstack */}
                <ul className="mt-4 flex flex-wrap gap-1.5" aria-label={lang === "id" ? "Keahlian menonjol" : "Standout skills"}>
                  {(lang === "id"
                    ? ["IBPR / HIRADC", "SMK3 PP 50/2012", "Izin Kerja (PTW)", "React · TypeScript", "Supabase · Vercel", "Digitalisasi K3"]
                    : ["HIRADC Risk", "SMK3 PP 50/2012", "Permit to Work", "React · TypeScript", "Supabase · Vercel", "HSE Digitalisation"]
                  ).map((skill) => (
                    <li key={skill} className="rounded-[6px] border border-[#D5A7B1]/22 bg-[#59202F]/40 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#EAD7DC]">
                      {skill}
                    </li>
                  ))}
                </ul>
                </BlurFade>

                <BlurFade delay={0.29} offset={10}>
                {/* High-Contrast Garnet Pearl CTA Row — Full thumb comfort on mobile */}
                <div className="mt-5 flex flex-col gap-2.5 sm:mt-6 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
                  <Magnet magnetStrength={0.14} maxOffset={5} disabled={isTouchOrReduced}>
                    <button
                      type="button"
                      onClick={() => setContactOpen(true)}
                      className="pressable btn-bordeaux-pearl inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-[10px] px-6 text-sm font-semibold sm:w-auto"
                    >
                      <span>{lang === "id" ? "Jadwalkan Wawancara" : "Schedule Interview"}</span>
                      <ArrowUpRight className="h-4 w-4" strokeWidth={2.1} />
                    </button>
                  </Magnet>

                  <div className="grid grid-cols-2 gap-2 sm:flex sm:items-center sm:gap-3">
                    <a
                      href="#tools-k3"
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToSection("tools-k3");
                      }}
                      className="pressable glass-pill-dark btn-shine inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-[10px] px-3 text-xs font-medium sm:min-h-[46px] sm:px-5 sm:text-sm"
                    >
                      <Layers className="h-4 w-4 shrink-0 text-[#D5A7B1]" strokeWidth={1.85} />
                      <span className="truncate">{lang === "id" ? "Galeri 4K" : "4K Screens"}</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => setResumeOpen(true)}
                      className="pressable glass-pill-dark btn-shine inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-[10px] px-3 text-xs font-medium sm:min-h-[46px] sm:px-5 sm:text-sm"
                    >
                      <FileText className="h-4 w-4 shrink-0 text-[#D5A7B1]" strokeWidth={1.85} />
                      <span className="truncate">{lang === "id" ? "Ringkas CV" : "HRD Brief"}</span>
                    </button>
                  </div>
                </div>

                </BlurFade>

                <BlurFade delay={0.37} offset={10} inView>
                {/* Hairline Divided Credential Strip */}
                <div className="mt-6 grid grid-cols-3 divide-x divide-[#D5A7B1]/20 border-t border-[#D5A7B1]/20 pt-4 sm:mt-8 sm:pt-5">
                  <div className="pr-3">
                    <div className="font-mono text-lg font-bold tabular-nums text-[#F6ECEE] sm:text-xl">
                      <NumberTicker value={18} /> Modul
                    </div>
                    <div className="mt-0.5 text-[11px] text-[#DEBAC2]">
                      {lang === "id" ? "Sistem Tools K3" : "Tools K3 Suite"}
                    </div>
                  </div>
                  <div className="px-3">
                    <div className="font-mono text-lg font-bold tabular-nums text-[#F6ECEE] sm:text-xl">
                      <NumberTicker value={27} /> Hukum
                    </div>
                    <div className="mt-0.5 text-[11px] text-[#DEBAC2]">
                      {lang === "id" ? "Regulasi Kemnaker" : "Statutory Laws"}
                    </div>
                  </div>
                  <div className="pl-3">
                    <div className="font-mono text-lg font-bold tabular-nums text-[#F6ECEE] sm:text-xl">
                      Zero Harm
                    </div>
                    <div className="mt-0.5 text-[11px] text-[#DEBAC2]">
                      {lang === "id" ? "Siap Lintas Sektor" : "Cross-Industry Ready"}
                    </div>
                  </div>
                </div>
                </BlurFade>
              </div>

              {/* Right Column (5 Cols): Signature Garnet Liquid Glass Widget */}
              <div className="min-w-0 lg:col-span-5">
                <Parallax speed={0.035} max={12} mobileMax={5}>
                <BlurFade delay={0.24} offset={14}>
                <GlassSurface
                  showHandleDots
                  statusPill={
                    lang === "id"
                      ? `AK3U Siap HSE · ${wibTime || "08:00"} WIB`
                      : `AK3U Open HSE · ${wibTime || "08:00"} WIB`
                  }
                  className="mx-auto max-w-[420px] lg:max-w-none"
                >
                  {/* Profile Header Strip seamlessly anchored at top */}
                  <div className="mb-3 flex items-center gap-3 px-2 pt-0.5">
                    <div className="h-12 w-12 shrink-0 overflow-hidden rounded-[8px] border border-[#D5A7B1]/35 bg-[#260C14] shadow-sm">
                      <img
                        src="/images/ahmad-hse-front.webp?v=studio2"
                        alt="Ahmad Rizki Syah Putra, S.T."
                        width={682}
                        height={1024}
                        className="h-full w-full scale-125 object-cover object-[50%_18%]"
                        loading="eager"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-sm font-semibold text-[#FFF9FA]">
                        Ahmad Rizki Syah Putra, S.T.
                      </div>
                      <div className="truncate text-xs text-[#D5A7B1]">
                        S1 Teknik Sipil · Tuban &amp; Surabaya
                      </div>
                    </div>
                  </div>

                  {/* Garnet Pearl Pill Toggle + Plus Circle Action */}
                  <div className="mb-3.5 flex items-center justify-center gap-2">
                    <button
                      type="button"
                      onClick={() => setHeroMode((m) => (m === "hse" ? "tools" : "hse"))}
                      className="pressable btn-bordeaux-pearl inline-flex h-9 items-center gap-1.5 rounded-[10px] px-4 text-xs font-semibold"
                    >
                      <span>{heroMode === "hse" ? "Kompetensi K3" : "Modul Tools K3"}</span>
                      <ChevronUp
                        className={`h-3.5 w-3.5 transition-transform duration-200 ${
                          heroMode === "tools" ? "rotate-180" : ""
                        }`}
                        strokeWidth={2.2}
                      />
                    </button>

                    <button
                      type="button"
                      onClick={() => setResumeOpen(true)}
                      title={lang === "id" ? "Buka Ringkasan CV" : "Open HRD Brief"}
                      aria-label={lang === "id" ? "Buka Ringkasan CV" : "Open HRD Brief"}
                      className="pressable glass-pill-dark flex h-9 w-9 items-center justify-center rounded-full"
                    >
                      <Plus className="h-4 w-4 text-[#F6ECEE]" strokeWidth={2} />
                    </button>
                  </div>

                  {/* Concentric Inner Dark Recessed Glass Panel */}
                  <GlassSurface variant="inner" className="p-3.5 sm:p-4">
                    {/* Recessed Dark Search Field */}
                    <div className="flex items-center gap-2 rounded-[10px] border border-[#D5A7B1]/20 bg-[#1B070D]/75 px-3.5 py-2 shadow-inner">
                      <input
                        type="text"
                        value={heroFilter}
                        onChange={(e) => setHeroFilter(e.target.value)}
                        placeholder={lang === "id" ? "Cari kompetensi K3..." : "Search capabilities..."}
                        aria-label="Filter capabilities"
                        className="w-full bg-transparent text-base text-[#FFF9FA] placeholder-[#BA8693] focus:outline-none sm:text-xs"
                      />
                      <Search className="h-3.5 w-3.5 shrink-0 text-[#D5A7B1]" strokeWidth={1.85} />
                    </div>

                    {/* Interactive Checklist Rows with Garnet Play Circles & Soft Alpha Bottom Fade */}
                    <div className="mask-fade-bottom mt-3 max-h-[248px] space-y-1.5 overflow-hidden">
                      {glassWidgetItems.map((item) => {
                        const rowClass =
                          "pressable group flex min-h-[34px] w-full items-center justify-between gap-2 rounded-xl px-2 py-1 text-left transition-colors hover:bg-[#59202F]/35";
                        const target = "target" in item ? item.target : null;
                        const rowInner = (
                          <>
                            <span className="truncate text-xs font-normal text-[#EAD7DC] group-hover:text-[#FFF9FA]">
                              {item.label}
                            </span>
                            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#F6ECEE] text-[#2A0E16] transition-all group-hover:scale-105 group-hover:bg-[#7E3546] group-hover:text-white">
                              <Play className="ml-0.5 h-2.5 w-2.5 fill-current" />
                            </span>
                          </>
                        );
                        return target ? (
                          <a
                            key={item.id}
                            href={`#${target}`}
                            onClick={(e) => {
                              e.preventDefault();
                              scrollToSection(target);
                            }}
                            className={rowClass}
                          >
                            {rowInner}
                          </a>
                        ) : (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => {
                              if ("action" in item && item.action) item.action();
                            }}
                            className={rowClass}
                          >
                            {rowInner}
                          </button>
                        );
                      })}
                    </div>
                  </GlassSurface>
                </GlassSurface>
                </BlurFade>
                </Parallax>
              </div>
            </div>

            {/* 3-Card Swipeable / Grid Showcase Row */}
            <BlurFade inView delay={0.08} offset={16}>
              <HeroBentoVisuals lang={lang} onSelectScenario={handleSelectHeroScenario} />
            </BlurFade>
          </section>

          {/* PITA TIPOGRAFI BESAR — identitas K3 */}
          <div aria-hidden="true" className="mt-12 overflow-hidden border-y border-white/8 py-5 md:mt-16">
            <Marquee className="[--duration:24s] [--gap:2.75rem]">
              {["Zero Harm", "Safety First", "IBPR · HIRADC", "SMK3 PP 50/2012", "Zero Accident"].map(
                (w, i) => (
                  <span
                    key={w}
                    className={`font-sans text-5xl font-bold tracking-[-0.02em] uppercase sm:text-6xl lg:text-7xl ${
                      i % 2 ? "text-outline" : "text-white/90"
                    }`}
                  >
                    {w}
                  </span>
                ),
              )}
            </Marquee>
          </div>

          {/* CONTINUOUS REGULATORY STANDARDS MARQUEE RIBBON */}
          <div className="glass-obsidian relative mt-14 overflow-hidden rounded-[8px] py-3 md:mt-16">
            <BorderBeam size={90} duration={9} colorFrom="rgba(255,255,255,0.95)" colorTo="rgba(255,255,255,0.05)" />
            <Marquee pauseOnHover className="[--duration:38s] [--gap:2.25rem]">
              {MARQUEE_SAFETY_STANDARDS.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-5 font-mono text-xs font-medium tracking-wide text-[#EAD7DC] uppercase"
                >
                  <span>{item}</span>
                  <span aria-hidden="true" className="h-1 w-1 rounded-full bg-[#D5A7B1]" />
                </div>
              ))}
            </Marquee>
          </div>

          {/* SECTION 1B: KEAHLIAN MENONJOL — PEMBUATAN TOOLS K3 */}
          <BlurFade inView offset={18}>
            <SignatureSkillSection lang={lang} onExplore={scrollToSection} />
          </BlurFade>

          {/* SECTION 2: KREDENSIAL RESMI + FLEKSIBILITAS LINTAS SEKTOR HRD */}
          <BlurFade inView offset={18}>
            <CredentialsSection
              lang={lang}
              onExploreTools={() => scrollToSection("tools-k3")}
              onOpenResume={() => setResumeOpen(true)}
            />
          </BlurFade>

          {/* SECTION 3: REKAM JEJAK ANGKA (METRIK ANIMASI) */}
          <BlurFade inView offset={18}>
            <MetricsBand lang={lang} />
          </BlurFade>

          {/* SECTION 4: MATRIX KEPATUHAN & BENTO 2+3 ASIMETRIS */}
          <BlurFade inView offset={18}>
            <CapabilitiesBentoGrid
              lang={lang}
              onContact={() => setContactOpen(true)}
              onInspectCases={() => scrollToSection("karya")}
            />
          </BlurFade>

          {/* SECTION 5: DOKUMENTASI LAPANGAN ASLI (FOTO AKTUAL) */}
          <Suspense fallback={<div aria-hidden="true" className="mt-14 min-h-[460px] sm:mt-24" />}>
            <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.55, ease: "easeOut" }}>
              <FieldGallery lang={lang} />
            </motion.div>
          </Suspense>

          {/* SECTION 6: SENTER INSPEKSI — LEMBAR BAHYA YANG DISOROT KURSOR */}
          <Suspense fallback={<div aria-hidden="true" className="mt-16 min-h-[620px] md:mt-24" />}>
            <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.55, ease: "easeOut" }}>
              <SpotlightInspection lang={lang} finePointer={finePointer} />
            </motion.div>
          </Suspense>

          {/* SECTION 7: TUMPUKAN LAPIS KENDALI RISIKO (STICKY STACKING) */}
          <Suspense fallback={<div aria-hidden="true" className="mt-16 min-h-[520px] md:mt-24" />}>
            <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.55, ease: "easeOut" }}>
              <ControlStack lang={lang} />
            </motion.div>
          </Suspense>

          {/* SECTION 8: DUAL-THEME 4K TOOLS K3 GALERI + LIVE SIMULATOR */}
          <Suspense fallback={<div aria-hidden="true" className="mt-14 min-h-[560px] sm:mt-24" />}>
            <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.55, ease: "easeOut" }}>
              <ToolsK3Showcase lang={lang} />
            </motion.div>
          </Suspense>

          {/* SECTION 8B: ENAM PROTOTIPE TOOLS HSE */}
          <Suspense fallback={<div aria-hidden="true" className="mt-14 min-h-[560px] sm:mt-24" />}>
            <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.55, ease: "easeOut" }}>
              <PrototipeSection lang={lang} />
            </motion.div>
          </Suspense>

          {/* SECTION 9: SELECTED UNIVERSAL HSE CASE STUDIES */}
          <BlurFade inView offset={18}>
            <CaseStudiesSection lang={lang} finePointer={finePointer} onOpenStudy={setActiveStudy} />
          </BlurFade>

          {/* SECTION 10: HORIZONTAL VERIFICATION CAROUSEL (Embla) */}
          <BlurFade inView offset={18}>
            <EndorsementCarousel lang={lang} wibTime={wibTime} />
          </BlurFade>

          {/* SECTION 11: 4-STAGE ZIG-ZAG RISK DELIVERY PROCESS TIMELINE */}
          <BlurFade inView offset={18}>
            <ProcessTimelineVisuals
              lang={lang}
              scenarioIdx={scenarioIdx}
              onSelectScenario={setScenarioIdx}
              checkedGates={checkedGates}
              onToggleGate={toggleGate}
            />
          </BlurFade>

          {/* SECTION 12: LEMBAR TEKNIS MONOKROM (BLUEPRINT SHEET) */}
          <Suspense fallback={<div aria-hidden="true" className="mt-16 min-h-[380px] md:mt-24" />}>
            <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.55, ease: "easeOut" }}>
              <TechSheet lang={lang} />
            </motion.div>
          </Suspense>

          {/* SECTION 13: KONSOL TANYA-JAWAB REKRUTER (HERO_QUERIES) */}
          <Suspense fallback={<div aria-hidden="true" className="mt-16 min-h-[520px] md:mt-24" />}>
            <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.55, ease: "easeOut" }}>
              <QueryConsole lang={lang} onContact={() => setContactOpen(true)} />
            </motion.div>
          </Suspense>

          {/* SECTION 14: HAIRLINE FAQ ACCORDION */}
          <section id="faq" className="mx-auto mt-16 max-w-3xl scroll-mt-24 md:mt-28">
            <div className="text-center">
              <h2 className="text-2xl font-normal tracking-[-0.03em] text-[#E2C2CA] sm:text-3xl">
                {lang === "id" ? (
                  <>
                    Kualifikasi, <strong className="font-semibold text-[#FFF9FA]">Fleksibilitas &amp; Penempatan</strong>
                  </>
                ) : (
                  <>
                    Qualifications &amp; <strong className="font-semibold text-[#FFF9FA]">Role Readiness</strong>
                  </>
                )}
              </h2>
            </div>

            <div className="glass-obsidian mt-8 divide-y divide-[#D5A7B1]/16 overflow-hidden rounded-[10px] px-5 sm:px-7">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q.id}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="pressable flex min-h-[60px] w-full items-center justify-between gap-4 py-4 text-left text-sm font-medium text-[#FFF9FA] hover:text-[#F6ECEE] sm:text-base"
                    >
                      <span>{item.q[lang]}</span>
                      <span
                        aria-hidden="true"
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-mono text-xs transition-colors ${
                          isOpen
                            ? "bg-[#F6ECEE] text-[#2A0E16]"
                            : "border border-[#D5A7B1]/25 bg-[#59202F]/40 text-[#F6ECEE]"
                        }`}
                      >
                        {isOpen ? "−" : "+"}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.22, ease: EASE_EXPO }}
                          className="overflow-hidden"
                        >
                          <p className="pb-5 text-sm leading-relaxed text-[#DEBAC2]">
                            {item.a[lang]}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </section>
        </main>

        {/* SECTION 15: CLOSING BORDEAUX SILK STUDIO CTA + 4-COL FOOTER + TRANSPARENT WATERMARK */}
        <footer className="bg-silk-sheen-panel relative mt-20 overflow-hidden border-t border-[#D5A7B1]/18 pt-20 pb-[env(safe-area-inset-bottom,0px)] md:mt-24">
          <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
            <Parallax speed={0.03} max={10} mobileMax={0} className="mx-auto max-w-xl text-center">
              <h2 className="text-3xl font-normal tracking-[-0.03em] text-[#E2C2CA] [text-wrap:balance] sm:text-4xl">
                {lang === "id" ? (
                  <>
                    Siap menjaga budaya K3 perusahaan Anda tetap{" "}
                    <strong className="font-semibold text-[#FFF9FA]">unggul dan terukur</strong>
                  </>
                ) : (
                  <>
                    Ready to elevate workplace safety and{" "}
                    <strong className="font-semibold text-[#FFF9FA]">measurable compliance</strong>
                  </>
                )}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#DEBAC2]">
                {lang === "id"
                  ? "Tersedia untuk peran HSE / K3 Officer, Safety Supervisor, SMK3 Compliance, dan Digital HSE Specialist di seluruh Indonesia."
                  : "Available for HSE Officer, Safety Supervisor, SMK3 Compliance, and Digital HSE placements nationwide."}
              </p>

              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setContactOpen(true)}
                  className="pressable btn-bordeaux-pearl inline-flex min-h-[46px] items-center gap-2 rounded-[10px] px-6 text-sm font-semibold"
                >
                  <span>{lang === "id" ? "Hubungi Ahmad Rizki" : "Book a Strategy Call"}</span>
                  <ArrowUpRight className="h-4 w-4" strokeWidth={2.1} />
                </button>
                <button
                  type="button"
                  onClick={() => setResumeOpen(true)}
                  className="pressable glass-pill-dark btn-shine inline-flex min-h-[46px] items-center gap-1.5 rounded-[10px] px-5 text-sm font-medium"
                >
                  <FileText className="h-4 w-4 text-[#D5A7B1]" strokeWidth={1.85} />
                  <span>{lang === "id" ? "Ringkas CV HRD" : "HRD Brief"}</span>
                </button>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pressable glass-pill-dark btn-shine inline-flex min-h-[46px] items-center rounded-[10px] px-5 text-sm font-medium"
                >
                  WhatsApp
                </a>
              </div>
            </Parallax>

            <div className="mt-14 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-[#D5A7B1]/18 pt-10 text-xs text-[#DEBAC2] sm:mt-16 lg:grid-cols-[1.25fr_0.65fr_0.95fr_1.15fr]">
              <div className="col-span-2 lg:col-span-1">
                <div className="flex items-center gap-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-[#F6ECEE] to-[#D5A7B1] font-mono text-[11px] font-bold text-[#2A0E16]">
                    AR
                  </span>
                  <span className="text-sm font-semibold text-[#FFF9FA]">Ahmad Rizki Syah Putra, S.T.</span>
                </div>
                <p className="mt-2.5 leading-relaxed text-[#DEBAC2]">
                  {lang === "id"
                    ? "Ahli K3 Umum (AK3U) Kemenaker RI — PJK3 Mutiara Mutu Sertifikasi · S1 Teknik Sipil (Okt 2026) · Domisili Tuban & Surabaya."
                    : "AK3U Kemenaker RI — PJK3 Mutiara Mutu Sertifikasi · B.Eng. Civil Engineering (Oct 2026) · Tuban & Surabaya."}
                </p>
                <div className="mt-3 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="pressable glass-pill-dark inline-flex min-h-[34px] items-center gap-1.5 rounded-[10px] px-3 font-mono text-[11px] font-medium"
                  >
                    {copiedEmail ? (
                      <Check className="h-3.5 w-3.5 text-[#F6ECEE]" />
                    ) : (
                      <Copy className="h-3.5 w-3.5 text-[#D5A7B1]" />
                    )}
                    <span>{copiedEmail ? (lang === "id" ? "Tersalin" : "Copied") : "Copy Email"}</span>
                  </button>
                </div>
              </div>

              <div>
                <div className="font-semibold text-[#FFF9FA]">
                  {lang === "id" ? "Navigasi" : "Navigation"}
                </div>
                <ul className="mt-3 space-y-2">
                  {navLinks.map((n) => (
                    <li key={n.id}>
                      <button
                        type="button"
                        onClick={() => scrollToSection(n.id)}
                        className="hover:text-[#F6ECEE]"
                      >
                        {n.label[lang]}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <div className="font-semibold text-[#FFF9FA]">
                  {lang === "id" ? "Kompetensi K3" : "Safety Scope"}
                </div>
                <ul className="mt-3 space-y-2">
                  <li>AK3U Kemenaker RI (MMS)</li>
                  <li>Platform Web Tools K3 (18 Modul)</li>
                  <li>HIRADC, JSA &amp; Izin Kerja PTW</li>
                  <li>PER.03/MEN/1998 &amp; Python AI</li>
                </ul>
              </div>

              <div className="col-span-2 lg:col-span-1">
                <div className="font-semibold text-[#FFF9FA]">
                  {lang === "id" ? "Kontak Langsung" : "Direct Contact"}
                </div>
                <ul className="mt-3 space-y-2 font-mono text-[11px]">
                  <li className="break-words sm:whitespace-nowrap text-[#F6ECEE]">{EMAIL_ADDRESS}</li>
                  <li>+62 895-2365-1632</li>
                  <li>Tuban &amp; Surabaya · Ready All Indonesia</li>
                </ul>
              </div>
            </div>
          </div>

          <div
            aria-hidden="true"
            className="mx-auto mt-10 max-w-[1260px] select-none overflow-hidden px-3 text-center"
          >
            <motion.div style={{ x: watermarkX, y: "18%" }} className="font-sans text-[14vw] font-bold leading-[0.78] tracking-[-0.045em] bg-gradient-to-t from-[#D5A7B1]/20 via-[#7E3546]/10 to-transparent bg-clip-text text-transparent sm:text-[13vw] lg:text-[9.25rem]">
              ahmad rizki
            </motion.div>
          </div>
        </footer>

        <div aria-hidden="true" className="h-16 lg:hidden" />

        {/* Subtle Top Return Pill (Accessible on both Mobile & Desktop after deep scroll) */}
        <AnimatePresence>
          {showScrollTop && (
            <motion.a
              href="#top"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.2, ease: EASE_EXPO }}
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("top");
              }}
              title={lang === "id" ? "Kembali ke Atas" : "Back to Top"}
              aria-label={lang === "id" ? "Kembali ke Atas" : "Back to Top"}
              className="pressable glass-pill-dark fixed right-4 bottom-[calc(max(1rem,env(safe-area-inset-bottom))+4.25rem)] z-30 flex h-11 w-11 items-center justify-center rounded-full shadow-beautiful-md backdrop-blur-xl sm:right-5 lg:bottom-5"
            >
              <ArrowUp className="h-4 w-4 text-[#F6ECEE]" strokeWidth={2} />
            </motion.a>
          )}
        </AnimatePresence>

        {/* Mobile CTA Dock — akses cepat HRD di ponsel & tablet kecil */}
        <AnimatePresence>
          {showScrollTop && (
            <motion.nav
              aria-label={lang === "id" ? "Aksi cepat" : "Quick actions"}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.22, ease: EASE_EXPO }}
              className="fixed inset-x-0 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-40 flex justify-center px-4 lg:hidden"
            >
              <div className="glass-obsidian flex items-center gap-1.5 rounded-[12px] p-1.5 shadow-beautiful-lg">
                <button
                  type="button"
                  onClick={() => setContactOpen(true)}
                  className="pressable inline-flex min-h-[42px] items-center gap-1.5 rounded-[10px] bg-white px-4 text-[13px] font-semibold whitespace-nowrap text-[#09090B] shadow-sm hover:bg-[#E4E4E7]"
                >
                  <span>{lang === "id" ? "Wawancara" : "Interview"}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.2} />
                </button>
                <button
                  type="button"
                  onClick={() => setResumeOpen(true)}
                  className="pressable glass-pill-dark inline-flex min-h-[42px] items-center gap-1.5 rounded-[10px] px-3.5 text-[13px] font-medium whitespace-nowrap"
                >
                  <FileText className="h-3.5 w-3.5" strokeWidth={1.85} />
                  <span>CV</span>
                </button>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pressable glass-pill-dark inline-flex min-h-[42px] items-center rounded-[10px] px-3.5 text-[13px] font-medium whitespace-nowrap"
                >
                  WhatsApp
                </a>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>

        {/* Toast Notification */}
        <AnimatePresence>
          {toastMsg && (
            <motion.div
              role="status"
              aria-live="polite"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.2, ease: EASE_EXPO }}
              className="glass-obsidian fixed right-4 bottom-20 z-50 rounded-[10px] px-4 py-2.5 font-mono text-xs font-medium text-[#F6ECEE] sm:right-6"
            >
              {toastMsg}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Modals — dimuat terpisah agar bundel awal tetap ringan */}
        <Suspense fallback={null}>
          <CaseStudyModal
          study={activeStudy}
          lang={lang}
          onClose={() => setActiveStudy(null)}
        />
        <ContactModal
          open={contactOpen}
          lang={lang}
          onClose={() => setContactOpen(false)}
          onToast={showToast}
        />
        <ResumeBriefModal
          open={resumeOpen}
          lang={lang}
          onClose={() => setResumeOpen(false)}
          onOpenContact={() => setContactOpen(true)}
        />
        <CommandPaletteModal
          open={commandOpen}
          lang={lang}
          onClose={() => setCommandOpen(false)}
          onNavigate={scrollToSection}
          onOpenResume={() => setResumeOpen(true)}
          onOpenContact={() => setContactOpen(true)}
          onCopyEmail={handleCopyEmail}
          />
        </Suspense>
      </div>
    </MotionConfig>
  );
}
