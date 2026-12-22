/**
 * Dark or light theme: one data-theme attribute on <html>, saved in
 * localStorage once the visitor picks one. Until then the system setting
 * decides. Cut down from the playbook terminal-ui kit's lib/appearance.ts:
 * the accent is fixed (the zar yellow), so only the theme is stored.
 *
 * The inline script in layouts/base paints the same choice before first
 * render; keep STORAGE_KEY and BACKGROUNDS in sync with it.
 */
export type Theme = "dark" | "light";

export const STORAGE_KEY = "zar.software.theme";

export const BACKGROUNDS: Record<Theme, string> = { dark: "#000000", light: "#f5f6f8" };

export function systemTheme(): Theme {
    return window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
}

export function savedTheme(): Theme | null {
    try {
        const value = localStorage.getItem(STORAGE_KEY);
        return value === "dark" || value === "light" ? value : null;
    } catch {
        return null;
    }
}

export function currentTheme(): Theme {
    return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

export function applyTheme(theme: Theme, save = true) {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", BACKGROUNDS[theme]);
    if (!save) return;
    try {
        localStorage.setItem(STORAGE_KEY, theme);
    } catch {
        // Storage can be unavailable (private mode); the choice lasts this page only.
    }
}
