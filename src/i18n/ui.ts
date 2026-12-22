export const languages = ["es", "en"] as const;
export type Lang = (typeof languages)[number];

export const ui = {
    es: {
        "meta.title": "zar.software | software a la medida",
        "meta.description":
            "Diseño y desarrollo de software a la medida: sitios web, tiendas en línea, sistemas internos y automatización.",

        "nav.services": "Servicios",
        "nav.projects": "Proyectos",
        "nav.contact": "Contacto",

        "hero.chip": "disponible para proyectos",
        "hero.title.pre": "Software",
        "hero.title.accent": "a la medida",
        "hero.lead":
            "Diseño y desarrollo páginas web, tiendas en línea y sistemas a la medida que resuelven problemas reales y hacen crecer tu negocio.",
        "hero.cta.primary": "Cotizar proyecto",
        "hero.cta.secondary": "Ver proyectos",

        "term.whoami.out": "Diego Zamora - desarrollador de software",
        "term.services.l1": "SITIOS ....... landings · portafolios · catálogos",
        "term.services.l2": "SISTEMAS ..... paneles · pedidos · herramientas",
        "term.services.l3": "EXTRAS ....... automatización · soporte · SEO",
        "term.projects.out": "huimanguillo.mx · zakielpc.com · nomi.zar.mx · zar.mx",
        "term.deploy.out": "✓ tu proyecto en línea",
        "term.cmd.help": "ayuda",
        "term.cmd.services": "zar --servicios",
        "term.help.l1": "ayuda ............ mostrar esta lista",
        "term.help.l2": "whoami ........... quién está detrás de zar",
        "term.help.l3": "zar .............. la CLI de zar - ver 'zar --help'",
        "term.help.l4": "lang ............. idioma - ver 'lang --help'",
        "term.help.l5": "clear ............ limpiar la terminal",
        "term.lang.bare": "escribe 'lang --help'",
        "term.langhelp.l1": "--help ........... mostrar esta lista",
        "term.langhelp.l2": "--detect ......... idioma detectado",
        "term.langhelp.l3": "--set <es|en> .... cambiar idioma",
        "term.lang.set.usage": "uso: lang --set <es|en>",
        "term.zar.bare": "escribe 'zar --help'",
        "term.zarhelp.l1": "--help ........... mostrar esta lista",
        "term.zarhelp.l2": "--info ........... sobre zar",
        "term.zarhelp.l3": "--servicios ...... lo que construyo",
        "term.zarhelp.l4": "deploy ........... publicar tu sitio",
        "term.zarhelp.l5": "open <ruta> ...... abrir una ruta (~ = inicio)",
        "term.open.usage": "uso: zar open <ruta>",
        "term.info.l1": "zar.software - software a la medida",
        "term.info.l2": "por Diego Zamora (@thedackss)",
        "term.notfound": "zsh: {cmd}: comando no encontrado - escribe 'ayuda'",

        "services.title": "Servicios",
        "services.web.title": "Sitios web",
        "services.web.desc":
            "Landings, portafolios y catálogos rápidos, claros y pensados para verse bien en cualquier celular.",
        "services.apps.title": "Sistemas y apps",
        "services.apps.desc":
            "Herramientas hechas a cómo trabajas: paneles, pedidos, inventarios, reservas y control interno.",
        "services.automation.title": "Automatización",
        "services.automation.desc":
            "Conecto tus herramientas para quitar trabajo manual: pedidos por WhatsApp, pagos en línea, correos y avisos.",
        "services.support.title": "Soporte y mejoras",
        "services.support.desc":
            "Me encargo de que todo siga en línea, rápido, visible en Google y creciendo junto con tu negocio.",

        "projects.title": "Proyectos",
        "projects.more": "mostrar más",
        "projects.huimanguillo.desc":
            "Directorio local de negocios de Huimanguillo, Tabasco: categorías, perfiles y contacto directo.",
        "projects.zakielpc.desc":
            "Sitio para creador de contenido: catálogo de PCs gamer, precios y cotización.",
        "projects.zarmx.desc": "Hub personal minimalista.",
        "projects.nomi.desc":
            "Extensión para Chrome y Firefox: descarga álbumes e historiales de chat de tu Nomi.",
        "projects.auth.desc":
            "Servicio central de autenticación para las apps zar: sesiones, roles y panel de administración.",

        "contact.title": "Contacto",
        "contact.lead": "Cuéntame qué necesitas y te respondo lo antes posible.",
        "contact.form.name": "Nombre",
        "contact.form.email": "Correo",
        "contact.form.message": "Mensaje",
        "contact.form.send": "Enviar",
        "contact.form.sending": "Enviando…",
        "contact.form.sent": "¡Mensaje enviado! Te contactaré pronto.",
        "contact.form.error": "Algo falló, intenta de nuevo o escríbeme directo.",
        "contact.form.wip": "en construcción",
        "contact.card.email": "Correo",
        "contact.direct": "directo",
        "contact.email": "contacto@zar.software",

        "404.out": "error: 404 - página no encontrada",
        "404.home": "volver al inicio",
        "404.switch": "ver en español",

        "langmodal.prompt": "¿cambiar a español?",
        "langmodal.yes": "sí",
        "langmodal.no": "no",
        "whatsapp.fab": "contáctame",
        "whatsapp.prefill": "Hola Diego, vi zar.software y me gustaría cotizar un proyecto.",

        "nav.theme.dark": "oscuro",
        "nav.theme.light": "claro",
        "nav.theme.toggle": "cambiar entre tema oscuro y claro",
        "nav.menu": "menú",
        "nav.close": "cerrar",
        "nav.time": "hora local de Diego (México)",
    },
    en: {
        "meta.title": "zar.software | custom-built software",
        "meta.description":
            "Custom software design and development: websites, online stores, internal systems and automation.",

        "nav.services": "Services",
        "nav.projects": "Projects",
        "nav.contact": "Contact",

        "hero.chip": "available for projects",
        "hero.title.pre": "Software",
        "hero.title.accent": "custom-built",
        "hero.lead":
            "I design and build websites, online stores and custom systems that solve real problems and help your business grow.",
        "hero.cta.primary": "Start a project",
        "hero.cta.secondary": "See projects",

        "term.whoami.out": "Diego Zamora - software developer",
        "term.services.l1": "SITES ........ landings · portfolios · catalogs",
        "term.services.l2": "SYSTEMS ...... dashboards · orders · tools",
        "term.services.l3": "EXTRAS ....... automation · support · SEO",
        "term.projects.out": "huimanguillo.mx · zakielpc.com · nomi.zar.mx · zar.mx",
        "term.deploy.out": "✓ your project is live",
        "term.cmd.help": "help",
        "term.cmd.services": "zar --services",
        "term.help.l1": "help ............. show this list",
        "term.help.l2": "whoami ........... who is behind zar",
        "term.help.l3": "zar .............. the zar CLI - see 'zar --help'",
        "term.help.l4": "lang ............. language - see 'lang --help'",
        "term.help.l5": "clear ............ clear the terminal",
        "term.lang.bare": "type 'lang --help'",
        "term.langhelp.l1": "--help ........... show this list",
        "term.langhelp.l2": "--detect ......... detected language",
        "term.langhelp.l3": "--set <es|en> .... switch language",
        "term.lang.set.usage": "usage: lang --set <es|en>",
        "term.zar.bare": "type 'zar --help'",
        "term.zarhelp.l1": "--help ........... show this list",
        "term.zarhelp.l2": "--info ........... about zar",
        "term.zarhelp.l3": "--services ....... what I build",
        "term.zarhelp.l4": "deploy ........... ship your site",
        "term.zarhelp.l5": "open <path> ...... open a path (~ = home)",
        "term.open.usage": "usage: zar open <path>",
        "term.info.l1": "zar.software - custom-built software",
        "term.info.l2": "by Diego Zamora (@thedackss)",
        "term.notfound": "zsh: {cmd}: command not found - type 'help'",

        "services.title": "Services",
        "services.web.title": "Websites",
        "services.web.desc":
            "Fast, clear landings, portfolios and catalogs built to look great on any phone.",
        "services.apps.title": "Custom systems",
        "services.apps.desc":
            "Tools built around how you work: dashboards, orders, inventory, bookings and internal operations.",
        "services.automation.title": "Automation",
        "services.automation.desc":
            "I connect your tools to cut manual work: WhatsApp orders, online payments, emails and alerts.",
        "services.support.title": "Support & updates",
        "services.support.desc":
            "I keep everything online, fast, visible on Google and evolving as your business grows.",

        "projects.title": "Projects",
        "projects.more": "show more",
        "projects.huimanguillo.desc":
            "Local business directory for Huimanguillo, Tabasco: categories, profiles and direct contact.",
        "projects.zakielpc.desc":
            "Site for a content creator: gamer PC catalog, pricing and quotes.",
        "projects.zarmx.desc": "Minimalist personal hub.",
        "projects.nomi.desc":
            "Chrome and Firefox extension: download your Nomi albums and chat histories.",
        "projects.auth.desc":
            "Central authentication service for the zar apps: sessions, roles and an admin panel.",

        "contact.title": "Contact",
        "contact.lead": "Tell me what you need and I'll get back to you as soon as possible.",
        "contact.form.name": "Name",
        "contact.form.email": "Email",
        "contact.form.message": "Message",
        "contact.form.send": "Send",
        "contact.form.sending": "Sending…",
        "contact.form.sent": "Message sent! I'll contact you soon.",
        "contact.form.error": "Something went wrong - try again or write to me directly.",
        "contact.form.wip": "under construction",
        "contact.card.email": "Email",
        "contact.direct": "direct",
        "contact.email": "contact@zar.software",

        "404.out": "error: 404 - page not found",
        "404.home": "back to home",
        "404.switch": "view in English",

        "langmodal.prompt": "switch to English?",
        "langmodal.yes": "yes",
        "langmodal.no": "no",
        "whatsapp.fab": "contact me",
        "whatsapp.prefill": "Hi Diego, I saw zar.software and I'd like to talk about a project.",

        "nav.theme.dark": "dark",
        "nav.theme.light": "light",
        "nav.theme.toggle": "switch between dark and light theme",
        "nav.menu": "menu",
        "nav.close": "close",
        "nav.time": "Diego's local time (Mexico)",
    },
} as const;

export type UIKey = keyof (typeof ui)["es"];

export function useTranslations(lang: Lang) {
    return function t(key: UIKey): string {
        return ui[lang][key];
    };
}
