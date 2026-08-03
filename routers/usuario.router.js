const express = require('express');
router = express.Router();
const usuarioContoller = require('../controller/usuario.controller');

//todos los endpoints relacionados con la entidad usuario

// muestra todos los usuarios existentes registrados
router.get('/todos', usuarioContoller.mostrarTodos);

//registra un usuario por medio de un json manual
router.post('/registro', usuarioContoller.registrar);

module.exports = router;