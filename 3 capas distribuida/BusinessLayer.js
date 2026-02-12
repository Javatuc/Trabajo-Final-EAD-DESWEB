//Capa de control/reglas de negocio
const dataLayer = require('./DataLayer');

function agregarLibro(titulo, autor, anio) {
    if (!titulo || !autor || !anio) {
        throw new Error("Todos los campos son obligatorios");
    }
    const libro = { titulo, autor, anio };
    return dataLayer.agregarLibroDB(libro);
}

function listarLibros() {
    const libros = dataLayer.obtenerLibrosDB();
    
    if (libros.length === 0) {
        return { mensaje: "No hay libros en la biblioteca.", data: [] };
    }

    return { mensaje: "Libros en la biblioteca:", data: libros };
}

function actualizarLibro(id, nuevosDatos) {
    const libro = dataLayer.actualizarLibroDB(id, nuevosDatos);
    if (!libro) throw new Error("Libro no encontrado");
    return libro;
}

function eliminarLibro(id) {
    const libro = dataLayer.eliminarLibroDB(id);
    if (!libro) throw new Error("Libro no encontrado");
    return libro;
}

module.exports = {
    agregarLibro,
    listarLibros,
    actualizarLibro,
    eliminarLibro
};