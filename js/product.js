//Kedves tanárúr nekem ehez halvány lila gözőm sem volt, hogy kellene megcsinálni ezért youtube "HOW TO" tutorialt használtam (a szöveg minden a miénk csak a script nem)

var termekAdatok = document.querySelector(".termek-adatok")



var parameterek = new URLSearchParams(window.location.search)
var id = parameterek.get("id")

var termek = null

for (var i = 0; i < termekek.length; i++) {
    if (termekek[i].id == id) {
        termek = termekek[i]
    }
}

if (termek == null) {
    termekAdatok.innerHTML = `
        <h2 class="text-white text-center">Ez a termék nem található.</h2>
    `
} else {
    document.title = termek.nev

    var meretGombok = ""
    for (var j = 0; j < termek.meretek.length; j++) {
        var bejelolve = ""
        if (j == 0) {
            bejelolve = "checked"
        }
        meretGombok += `
            <input type="radio" class="btn-check" name="meret" id="meret${j}" ${bejelolve}>
            <label class="btn btn-outline-light" for="meret${j}">${termek.meretek[j]}</label>
        `
    }

    termekAdatok.innerHTML = `
        <div class="col-12 col-lg-5 mb-4">
            <img class="w-100 termek-kep" src="${termek.kep}" alt="${termek.nev}">
        </div>
        <div class="col-12 col-lg-7 text-white">
            <h1 class="fw-bold">${termek.nev}</h1>
            <p class="fs-3 fw-bold ar">${termek.ar} Ft</p>
            <p class="fs-5">${termek.leiras}</p>

            <h5 class="mt-4">Méret:</h5>
            <div class="d-flex flex-wrap gap-1 mb-4">
                ${meretGombok}
            </div>

            <button type="button" class="btn btn-lg kosarba">Kosárba</button>
        </div>
    `
}
