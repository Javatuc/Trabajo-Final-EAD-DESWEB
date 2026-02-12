//Capa de datos o acceso a datos

let libros = []; // "Base de datos" en memoria
let contadorId = 1;
function agregarLibroDB(libro) {
    libro.id = contadorId++;
    libros.push(libro);
    return libro;
}

function obtenerLibrosDB() {
    return libros;
}

function actualizarLibroDB(id, nuevosDatos) {
    const libro = libros.find(l => l.id === id);
    if (libro) {
        Object.assign(libro, nuevosDatos);
        return libro;
    }
    return null;
}

function eliminarLibroDB(id) {
    const index = libros.findIndex(l => l.id === id);
    if (index !== -1) {
        return libros.splice(index, 1)[0];
    }
    return null;
}

module.exports = {
    agregarLibroDB,
    obtenerLibrosDB,
    actualizarLibroDB,
    eliminarLibroDB
};