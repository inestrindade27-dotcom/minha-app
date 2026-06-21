document.addEventListener("DOMContentLoaded", () => {
  initArtworkCards();
  initHeaderHighlight();
});

function initArtworkCards() {
  const hoverQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
  const cards = document.querySelectorAll(".artwork-card");
  let touchHandlersBound = false;

  function setHoverMode() {
    cards.forEach((card) => {
      card.classList.remove("is-flipped");
      card.removeAttribute("tabindex");
      card.removeAttribute("role");
      card.setAttribute(
        "aria-label",
        "Passar o rato para ver detalhes da obra."
      );
    });
  }

  function setTouchMode() {
    if (touchHandlersBound) return;

    cards.forEach((card) => {
      card.addEventListener("click", () => {
        card.classList.toggle("is-flipped");
      });
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          card.classList.toggle("is-flipped");
        }
      });
      card.setAttribute("tabindex", "0");
      card.setAttribute("role", "button");
      card.setAttribute(
        "aria-label",
        "Ver detalhes da obra. Clique para alternar."
      );
    });

    touchHandlersBound = true;
  }

  function applyInteractionMode() {
    if (hoverQuery.matches) {
      setHoverMode();
    } else {
      setTouchMode();
    }
  }

  applyInteractionMode();
  hoverQuery.addEventListener("change", applyInteractionMode);
}

function initHeaderHighlight() {
  const path = window.location.pathname;
  const hash = window.location.hash;

  document.querySelectorAll(".site-nav a").forEach((link) => {
    const href = link.getAttribute("href");
    if (!href) return;

    if (href.startsWith("#") && hash === href) {
      link.classList.add("is-active");
    } else if (
      !href.startsWith("#") &&
      path.endsWith(href.replace(/^\.\//, ""))
    ) {
      link.classList.add("is-active");
    }
  });
}
