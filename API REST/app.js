const express = require('express');
const app = express();

app.use(express.json());

//Guardado en memoria
let libros = [];
let contadorId = 1;

//Listar todos los libros
app.get('/libros', (req, res) => {
    if (libros.length === 0) {
        return res.json({
            mensaje: "No hay libros en la biblioteca.",
            data: []
        });
    }

    res.json({
        mensaje: "Libros en la biblioteca:",
        data: libros
    });
});

//Crear un libro
app.post('/libros', (req, res) => {
    const { titulo, autor, anio } = req.body;

    if (!titulo || !autor || !anio) {
        return res.status(400).json({
            error: "Todos los campos son obligatorios"
        });
    }

    const nuevoLibro = {
        id: contadorId++,
        titulo,
        autor,
        anio
    };

    libros.push(nuevoLibro);

    res.status(201).json(nuevoLibro);
});

//Editar un libro por id
app.put('/libros/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const libro = libros.find(l => l.id === id);

    if (!libro) {
        return res.status(404).json({
            error: "Libro no encontrado"
        });
    }

    Object.assign(libro, req.body);
    res.json(libro);
});

//Borrar un libro por id
app.delete('/libros/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = libros.findIndex(l => l.id === id);

    if (index === -1) {
        return res.status(404).json({
            error: "Libro no encontrado"
        });
    }

    const eliminado = libros.splice(index, 1)[0];
    res.json(eliminado);
});


const PORT = 3000;
app.listen(PORT, () => {
    console.log(`API REST corriendo en http://localhost:${PORT}`);
});