const sectionFiles = [
  "hero.html",
  "focus.html",
  "about.html",
  "education.html",
  "experience.html",
  "skills.html",
  "projects.html",
  "certificates.html",
  "contact.html",
];

export async function loadSections() {
  const sectionRoot = document.querySelector("#portfolio-sections");
  const sectionMarkup = await Promise.all(
    sectionFiles.map(async (fileName) => {
      const sectionUrl = new URL(`../sections/${fileName}`, import.meta.url);
      const response = await fetch(sectionUrl);
      if (!response.ok) {
        throw new Error(`Gagal memuat bagian ${fileName}.`);
      }
      return response.text();
    }),
  );

  sectionRoot.innerHTML = sectionMarkup.join("\n");
}
