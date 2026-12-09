var kartyak = document.querySelector(".kartyak")
var epizodok

async function episode() {
    try {
        var response = await fetch("https://rickandmortyapi.com/api/episode")
        var data = await response.json()
        epizodok = data.results

    } catch (error) {
        alert("Hiba " + error)

    }
}

async function init() {

    try {
        var response = await fetch("https://rickandmortyapi.com/api/character")
        var data = await response.json()

        for (var i = 0; i < 4; i++) {

            var elso = ""
            for (j = 0; j < epizodok.length; j++) {
                if (epizodok[j].url == data.results[i].episode[0]) {
                    elso = epizodok[j].episode + " - " + epizodok[j].name
                }
            }

            kartyak.innerHTML += `
                <div class="card">
                        <img class="w-100" src="${data.results[i].image}" alt="Avatar">
                    <div class="container">
                        <h4 class="pt-3"><b>${data.results[i].name}</b></h4>
                        <p class="fw-bold"><span>${data.results[i].status}</span> - <span>${data.results[i].species}</span></p>
                        <h4>Utolsó ismert helyszín:</h4>
                        <p class="fw-bold">${data.results[i].location.name}</p>
                        <h4>Első epizód:</h4>
                        <p class="fw-bold">${elso}</p>
                    </div>
                </div>
                
                    `


        }


    } catch (error) {
        alert("Hiba " + error)

    }
}
episode()
init()