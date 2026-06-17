const express = require('express');
const logger = require('./middlewares/logger');
const videojuegosRouter = require('./routes/videojuegos');
const app = express();

app.use(express.json());
app.use(logger);

app.use('/catalogo', videojuegosRouter);

const PORT = 3500;

app.listen(PORT,
    () => {
        console.log('Bienvenido al Certamen 3', PORT);
    }
);