// esto guarda todas las peliculas en un array vacio al principio
let peliculas = [];

// aqui pongo unas peliculas de ejemplo con imagenes
let peliculasIniciales = [
    { id: 1, titulo: "El Padrino", director: "Francis Ford Coppola", anio: 1972, categoria: "Drama", imagen: "https://www.race.es/revista-autoclub/wp-content/uploads/sites/4/2022/05/el-padrino-el-clasico-de-los-clasicos-759x500.jpg" },
    { id: 2, titulo: "The Dark Knight", director: "Christopher Nolan", anio: 2008, categoria: "Accion", imagen: "https://image.api.playstation.com/vulcan/ap/rnd/202508/1316/e99168bdab3ac4f8804b8a92032c2e95e5187d0b0d92fff6.jpg" },
    { id: 3, titulo: "Superbad", director: "Greg Mottola", anio: 2007, categoria: "Comedia", imagen: "https://ntvb.tmsimg.com/assets/p167014_v_h8_aj.jpg?w=1280&h=720" },
    { id: 4, titulo: "It", director: "Andy Muschietti", anio: 2017, categoria: "Terror", imagen: "https://upload.wikimedia.org/wikipedia/en/5/5a/It_%282017%29_poster.jpg" },
    { id: 5, titulo: "Titanic", director: "James Cameron", anio: 1997, categoria: "Drama", imagen: "https://upload.wikimedia.org/wikipedia/en/1/18/Titanic_%281997_film%29_poster.png" },
    { id: 6, titulo: "Mision Imposible", director: "Brian De Palma", anio: 1996, categoria: "Accion", imagen: "https://pics.filmaffinity.com/Misiaon_imposible-520042458-large.jpg" }
];

// traigo los elementos del html usando su id
const formulario = document.getElementById("formPelicula");
const inputTitulo = document.getElementById("titulo");
const inputDirector = document.getElementById("director");
const inputAnio = document.getElementById("anio");
const selectCategoria = document.getElementById("categoria");
const inputImagen = document.getElementById("imagen"); 
const inputId = document.getElementById("peliculaId");
const listaContenedor = document.getElementById("listaPeliculas");
const mensajeVacio = document.getElementById("mensajeVacio");
const btnGuardar = document.getElementById("btnGuardar");
const btnActualizar = document.getElementById("btnActualizar");
const tituloFormulario = document.getElementById("tituloFormulario");

// cuando carga la pagina ejecuto esto
window.onload = function() {
    cargarModo(); 
    cargarDatos();
    
    // si el array esta vacio le meto las peliculas de ejemplo
    if (peliculas.length === 0) {
        peliculas = peliculasIniciales;
        guardarDatos(); 
    }
    
    renderizarPeliculas();
};

// MODO NOCTURNO / DIURNO

// esto cambia entre modo diurno y nocturno
function cambiarModo() {
    // esto agrega o quita la clase modo-oscuro del body
    document.body.classList.toggle("modo-oscuro");

    // reviso si el body tiene la clase puesta para saber en que modo esta
    let esOscuro = document.body.classList.contains("modo-oscuro");
    let botonModo = document.getElementById("btnModo");

    // esto cambia el texto del boton segun como este
    if (esOscuro) {
        botonModo.innerHTML = "Modo Diurno";
        localStorage.setItem("modo", "oscuro"); 
    } else {
        botonModo.innerHTML = "Modo Nocturno";
        localStorage.setItem("modo", "diurno"); 
    }
}

// esto revisa como estaba el modo la ultima vez para dejarlo igual
function cargarModo() {
    let modoGuardado = localStorage.getItem("modo");
    if (modoGuardado === "oscuro") {
        document.body.classList.add("modo-oscuro");
        document.getElementById("btnModo").innerHTML = "Modo Diurno";
    }
}

// LOCALSTORAGE (GUARDAR Y CARGAR DATOS)

// esto trae los datos del localStorage y los convierte en array otra vez
function cargarDatos() {
    let datosGuardados = localStorage.getItem("listaPeliculas");
    if (datosGuardados != null) {
        peliculas = JSON.parse(datosGuardados);
    }
}

// esto guarda el array en el navegador para que no se borre al recargar
function guardarDatos() {
    localStorage.setItem("listaPeliculas", JSON.stringify(peliculas));
}

