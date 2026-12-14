/* ==========================================
   NaJo – ZENTRALE EINSTELLUNGEN (DARKMODE & SPRACHE)
========================================== */

(() => {
    "use strict";

    function getLanguage() {
        return localStorage.getItem("najo_language") === "en" ? "en" : "de";
    }

    function isDark() {
        return localStorage.getItem("najo_dark") === "true";
    }

    function applyDarkMode(enabled) {
        const active = typeof enabled === "boolean" ? enabled : isDark();
        if (document.body) {
            document.body.classList.toggle("dark", active);
        }
        document.documentElement.classList.toggle("dark", active);
        localStorage.setItem("najo_dark", String(active));
    }

    function applyLanguage(lang) {
        const currentLang = lang === "en" ? "en" : "de";
        document.documentElement.lang = currentLang;
        localStorage.setItem("najo_language", currentLang);

        document.querySelectorAll("[data-de]").forEach((element) => {
            if (element.dataset[currentLang] !== undefined) {
                element.textContent = element.dataset[currentLang];
            }
        });

        document.querySelectorAll("[data-placeholder-de]").forEach((element) => {
            const key = currentLang === "en" ? "placeholderEn" : "placeholderDe";
            if (element.dataset[key] !== undefined) {
                element.placeholder = element.dataset[key];
            }
        });

        document.querySelectorAll("[data-aria-de]").forEach((element) => {
            const key = currentLang === "en" ? "ariaEn" : "ariaDe";
            if (element.dataset[key] !== undefined) {
                element.setAttribute("aria-label", element.dataset[key]);
            }
        });

        document.querySelectorAll("[data-title-de]").forEach((element) => {
            const key = currentLang === "en" ? "titleEn" : "titleDe";
            if (element.dataset[key] !== undefined) {
                element.title = element.dataset[key];
            }
        });

        window.dispatchEvent(
            new CustomEvent("najo:language-changed", {
                detail: { language: currentLang }
            })
        );
    }

    window.NaJoPreferences = {
        getLanguage,
        isDark,
        applyDarkMode,
        applyLanguage
    };

    applyDarkMode();

    document.addEventListener("DOMContentLoaded", () => {
        applyDarkMode();
        applyLanguage(getLanguage());
    });

    window.addEventListener("storage", (event) => {
        if (event.key === "najo_dark") {
            applyDarkMode();
        }
        if (event.key === "najo_language") {
            applyLanguage(getLanguage());
        }
    });
})();
