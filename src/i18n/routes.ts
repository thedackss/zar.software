import type { Lang } from "./ui";

export const routes = {
    home: { es: "/", en: "/en/" },
    services: { es: "/servicios", en: "/en/services" },
    projects: { es: "/proyectos", en: "/en/projects" },
    contact: { es: "/contacto", en: "/en/contact" },
} as const satisfies Record<string, Record<Lang, string>>;

export type RouteKey = keyof typeof routes;
