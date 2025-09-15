let isDark = false;

function toggleDarkMode() {
    let body = document.body;
    if (!isDark) {
        body.style.backgroundColor = "#121212"; // خلفية ليلية داكنة
        body.style.color = "#f5f5f5";           // النصوص فاتحة
        isDark = true;
    } else {
        body.style.backgroundColor = "white";   // يرجع افتراضي
        body.style.color = "black";
        isDark = false;
    }
}
