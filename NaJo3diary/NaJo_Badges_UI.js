
(() => {
    const root = document.getElementById("najoBadges");

    if (!root || !window.NaJoBadges) {
        return;
    }

    // Vorhandenen Inhalt aufbauen
    root.innerHTML = "";

    // Hilfsfunktion für HTML-Elemente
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

    // Hauptleiste
    const bar = create("button", "najo-badge-bar");
    bar.type = "button";

    const label = create("span", "najo-badge-label", "Meine Badges");
    const preview = create("span", "najo-badge-preview");
    const arrow = create("span", "najo-badge-arrow");

    bar.appendChild(label);
    bar.appendChild(preview);
    bar.appendChild(arrow);

    // Dropdown
    const dropdown = create("div", "najo-badge-overlay");
    dropdown.hidden = true;

    const panel = create("div", "najo-badge-panel");
    const grid = create("div", "najo-badge-grid");

    panel.appendChild(grid);
    dropdown.appendChild(panel);

    // Detailansicht
    let detailOverlay = null;

    // Dropdown öffnen und schließen
    function setDropdownOpen(open) {
        dropdown.hidden = !open;
        arrow.classList.toggle("is-open", open);
    }

    bar.addEventListener("click", () => {
        setDropdownOpen(dropdown.hidden);
    });

    // Detailansicht schließen
    function closeDetail() {
        if (detailOverlay) {
            detailOverlay.remove();
            detailOverlay = null;
        }
    }

    // Detailansicht öffnen
    function openDetail(badge) {
        closeDetail();

        detailOverlay = create("div", "najo-badge-detail-overlay");

        const detail = create("div", "najo-badge-detail");

        // Schließen-Knopf
        const closeButton = create("button", "najo-badge-detail-close", "×");
        closeButton.type = "button";
        closeButton.setAttribute("aria-label", "Detailansicht schließen");

        closeButton.addEventListener("click", (event) => {
            event.stopPropagation();
            closeDetail();
        });

        // Badge-Name
        const name = create("h2", "najo-badge-detail-name", badge.name);

        // Drehbares Badge
        const flip = create("button", "najo-badge-flip");
        flip.type = "button";

        const flipInner = create("span", "najo-badge-flip-inner");

        const front = create("span", "najo-badge-flip-front");
        const back = create("span", "najo-badge-flip-back");

        const image = document.createElement("img");
        image.src = badge.image;
        image.alt = badge.name;

        front.appendChild(image);

        back.textContent = badge.description || "";

        flipInner.appendChild(front);
        flipInner.appendChild(back);
        flip.appendChild(flipInner);

        flip.addEventListener("click", () => {
            flip.classList.toggle("is-flipped");
        });

        const hint = create(
            "p",
            "najo-badge-hint",
            "Tippe auf das Badge, um die Beschreibung zu sehen."
        );

        detail.appendChild(closeButton);
        detail.appendChild(name);
        detail.appendChild(flip);
        detail.appendChild(hint);

        detailOverlay.appendChild(detail);

        // Wichtig: Die Detailansicht wird zusätzlich eingefügt.
        // Das Dropdown wird dabei NICHT geschlossen.
        document.body.appendChild(detailOverlay);

        // Klick auf den Hintergrund schließt nur die Detailansicht
        detailOverlay.addEventListener("click", (event) => {
            if (event.target === detailOverlay) {
                closeDetail();
            }
        });
    }

    // Badges aktualisieren
    function renderBadges() {
        const unlocked = window.NaJoBadges.getUnlocked();
        const recent = unlocked.slice(0, 3);

        // Vorschau aktualisieren
        preview.innerHTML = "";

        recent.forEach((badge) => {
            const image = document.createElement("img");
            image.src = badge.image;
            image.alt = badge.name;
            image.title = badge.name;

            preview.appendChild(image);
        });

        // Nur freigeschaltete Badges anzeigen
        grid.innerHTML = "";

        unlocked.forEach((badge) => {
            const item = create("button", "najo-badge-item");
            item.type = "button";

            const circle = create("span", "najo-badge-circle");

            const image = document.createElement("img");
            image.src = badge.image;
            image.alt = badge.name;

            circle.appendChild(image);

            const name = create("span", "najo-badge-name", badge.name);

            item.appendChild(circle);
            item.appendChild(name);

            // Wichtig: Nur Detailansicht öffnen.
            // Das Dropdown bleibt geöffnet!
            item.addEventListener("click", () => {
                openDetail(badge);
            });

            grid.appendChild(item);
        });
    }

    // Escape schließt nur die Detailansicht
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && detailOverlay) {
            closeDetail();
        }
    });

    // Elemente einsetzen
    root.appendChild(bar);
    root.appendChild(dropdown);

    // Erstes Rendern
    renderBadges();

    // Bei Änderungen an den Badges neu rendern
    window.addEventListener("najo:badges-changed", renderBadges);
})();
