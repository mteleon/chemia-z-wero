import React, { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { CheckCircle, Infinity as InfinityIcon, Mail, Printer, Quote, ShieldCheck, Users } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import SEO from "@/components/SEO";

import NotesPreviewCarousel from "@/components/NotesPreviewCarousel";
import { createNotesCheckoutSession } from "@/api/stripe";
import { getNotesBundle } from "@/data/notesBundle";
import { createPageUrl } from "@/utils";
import { trackInitiateCheckout, trackPurchase } from "@/lib/metaPixel";
import { SITE_URL } from "@/utils/constants";
import type { NotesBundle } from "@/Utilities/NotesBundle";

const faqItems = [
  {
    q: "Czy notatki wystarczą do matury rozszerzonej?",
    a: "Tak. Pakiet obejmuje cały zakres matury rozszerzonej z chemii, od budowy atomu po termochemię. Notatki są skondensowane i skupiają się na tym, co najczęściej pojawia się na egzaminie.",
  },
  {
    q: "Jak długo mam dostęp do materiałów?",
    a: "Na zawsze. Po zakupie dostajesz pliki PDF, które możesz zachować i używać bez żadnych ograniczeń czasowych.",
  },
  {
    q: "W jakiej formie dostaję notatki?",
    a: "Jako pliki PDF. Link do pobrania wysyłamy na maila podanego w zamówieniu, zazwyczaj w ciągu kilku minut od zakupu.",
  },
  {
    q: "Czy mogę je wydrukować?",
    a: "Tak, notatki są przygotowane zarówno do nauki na ekranie, jak i do druku.",
  },
  {
    q: "Co jeśli materiały mi nie odpowiadają?",
    a: "Napisz do nas na maila, postaramy się pomóc. Zależy nam na Twojej satysfakcji z zakupu.",
  },
];

function FAQ() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div className="max-w-full break-words rounded-2xl border border-[#D97745]/10 bg-white p-8 shadow-sm">
      <h2 className="text-2xl font-bold text-[#1A3B47] mb-6">Często zadawane pytania</h2>
      <div className="divide-y divide-[#1A3B47]/10">
        {faqItems.map((item, i) => (
          <div key={i}>
            <button
              className="flex w-full items-center justify-between gap-4 py-4 text-left text-[#1A3B47] font-medium"
              onClick={() => setOpen(open === i ? null : i)}
            >
              <span>{item.q}</span>
              <span className="text-[#D97745] text-xl flex-shrink-0">{open === i ? "−" : "+"}</span>
            </button>
            {open === i && (
              <p className="pb-4 text-[#1A3B47]/70 leading-relaxed">{item.a}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function buildNotesBundleJsonLd(bundle: NotesBundle): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: bundle.title,
    description: bundle.shortDescription,
    category: "Edukacja",
    brand: {
      "@type": "Brand",
      name: "Chemia z Wero",
    },
    offers: {
      "@type": "Offer",
      priceCurrency: "PLN",
      price: bundle.promoPrice ?? bundle.price,
      availability:
        bundle.status === "available"
          ? "https://schema.org/InStock"
          : "https://schema.org/PreOrder",
      url: `${SITE_URL}/notatki`,
    },
  };
}

// index.html sets <base href="/">, so plain "#id" links would jump to the home page.
function scrollToSection(event: React.MouseEvent<HTMLAnchorElement>, id: string) {
  event.preventDefault();
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function Notes() {
  const [isCheckoutLoading, setIsCheckoutLoading] = useState(false);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { data: bundle, isLoading } = useQuery({
    queryKey: ["notes-bundle"],
    queryFn: getNotesBundle,
  });
  const checkoutStatus = searchParams.get("checkout");

  const jsonLd = useMemo(
    () => (bundle ? buildNotesBundleJsonLd(bundle) : {}),
    [bundle]
  );

  useEffect(() => {
    if (checkoutStatus === "cancelled") {
      toast.info("Płatność anulowana. Możesz wrócić do checkoutu w dowolnym momencie.");
      navigate("/notatki", { replace: true });
    }
    if (checkoutStatus === "success") {
      const sessionId = searchParams.get("session_id");
      getNotesBundle()
        .then((b) => trackPurchase(b.promoPrice ?? b.price, b.title, sessionId))
        .catch(() => undefined);
      toast.success("Płatność przyjęta. Sprawdź maila - wysłaliśmy bezpieczny link do pobrania.");
      navigate("/notatki", { replace: true });
    }
  }, [checkoutStatus, navigate, searchParams]);

  const handleCheckout = async () => {
    try {
      setIsCheckoutLoading(true);
      if (bundle) {
        trackInitiateCheckout(bundle.promoPrice ?? bundle.price, bundle.title);
      }
      const checkoutUrl = await createNotesCheckoutSession();
      window.location.assign(checkoutUrl);
    } catch (error) {
      console.error(error);
      toast.error("Nie udało się otworzyć płatności Stripe. Spróbuj ponownie.");
      setIsCheckoutLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#FFFBF0]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#D97745]" />
      </div>
    );
  }

  if (!bundle) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#FFFBF0]">
        <h1 className="text-2xl font-bold text-[#1A3B47] mb-4">
          Nie znaleziono pakietu notatek
        </h1>
        <Button className="bg-[#D97745] hover:bg-[#c66535]" asChild>
          <Link to={createPageUrl("Home")}>Wróć na stronę główną</Link>
        </Button>
      </div>
    );
  }

  const discountPercent = bundle.promoPrice
    ? Math.round((1 - bundle.promoPrice / bundle.price) * 100)
    : 0;

  const heroPages = [
    {
      src: "/notes-preview/img/05_wodorotlenki-1.jpg",
      alt: "Notatka: Wodorotlenki",
      className: "left-[2%] z-0 -rotate-[10deg] group-hover:-translate-x-2 group-hover:-rotate-[13deg]",
    },
    {
      src: "/notes-preview/img/09_elektrochemia-1.jpg",
      alt: "Notatka: Elektrochemia",
      className: "right-[2%] z-0 rotate-[10deg] group-hover:translate-x-2 group-hover:rotate-[13deg]",
    },
    {
      src: "/notes-preview/img/01_budowa_atomu-1.jpg",
      alt: "Notatka: Budowa atomu",
      className: "left-1/2 z-10 -translate-x-1/2 group-hover:scale-[1.03]",
    },
  ];

  const seoDescription =`${bundle.shortDescription} Zobacz podgląd notatek w karuzeli.`;

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#FFFBF0] pb-36 md:pb-24">
      <SEO
        path="/notatki"
        title="Notatki maturalne z chemii – Pakiet PDF | Chemia z Wero"
        description={seoDescription}
        jsonLd={jsonLd}
      />

      <div className="bg-[#1A3B47] text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16 lg:pt-16 lg:pb-24 relative z-10">
          <div className="grid items-center gap-8 md:grid-cols-2 lg:gap-12">
            <div className="space-y-5">
              <p className="text-sm font-semibold uppercase tracking-wider text-[#D97745]">
                {bundle.title}
              </p>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-tight">
                Cała chemia rozszerzona w {bundle.notesCount} notatkach
              </h1>
              <p className="text-lg text-white/80 leading-relaxed">
                Teoria, reakcje i schematy z całego zakresu matury, bez lania wody. Dołącz do ponad{" "}
                <span className="text-[#D97745] font-semibold">1 000</span> maturzystów, którzy uczą się z
                notatek Wero.
              </p>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <Button
                  className="h-12 bg-[#D97745] px-8 text-lg text-white hover:bg-[#c66535]"
                  onClick={handleCheckout}
                  disabled={isCheckoutLoading}
                >
                  {isCheckoutLoading
                    ? "Przekierowanie..."
                    : `Kup pakiet za ${bundle.promoPrice ?? bundle.price} zł`}
                </Button>
                <a
                  href="/notatki#podglad"
                  onClick={(event) => scrollToSection(event, "podglad")}
                  className="text-center text-white/80 underline-offset-4 hover:text-white hover:underline"
                >
                  Zobacz przykładowe strony ↓
                </a>
              </div>
              {bundle.promoPrice && (
                <p className="text-sm text-white/60">
                  Cena regularna <span className="line-through">{bundle.price} zł</span>. PDF trafia na maila
                  zaraz po zakupie.
                </p>
              )}
            </div>

            <a
              href="/notatki#kup"
              onClick={(event) => scrollToSection(event, "kup")}
              className="group relative mx-auto block h-[300px] w-full max-w-[440px] sm:h-[380px] lg:h-[440px]"
              aria-label="Przejdź do zakupu pakietu notatek"
            >
              <div
                className="absolute left-1/2 top-1/2 h-3/4 w-3/4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#D97745]/30 blur-3xl"
                aria-hidden="true"
              />
              {heroPages.map((page) => (
                <img
                  key={page.src}
                  src={page.src}
                  alt={page.alt}
                  className={`absolute top-1/2 aspect-[1/1.414] h-[88%] -translate-y-1/2 rounded-lg border border-white/20 bg-white object-cover object-top shadow-2xl transition-transform duration-300 ${page.className}`}
                />
              ))}

              {discountPercent > 0 && (
                <div className="absolute right-0 top-2 z-20 flex h-16 w-16 rotate-12 flex-col items-center justify-center rounded-full bg-[#D97745] text-white shadow-lg sm:h-20 sm:w-20">
                  <span className="text-lg font-extrabold leading-none sm:text-2xl">−{discountPercent}%</span>
                  <span className="text-[10px] font-semibold uppercase tracking-wide sm:text-xs">promocja</span>
                </div>
              )}

              <div className="absolute bottom-2 left-0 z-20 rounded-xl bg-white px-3 py-2 text-[#1A3B47] shadow-lg sm:px-4">
                <p className="text-lg font-extrabold leading-none sm:text-2xl">{bundle.notesCount} notatek</p>
                <p className="text-xs text-[#1A3B47]/60">cały zakres matury rozszerzonej</p>
              </div>

              <div className="absolute bottom-6 right-0 z-20 flex items-center gap-1.5 rounded-full bg-[#1A3B47] px-3 py-1.5 text-xs font-semibold text-white shadow-lg ring-1 ring-white/20 sm:text-sm">
                <Users className="h-4 w-4 text-[#F2C14E]" /> 1 000+ maturzystów
              </div>
            </a>
          </div>
        </div>
      </div>

      <div className="relative z-20 mx-auto -mt-8 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-[#D97745]/10 bg-[#D97745]/10 shadow-sm md:grid-cols-4">
          {[
            { value: String(bundle.notesCount), label: "notatek PDF" },
            { value: "100%", label: "zakresu matury rozszerzonej" },
            { value: "1 000+", label: "maturzystów" },
            { value: "Druk i tablet", label: "uczysz się, jak lubisz" },
          ].map((stat) => (
            <div key={stat.label} className="bg-white px-4 py-4 text-center">
              <p className="text-xl font-bold text-[#1A3B47] sm:text-2xl">{stat.value}</p>
              <p className="text-xs text-[#1A3B47]/60 sm:text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="relative z-20 mx-auto mt-8 max-w-7xl overflow-x-hidden px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div className="min-w-0 md:col-span-2 space-y-8">
            <div className="max-w-full break-words rounded-2xl border border-[#D97745]/10 bg-white p-8 shadow-sm">
              <h2 className="text-2xl font-bold text-[#1A3B47] mb-6">O pakiecie</h2>
              <p className="text-[#1A3B47]/80 leading-relaxed mb-6">{bundle.fullDescription}</p>
              <div className="grid sm:grid-cols-2 gap-4">
                {bundle.features.map((feature) => (
                  <div key={feature} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-[#D97745] flex-shrink-0 mt-0.5" />
                    <span className="text-[#1A3B47]/80">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {bundle.testimonials && bundle.testimonials.length > 0 && (
              <div className="max-w-full break-words rounded-2xl border border-[#D97745]/10 bg-white p-8 shadow-sm">
                <h2 className="text-2xl font-bold text-[#1A3B47] mb-6">Co mówią uczniowie</h2>
                <div className="grid sm:grid-cols-3 gap-6">
                  {bundle.testimonials.map((t) => (
                    <div key={t.name} className="flex flex-col gap-3 bg-[#FFFBF0] rounded-xl p-5 border border-[#D97745]/10">
                      <Quote className="w-5 h-5 text-[#D97745] flex-shrink-0" />
                      <p className="text-[#1A3B47]/80 text-sm leading-relaxed flex-1">"{t.text}"</p>
                      <div>
                        <p className="font-semibold text-[#1A3B47] text-sm">{t.name}</p>
                        <p className="text-xs text-[#1A3B47]/50">{t.detail}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div
              id="podglad"
              className="scroll-mt-24 max-w-full break-words rounded-2xl border border-[#D97745]/10 bg-white p-4 sm:p-6 lg:p-8 shadow-sm"
            >
              <h2 className="text-2xl font-bold text-[#1A3B47] mb-2">Podgląd notatek</h2>
              <p className="text-[#1A3B47]/70 mb-6">
                Nie kupuj kota w worku. Zajrzyj do prawdziwych stron z pakietu i kliknij, żeby powiększyć.
              </p>
              <NotesPreviewCarousel slides={bundle.previewSlides} onBuyClick={handleCheckout} />
            </div>

            <div className="max-w-full break-words rounded-2xl border border-[#D97745]/10 bg-white p-8 shadow-sm">
              <h2 className="text-2xl font-bold text-[#1A3B47] mb-6">Zawartość pakietu (1–{bundle.notesCount})</h2>
              <div className="grid sm:grid-cols-2 gap-x-8 gap-y-3">
                {bundle.topics.map((topic) => (
                  <div key={topic.number} className="text-[#1A3B47]/85">
                    <span className="font-semibold text-[#D97745] mr-2">
                      {String(topic.number).padStart(2, "0")}.
                    </span>
                    <span>{topic.title}</span>
                  </div>
                ))}
              </div>
            </div>

            <FAQ />
          </div>

          <div className="min-w-0 md:col-span-1">
            <div id="kup" className="scroll-mt-24 bg-white rounded-2xl shadow-lg border border-[#D97745]/10 p-6 md:sticky md:top-24">
              <h3 className="text-lg font-bold text-[#1A3B47] mb-1 leading-snug">{bundle.title}</h3>
              <p className="text-sm text-[#1A3B47]/60 mb-4">
                {bundle.notesCount} notatek PDF, cały zakres matury rozszerzonej
              </p>

              <div className="mb-2">
                {bundle.promoPrice ? (
                  <div className="flex items-baseline gap-3">
                    <span className="text-4xl font-bold text-[#1A3B47]">{bundle.promoPrice} zł</span>
                    <span className="text-xl text-[#1A3B47]/40 line-through">{bundle.price} zł</span>
                  </div>
                ) : (
                  <div className="text-4xl font-bold text-[#1A3B47]">{bundle.price} zł</div>
                )}
              </div>
              <p className="mb-6 text-sm text-[#1A3B47]/60">
                Mniej niż połowa ceny jednej lekcji indywidualnej.
              </p>

              <div>
                <Button
                  className="w-full bg-[#D97745] hover:bg-[#c66535] text-white h-12 text-lg"
                  onClick={handleCheckout}
                  disabled={isCheckoutLoading}
                >
                  {isCheckoutLoading ? "Przekierowanie..." : "Kup teraz"}
                </Button>
              </div>

              <ul className="mt-6 space-y-3 text-sm text-[#1A3B47]/75">
                {[
                  { icon: Mail, text: "PDF na maila zwykle w kilka minut po zakupie" },
                  { icon: InfinityIcon, text: "Dostęp na zawsze, pliki zostają u Ciebie" },
                  { icon: Printer, text: "Gotowe do druku i do nauki na tablecie lub telefonie" },
                  { icon: ShieldCheck, text: "Bezpieczna płatność przez Stripe" },
                ].map(({ icon: Icon, text }) => (
                  <li key={text} className="flex items-start gap-2">
                    <Icon className="w-4 h-4 text-[#D97745] mt-0.5 flex-shrink-0" />
                    <span>{text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#D97745]/20 bg-white px-3 pt-3 pb-[calc(env(safe-area-inset-bottom)+0.75rem)] shadow-[0_-12px_28px_rgba(26,59,71,0.18)] backdrop-blur md:hidden">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 rounded-t-2xl border border-[#D97745]/10 bg-white px-3 py-2">
          <div className="text-[#1A3B47]">
            <div className="flex items-baseline gap-2">
              <p className="text-lg font-bold">{bundle.promoPrice ?? bundle.price} zł</p>
              {bundle.promoPrice && (
                <p className="text-sm text-[#1A3B47]/40 line-through">{bundle.price} zł</p>
              )}
            </div>
            <p className="text-xs text-[#1A3B47]/55 leading-tight">Format: PDF</p>
            <p className="text-xs text-[#1A3B47]/55 leading-tight">Wysyłka na maila</p>
          </div>
          <Button
            className="h-11 min-w-[9.5rem] bg-[#D97745] px-6 text-base text-white hover:bg-[#c66535]"
            onClick={handleCheckout}
            disabled={isCheckoutLoading}
          >
            {isCheckoutLoading ? "Przekierowanie..." : "Kup teraz"}
          </Button>
        </div>
      </div>
    </div>
  );
}
