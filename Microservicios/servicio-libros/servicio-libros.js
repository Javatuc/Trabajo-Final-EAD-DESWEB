
const express = require('express');
const axios = require('axios'); // Para la comunicacion con el otro microservicio (autores)
const app = express();
app.use(express.json());

let libros = [];
let contadorId=1;
//listar los libros
app.get('/libros', (req, res) => {
    res.json(libros);
});
//agrega  un libro verificando que exista el autor primero por nombre
app.post('/libros', async (req, res) => {
    try {
        const { titulo, autor, anio } = req.body;
        if (!titulo || !autor || !anio) {
            return res.status(400).json({ error: "Todos los campos son obligatorios" });
        }

        const autorResponse = await axios.get(`http://localhost:4000/autores/buscar`, {
            params: { nombre: autor }
        });

        const autorencontrado = autorResponse.data;

       const libro = { id: contadorId++, titulo, autor: autorencontrado.nombre, anio };
        libros.push(libro);
        res.status(201).json(libro);
    } catch (error) {
        if (error.response && error.response.status === 404) {
            return res.status(400).json({ error: "Autor no encontrado" });
        }
        res.status(500).json({ error: "Error agregando libro" });
    }
});
//Editar un libro buscando por id
app.put('/libros/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const libro = libros.find(l => l.id === id);
    if (!libro) return res.status(404).json({ error: "Libro no encontrado" });
    Object.assign(libro, req.body);
    res.json(libro);
});
//Borrar un libro por id
app.delete('/libros/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = libros.findIndex(l => l.id === id);
    if (index === -1) return res.status(404).json({ error: "Libro no encontrado" });
    const eliminado = libros.splice(index, 1)[0];
    res.json(eliminado);
});

app.listen(3000, () => {
    console.log('servicio de libros corriendo en http://localhost:3000');
});