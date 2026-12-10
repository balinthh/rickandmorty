var termekLista = document.querySelector(".termekek")

for (var i = 0; i < termekek.length; i++) {
    termekLista.innerHTML += `
        <div class="col-6 col-lg-3 mb-4">
            <a href="product.html?id=${termekek[i].id}" class="termek-link">
                <div class="card h-100 termek">
                    <img class="w-100" src="${termekek[i].kep}" alt="${termekek[i].nev}">
                    <div class="container">
                        <h5 class="pt-3 fw-bold">${termekek[i].nev}</h5>
                        <p class="fw-bold ar">${termekek[i].ar} Ft</p>
                    </div>
                </div>
            </a>
        </div>
    `
}
