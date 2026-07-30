require('dotenv').config();
const express = require('express');
const conectDB = require('./config/db');
const usuarioRouter = require('./routers/usuario.router');

conectDB();

const app = express();
app.use(express.json());

// endpoint raiz
app.get('/', (req, res) => {
    res.send('server from node.js!!!');
});

app.use('/usuario', usuarioRouter);

// el servidor escucha en el puerto 3000
app.listen(3000, () => console.log('server on http://localhost:3000'));