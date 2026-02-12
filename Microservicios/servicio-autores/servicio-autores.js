const express = require('express');
const app = express();
app.use(express.json());

let autores = [];
let contadorId2=1;

app.get('/autores', (req, res) => {
    res.json(autores);
});
//Buscar por nombre de autor
app.get('/autores/buscar', (req, res) => {
    const nombre = req.query.nombre;
    if (!nombre) return res.status(400).json({ error: "Nombre requerido" });

    const autor = autores.find(a => a.nombre.toLowerCase() === nombre.toLowerCase());
    if (!autor) return res.status(404).json({ error: "Autor no encontrado" });

    res.json(autor);
});
//guscar por id
app.get('/autores/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const autor = autores.find(a => a.id === id);
    if (!autor) return res.status(404).json({ error: "Autor no encontrado" });
    res.json(autor);
});
//Ingreso de autores
app.post('/autores', (req, res) => {
    const { nombre } = req.body;
    if (!nombre) return res.status(400).json({ error: "Nombre requerido" });
    const autor = { id: contadorId2++, nombre };
    autores.push(autor);
    res.status(201).json(autor);
});
//Editar autores por id
app.put('/autores/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const autor = autores.find(a => a.id === id);
    if (!autor) return res.status(404).json({ error: "Autor no encontrado" });
    Object.assign(autor, req.body);
    res.json(autor);
});
//Borrar autores por id
app.delete('/autores/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = autores.findIndex(a => a.id === id);
    if (index === -1) return res.status(404).json({ error: "Autor no encontrado" });
    const eliminado = autores.splice(index, 1)[0];
    res.json(eliminado);
});

app.listen(4000, () => {
    console.log('Servicio de autores corriendo en http://localhost:4000');
});