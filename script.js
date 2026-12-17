const USER_EMAIL = "nama@contoh.com";

// Tahun otomatis di footer
document.getElementById("year").textContent = new Date().getFullYear();

// Fallback ke inisial FR jika foto.jpg belum diunggah
const profilePhoto = document.getElementById("profilePhoto");
const photoFrame = profilePhoto.closest(".photo-frame");
profilePhoto.addEventListener("error", () => {
  photoFrame.classList.add("missing");
});

// Toast notifikasi
const toast = document.getElementById("toast");
let toastTimer;
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2400);
}

// Mode gelap / terang
const themeToggle = document.getElementById("themeToggle");
function applyTheme(mode) {
  const isDark = mode === "dark";
  document.body.classList.toggle("dark", isDark);
  themeToggle.textContent = isDark ? "☀️" : "🌙";
}

const savedTheme = localStorage.getItem("theme");
if (savedTheme) applyTheme(savedTheme);

themeToggle.addEventListener("click", () => {
  const next = document.body.classList.contains("dark") ? "light" : "dark";
  applyTheme(next);
  localStorage.setItem("theme", next);
});

// Menu mobile
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => navLinks.classList.remove("open"));
});

// Salin email
document.getElementById("copyEmailBtn").addEventListener("click", () => {
  if (navigator.clipboard) {
    navigator.clipboard
      .writeText(USER_EMAIL)
      .then(() => showToast("Email berhasil disalin"))
      .catch(() => showToast(`Email: ${USER_EMAIL}`));
  } else {
    showToast(`Email: ${USER_EMAIL}`);
  }
});

// Filter Proyek Kampus / Catatan Belajar / Eksperimen
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const filter = btn.dataset.filter;
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    projectCards.forEach((card) => {
      const match = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("hidden", !match);
    });
  });
});

// Form kontak -> buka draft email
document.getElementById("contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("senderName").value.trim();
  const email = document.getElementById("senderEmail").value.trim();
  const message = document.getElementById("senderMessage").value.trim();

  const subject = encodeURIComponent(`Pesan dari ${name} via Website`);
  const body = encodeURIComponent(`Nama: ${name}\nEmail: ${email}\n\n${message}`);

  window.location.href = `mailto:${USER_EMAIL}?subject=${subject}&body=${body}`;
  showToast("Membuka draft email...");
});
