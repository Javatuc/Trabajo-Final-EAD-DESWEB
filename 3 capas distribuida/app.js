//Capa de presentacion
const business = require('./BusinessLayer');

try {
    // Agregar libros
    business.agregarLibro("IT","Stephen King", 1986);
    business.agregarLibro("La Torre Oscura","Stephen King", 1982);

    // Mostrar lista de libros
    console.log("Lista inicial:");
    console.log(business.listarLibros());

    // Actualizar libro
    business.actualizarLibro(2, { anio: 1950 });
    console.log("Después de actualizar:");
    console.log(business.listarLibros());

    // Eliminar libro
    business.eliminarLibro(1);
    console.log("Después de eliminar:");
    console.log(business.listarLibros());

} catch (error) {
    console.error("Error:", error.message);
}