// VALIDACIONES DEL FORMULARIO

// esto valida que los campos no esten vacios y cumplan las reglas
function validarFormulario() {
    let esValido = true;

    // esto limpia los errores anteriores
    document.getElementById("errorTitulo").innerHTML = "";
    document.getElementById("errorDirector").innerHTML = "";
    document.getElementById("errorAnio").innerHTML = "";
    document.getElementById("errorCategoria").innerHTML = "";

    // esto le quita el borde rojo a los inputs
    inputTitulo.classList.remove("input-error");
    inputDirector.classList.remove("input-error");
    inputAnio.classList.remove("input-error");
    selectCategoria.classList.remove("input-error");

    // esto valida que el titulo tenga minimo 2 caracteres
    if (inputTitulo.value.length < 2) {
        document.getElementById("errorTitulo").innerHTML = "El título debe tener mínimo 2 caracteres";
        inputTitulo.classList.add("input-error");
        esValido = false;
    }

    // esto valida que el director tenga minimo 3 caracteres
    if (inputDirector.value.length < 3) {
        document.getElementById("errorDirector").innerHTML = "El director debe tener mínimo 3 caracteres";
        inputDirector.classList.add("input-error");
        esValido = false;
    }

    // esto valida que el año este entre 1900 y 2026
    let anio = parseInt(inputAnio.value);
    if (isNaN(anio) || anio < 1900 || anio > 2026) {
        document.getElementById("errorAnio").innerHTML = "El año debe estar entre 1900 y 2026";
        inputAnio.classList.add("input-error");
        esValido = false;
    }

    // esto valida que se haya seleccionado una categoria
    if (selectCategoria.value === "") {
        document.getElementById("errorCategoria").innerHTML = "Debes seleccionar una categoría";
        selectCategoria.classList.add("input-error");
        esValido = false;
    }

    // retorna true si esta bien o false si fallo algo
    return esValido;
}

// CREAR Y EDITAR PELICULAS (GUARDAR)

// esto guarda una pelicula nueva o actualiza una que ya existe
function guardarPelicula() {
    // si la validacion falla no sigue
    if (validarFormulario() === false) {
        return;
    }

    // creo un objeto con lo que escribio el usuario
    let objetoPelicula = {
        titulo: inputTitulo.value,
        director: inputDirector.value,
        anio: inputAnio.value,
        categoria: selectCategoria.value,
        imagen: inputImagen.value 
    };

    // si el campo oculto tiene un id es porque estoy editando
    if (inputId.value !== "") {
        // busco en que posicion del array esta la pelicula para editarla
        for (let i = 0; i < peliculas.length; i++) {
            // uso == para evitar el problema de numero vs texto
            if (peliculas[i].id == inputId.value) {
                // uso parseInt para que el id siempre sea numero y no se rompa al volver a editar
                objetoPelicula.id = parseInt(inputId.value); 
                // reemplazo los datos viejos por los nuevos
                peliculas[i] = objetoPelicula; 
                break;
            }
        }
    } else {
        // si no hay id es nueva, le doy un id unico con la hora
        objetoPelicula.id = Date.now();
        // agrego el objeto al final del array
        peliculas.push(objetoPelicula);
    }

    // guardo en el navegador y vuelvo a dibujar la lista
    guardarDatos();
    renderizarPeliculas();
    
    // limpio el formulario despues de guardar
    limpiarFormulario();
}

// MOSTRAR PELICULAS EN PANTALLA (LEER)

