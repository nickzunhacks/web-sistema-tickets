require('dotenv').config();
const express = require('express');
const conectDB = require('./config/db');
const usuarioRouter = require('./routers/usuario.router');
const ticketRouter = require('./routers/ticket.router');

conectDB();

const app = express();
app.use(express.json());
app.set('view engine', 'ejs');

// endpoint raiz
app.get('/', (req, res) => {
    res.send('server from node.js!!!');
});

app.use('/usuario', usuarioRouter);
app.use('/ticket', ticketRouter);

// el servidor escucha en el puerto 3000
app.listen(3000, () => console.log('server on http://localhost:3000'));