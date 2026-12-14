

// ==========================================
// NAJO LOADING SCREEN
// ==========================================

function createLoaderHTML() {
    return `
    <div class="najo-loader" id="najoLoader" hidden>
      <div class="loader-content">

        <svg
          class="loader-plant"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          width="120"
          height="120"
          fill="none"
          stroke-linecap="round"
          stroke-linejoin="round"
          role="img"
          aria-label="Eine Blume füllt sich von unten nach oben"
        >
          <defs>
            <clipPath id="flowerFillClip">
              <rect x="0" y="0" width="24" height="24">
                <animate
                  attributeName="y"
                  values="24;0;0;24"
                  keyTimes="0;0.55;0.8;1"
                  dur="3s"
                  repeatCount="indefinite"
                />
              </rect>
            </clipPath>
          </defs>

          <g fill="none" stroke="#d3ddd3" stroke-width="1.2">
            <path d="M12 5a3 3 0 1 1 3 3m-3-3a3 3 0 1 0-3 3m3-3v1M9 8a3 3 0 1 0 3 3M9 8h1m5 0a3 3 0 1 1-3 3m3-3h-1m-2 3v-1"/>
            <circle cx="12" cy="8" r="2"/>
            <path d="M12 10v12"/>
            <path d="M12 22c4.2 0 7-1.667 7-5-4.2 0-7 1.667-7 5"/>
            <path d="M12 22c-4.2 0-7-1.667-7-5 4.2 0 7 1.667 7 5"/>
          </g>

          <g clip-path="url(#flowerFillClip)" fill="none" stroke="#91b49a" stroke-width="1.6">
            <path d="M12 5a3 3 0 1 1 3 3m-3-3a3 3 0 1 0-3 3m3-3v1M9 8a3 3 0 1 0 3 3M9 8h1m5 0a3 3 0 1 1-3 3m3-3h-1m-2 3v-1"/>
            <circle cx="12" cy="8" r="2"/>
            <path d="M12 10v12"/>
            <path d="M12 22c4.2 0 7-1.667 7-5-4.2 0-7 1.667-7 5"/>
            <path d="M12 22c-4.2 0-7-1.667-7-5 4.2 0 7 1.667 7 5"/>
          </g>
        </svg>

        <h2>Einen Moment ...</h2>
        <p id="loaderMessage">Einen kleinen Moment, wir bereiten alles für dich vor.</p>

      </div>
    </div>`;
}


async function showLoader(message) {
    let loader = document.getElementById("najoLoader");

    if (!loader) {
        document.getElementById("screenContent")
            .insertAdjacentHTML("beforeend", createLoaderHTML());

        loader = document.getElementById("najoLoader");
    }

    if (message) {
        document.getElementById("loaderMessage").textContent = message;
    }

    loader.hidden = false;
}


function hideLoader() {
    const loader = document.getElementById("najoLoader");

    if (loader) {
        loader.hidden = true;
    }
}



// ==========================================
// AUTOMATISCHER LADEBILDSCHIRM
// ==========================================

// Sobald das HTML-Dokument bereit ist:
document.addEventListener("DOMContentLoaded", async () => {
    await showLoader();
});

// Sobald alle Ressourcen der Seite geladen sind:
window.addEventListener("load", () => {
    hideLoader();
});




// ==========================================
// NAJO ERROR SCREEN
// ==========================================

function createErrorHTML() {
    return `
    <div class="najo-error" id="najoError" hidden>
      <div class="error-content">

        <svg
          class="loader-plant error-plant"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          width="120"
          height="120"
          fill="none"
          stroke-linecap="round"
          stroke-linejoin="round"
          role="img"
          aria-label="Durchgestrichene Blume"
        >
          <g fill="none" stroke="#d3ddd3" stroke-width="1.3">
            <path d="M12 5a3 3 0 1 1 3 3m-3-3a3 3 0 1 0-3 3m3-3v1M9 8a3 3 0 1 0 3 3M9 8h1m5 0a3 3 0 1 1-3 3m3-3h-1m-2 3v-1"/>
            <circle cx="12" cy="8" r="2"/>
            <path d="M12 10v12"/>
            <path d="M12 22c4.2 0 7-1.667 7-5-4.2 0-7 1.667-7 5"/>
            <path d="M12 22c-4.2 0-7-1.667-7-5 4.2 0 7 1.667 7 5"/>
          </g>

          <path d="M3 21 L21 3" stroke="#d3ddd3" stroke-width="1.8"/>
        </svg>

        <h2>Ups, das hat nicht geklappt.</h2>

        <p id="errorMessage">
          Da ist etwas schiefgelaufen. Bitte versuche es noch einmal.
        </p>

        <button class="error-retry-button" id="retryButton">
          Erneut versuchen
        </button>

      </div>
    </div>`;
}


async function showError(message) {
    let errorScreen = document.getElementById("najoError");

    if (!errorScreen) {
        document.getElementById("screenContent")
            .insertAdjacentHTML("beforeend", createErrorHTML());

        errorScreen = document.getElementById("najoError");

        document.getElementById("retryButton")
            .addEventListener("click", () => {
                window.location.reload();
            });
    }

    if (message) {
        document.getElementById("errorMessage").textContent = message;
    }

    hideLoader();
    errorScreen.hidden = false;
}


function hideError() {
    const errorScreen = document.getElementById("najoError");

    if (errorScreen) {
        errorScreen.hidden = true;
    }
}


// ==========================================
// AUTOMATISCHE FEHLERERKENNUNG
// ==========================================

window.addEventListener("error", (event) => {
    console.error("NaJo hat einen Fehler erkannt:", event.error);

    showError(
        "Da ist etwas schiefgelaufen. Bitte lade die Seite erneut."
    ).catch(error => {
        console.error("Fehlerbildschirm konnte nicht angezeigt werden:", error);
    });
});


window.addEventListener("unhandledrejection", (event) => {
    console.error("NaJo hat einen asynchronen Fehler erkannt:", event.reason);

    showError(
        "Etwas konnte leider nicht verarbeitet werden. Bitte versuche es erneut."
    ).catch(error => {
        console.error("Fehlerbildschirm konnte nicht angezeigt werden:", error);
    });
});
