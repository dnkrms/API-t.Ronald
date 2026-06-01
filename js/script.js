async function cargarGato() {

    try {
        const respuesta = await fetch(
            "https://api.thecatapi.com/v1/images/search"
        );
        const datos = await respuesta.json();
        document.getElementById("imagenGato").src = datos[0].url;
    } catch (error) {
        console.error(error);
        alert("No se pudo cargar la imagen.");
    }

}

cargarGato();