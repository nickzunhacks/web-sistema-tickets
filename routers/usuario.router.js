const express = require('express');
router = express.Router();
const usuarioContoller = require('../controller/usuario.controller');

//todos los endpoints relacionados con la entidad usuario

router.get('/todos', usuarioContoller.mostrarTodos);
router.post('/registro', usuarioContoller.registrar);

module.exports = router;