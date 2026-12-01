import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { siteConfig } from "@/lib/site";

const path = siteConfig.paths.maturaPodstawowa;
const pageUrl = `${siteConfig.url}${path}`;

const title = "Matura podstawowa z angielskiego online";
const description =
  "Korepetycje z angielskiego na maturę podstawową online. Arkusze, strategie i spokojne przygotowanie 1:1. 120 zł / 60 min. Umów lekcję z Anią.";

const cream = "#fcf9f2";
const lavender = "#dcd0e5";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: path,
  },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: pageUrl,
    siteName: siteConfig.name,
    title: `${title} | ${siteConfig.name}`,
    description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${title} | ${siteConfig.name}`,
    description,
  },
};

const audienceItems = [
  {
    title: "Tracisz punkty na wypowiedzi pisemnej",
    text: "Pomijasz rozwinięcie któregoś punktu, schodzisz z tematu albo powtarzasz te same proste zdania. Piszesz za mało i za krótko albo znacznie przekraczasz liczbę wymaganych słów.",
  },
  {
    title: "Nie wyrabiasz się z czasem podczas egzaminu",
    text: "Grzęźniesz na wcześniejszych zadaniach, przez co na wypowiedź pisemną i spokojne sprawdzenie odpowiedzi zostaje Ci za mało czasu.",
  },
  {
    title: "W środkach językowych strzelasz „na wyczucie”",
    text: "Rozumiesz ogólny sens zdania, ale nie sprawdzasz czasu, osoby ani konstrukcji wokół luki.",
  },
  {
    title: "W słuchaniu i czytaniu łapiesz się na znajome słowo",
    text: "Kierujesz się pojedynczym słowem z nagrania lub tekstu, zamiast skupić się na sensie całego zdania i złapać szerszy kontekst.",
  },
  {
    title: "Nie masz strategii i nie znasz wymagań",
    text: "Wiesz, że sama wiedza „z grubsza” na maturze nie wystarcza. Chcesz znać wymagania i wiedzieć, za co są punkty.",
  },
  {
    title: "Stresujesz się egzaminem i potrzebujesz regularnego rytmu",
    text: "Chcesz przećwiczyć arkusze w spokojnym tempie, mieć stałe spotkania i nie odkładać powtórek na ostatnią chwilę.",
  },
] as const;

const focusItems = [
  {
    title: "Praca na arkuszach CKE i konkret pod wymagania",
    text: "Ćwiczymy wszystkie części matury pisemnej: słuchanie, czytanie, środki językowe i wypowiedź pisemną. Rozbieramy zadania na czynniki pierwsze. Sprawdzamy, jak nie łapać się na pułapki w tekstach i nagraniach, jak analizować luki gramatyczne oraz co dokładnie musi się znaleźć w wypowiedzi, żeby nie tracić punktów za treść i formę. Włączamy też zadania pod maturę ustną – ćwiczymy reagowanie, opis ilustracji i rozmowę.",
  },
  {
    title: "Plan ułożony pod braki, nie pod cały podręcznik",
    text: "Na starcie sprawdzamy, z czym radzisz sobie dobrze, a które zadania realnie obniżają wynik. Zamiast przerabiać wszystko po równo, skupiamy się na słabszych obszarach i dopasowujemy tempo do tego, ile czasu zostało do egzaminu.",
  },
  {
    title: "Strategia na arkusz i zarządzanie czasem",
    text: "Uczymy się, jak mądrze rozłożyć siły w trakcie egzaminu: w jakiej kolejności podchodzić do zadań, jak nie utknąć na jednym trudnym pytaniu, jak pilnować limitu słów w wypowiedzi i zostawić sobie czas na spokojne sprawdzenie odpowiedzi.",
  },
  {
    title: "Stały rytm i jasny feedback po lekcji",
    text: "Regularne spotkania porządkują powtórki i zdejmują presję odkładania nauki na ostatnią chwilę. Po zajęciach wiesz, nad czym pracowaliśmy, jakie błędy się powtarzają i co warto przećwiczyć przed kolejnym spotkaniem.",
  },
] as const;

const faqItems = [
  {
    q: "Ile przed maturą warto zacząć?",
    a: "Idealnie od początku roku szkolnego, a jeszcze spokojniej, gdy zaczniemy rok wcześniej. Kilka miesięcy regularnej pracy daje czas na utrwalenie. Jeśli do egzaminu zostało mało czasu, po prostu spotykamy się częściej, dokładamy więcej zadań do przećwiczenia w domu i skupiamy się na najważniejszych brakach.",
  },
  {
    q: "Jak działają zajęcia w parze?",
    a: "Pracujemy w duecie, jeśli obie osoby zdają poziom podstawowy i mają zbliżony punkt wyjścia. Najlepiej, gdy zapisujecie się razem (np. znajomi z klasy), żeby tempo i materiał pasowały obu stronom.",
  },
  {
    q: "Co jeśli mam duże zaległości z liceum albo technikum?",
    a: "Zaczynamy od sprawdzenia, gdzie najczęściej uciekają punkty, i najpierw nadrabiamy to, bez czego egzamin nie pójdzie.",
  },
] as const;

function SectionWave({
  color,
  position,
}: {
  color: string;
  position: "top" | "bottom";
}) {
  return (
    <svg
      viewBox="0 0 1440 48"
      preserveAspectRatio="none"
      className={
        position === "top"
          ? "pointer-events-none absolute -top-10 left-0 z-[1] h-12 w-full sm:-top-12 sm:h-14"
          : "pointer-events-none absolute -bottom-10 left-0 z-[1] h-12 w-full rotate-180 sm:-bottom-12 sm:h-14"
      }
      style={{ color }}
      aria-hidden
    >
      <path
        d="M0 48 V22 C180 6 320 40 520 28 C760 12 920 4 1120 22 C1280 34 1380 18 1440 12 V48 Z"
        fill="currentColor"
      />
    </svg>
  );
}

function MaturaJsonLd() {
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: title,
        description,
        inLanguage: "pl-PL",
        isPartOf: { "@id": `${siteConfig.url}/#website` },
        about: { "@id": `${siteConfig.url}/#person` },
        mainEntity: { "@id": `${pageUrl}#service` },
      },
      {
        "@type": "Service",
        "@id": `${pageUrl}#service`,
        name: title,
        url: pageUrl,
        description,
        serviceType: "Korepetycje z angielskiego na maturę podstawową",
        provider: { "@id": `${siteConfig.url}/#person` },
        areaServed: { "@type": "Country", name: "Poland" },
        availableLanguage: ["Polish", "English"],
        offers: {
          "@type": "Offer",
          price: "120",
          priceCurrency: "PLN",
          description: "60 minut indywidualnych zajęć online",
          url: pageUrl,
        },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
    />
  );
}

