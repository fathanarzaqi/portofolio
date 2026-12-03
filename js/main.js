import { initializeProfileEditor } from "./profile-editor.js";
import { initializeCertificates } from "./certificates.js";
import { loadSections } from "./sections.js";

await loadSections();
await initializeCertificates();
initializeProfileEditor();

const navToggle = document.querySelector("#nav-toggle");
const navLinks = document.querySelector("#nav-links");

if (navToggle && navLinks) {
  const closeMenu = () => {
    navLinks.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  };

  navToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.addEventListener("click", (event) => {
    const link = event.target.closest("a");
    if (!link) return;
    for (const item of navLinks.querySelectorAll("a")) {
      item.classList.toggle("is-active", item === link);
    }
    closeMenu();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });
}

document.querySelector("#print-button").addEventListener("click", () => {
  window.print();
});

document.querySelector("#current-year").textContent = new Date().getFullYear();
