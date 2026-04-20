import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["no", "en"],
  defaultLocale: "no",
  pathnames: {
    "/": "/",
    "/hytter": {
      no: "/hytter",
      en: "/cabins",
    },
    "/hytter/[slug]": {
      no: "/hytter/[slug]",
      en: "/cabins/[slug]",
    },
    "/camping": "/camping",
    "/fasiliteter": {
      no: "/fasiliteter",
      en: "/facilities",
    },
    "/attraksjoner": {
      no: "/attraksjoner",
      en: "/attractions",
    },
    "/faq": "/faq",
    "/blogg": {
      no: "/blogg",
      en: "/blog",
    },
    "/blogg/[slug]": {
      no: "/blogg/[slug]",
      en: "/blog/[slug]",
    },
    "/kontakt": {
      no: "/kontakt",
      en: "/contact",
    },
  },
});
