import { defaultProfile, profileStorageKey } from "./data.js";

function loadProfile() {
  try {
    const saved = JSON.parse(localStorage.getItem(profileStorageKey));
    return saved && typeof saved === "object" && !Array.isArray(saved)
      ? { ...defaultProfile, ...saved }
      : { ...defaultProfile };
  } catch {
    return { ...defaultProfile };
  }
}

function safeUrl(value) {
  try {
    const url = new URL(value);
    return ["http:", "https:"].includes(url.protocol) ? url.href : "";
  } catch {
    return "";
  }
}

function renderProfile(profile) {
  document.title = `${profile.name} — Portofolio`;
  document.querySelector('meta[name="description"]').content =
    `Portofolio ${profile.name}, ${profile.role}.`;
  document.querySelector("#nav-name").textContent = profile.name;
  document.querySelector("#hero-name").textContent = `${profile.name}.`;
  document.querySelector("#hero-bio").textContent = profile.bio;
  document.querySelector("#hero-school").textContent = profile.school;
  document.querySelector("#portrait-name").textContent = profile.name;
  document.querySelector("#portrait-role").textContent = profile.role;
  document.querySelector("#about-lead").textContent =
    profile.bio.split(".")[0] + ".";
  document.querySelector("#about-detail").textContent = profile.about;
  document.querySelector("#fact-location").textContent = profile.location;
  document.querySelector("#fact-education").textContent = profile.school;
  document.querySelector("#fact-field").textContent = profile.role;
  document.querySelector("#fact-organization").textContent =
    profile.organization;
  document.querySelector("#fact-email").textContent = profile.email;
  document.querySelector("#contact-location").textContent = profile.location;
  document.querySelector("#footer-name").textContent = profile.name;

  const emailHref = `mailto:${profile.email}`;
  for (const selector of ["#email-cta", "#contact-email", "#contact-button"]) {
    const link = document.querySelector(selector);
    link.href = emailHref;
    if (selector === "#contact-email") link.textContent = profile.email;
  }

  const socialLink = document.querySelector("#contact-social");
  const socialUrl = safeUrl(profile.social);
  socialLink.href = socialUrl || "#kontak";
  socialLink.hidden = !socialUrl;

  const portrait = document.querySelector("#portrait-frame");
  portrait.replaceChildren();
  if (profile.photo) {
    const image = document.createElement("img");
    image.src = profile.photo;
    image.alt = `Foto ${profile.name}`;
    portrait.append(image);
  } else {
    const initials = document.createElement("div");
    initials.className = "portrait-initials";
    initials.textContent = profile.name
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0] || "")
      .join("")
      .toUpperCase();
    portrait.append(initials);
  }
}

export function initializeProfileEditor() {
  const profile = loadProfile();
  const editor = document.querySelector("#profile-editor");
  const form = document.querySelector("#profile-form");
  const photoInput = document.querySelector("#input-photo");
  let pendingPhoto = profile.photo;

  function fillForm() {
    for (const key of [
      "name",
      "role",
      "email",
      "location",
      "school",
      "organization",
      "social",
      "bio",
      "about",
    ]) {
      form.elements[key].value = profile[key] || "";
    }
    pendingPhoto = profile.photo;
    photoInput.value = "";
  }

  function showToast(message) {
    const toast = document.querySelector("#toast");
    toast.textContent = message;
    toast.classList.add("show");
    window.setTimeout(() => toast.classList.remove("show"), 2600);
  }

  document.querySelector("#open-editor").addEventListener("click", () => {
    fillForm();
    editor.showModal();
  });
  document
    .querySelector("#close-editor")
    .addEventListener("click", () => editor.close());
  editor.addEventListener("click", (event) => {
    if (event.target === editor) editor.close();
  });
  photoInput.addEventListener("change", () => {
    const [file] = photoInput.files;
    if (!file) return;
    if (!file.type.startsWith("image/") || file.size > 2_000_000) {
      photoInput.value = "";
      showToast("Pilih gambar dengan ukuran maksimal 2 MB.");
      return;
    }
    const reader = new FileReader();
    reader.addEventListener("load", () => {
      pendingPhoto = String(reader.result);
    });
    reader.readAsDataURL(file);
  });
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(form).entries());
    Object.assign(profile, values, { photo: pendingPhoto });
    try {
      localStorage.setItem(profileStorageKey, JSON.stringify(profile));
    } catch {
      showToast("Penyimpanan penuh. Coba foto berukuran lebih kecil.");
      return;
    }
    renderProfile(profile);
    editor.close();
    showToast("Profil berhasil diperbarui.");
  });
  document.querySelector("#reset-profile").addEventListener("click", () => {
    if (!window.confirm("Pulihkan seluruh data profil ke contoh awal?")) return;
    localStorage.removeItem(profileStorageKey);
    Object.assign(profile, defaultProfile);
    renderProfile(profile);
    fillForm();
    showToast("Data contoh berhasil dipulihkan.");
  });

  fillForm();
  renderProfile(profile);
}
