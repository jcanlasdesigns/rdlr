// MOBILE NAVIGATION
const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".navigation");

if (menuToggle && navigation) {
    menuToggle.addEventListener("click", () => {
        const isOpen = navigation.classList.toggle("open");
        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    });

    navigation.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            navigation.classList.remove("open");
            menuToggle.setAttribute("aria-expanded", "false");
        });
    });
}

// AUTOMATIC COPYRIGHT YEAR
const year = document.getElementById("year");
if (year) {
    year.textContent = new Date().getFullYear();
}

// CLOSE MOBILE NAV WHEN CLICKING OUTSIDE
document.addEventListener("click", (event) => {
    if (!navigation || !menuToggle) return;

    const clickedInsideNav = navigation.contains(event.target);
    const clickedToggle = menuToggle.contains(event.target);

    if (!clickedInsideNav && !clickedToggle && navigation.classList.contains("open")) {
        navigation.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
    }
});