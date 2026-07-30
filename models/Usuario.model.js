const mongoose = require('mongoose');

const usuarioSchema = new mongoose.Schema(
    {
        nombre: {type: String, required: true},
        clave: {type: String, required: true},
        rol: {
            type: String,
            enum: ['jefe', 'tecnico', 'empleado'], // El rol solo pueden ser estos 3
            required: true
        },
        disponible: {type: Boolean, default: true}
    },
    {timestamps: true}
);

module.exports = mongoose.model('Usuario', usuarioSchema);