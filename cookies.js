/**
 * Gestion de la bannière de cookies RGPD
 * - Stocke le choix dans localStorage
 * - Masque la bannière après acceptation ou refus
 * - Peut être étendu pour charger des scripts conditionnellement
 */
(function () {
  "use strict";

  var BANNER_ID = "cookie-banner";
  var STORAGE_KEY = "cookie_consent_hortense";

  function hideBanner() {
    var banner = document.getElementById(BANNER_ID);
    if (banner) {
      banner.classList.add("cookie-banner--hidden");
      // Suppression du DOM après animation
      setTimeout(function () {
        if (banner.parentNode) {
          banner.parentNode.removeChild(banner);
        }
      }, 400);
    }
  }

  function saveConsent(value) {
    try {
      localStorage.setItem(STORAGE_KEY, value);
    } catch (e) {
      // localStorage indisponible (navigation privée stricte)
      console.warn("Impossible d'enregistrer le consentement cookies.", e);
    }
  }

  function init() {
    var banner = document.getElementById(BANNER_ID);
    if (!banner) return;

    var existingChoice = null;
    try {
      existingChoice = localStorage.getItem(STORAGE_KEY);
    } catch (e) {
      // localStorage indisponible
    }

    // Si un choix a déjà été fait, on masque la bannière
    if (existingChoice === "accepted" || existingChoice === "refused") {
      hideBanner();
      return;
    }

    // Bouton "Tout accepter"
    var acceptBtn = document.getElementById("cookie-accept");
    if (acceptBtn) {
      acceptBtn.addEventListener("click", function () {
        saveConsent("accepted");
        hideBanner();
        // Ici, on pourrait charger les scripts analytics
        if (typeof window.loadAnalytics === "function") {
          window.loadAnalytics();
        }
      });
    }

    // Bouton "Tout refuser"
    var refuseBtn = document.getElementById("cookie-refuse");
    if (refuseBtn) {
      refuseBtn.addEventListener("click", function () {
        saveConsent("refused");
        hideBanner();
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
