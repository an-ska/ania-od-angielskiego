import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { siteConfig } from "@/lib/site";

const path = siteConfig.paths.egzaminOsmoklasisty;
const pageUrl = `${siteConfig.url}${path}`;

const title = "Angielski na egzamin ósmoklasisty online";
const description =
  "Angielski na egzamin ósmoklasisty online dla 7. i 8. klasy. Arkusze CKE, typowe zadania i spokojne przygotowanie. Od 80 zł / osoba. Umów lekcję z Anią.";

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
    title: "Na próbnych wypadają słabiej niż wskazywałyby oceny",
    text: "Wynik jest niższy niż stopnie w szkole i włożony wysiłek.",
  },
  {
    title: "Nie radzą sobie ze stresem na teście",
    text: "Przez nerwy łapią pustkę w głowie, gubią łatwe punkty albo zaczynają bez sensu zmieniać zaznaczone już odpowiedzi.",
  },
  {
    title: "Nie mają regularności albo motywacji do samodzielnej nauki",
    text: "Bez stałego rytmu trudno usiąść do powtórek, a materiału do nadrobienia jest coraz więcej.",
  },
  {
    title: "Nie wyrabiają się w czasie podczas testów",
    text: "Zatrzymują się na trudniejszych zadaniach i na końcu nie starcza im czasu, żeby spokojnie dokończyć arkusz.",
  },
  {
    title: "Męczą się z konkretnym typem zadań",
    text: "Jedno kuleje bardziej niż reszta: słuchanie, zadania otwarte, gramatyka albo krótki e-mail.",
  },
  {
    title: "Zostawiają naukę na ostatnią chwilę",
    text: "Siadają do powtórki dopiero, gdy egzamin jest tuż-tuż, i próbują nadrobić cały rok w kilka tygodni.",
  },
] as const;

const focusItems = [
  {
    title: "Format CKE i pułapki w zadaniach",
    text: "Ćwiczymy czytanie, słuchanie, środki i funkcje językowe oraz krótkie formy pisemne w formacie arkusza. Rozkładamy haczyki w poleceniach, limity słów i typowe pułapki, w których uciekają punkty przez zwykłe niedopatrzenie.",
  },
  {
    title: "Plan pod realne braki",
    text: "Zamiast powtarzać podręcznik od deski do deski, sprawdzamy, co już jest opanowane, a co jeszcze wymaga pracy. Tempo dopasowujemy do tego, ile zostało: spokojniej, gdy czasu jest więcej, szybciej, gdy egzamin jest bliżej.",
  },
  {
    title: "Strategie i wyczucie czasu na teście",
    text: "Uczymy się, jak ugryźć arkusz: od czego zacząć, które zadania dają najpewniejsze punkty i jak nie utknąć w jednym miejscu.",
  },
  {
    title: "Kontakt z uczniem i rodzicami",
    text: "Po lekcji wiadomo, nad czym pracowaliśmy i co warto powtórzyć w domu. Rodzice dostają krótką informację, jak idzie przygotowanie.",
  },
] as const;

