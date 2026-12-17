// === 1. MODO CLARO / OSCURO ===
const htmlEl = document.documentElement;
const themeBtn = document.getElementById("themeToggle");
const phoneDevice = document.getElementById("phoneDevice");

function getCurrentTheme() {
    return phoneDevice
        ? phoneDevice.getAttribute("data-phone-theme") || "dark"
        : htmlEl.getAttribute("data-theme") || "dark";
}

function applyTheme(theme) {
    if (phoneDevice) {
        phoneDevice.setAttribute("data-phone-theme", theme);
        localStorage.setItem("negocios-phone-theme", theme);
    } else {
        htmlEl.setAttribute("data-theme", theme);
        localStorage.setItem("negocios-theme", theme);
    }
    if (themeBtn) {
        themeBtn.textContent = theme === "dark" ? "☀️ Modo Claro" : "🌙 Modo Oscuro";
    }
}

const savedTheme = phoneDevice
    ? localStorage.getItem("negocios-phone-theme") || "dark"
    : localStorage.getItem("negocios-theme") || "dark";
applyTheme(savedTheme);

if (themeBtn) {
    themeBtn.addEventListener("click", () => {
        applyTheme(getCurrentTheme() === "dark" ? "light" : "dark");
    });
}
