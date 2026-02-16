const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();

// Middleware para leer datos de formularios
app.use(express.urlencoded({ extended: true }));

// Servir archivos estáticos (HTML, CSS, imágenes, etc.)
app.use(express.static('public'));

// -----------------------------------------
// RUTA GET /  → Mostrar mensajes guardados
// -----------------------------------------
app.get('/', (req, res) => {
    // Leer archivo de mensajes
    const data = fs.readFileSync('mensajes.json', 'utf-8');
    const mensajes = JSON.parse(data);

    // Generar HTML dinámico
    let html = `
    <h1>Libro de Visitas</h1>
    <a href="/index.html">Volver al formulario</a>
    <hr>
    <ul>
    `;

    mensajes.forEach(m => {
        html += `<li><strong>${m.usuario}</strong>: ${m.mensaje}</li>`;
    });

    html += `
    </ul>
    `;

    res.send(html);
});

// ------------------------------------------------------
// RUTA POST /nuevo-mensaje  → Guardar mensaje en archivo
// ------------------------------------------------------
app.post('/nuevo-mensaje', (req, res) => {
    const nuevoMensaje = {
        usuario: req.body.usuario,
        mensaje: req.body.mensaje
    };

    // Leer archivo actual
    const data = fs.readFileSync('mensajes.json', 'utf-8');
    const mensajes = JSON.parse(data);

    // Agregar nuevo mensaje
    mensajes.push(nuevoMensaje);

    // Guardar archivo actualizado
    fs.writeFileSync('mensajes.json', JSON.stringify(mensajes, null, 2));

    // Redirigir al inicio
    res.redirect('/');
});

// --------------------------
// Iniciar servidor
// --------------------------
app.listen(3000, () => {
    console.log('Servidor iniciado en http://localhost:3000');
});