// Demo-inloggegevens; deze controle is alleen bedoeld voor dit prototype.
const gebruikersnaam = "admin";
const wachtwoord = "admin123";

// Elementen voor het navigatiemenu en het inlogformulier.
const menuButton = document.querySelector(".menu-button");
const menu = document.querySelector("#login-menu");
const loginForm = document.querySelector("#login-form");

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

function login(event) {
    event.preventDefault();
    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;
    let melding = document.getElementById("melding");

    if (user === gebruikersnaam) {
        if (pass === wachtwoord) {
            melding.innerText = "Ingelogd!";
            // Na een geslaagde demo-inlog gaat de gebruiker naar het rekeningoverzicht.
            window.location.href = "rekening.html";
        } else {
            melding.innerText = "Verkeerde gegevens!";
            melding.hidden = false;
        }
    } else {
        melding.innerText = "Verkeerde gegevens!";
        melding.hidden = false;
    }
}

loginForm.addEventListener("submit", login);