// JS FACULTATIF
// Utilisez ce fichier pour de petites interactions :
// - ouverture / fermeture de menu
// - accordéons
// - onglets simples, etc.

// Exemple : toggle d'un menu mobile (à adapter à votre HTML)
const menuToggle = document.querySelector("[data-menu-toggle]");
const menu = document.querySelector("[data-menu]");

if (menuToggle && menu) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menu.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
  });
}
