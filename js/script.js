var nev = document.querySelector(".nev")
var status = document.querySelector(".status")
var species = document.querySelector(".species")
var location = document.querySelector(".location")
var firsts = document.querySelector(".firsts")
var kep = document.querySelector(".kep")

async function init(){
    
    try {
        var response = await  fetch("https://rickandmortyapi.com/api/character")
        var data = await response.json()
       

    } catch (error) {
        alert("Hiba "+error)
        
    }
}
init()
