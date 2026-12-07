import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight, ShieldCheck } from "lucide-react";
import { VERIFICATION_HIGHLIGHTS, type Lang } from "@/data/portfolioData";

interface Props {
  lang: Lang;
  wibTime: string;
}

export function EndorsementCarousel({ lang, wibTime }: Props) {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    loop: true,
    dragFree: false,
  });
  const [selectedIndex, setSelectedIndex] = useState(0);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi, onSelect]);

  return (
    <section
      id="profil"
      aria-labelledby="verification-heading"
      className="glass-obsidian bg-silk-sheen-panel relative mt-16 scroll-mt-24 overflow-hidden rounded-[32px] py-12 sm:py-16 md:mt-24"
    >
      <div className="mx-auto max-w-[1140px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-black/55 py-1.5 pr-4 pl-2 backdrop-blur-md">
            <img
              src="/images/ahmad-studio.jpg"
              alt="Ahmad Rizki Syah Putra, S.T."
              width={320}
              height={400}
              className="h-8 w-8 rounded-full object-cover object-[50%_20%]"
              loading="lazy"
            />
            <span className="text-xs font-semibold text-white">
              Ahmad Rizki Syah Putra, S.T.
            </span>
            <span className="hidden text-white/25 sm:inline">|</span>
            <span className="hidden font-mono text-[11px] font-medium text-[#D4D4D8] sm:inline tabular-nums">
              {wibTime || "08:00"} WIB · Tuban &amp; Surabaya
            </span>
          </div>

          <h2
            id="verification-heading"
            className="mt-5 text-2xl font-normal tracking-[-0.03em] text-[#A1A1AA] sm:text-3xl"
          >
            {lang === "id" ? (
              <>
                Rekam <strong className="font-semibold text-white">Verifikasi &amp; Standar</strong> Kerja
              </>
            ) : (
              <>
                Verified <strong className="font-semibold text-white">Track Record &amp; HSE</strong> Principles
              </>
            )}
          </h2>
          <p className="mt-2 max-w-lg text-sm text-[#A1A1AA]">
            {lang === "id"
              ? "Ringkasan kualifikasi AK3U Kemenaker RI, pengawasan K3 berisiko tinggi, pengembangan Tools K3 (18 modul), serta otomatisasi Python/AI."
              : "Accredited AK3U Kemenaker RI standards, high-risk field supervision, 18-module Tools K3 engineering, and AI/Python safety automation."}
          </p>
        </div>

        <div className="relative mt-10">
          <div ref={emblaRef} className="overflow-hidden px-1 py-2">
            <div className="-ml-4 flex">
              {VERIFICATION_HIGHLIGHTS.map((item) => (
                <div
                  key={item.id}
                  className="min-w-0 flex-[0_0_90%] pl-4 sm:flex-[0_0_52%] lg:flex-[0_0_38%]"
                >
                  <article className="glass-inner relative flex h-full flex-col justify-between overflow-hidden rounded-[22px] p-6">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-3 right-4 select-none font-sans text-8xl font-extrabold leading-none text-white/[0.04]"
                    >
                      ”
                    </span>

                    <div className="relative z-10">
                      <div className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.07] px-3 py-1 font-mono text-[10px] font-medium text-white">
                        <ShieldCheck className="h-3.5 w-3.5 text-white" strokeWidth={1.8} />
                        <span>{item.scope[lang]}</span>
                      </div>

                      <p className="mt-4 text-sm leading-relaxed text-[#E4E4E7]">
                        “{item.statement[lang]}”
                      </p>
                    </div>

                    <div className="relative z-10 mt-6 border-t border-white/10 pt-3.5">
                      <div className="text-xs font-semibold text-white">{item.source}</div>
                      <div className="mt-0.5 text-[11px] font-medium text-[#A1A1AA]">
                        {item.role[lang]}
                      </div>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => emblaApi?.scrollPrev()}
              aria-label={lang === "id" ? "Kartu sebelumnya" : "Previous card"}
              className="pressable flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#09090B] shadow-md hover:bg-[#E4E4E7]"
            >
              <ChevronLeft className="h-4 w-4" strokeWidth={2} />
            </button>

            <div className="flex items-center gap-1.5" aria-hidden="true">
              {VERIFICATION_HIGHLIGHTS.map((item, idx) => (
                <span
                  key={item.id}
                  className={`h-1.5 rounded-full transition-all duration-200 ${
                    selectedIndex === idx ? "w-6 bg-white" : "w-1.5 bg-white/25"
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => emblaApi?.scrollNext()}
              aria-label={lang === "id" ? "Kartu berikutnya" : "Next card"}
              className="pressable flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#09090B] shadow-md hover:bg-[#E4E4E7]"
            >
              <ChevronRight className="h-4 w-4" strokeWidth={2} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
