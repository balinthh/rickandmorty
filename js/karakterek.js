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
        } else{
            kc.innerHTML = `<h2 class="text-white text-center pb-5">Nincs ilyen nevű karakter!!!!!!!!!!</h2>`
        }
    }
})

init()
