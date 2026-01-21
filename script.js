document.getElementById("contactForm").addEventListener("submit", e => {
  e.preventDefault();
  alert("Pesan berhasil dikirim!");
  e.target.reset();
});
