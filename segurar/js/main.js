// Pega aquí las direcciones reales de cada descarga.
const LINKS = { apk: "", usuario: "", tecnico: "" };
const notice = document.querySelector(".notice");

document.querySelectorAll("[data-link]").forEach((button) => {
  const url = LINKS[button.dataset.link];
  if (url) {
    button.href = url;
    return;
  }
  button.addEventListener("click", (event) => {
    event.preventDefault();
    notice.textContent = "Este archivo todavía no está disponible.";
  });
});
