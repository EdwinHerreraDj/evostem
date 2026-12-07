export type Lang = "es" | "en";

export const defaultLang: Lang = "es";

export const languages: Record<Lang, string> = {
  es: "Español",
  en: "English",
};

/**
 * Rutas por idioma. Las claves son comunes a ambos idiomas para poder
 * enlazar la versión equivalente de cada página al cambiar de idioma.
 */
export const localizedRoutes = {
  es: {
    home: "/",
    nosotros: "/quienes-somos",
    servicios: "/servicios",
    contacto: "/contacto",
    prensa: "/prensa",
    team: "/team",
  },
  en: {
    home: "/en/",
    nosotros: "/en/about-us",
    servicios: "/en/research",
    contacto: "/en/contact",
    prensa: "/en/press",
    team: "/en/team",
  },
} as const satisfies Record<Lang, Record<string, string>>;

export type RouteKey = keyof (typeof localizedRoutes)["es"];

/** Rutas en español (compatibilidad con el código existente). */
export const routes = localizedRoutes.es;

export function getRoutes(lang: Lang) {
  return localizedRoutes[lang];
}

export function getLangFromUrl(url: URL): Lang {
  const [, first] = url.pathname.split("/");
  return first === "en" ? "en" : defaultLang;
}

const normalize = (path: string) =>
  path.length > 1 ? path.replace(/\/+$/, "") : path;

/** Devuelve la URL equivalente de la página actual en el idioma indicado. */
export function getAlternatePath(url: URL, target: Lang): string {
  const current = getLangFromUrl(url);
  const path = normalize(url.pathname);
  const entry = (Object.keys(localizedRoutes[current]) as RouteKey[]).find(
    (key) => normalize(localizedRoutes[current][key]) === path,
  );
  return localizedRoutes[target][entry ?? "home"];
}
