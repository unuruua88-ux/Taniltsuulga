// Theme toggle (dark / light) with simple persistence
(function () {
    var toggle = document.getElementById("theme-toggle");
    if (!toggle) return;

    var prefersDark =
        window.matchMedia &&
        window.matchMedia("(prefers-color-scheme: dark)").matches;

    var stored = null;
    try {
        stored = localStorage.getItem("unurjargal-theme");
    } catch (e) {}

    if (stored === "dark" || (!stored && prefersDark)) {
        document.body.classList.add("dark");
        toggle.textContent = "Light mode";
    }

    toggle.addEventListener("click", function () {
        var isDark = document.body.classList.toggle("dark");
        toggle.textContent = isDark ? "Light mode" : "Dark mode";
        try {
            localStorage.setItem(
                "unurjargal-theme",
                isDark ? "dark" : "light"
            );
        } catch (e) {}
    });
})();