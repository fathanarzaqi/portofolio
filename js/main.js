import { initializeProfileEditor } from "./profile-editor.js";
import { initializeCertificates } from "./certificates.js";
import { loadSections } from "./sections.js";

await loadSections();
await initializeCertificates();
initializeProfileEditor();

document.querySelector("#print-button").addEventListener("click", () => {
  window.print();
});

document.querySelector("#current-year").textContent = new Date().getFullYear();
