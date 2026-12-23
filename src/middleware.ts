import { defineMiddleware } from "astro:middleware";

const CSP = [
    "default-src 'self'",
    "script-src 'self' 'unsafe-inline' https://challenges.cloudflare.com",
    "style-src 'self' 'unsafe-inline'",
    "font-src 'self' data:",
    "img-src 'self' data:",
    "connect-src 'self' https://challenges.cloudflare.com",
    "frame-src https://challenges.cloudflare.com",
    "frame-ancestors 'none'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
].join("; ");

function applySecurityHeaders(response: Response): Response {
    const headers = new Headers(response.headers);
    headers.set("X-Content-Type-Options", "nosniff");
    headers.set("X-Frame-Options", "DENY");
    headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
    headers.set("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
    if (import.meta.env.PROD) {
        headers.set("Content-Security-Policy", CSP);
    }
    return new Response(response.body, {
        status: response.status,
        statusText: response.statusText,
        headers,
    });
}

// The nav toggle links carry ?lang=xx; persist the choice and clean the URL.
export const onRequest = defineMiddleware(async (context, next) => {
    const lang = context.url.searchParams.get("lang");

    if (lang === "es" || lang === "en") {
        context.cookies.set("lang", lang, {
            path: "/",
            maxAge: 60 * 60 * 24 * 365,
            sameSite: "lax",
            secure: import.meta.env.PROD,
        });

        const url = new URL(context.url);
        url.searchParams.delete("lang");
        return applySecurityHeaders(context.redirect(url.pathname + url.search, 302));
    }

    return applySecurityHeaders(await next());
});
