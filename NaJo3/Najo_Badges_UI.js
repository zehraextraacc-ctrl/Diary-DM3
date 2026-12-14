(() => {
    const root = document.getElementById("najoBadges");

    if (!root || !window.NaJoBadges) {
        return;
    }

    const TEXT = {
        de: {
            myBadges: "Meine Badges",
            allBadges: "Alle Badges",
            closeDetail: "Detailansicht schließen",
            lockedDesc:
                "Dieses Badge ist noch gesperrt. Entdecke weiter in der Natur, um es freizuschalten.",
            flipHint:
                "Tippe auf das Badge, um es zu drehen und die Beschreibung zu sehen."
        },
        en: {
            myBadges: "My Badges",
            allBadges: "All Badges",
            closeDetail: "Close detail view",
            lockedDesc:
                "This badge is still locked. Keep exploring nature to unlock it.",
            flipHint:
                "Tap the badge to flip it and view the description."
        }
    };

    function getLang() {
        return localStorage.getItem("najo_language") === "en" ? "en" : "de";
    }

    function badgeTitle(badge, lang) {
        return lang === "en" && badge.nameEn ? badge.nameEn : badge.name;
    }

    function badgeDesc(badge, lang) {
        return lang === "en" && badge.descriptionEn
            ? badge.descriptionEn
            : (badge.description || "");
    }

    root.innerHTML = "";

    function create(tag, className, text = "") {
        const element = document.createElement(tag);

        if (className) {
            element.className = className;
        }

        if (text) {
            element.textContent = text;
        }

        return element;
    }

    const bar = create("button", "najo-badge-bar");
    bar.type = "button";
    bar.setAttribute("aria-expanded", "false");

    const label = create("span", "najo-badge-label", TEXT[getLang()].myBadges);
    const preview = create("span", "najo-badge-preview");
    const arrow = create("span", "najo-badge-arrow");

    bar.appendChild(label);
    bar.appendChild(preview);
    bar.appendChild(arrow);

    const dropdown = create("div", "najo-badge-overlay");
    dropdown.hidden = true;

    const panel = create("div", "najo-badge-panel");
    const heading = create("h2", "najo-badge-heading", TEXT[getLang()].allBadges);
    const grid = create("div", "najo-badge-grid");

    panel.appendChild(heading);
    panel.appendChild(grid);
    dropdown.appendChild(panel);

    let detailOverlay = null;
    let openDetailState = null;

    function setDropdownOpen(open) {
        dropdown.hidden = !open;
        arrow.classList.toggle("is-open", open);
        bar.setAttribute("aria-expanded", String(open));
    }

    bar.addEventListener("click", () => {
        setDropdownOpen(dropdown.hidden);
    });

    function closeDetail() {
        if (detailOverlay) {
            detailOverlay.remove();
            detailOverlay = null;
            openDetailState = null;
        }
    }

    function openDetail(badge, isUnlocked) {
        closeDetail();
        openDetailState = { badge, isUnlocked };

        const lang = getLang();
        const t = TEXT[lang];
        const title = badgeTitle(badge, lang);

        detailOverlay = create("div", "najo-badge-detail-overlay");

        const detail = create("div", "najo-badge-detail");

        const closeButton = create("button", "najo-badge-detail-close", "×");
        closeButton.type = "button";
        closeButton.setAttribute("aria-label", t.closeDetail);

        closeButton.addEventListener("click", (event) => {
            event.stopPropagation();
            closeDetail();
        });

        const name = create("h2", "najo-badge-detail-name", title);

        const flip = create("button", "najo-badge-flip");
        flip.type = "button";

        const flipInner = create("span", "najo-badge-flip-inner");

        const front = create("span", "najo-badge-flip-front");
        const back = create("span", "najo-badge-flip-back");

        const image = document.createElement("img");
        image.src = badge.image;
        image.alt = title;

        front.appendChild(image);

        back.textContent = isUnlocked
            ? badgeDesc(badge, lang)
            : t.lockedDesc;

        flipInner.appendChild(front);
        flipInner.appendChild(back);
        flip.appendChild(flipInner);

        flip.addEventListener("click", () => {
            flip.classList.toggle("is-flipped");
        });

        const hint = create("p", "najo-badge-hint", t.flipHint);

        detail.appendChild(closeButton);
        detail.appendChild(name);
        detail.appendChild(flip);
        detail.appendChild(hint);

        detailOverlay.appendChild(detail);
        document.body.appendChild(detailOverlay);

        detailOverlay.addEventListener("click", (event) => {
            if (event.target === detailOverlay) {
                closeDetail();
            }
        });
    }

    function renderBadges() {
        const lang = getLang();
        const t = TEXT[lang];

        label.textContent = t.myBadges;
        heading.textContent = t.allBadges;

        const allBadges = window.NaJoBadges.getAll();
        const unlocked = window.NaJoBadges.getUnlocked();
        const unlockedIds = new Set(unlocked.map((badge) => badge.id));

        const barBadges = unlocked.length >= 3
            ? unlocked.slice(0, 3)
            : allBadges.slice(0, 3);

        preview.innerHTML = "";

        barBadges.forEach((badge) => {
            const title = badgeTitle(badge, lang);
            const image = document.createElement("img");
            image.src = badge.image;
            image.alt = title;
            image.title = title;

            preview.appendChild(image);
        });

        grid.innerHTML = "";

        allBadges.forEach((badge) => {
            const isUnlocked = unlockedIds.has(badge.id);
            const title = badgeTitle(badge, lang);

            const item = create(
                "button",
                isUnlocked ? "najo-badge-item" : "najo-badge-item is-locked"
            );
            item.type = "button";

            const circle = create("span", "najo-badge-circle");

            const image = document.createElement("img");
            image.src = badge.image;
            image.alt = title;

            circle.appendChild(image);

            const name = create("span", "najo-badge-name", title);

            item.appendChild(circle);
            item.appendChild(name);

            item.addEventListener("click", () => {
                openDetail(badge, isUnlocked);
            });

            grid.appendChild(item);
        });

        if (openDetailState) {
            openDetail(openDetailState.badge, openDetailState.isUnlocked);
        }
    }

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && detailOverlay) {
            closeDetail();
        }
    });

    root.appendChild(bar);
    root.appendChild(dropdown);

    renderBadges();

    window.addEventListener("najo:badges-changed", renderBadges);
    window.addEventListener("najo:language-changed", renderBadges);
})();
