const certificateRoot = new URL("../assets/sertifikat/", import.meta.url);

export async function initializeCertificates() {
  const certificateRows = document.querySelectorAll("[data-certificate-file]");

  await Promise.all(
    [...certificateRows].map(async (row) => {
      const fileName = row.dataset.certificateFile;
      const sharedUrl = row.dataset.certificateUrl;
      const link = row.querySelector(".cert-open");
      const status = row.querySelector(".cert-file-status");

      if (sharedUrl) {
        const fileUrl = new URL(sharedUrl);
        if (!["http:", "https:"].includes(fileUrl.protocol)) return;
        link.href = fileUrl.href;
        link.hidden = false;
        status.hidden = true;
        return;
      }

      const fileUrl = new URL(fileName, certificateRoot);

      try {
        const response = await fetch(fileUrl, { method: "HEAD" });
        if (!response.ok) return;
        link.href = fileUrl.href;
        link.hidden = false;
        status.hidden = true;
      } catch {
        status.textContent = "PDF belum tersedia";
      }
    }),
  );
}
