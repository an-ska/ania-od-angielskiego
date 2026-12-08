/**
 * Central site config for SEO. When the public URL changes, update `url`
 * and redeploy. Contact entries with `ready: false` stay out of the page
 * and out of structured data.
 */
export const siteConfig = {
  name: "Ania od angielskiego",
  /** Canonical production URL (apex redirects to www on Vercel). */
  url: "https://www.ania-od-angielskiego.pl",
  title: "Korepetycje z angielskiego online | Ania od angielskiego",
  description:
    "Korepetycje angielskiego online od 80 zł / 60 min. Ósmoklasista, matura podstawowa, angielski w IT. Magister filologii, 10+ lat doświadczenia, opinie 5/5.",
  locale: "pl_PL",
  /**
   * Bump when substantive page content changes. Used as sitemap lastmod
   * instead of the build timestamp.
   */
  contentUpdatedAt: "2026-12-07",
  paths: {
    home: "/",
    egzaminOsmoklasisty: "/egzamin-osmoklasisty",
    maturaPodstawowa: "/matura-podstawowa",
    angielskiWIt: "/angielski-w-it",
  },
  /** GA4 measurement ID (public; appears in page source). */
  googleAnalyticsId: "G-08K3YRJ3KZ",
  /** Brand inbox — set after domain mail is live. Until then leave ready: false. */
  email: "kontakt@ania-od-angielskiego.pl",
  contact: {
    phone: {
      href: "tel:+48725272303",
      label: "+48 725 272 303",
      ready: true,
      /** Visible number waits for a click. JSON-LD still publishes it for Google. */
      reveal: true,
    },
    email: {
      href: "mailto:kontakt@ania-od-angielskiego.pl",
      label: "kontakt@ania-od-angielskiego.pl",
      ready: true,
    },
    google: {
      href: "https://maps.google.com/?cid=13153615850452342287",
      label: "Profil w Google",
      ready: true,
    },
    facebook: {
      href: "https://www.facebook.com/aniaodangielskiego/",
      label: "@aniaodangielskiego",
      ready: true,
    },
    instagram: {
      href: "https://www.instagram.com/ania_od_angielskiego/",
      label: "@ania_od_angielskiego",
      ready: true,
    },
    ekorepetycje: {
      href: "https://www.e-korepetycje.net/mpania/jezyk-angielski",
      label: "Profil na e-korepetycje.net",
      ready: true,
    },
  },
} as const;

export type SiteContactKey = keyof typeof siteConfig.contact;