// esto dibuja todas las peliculas en el html
function renderizarPeliculas() {
    // limpio el div para que no se repitan las peliculas
    listaContenedor.innerHTML = "";

    // obtengo lo que el usuario escribio en el buscador y lo paso a minusculas
    let textoBusqueda = document.getElementById("buscador").value.toLowerCase();
    
    // reviso que categoria selecciono en el filtro
    let categoriaFiltro = document.getElementById("filtroCategoria").value;

    // este array nuevo guarda solo las que coinciden con la busqueda
    let peliculasFiltradas = [];

    for (let i = 0; i < peliculas.length; i++) {
        let tituloMinuscula = peliculas[i].titulo.toLowerCase();
        // reviso si lo que escribio el usuario esta en el titulo
        let coincideTitulo = tituloMinuscula.includes(textoBusqueda);
        // reviso si la categoria es "Todas" o si es igual
        let coincideCategoria = (categoriaFiltro === "Todas" || peliculas[i].categoria === categoriaFiltro);

        // si coincide titulo y categoria lo agrego al array
        if (coincideTitulo && coincideCategoria) {
            peliculasFiltradas.push(peliculas[i]);
        }
    }

    // si el array esta vacio muestro el mensaje de que no hay nada
    if (peliculasFiltradas.length === 0) {
        mensajeVacio.style.display = "block";
    } else {
        mensajeVacio.style.display = "none";

        // recorro el array y creo un div por cada pelicula
        for (let i = 0; i < peliculasFiltradas.length; i++) {
            // creo un div contenedor para la pelicula
            let tarjeta = document.createElement("div");
            tarjeta.className = "tarjeta";

            // si la pelicula tiene imagen armo el codigo html de la imagen
            let codigoImagen = "";
            if (peliculasFiltradas[i].imagen) {
                codigoImagen = "<img src='" + peliculasFiltradas[i].imagen + "' class='img-pelicula' alt='Poster'>";
            }

            // pongo el html adentro con la imagen, datos y botones
            tarjeta.innerHTML = 
                codigoImagen +
                "<h3>" + peliculasFiltradas[i].titulo + "</h3>" +
                "<p><strong>Director:</strong> " + peliculasFiltradas[i].director + "</p>" +
                "<p><strong>Año:</strong> " + peliculasFiltradas[i].anio + "</p>" +
                "<p><strong>Categoría:</strong> " + peliculasFiltradas[i].categoria + "</p>" +
                "<button class='btn-accion' onclick='editarPelicula(" + peliculasFiltradas[i].id + ")'>Editar</button>" +
                "<button class='btn-accion btn-eliminar' onclick='eliminarPelicula(" + peliculasFiltradas[i].id + ")'>Eliminar</button>";

            // agrego la tarjeta al div principal
            listaContenedor.appendChild(tarjeta);
        }
    }
}

// EDITAR PELICULA

// esto llena el formulario con los datos de la pelicula que quiero editar
function editarPelicula(id) {
    // busco la pelicula recorriendo el array por su id
    for (let i = 0; i < peliculas.length; i++) {
        if (peliculas[i].id == id) {
            // pongo los datos de la pelicula en los inputs
            inputTitulo.value = peliculas[i].titulo;
            inputDirector.value = peliculas[i].director;
            inputAnio.value = peliculas[i].anio;
            selectCategoria.value = peliculas[i].categoria;
            inputImagen.value = peliculas[i].imagen || ""; 
            
            // guardo el id en el campo oculto para saber cual edito
            inputId.value = id;

            // cambio el titulo del formulario y cambio los botones
            tituloFormulario.innerHTML = "Editar Pelicula";
            btnGuardar.style.display = "none";
            btnActualizar.style.display = "inline-block";
            
            break;
        }
    }
}

// ELIMINAR PELICULA

// esto borra una pelicula del array
function eliminarPelicula(id) {
    // pregunto si esta seguro de borrar
    if (confirm("¿Estás seguro de que deseas eliminar esta película?")) {
        // recorro el array para encontrar cual borrar
        for (let i = 0; i < peliculas.length; i++) {
            // uso == para evitar el problema de numero vs texto
            if (peliculas[i].id == id) {
                // saco la pelicula del array con splice
                peliculas.splice(i, 1);
                break;
            }
        }
        // guardo de nuevo y vuelvo a dibujar
        guardarDatos();
        renderizarPeliculas();
    }
}

// LIMPIAR FORMULARIO

// esto vacia el formulario para volver a registrar uno nuevo
function limpiarFormulario() {
    inputTitulo.value = "";
    inputDirector.value = "";
    inputAnio.value = "";
    selectCategoria.value = "";
    inputImagen.value = ""; 
    inputId.value = "";
    
    tituloFormulario.innerHTML = "Registrar Pelicula";
    btnGuardar.style.display = "inline-block";
    btnActualizar.style.display = "none";

    // limpio los errores por si acaso quedaron
    document.getElementById("errorTitulo").innerHTML = "";
    document.getElementById("errorDirector").innerHTML = "";
    document.getElementById("errorAnio").innerHTML = "";
    document.getElementById("errorCategoria").innerHTML = "";
}