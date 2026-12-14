/* ==========================================
   NaJo – ZENTRALES BADGE-SYSTEM
   Manuelle Freischaltung + lokale Speicherung
========================================== */

(() => {
    "use strict";

    const STORAGE_KEY = "najo_unlocked_badges_v2";

    // ======================================
    // 1. ALLE BADGES
    // ======================================

    const BADGES = [
        {
            id: "naturentdecker",
            name: "Naturentdecker",
            nameEn: "Nature Explorer",
            image: "bilder/Badge1.png",
            description:
                "Für deine erste bewusste Entdeckung und Beobachtung in der Natur.",
            descriptionEn:
                "For your first mindful discovery and observation in nature."
        },
        {
            id: "bluetenfreund",
            name: "Blütenfreund",
            nameEn: "Blossom Friend",
            image: "bilder/Badge2.png",
            description:
                "Für deine Begeisterung für Blüten und Pflanzen.",
            descriptionEn:
                "For your enthusiasm for blossoms and plants."
        },
        {
            id: "sonnensammler",
            name: "Sonnensammler",
            nameEn: "Sun Collector",
            image: "bilder/Badge3.png",
            description:
                "Für deine Aufmerksamkeit gegenüber Licht, Sonne und ihren Veränderungen.",
            descriptionEn:
                "For your attention to light, sun and their changes."
        },
        {
            id: "sommerentdecker",
            name: "Sommerentdecker",
            nameEn: "Summer Explorer",
            image: "bilder/Badge4.png",
            description:
                "Für aufmerksame Beobachtungen und Zeichnungen im Sommer, wenn die Natur in voller Blüte steht.",
            descriptionEn:
                "For attentive observations and drawings in summer when nature is in full bloom."
        },
        {
            id: "winterentdecker",
            name: "Winterentdecker",
            nameEn: "Winter Explorer",
            image: "bilder/Badge5.png",
            description:
                "Für aufmerksames Beobachten bei Kälte, Frost und klarem Winterlicht.",
            descriptionEn:
                "For attentive observation in cold, frost and crisp winter light."
        },
        {
            id: "herbstentdecker",
            name: "Herbstentdecker",
            nameEn: "Autumn Explorer",
            image: "bilder/Badge6.png",
            description:
                "Für deine Entdeckungen von Herbstfarben, Blättern und Veränderungen.",
            descriptionEn:
                "For your discoveries of autumn colors, leaves and seasonal changes."
        }
    ];

    // ======================================
    // 2. ERSTE FREIGESCHALTETE BADGES
    // ======================================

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
            .sort((a, b) => a.unlockedAt - b.unlockedAt)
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