const faqItems = [
  {
    q: "Czy warto zaczynać już w 7. klasie?",
    a: "Tak, wtedy jest więcej czasu na spokojną powtórkę i oswajanie arkusza. W ósmej też da się dobrze przygotować, tylko zwykle trzeba iść szybszym tempem. Na pierwszej lekcji ustalamy realistyczny plan pod Wasz termin.",
  },
  {
    q: "Czy można zapisać dwoje uczniów na jedną lekcję?",
    a: "Tak, jeśli oboje są na podobnym poziomie i przygotowują się do egzaminu. Najczęściej są to znajomi z klasy. W parze lekcja kosztuje 80 zł za osobę.",
  },
  {
    q: "Czy pracujecie na prawdziwych arkuszach?",
    a: "Tak. Korzystamy z zadań w formacie egzaminu ósmoklasisty i materiałów zbliżonych do CKE, żeby uczeń wiedział, czego się spodziewać, zanim usiądzie na prawdziwym teście.",
  },
  {
    q: "Co jeśli uczeń ma duże braki z wcześniejszych lat?",
    a: "Nie cofamy się do podręcznika z 4. klasy. Sprawdzamy, co realnie blokuje punkty i od czego najrozsądniej zacząć, żeby nie tracić czasu na rzeczy drugorzędne.",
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

function OsmoklasistaJsonLd() {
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
        serviceType: "Korepetycje z angielskiego na egzamin ósmoklasisty",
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

export default function EgzaminOsmoklasistyPage() {
  return (
    <div className="flex flex-1 flex-col">
      <OsmoklasistaJsonLd />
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
              Egzamin ósmoklasisty
            </p>
            <span className="mb-4 inline-block rounded-[20px] bg-[#f4efe6] px-3.5 py-1.5 text-sm font-medium text-[#3b5249] shadow-[0_2px_5px_rgba(0,0,0,0.05)]">
              Online · 120 zł / 60 min indywidualnie · 80 zł / osoba w parze
            </span>
            <h1 className="mb-4 font-display text-[clamp(2rem,6vw,3.25rem)] font-bold leading-[1.08] tracking-tight text-[#263830]">
              Przygotowanie online do egzaminu ósmoklasisty z angielskiego
            </h1>
            <p className="mx-auto mb-8 max-w-[40rem] text-[1.05rem] leading-[1.65] text-[#4a5c53] md:text-[1.15rem]">
              Konkretny plan pod arkusz CKE dla uczniów 7. i 8. klasy:
              rozkładamy typy zadań, ćwiczymy tempo i oswajamy format egzaminu.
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
                Sytuacja ucznia
              </span>
              <h2 className="mb-5 font-display text-[clamp(1.75rem,4vw,2.25rem)] font-extrabold tracking-tight text-[#1a2621]">
                Dla kogo są te korepetycje?
              </h2>
              <p className="mx-auto max-w-[40rem] text-base leading-[1.75] text-[#4a5c53] sm:text-[17px]">
                Dla uczniów 7. i 8. klasy, szczególnie tych, którzy:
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
              Nazywam się Ania. Od ponad 10 lat uczę angielskiego zarówno w szkole
              językowej, jak i indywidualnie. Przygotowuję uczniów do egzaminów.
              Mam tytuł magistra filologii angielskiej oraz przygotowanie
              pedagogiczne. Na lekcjach łączę konkret egzaminacyjny z cierpliwym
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
                Jak przygotowuję do egzaminu ósmoklasisty?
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
        </section>

        <section className="relative overflow-visible bg-[#fcf9f2] px-5 py-16 text-[#2b3a32] sm:px-6 sm:py-[90px]">
          <SectionWave color={cream} position="top" />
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
                , jeśli obie osoby mają podobny poziom.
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
            <div className="mb-8 text-center">
              <span className="mb-4 inline-block rounded-[20px] bg-[#f4efe6] px-3.5 py-1.5 text-sm font-medium text-[#3b5249] shadow-[0_2px_5px_rgba(0,0,0,0.05)]">
                FAQ
              </span>
              <h2 className="font-display text-[clamp(1.75rem,4vw,2.25rem)] font-extrabold tracking-tight text-[#1a2621]">
                Pytania o egzamin ósmoklasisty
              </h2>
            </div>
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
        </section>

        <section className="relative overflow-visible bg-[#fcf9f2] px-5 py-16 text-center text-[#2b3a32] sm:px-6 sm:py-[90px]">
          <SectionWave color={cream} position="top" />
          <div className="relative mx-auto max-w-[560px]">
            <h2 className="mb-4 font-display text-[clamp(1.75rem,4vw,2.25rem)] font-extrabold tracking-tight text-[#1a2621]">
              Porozmawiajmy o egzaminie ósmoklasisty
            </h2>
            <p className="mb-8 text-base leading-relaxed text-[#4a5c53] sm:text-[17px]">
              Napisz, w której klasie jest uczeń. Na tej podstawie umówimy
              pierwsze spotkanie.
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
                href={siteConfig.paths.maturaPodstawowa}
                className="font-semibold text-[#3b5249] no-underline hover:text-[#e07a5f]"
              >
                Matura podstawowa
              </Link>
            </p>
          </div>
        </section>
      </main>

      <footer
        className="relative overflow-visible px-5 pb-8 pt-16 text-center text-sm text-[#4a5c53] sm:pt-20"
        style={{
          backgroundColor: lavender,
          backgroundImage:
            "radial-gradient(#cbb9d8 0.75px, transparent 0.75px)",
          backgroundSize: "15px 15px",
        }}
      >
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
