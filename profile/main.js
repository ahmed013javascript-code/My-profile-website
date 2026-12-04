let isDark = false;
let pageBody = document.body;
let darkModeToggle = document.getElementById("dark-mode-toggle");

function toggleDarkMode() {
    isDark = !isDark;
    pageBody.classList.toggle("dark-mode", isDark);

    darkModeToggle.textContent = isDark ? "Switch to Light Mode" : "Switch to Light Mode" ? "Dark Mode" : "Dark Mode"; // or simplified:
    darkModeToggle.textContent = isDark ? "Light Mode" : "Dark Mode";
}

darkModeToggle.addEventListener("click", toggleDarkMode);