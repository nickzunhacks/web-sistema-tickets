const express = require('express');
const router = express.Router();
const ticketController = require('../controller/ticket.controller');

// muestra todos los tickets creados 
router.get('/todos', ticketController.mostrarTodos);

// muestra tickets de un usuario
router.get('/usuario', ticketController.mostrarDeUsuario);

// se registra un ticker con un json manual
router.post('/registro', ticketController.registrar);

module.exports = router;