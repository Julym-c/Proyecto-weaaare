const themeToggle = document.querySelector("#theme-toggle");
const themeIcon = document.querySelector(".theme-icon");
const themeLabel = document.querySelector(".theme-label");

const root = document.documentElement;

function updateTheme(theme) {
  root.setAttribute("data-theme", theme);

  const isDark = theme === "dark";

  // Actualizar el icono
  themeIcon.innerHTML = isDark
    ? '<i data-lucide="sun"></i>'
    : '<i data-lucide="moon"></i>';

  // Actualizar el texto
  themeLabel.textContent = isDark
    ? "Modo claro"
    : "Modo oscuro";

  // Actualizar el nombre accesible
  themeToggle.setAttribute(
    "aria-label",
    isDark ? "Activar modo claro" : "Activar modo oscuro"
  );

  // Volver a renderizar el icono de Lucide
  lucide.createIcons();
}

themeToggle.addEventListener("click", () => {
  const currentTheme = root.getAttribute("data-theme");

  const newTheme = currentTheme === "dark"
    ? "light"
    : "dark";

  localStorage.setItem("theme", newTheme);

  updateTheme(newTheme);
});

// Inicializar el tema
const savedTheme = localStorage.getItem("theme");

updateTheme(savedTheme || "light");