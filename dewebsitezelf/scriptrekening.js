// Rekeningnummer dat op de rekeningoverzichtspagina wordt getoond.
const accountNumber = "NL00 VOLK 0123 4567 89";
document.querySelector("#account-number").textContent = accountNumber;

// Elementen van het inklapbare navigatiemenu.
const menuButton = document.querySelector(".menu-button");
const menu = document.querySelector("#account-menu");

function setMenuOpen(isOpen) {
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menu.hidden = !isOpen;
}

// Laat het menu openen en sluiten via de knop, een link of de Escape-toets.
menuButton.addEventListener("click", () => {
    setMenuOpen(menuButton.getAttribute("aria-expanded") !== "true");
});

menu.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
        setMenuOpen(false);
    }
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        setMenuOpen(false);
        menuButton.focus();
    }
});