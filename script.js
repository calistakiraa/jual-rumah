const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");

if (menuBtn && navMenu) {
  menuBtn.addEventListener("click", () => {
    navMenu.classList.toggle("show");
  });

  document.querySelectorAll(".nav a").forEach((link) => {
    link.addEventListener("click", () => navMenu.classList.remove("show"));
  });
}

const yearNode = document.getElementById("year");
if (yearNode) {
  yearNode.textContent = String(new Date().getFullYear());
}

const backToTop = document.getElementById("backToTop");
if (backToTop) {
  const toggleBackToTop = () => {
    backToTop.classList.toggle("show", window.scrollY > 220);
  };

  toggleBackToTop();
  window.addEventListener("scroll", toggleBackToTop, { passive: true });

  backToTop.addEventListener("click", (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
}

const leadForm = document.getElementById("leadForm");
const formMessage = document.getElementById("formMessage");

if (leadForm && formMessage) {
  leadForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const nama = document.getElementById("nama").value.trim();
    const telepon = document.getElementById("telepon").value.trim();

    if (!nama || !telepon) {
      formMessage.textContent = "Mohon isi nama dan nomor WhatsApp dulu.";
      formMessage.style.color = "#b42318";
      return;
    }

    formMessage.textContent = "Mengarahkan ke WhatsApp...";
    formMessage.style.color = "#0c7a43";

    const nomorTujuan = "62811398843";
    const isiPesan = [
        "Halo, saya melihat iklan jual tanah yang Anda pasang dan saya tertarik.",
        `Nama: ${nama}`,
        `No. WhatsApp: ${telepon}`,
        "Apakah tanahnya masih tersedia? Boleh minta info detailnya seperti lokasi, luas tanah, harga, dan sertifikatnya?"
    ].join("\n");

    const url = `https://wa.me/${nomorTujuan}?text=${encodeURIComponent(isiPesan)}`;
    window.open(url, "_blank");
  });
}
