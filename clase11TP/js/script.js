var btnTodos = document.getElementById("btnTodos");
var btnFiltrar = document.getElementById("btnFiltrar");
var estado = document.getElementById("estado");
var resultados = document.getElementById("resultados");

var URL_BASE = "https://rickandmortyapi.com/api/character";

function obtenerPersonajes(url) {
    estado.textContent = "Cargando...";
    resultados.innerHTML = "";

    fetch(url)
        .then(function(respuesta) {
            if (!respuesta.ok){
                throw new Error("No se encontraron personajes");
            }
        return respuesta.json();
        })
        .then(function(datos){
            estado.textContent = "";
            mostrarPersonajes(datos.results);
        })
        .catch(function(error) {
            estado.textContent = "Error" + error.message;
        });
}

function mostrarPersonajes(personajes) {
    for (var i = 0; i < personajes.length; i++){
        var tarjeta = document.createElement("div");
        tarjeta.className = "tarjeta";

        var img = document.createElement("img");
        img.src = personajes[i].image;

        var nombre = document.createElement("h3");
        nombre.textContent = personajes[i].name;

        var info = document.createElement("p");
        info.textContent = personajes[i].status + " - " + personajes[i].species;

        tarjeta.appendChild(img);
        tarjeta.appendChild(nombre);
        tarjeta.appendChild(info);
        resultados.appendChild(tarjeta);
    }
}

btnTodos.addEventListener("click",function(){
    obtenerPersonajes(URL_BASE);
})

btnFiltrar.addEventListener("click", function(){
    var name = document.getElementById("name").value;
    var status = document.getElementById("status").value;
    var species = document.getElementById("species").value;
    var type = document.getElementById("type").value;
    var gender = document.getElementById("gender").value;

    var url = URL_BASE + "/?name=" + name + "&status=" + status + "&species=" + species + "&type=" + type + "&gender=" + gender;

    obtenerPersonajes(url);
});