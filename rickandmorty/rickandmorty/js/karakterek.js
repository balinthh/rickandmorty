var kartyak = document.querySelector(".kartyak")
var kc = document.querySelector(".kc")
var karakterek = []

async function init() {
    try {
        var response = await fetch("https://rickandmortyapi.com/api/character")
        var data = await response.json()

        karakterek = data.results

        for (let i = 0; i < karakterek.length; i++) {
            kartyak.innerHTML += `
                <div class="card">
                    <img src="${karakterek[i].image}" alt="Avatar">
                    <div class="card__content">
                        <p class="card__title text-white text-center mt-5">
                            ${karakterek[i].name}
                        </p>
                    </div>
                </div>
            `
        }

    } catch (error) {
        alert("Hiba " + error)
    }
}

document.querySelector(".keres").addEventListener('click', () => {
    var kereses = document.querySelector(".kereses").value.toLowerCase()
    kartyak.innerHTML = ""
    for (let i = 0; i < karakterek.length; i++) {
        if (karakterek[i].name.toLowerCase().includes(kereses)) {
            kartyak.innerHTML += `
                <div class="card">
                    <img src="${karakterek[i].image}" alt="Avatar">
                    <div class="card__content">
                        <p class="card__title text-white text-center mt-5">
                            ${karakterek[i].name}
                        </p>
                    </div>
                </div>
            `
        }
    }
})


var modal = new bootstrap.Modal(document.querySelector("#sorsolasModal"))

document.querySelector(".sorsolas").addEventListener('click', () => {
    var szam = Math.floor(Math.random() * karakterek.length)

    document.querySelector(".modal-body").innerHTML = `<img class="modalkep img-fluid rounded mb-3" src="${karakterek[szam].image}" alt="Karakter">
                                                        <h3 class="modalnev">${karakterek[szam].name}</h3>`

    modal.show()
})


var letrehozas = document.querySelector(".letrehozas")
var mentes = document.querySelector(".mentes")
var ujnev = document.querySelector(".ujnev")
var ujkep = document.querySelector(".ujkep")
var ujtipus = document.querySelector(".ujtipus")
var letrehozModal = new bootstrap.Modal(document.querySelector("#letrehozModal"))

letrehozas.addEventListener('click', () => {
    letrehozModal.show()
})

mentes.addEventListener('click', async () => {
    var nev = ujnev.value
    var kep = ujkep.value
    var tipus = ujtipus.value

    try {
        var response = await fetch("https://reeldev.hu/api/6b1973790105c608550555/postTeszt", {
            method: "POST",
            headers: {
                'Content-type': 'application/json'
            },
            body: JSON.stringify({
                name: nev,
                image: kep,
                type: tipus
            })
        })
        var data = await response.json()
        if (data['message'] == "Data created") {
            alert("Sikeres létrehozás!")

            karakterek.push({ name: nev, image: kep, type: tipus })
            kartyak.innerHTML += `
                <div class="card">
                    <img src="${kep}" alt="Avatar">
                    <div class="card__content">
                        <p class="card__title text-white text-center mt-5">
                            ${nev}
                        </p>
                    </div>
                </div>
            `

            ujnev.value = ""
            ujkep.value = ""
            letrehozModal.hide()
        }

    } catch (error) {
        alert("Hiba: " + error)
    }
})

init()
