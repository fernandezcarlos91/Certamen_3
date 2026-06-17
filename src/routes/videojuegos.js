const express = require('express');
const router = express.Router();

let videojuegos = [
    { id: 1, titulo: "Super Mario Bros", genero: "Aventura", anio: 1983, clasificacion: "A"},
    { id: 2, titulo: "Pro Evolution Soccer", genero: "Deporte", anio: 2000, clasificacion: "S"},
    { id: 3, titulo: "Dragon Ball", genero: "Arcade", anio: 1991, clasificacion: "A"},
    { id: 4, titulo: "Donkey Kong", genero: "Aventura", anio: 1983, clasificacion: "A"},
    { id: 5, titulo: "Guitar Hero", genero: "Arcade", anio: 2003, clasificacion: "A"},
];

router.get('/', 
    (req, res) => {
        res.json(videojuegos);
    }
);

router.get(
    '/:id', (req, res) => {
        const juego = videojuegos.find(
            u => u.id === parseInt(req.params.id)
        );
        if(!juego){
            return res.status(404).json(
                {error: 'Juego no encontrado'}
            );
        }
        res.json(juego);
    } 
);

router.post(
    '/', (req, res) => {
        const {titulo, genero, anio, clasificacion} = req.body;
        const nuevoId = videojuegos.length > 0 ? videojuegos[videojuegos.length - 1].id + 1 : 1;
        const nuevoJuego = {id: nuevoId, titulo, genero, anio, clasificacion};
        videojuegos.push(nuevoJuego);

        res.status(201).json(nuevoJuego);
    }
);

router.put('/:id', (req, res) => {
    const juego = videojuegos.find(u => u.id === parseInt(req.params.id));
    if(!juego){
        return res.status(404).json({error: 'Juego no encontrado'});
    }
    const {titulo, genero, anio, clasificacion} = req.body;
    if (titulo !== undefined) juego.titulo = titulo;
    if (genero !== undefined) juego.genero = genero;
    if (anio !== undefined) juego.anio = anio;
    if (clasificacion !== undefined) juego.clasificacion = clasificacion;
    res.json(juego);
});

router.delete('/:id', (req, res) => {
    const index = videojuegos.findIndex(u => u.id === parseInt(req.params.id));
    if(index === -1){
        return res.status(404).json({error: 'Juego no encontrado'});
    }
    const eliminado = videojuegos.splice(index, 1)[0];
    res.json({mensaje: 'Juego eliminado', juego: eliminado});
});
    


module.exports = router;