let aantal = 0;

let aantalTekst = document.getElementById("aantalTekst");
let melding = document.getElementById("melding");

let plusKnop = document.getElementById("plus");
let minKnop = document.getElementById("min");
let resetKnop = document.getElementById("reset");
function updateScherm() {
    aantalTekst.innerText = "Aantal Red Bulls: " + aantal;
    if (aantal >= 5) {
        melding.innerText = "Pauze? Water is ook lekker 🥤";
        aantalTekst.style.color = "red";
    } else if (aantal >= 3) {
        melding.innerText = "Dat zijn er best veel…";
        aantalTekst.style.color = "orange";
    } else {
        melding.innerText = "";
        aantalTekst.style.color = "green";
    }
}
plusKnop.addEventListener("click", function () {
    aantal++;
    updateScherm();
});
minKnop.addEventListener("click", function () {
    if (aantal > 0) {
        aantal--;
        updateScherm();
    }
});
resetKnop.addEventListener("click", function () {
    aantal = 0;
    updateScherm();
});
