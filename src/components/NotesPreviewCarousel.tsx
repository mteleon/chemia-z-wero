import React from "react";
import { ChevronLeft, ChevronRight, Lock, X, ZoomIn } from "lucide-react";
import type { NotesPreviewSlide } from "@/Utilities/NotesBundle";

type NotesPreviewCarouselProps = {
  slides: NotesPreviewSlide[];
  onBuyClick?: () => void;
};

export default function NotesPreviewCarousel({ slides, onBuyClick }: NotesPreviewCarouselProps) {
  const [activeSlide, setActiveSlide] = React.useState(0);
  const [zoomIndex, setZoomIndex] = React.useState<number | null>(null);

  const slide = slides[activeSlide];
  const openPages = slide ? slide.pages.filter((page) => !page.locked) : [];

  React.useEffect(() => {
    if (zoomIndex === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setZoomIndex(null);
      if (event.key === "ArrowRight") setZoomIndex((i) => (i === null ? i : (i + 1) % openPages.length));
      if (event.key === "ArrowLeft")
        setZoomIndex((i) => (i === null ? i : (i - 1 + openPages.length) % openPages.length));
    };
    document.addEventListener("keydown", onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [zoomIndex, openPages.length]);

  if (!slide) {
    return null;
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Wybierz notatkę do podglądu">
        {slides.map((s, idx) => (
          <button
            key={s.id}
            type="button"
            role="tab"
            aria-selected={idx === activeSlide}
            onClick={() => setActiveSlide(idx)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
              idx === activeSlide
                ? "bg-[#1A3B47] text-white"
                : "bg-[#FFFBF0] text-[#1A3B47]/75 border border-[#1A3B47]/15 hover:border-[#D97745]/50"
            }`}
          >
            {s.title}
          </button>
        ))}
      </div>

      <div className="-mx-4 sm:mx-0 overflow-x-auto snap-x snap-mandatory pb-2 [scrollbar-width:thin]">
        <div className="flex gap-3 sm:gap-4 px-4 sm:px-0 sm:grid sm:grid-cols-3">
          {slide.pages.map((page, idx) => {
            const openIdx = openPages.indexOf(page);
            return page.locked ? (
              <button
                key={page.src}
                type="button"
                onClick={onBuyClick}
                className="group relative w-[72%] flex-shrink-0 snap-center overflow-hidden rounded-xl border border-[#1A3B47]/10 bg-white shadow-sm sm:w-auto"
                aria-label="Pozostałe strony dostępne w pakiecie"
              >
                <img
                  src={page.src}
                  alt={`${slide.title} – kolejne strony (dostępne w pakiecie)`}
                  loading="lazy"
                  className="aspect-[1/1.414] w-full object-cover object-top"
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-[#1A3B47]/55 p-4 text-center text-white">
                  <Lock className="h-6 w-6" />
                  <p className="font-semibold leading-snug">Reszta notatki w pakiecie</p>
                  <span className="rounded-full bg-[#D97745] px-3 py-1 text-xs font-semibold group-hover:bg-[#c66535]">
                    Odblokuj wszystkie strony
                  </span>
                </div>
              </button>
            ) : (
              <button
                key={page.src}
                type="button"
                onClick={() => setZoomIndex(openIdx)}
                className="group relative w-[72%] flex-shrink-0 snap-center overflow-hidden rounded-xl border border-[#1A3B47]/10 bg-white shadow-sm transition-shadow hover:shadow-md sm:w-auto"
                aria-label={`Powiększ stronę ${idx + 1} notatki ${slide.title}`}
              >
                <img
                  src={page.src}
                  alt={`${slide.title} – strona ${idx + 1}`}
                  loading={activeSlide === 0 && idx === 0 ? "eager" : "lazy"}
                  className="aspect-[1/1.414] w-full object-cover object-top"
                />
                <span className="absolute bottom-2 right-2 flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-xs font-medium text-[#1A3B47] shadow-sm">
                  <ZoomIn className="h-3.5 w-3.5" /> Powiększ
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {zoomIndex !== null && openPages[zoomIndex] && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={`Podgląd: ${slide.title}`}
          onClick={() => setZoomIndex(null)}
        >
          <img
            src={openPages[zoomIndex].src}
            alt={`${slide.title} – strona ${zoomIndex + 1}`}
            className="max-h-full max-w-full rounded-lg bg-white object-contain shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          />
          <button
            type="button"
            className="absolute right-3 top-3 rounded-full bg-white/90 p-2 text-[#1A3B47]"
            onClick={() => setZoomIndex(null)}
            aria-label="Zamknij podgląd"
          >
            <X className="h-5 w-5" />
          </button>
          {openPages.length > 1 && (
            <>
              <button
                type="button"
                className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2 text-[#1A3B47]"
                onClick={(event) => {
                  event.stopPropagation();
                  setZoomIndex((zoomIndex - 1 + openPages.length) % openPages.length);
                }}
                aria-label="Poprzednia strona"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2 text-[#1A3B47]"
                onClick={(event) => {
                  event.stopPropagation();
                  setZoomIndex((zoomIndex + 1) % openPages.length);
                }}
                aria-label="Następna strona"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
}
