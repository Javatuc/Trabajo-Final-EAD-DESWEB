
//Guardado en memoria
let libros = [];
let contadorId = 1;
//agregar libro
function agregarLibro(titulo, autor, anio) {
    const libro ={
        id: contadorId++,
        titulo,
        autor,
        anio
        };
        libros.push(libro);
        console.log(`Libro "${titulo}" agregado con exito.`);
}
//mostrar lista de libros
function  listarLibros(){
    if(libros.length === 0){
        console.log("No hay libros en la biblioteca.");
    } else {
        console.log("Libros en la biblioteca:");
        libros.forEach(libro => {
            console.log(`ID: ${libro.id}, Titulo: ${libro.titulo}, Autor: ${libro.autor}, Año: ${libro.anio}`);
        });
}
}
//funcion para actualizar informacion del libro

function actualizarLibro(id, nuevosDatos) {  
    const libro = libros.find(l => l.id === id);
    if (libro) {
        Object.assign(libro, nuevosDatos);
        console.log("Libro actualizado:", libro);
    } else {
        console.log("Libro no encontrado");
    }
}
//Funcion para eliminar un libro
function eliminarLibro(id) {
    const index = libros.findIndex(l => l.id === id);
    if (index !== -1) {
        const eliminado = libros.splice(index, 1);
        console.log("Libro eliminado:", eliminado[0]);
    } else {
        console.log("Libro no encontrado");
    }
}

// Ejemplo de uso
agregarLibro("IT","Stephen King", 1986);
agregarLibro("La Torre Oscura","Stephen King", 1982);
listarLibros();
actualizarLibro(2, {anio: 1950});
eliminarLibro(1);
listarLibros();