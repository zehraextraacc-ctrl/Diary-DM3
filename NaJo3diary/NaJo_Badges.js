
/* ==========================================
   NaJo – ZENTRALES BADGE-SYSTEM
   Manuelle Freischaltung + lokale Speicherung
========================================== */

(() => {
    "use strict";

    const STORAGE_KEY = "najo_unlocked_badges_v1";

    // ======================================
    // 1. ALLE BADGES
    // ======================================

    const BADGES = [
        {
            id: "naturentdecker",
            name: "Naturentdecker",
            image: "assets/badge-leaf.png",
            description:
                "Für deine erste bewusste Entdeckung und Beobachtung in der Natur."
        },
        {
            id: "bluetenfreund",
            name: "Blütenfreund",
            image: "assets/badge-flower.png",
            description:
                "Für deine Begeisterung für Blüten und Pflanzen."
        },
        {
            id: "sonnensammler",
            name: "Sonnensammler",
            image: "assets/badge-sun.png",
            description:
                "Für deine Aufmerksamkeit gegenüber Licht, Sonne und ihren Veränderungen."
        },
        {
            id: "waldentdecker",
            name: "Waldentdecker",
            image: "assets/badge-leaf.png",
            description:
                "Für deine Entdeckungen und Beobachtungen im Wald."
        },
        {
            id: "wolkenzaehler",
            name: "Wolkenzähler",
            image: "assets/badge-sun.png",
            description:
                "Für deinen Blick in den Himmel und deine Beobachtung des Wetters."
        }
    ];

    // ======================================
    // 2. ERSTE FREIGESCHALTETE BADGES
    // ======================================

    // Diese drei Badges übernehmen wir als
    // bereits vorhandenen Anfangsbestand.

    const INITIAL_BADGES = [
        "naturentdecker",
        "bluetenfreund",
        "sonnensammler"
    ];

    // ======================================
    // 3. LOKALE SPEICHERUNG
    // ======================================

    function loadUnlocked() {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);

            if (saved !== null) {
                const parsed = JSON.parse(saved);

                if (Array.isArray(parsed)) {
                    return parsed;
                }
            }
        } catch (error) {
            console.error("NaJo: Badges konnten nicht geladen werden.", error);
        }

        const initial = INITIAL_BADGES.map((id, index) => ({
            id,
            unlockedAt: index + 1
        }));

        saveUnlocked(initial);
        return initial;
    }

    function saveUnlocked(unlocked) {
        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(unlocked)
        );
    }

    // ======================================
    // 4. BADGES ABRUFEN
    // ======================================

    function getAll() {
        return BADGES;
    }

    function getUnlocked() {
        const unlocked = loadUnlocked();

        return unlocked
            .slice()
            .sort((a, b) => b.unlockedAt - a.unlockedAt)
            .map(entry => ({
                ...BADGES.find(badge => badge.id === entry.id),
                unlockedAt: entry.unlockedAt
            }))
            .filter(badge => badge.id);
    }

    function getLocked() {
        const unlockedIds = loadUnlocked().map(entry => entry.id);

        return BADGES.filter(
            badge => !unlockedIds.includes(badge.id)
        );
    }

    // ======================================
    // 5. MANUELL FREISCHALTEN
    // ======================================

    function unlock(id) {
        const badge = BADGES.find(item => item.id === id);

        if (!badge) {
            console.warn("NaJo: Dieses Badge gibt es nicht:", id);
            return false;
        }

        const unlocked = loadUnlocked();

        if (unlocked.some(item => item.id === id)) {
            return false;
        }

        const nextOrder = Math.max(
            0,
            ...unlocked.map(item => item.unlockedAt)
        ) + 1;

        unlocked.push({
            id,
            unlockedAt: nextOrder
        });

        saveUnlocked(unlocked);

        window.dispatchEvent(
            new CustomEvent("najo:badges-changed")
        );

        return true;
    }

    // ======================================
    // 6. MANUELL SPERREN
    // ======================================

    function lock(id) {
        const unlocked = loadUnlocked().filter(
            item => item.id !== id
        );

        saveUnlocked(unlocked);

        window.dispatchEvent(
            new CustomEvent("najo:badges-changed")
        );
    }

    // ======================================
    // 7. ÖFFENTLICHE FUNKTIONEN
    // ======================================

    window.NaJoBadges = {
        getAll,
        getUnlocked,
        getLocked,
        unlock,
        lock
    };

    console.log("NaJo: Badge-System wurde geladen.");
})();