export default function MaturaPodstawowaPage() {
  return (
    <div className="flex flex-1 flex-col">
      <MaturaJsonLd />
      <SiteHeader />
      <main>
        <section className="relative overflow-hidden bg-[#fcf9f2] pt-[5.5rem] text-[#2b3a32] sm:pt-32 lg:pt-36">
          <div className="relative mx-auto max-w-[760px] px-5 pb-14 pt-2 text-center sm:px-6 sm:pb-20 md:pt-4">
            <p className="mb-3 text-sm font-medium text-[#5c4a6e]">
              <Link
                href={siteConfig.paths.home}
                className="text-[#3b5249] no-underline hover:text-[#e07a5f]"
              >
                Strona główna
              </Link>
              <span aria-hidden className="mx-2 text-[#3b5249]/40">
                /
              </span>
              Matura podstawowa
            </p>
            <span className="mb-4 inline-block rounded-[20px] bg-[#f4efe6] px-3.5 py-1.5 text-sm font-medium text-[#3b5249] shadow-[0_2px_5px_rgba(0,0,0,0.05)]">
              Online · 120 zł / 60 min indywidualnie · 80 zł / osoba w parze
            </span>
            <h1 className="mb-4 font-display text-[clamp(2rem,6vw,3.25rem)] font-bold leading-[1.08] tracking-tight text-[#263830]">
              Przygotowanie online do matury podstawowej z angielskiego
            </h1>
            <p className="mx-auto mb-8 max-w-[40rem] text-[1.05rem] leading-[1.65] text-[#4a5c53] md:text-[1.15rem]">
              Korepetycje dla maturzystów, którzy chcą spokojnie przygotować się
              do matury podstawowej: powtórka materiału, arkusze i jasny plan
              zamiast nauki „na ślepo”.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <a
                href={`${siteConfig.paths.home}#kontakt`}
                className="inline-flex items-center justify-center rounded-[30px] bg-[#3b5249] px-7 py-3.5 text-base font-medium text-white shadow-[0_4px_10px_rgba(59,82,73,0.2)] transition-colors hover:bg-[#2b3a32]"
              >
                Umów lekcję
              </a>
              <a
                href="#jak-pracujemy"
                className="inline-flex items-center justify-center rounded-[30px] border border-[#3b5249] px-7 py-3.5 text-base font-medium text-[#3b5249] transition-colors hover:bg-[rgba(59,82,73,0.05)]"
              >
                Jak wygląda przygotowanie
              </a>
            </div>
          </div>
        </section>

        <section
          className="relative overflow-visible px-5 py-16 text-[#2b3a32] sm:px-6 sm:py-[90px]"
          style={{
            backgroundColor: lavender,
            backgroundImage:
              "radial-gradient(#cbb9d8 0.75px, transparent 0.75px)",
            backgroundSize: "15px 15px",
          }}
        >
          <SectionWave color={lavender} position="top" />
          <div className="relative mx-auto max-w-[960px]">
            <div className="mb-10 text-center sm:mb-12">
              <span className="mb-2 block text-[13px] font-semibold uppercase tracking-[2px] text-[#5c4a6e]">
                Twoja sytuacja
              </span>
              <h2 className="mb-5 font-display text-[clamp(1.75rem,4vw,2.25rem)] font-extrabold tracking-tight text-[#1a2621]">
                Dla kogo są te zajęcia?
              </h2>
              <p className="mx-auto max-w-[40rem] text-base leading-[1.75] text-[#4a5c53] sm:text-[17px]">
                Te lekcje sprawdzą się u Ciebie szczególnie wtedy, gdy:
              </p>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              {audienceItems.map((item) => (
                <article
                  key={item.title}
                  className="rounded-[20px] border border-black/[0.03] bg-white px-6 py-7 shadow-[0_10px_30px_rgba(43,58,50,0.05)]"
                >
                  <h3 className="mb-3 font-display text-xl font-bold text-[#1a2621]">
                    {item.title}
                  </h3>
                  <p className="m-0 text-[15px] leading-[1.65] text-[#4a5c53]">
                    {item.text}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="relative overflow-visible bg-[#fcf9f2] px-5 py-16 text-[#2b3a32] sm:px-6 sm:py-[90px]">
          <SectionWave color={cream} position="top" />
          <div className="relative mx-auto max-w-[720px]">
            <div className="mb-8 text-center sm:mb-10">
              <span className="mb-2 block text-[13px] font-semibold uppercase tracking-[2px] text-[#5c4a6e]">
                Kto prowadzi zajęcia?
              </span>
              <h2 className="font-display text-[clamp(1.75rem,4vw,2.25rem)] font-extrabold tracking-tight text-[#1a2621]">
                O mnie
              </h2>
            </div>
            <p className="mb-6 text-center text-base leading-[1.75] text-[#4a5c53] sm:text-[17px]">
              Mam na imię Ania. Od ponad 10 lat uczę angielskiego zarówno w szkole
              językowej, jak i indywidualnie. Pracuję z uczniami przed egzaminami.
              Ukończyłam studia magisterskie z filologii angielskiej i posiadam
              przygotowanie pedagogiczne. Na lekcjach łączę konkret pod maturę z cierpliwym
              tłumaczeniem.
            </p>
            <ul className="flex flex-wrap justify-center gap-3.5">
              {(
                [
                  {
                    label: "magister filologii angielskiej",
                    className: "bg-[#e8e1f0] -rotate-[1.5deg]",
                  },
                  {
                    label: "+10 lat doświadczenia w nauczaniu angielskiego",
                    className: "bg-[#e2ede7] rotate-[1deg]",
                  },
                  {
                    label: "doświadczenie z uczniami z dysleksją i ADHD",
                    className: "bg-[#f7e6e3] -rotate-[0.8deg]",
                  },
                  {
                    label: "uprawnienia nauczycielskie",
                    className: "bg-[#f4efe6] rotate-[0.6deg]",
                  },
                ] as const
              ).map((item) => (
                <li
                  key={item.label}
                  className={`inline-block rounded-[25px] border border-black/5 px-[22px] py-2.5 text-sm font-semibold text-[#2b3a32] shadow-[0_4px_10px_rgba(0,0,0,0.05),0_1px_2px_rgba(0,0,0,0.08)] transition-all duration-250 ease-[cubic-bezier(0.175,0.885,0.32,1.275)] hover:translate-y-[-3px] hover:rotate-0 hover:scale-[1.03] hover:shadow-[0_8px_18px_rgba(0,0,0,0.1)] ${item.className}`}
                >
                  {item.label}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section
          id="jak-pracujemy"
          className="relative scroll-mt-24 overflow-visible px-5 py-16 text-[#2b3a32] sm:px-6 sm:py-[90px]"
          style={{
            backgroundColor: lavender,
            backgroundImage:
              "radial-gradient(#cbb9d8 0.75px, transparent 0.75px)",
            backgroundSize: "15px 15px",
          }}
        >
          <SectionWave color={lavender} position="top" />
          <div className="relative mx-auto max-w-[960px]">
            <div className="mb-10 text-center sm:mb-12">
              <span className="mb-2 block text-[13px] font-semibold uppercase tracking-[2px] text-[#5c4a6e]">
                Metoda pracy
              </span>
              <h2 className="font-display text-[clamp(1.75rem,4vw,2.25rem)] font-extrabold tracking-tight text-[#1a2621]">
                Jak przygotowuję do matury podstawowej
              </h2>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              {focusItems.map((item) => (
                <article
                  key={item.title}
                  className="rounded-[20px] border border-black/[0.03] bg-[#fcf9f2] px-6 py-7 shadow-[0_10px_30px_rgba(43,58,50,0.05)]"
                >
                  <h3 className="mb-3 font-display text-xl font-bold text-[#1a2621]">
                    {item.title}
                  </h3>
                  <p className="m-0 text-[15px] leading-[1.65] text-[#4a5c53]">
                    {item.text}
                  </p>
                </article>
              ))}
            </div>
          </div>
          <SectionWave color={lavender} position="bottom" />
        </section>

        <section className="relative overflow-visible bg-[#fcf9f2] px-5 py-16 text-[#2b3a32] sm:px-6 sm:py-[90px]">
          <div className="relative mx-auto max-w-[720px] text-center">
            <h2 className="mb-5 font-display text-[clamp(1.75rem,4vw,2.25rem)] font-extrabold tracking-tight text-[#1a2621]">
              Cena i formalności
            </h2>
            <div className="space-y-4 text-base leading-[1.75] text-[#4a5c53] sm:text-[17px]">
              <p>
                <strong className="font-semibold text-[#1a2621]">
                  120 zł / 60 minut
                </strong>
                : lekcje indywidualne online.
              </p>
              <p>
                W parze:{" "}
                <strong className="font-semibold text-[#1a2621]">
                  80 zł / osoba
                </strong>
                , jeśli obie osoby są na podobnym poziomie.
              </p>
              <p>
                Inne formy współpracy dostępne są w{" "}
                <a
                  href={`${siteConfig.paths.home}#cennik`}
                  className="font-semibold text-[#3b5249] underline decoration-[#3b5249]/25 underline-offset-2 hover:text-[#e07a5f]"
                >
                  cenniku na stronie głównej
                </a>
                .
              </p>
            </div>
          </div>
        </section>

        <section
          className="relative overflow-visible px-5 py-16 text-[#2b3a32] sm:px-6 sm:py-[90px]"
          style={{
            backgroundColor: lavender,
            backgroundImage:
              "radial-gradient(#cbb9d8 0.75px, transparent 0.75px)",
            backgroundSize: "15px 15px",
          }}
        >
          <SectionWave color={lavender} position="top" />
          <div className="relative mx-auto max-w-[720px]">
            <h2 className="mb-8 text-center font-display text-[clamp(1.75rem,4vw,2.25rem)] font-extrabold tracking-tight text-[#1a2621]">
              Pytania o maturę podstawową
            </h2>
            <div className="space-y-4">
              {faqItems.map((item) => (
                <div
                  key={item.q}
                  className="rounded-[20px] border border-white/60 bg-[#fcf9f2] px-6 py-5 shadow-[0_8px_20px_rgba(43,58,50,0.06)]"
                >
                  <h3 className="mb-2 font-display text-lg font-bold text-[#1a2621]">
                    {item.q}
                  </h3>
                  <p className="m-0 text-[15px] leading-[1.65] text-[#4a5c53]">
                    {item.a}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <SectionWave color={lavender} position="bottom" />
        </section>

        <section className="relative overflow-visible bg-[#fcf9f2] px-5 py-16 text-center text-[#2b3a32] sm:px-6 sm:py-[90px]">
          <div className="relative mx-auto max-w-[560px]">
            <h2 className="mb-4 font-display text-[clamp(1.75rem,4vw,2.25rem)] font-extrabold tracking-tight text-[#1a2621]">
              Porozmawiajmy o Twojej maturze
            </h2>
            <p className="mb-8 text-base leading-relaxed text-[#4a5c53] sm:text-[17px]">
              Napisz, na jakim jesteś etapie i kiedy egzamin. Dopasujemy pierwsze
              spotkanie i sprawdzimy, od czego zacząć.
            </p>
            <a
              href={`${siteConfig.paths.home}#kontakt`}
              className="inline-flex items-center justify-center rounded-[30px] bg-[#3b5249] px-8 py-4 text-base font-medium text-white shadow-[0_4px_10px_rgba(59,82,73,0.2)] transition-colors hover:bg-[#2b3a32]"
            >
              Przejdź do kontaktu
            </a>
            <p className="mt-8 text-sm text-[#4a5c53]">
              <Link
                href={siteConfig.paths.home}
                className="font-semibold text-[#3b5249] no-underline hover:text-[#e07a5f]"
              >
                Zobacz całą ofertę na stronie głównej
              </Link>
              {" · "}
              <Link
                href={siteConfig.paths.egzaminOsmoklasisty}
                className="font-semibold text-[#3b5249] no-underline hover:text-[#e07a5f]"
              >
                Egzamin ósmoklasisty
              </Link>
            </p>
          </div>
        </section>
      </main>

      <footer className="relative overflow-visible bg-[#dcd0e5] px-5 pb-8 pt-16 text-center text-sm text-[#4a5c53] sm:pt-20">
        <SectionWave color={lavender} position="top" />
        <p className="relative m-0">© 2026 {siteConfig.name}</p>
        <Link
          href={siteConfig.paths.home}
          className="relative mt-2 inline-block font-medium text-[#3b5249] no-underline hover:text-[#e07a5f]"
        >
          Strona główna
        </Link>
      </footer>
    </div>
  );
}
