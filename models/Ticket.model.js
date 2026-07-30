const mongoose = require('mongoose');

const ticketSchema = new mongoose.Schema(
    {
        titulo: {type: String, required: true},
        descripcion: {type: String, required: true},
        estado: {
            type: String,
            enum: ['entregado', 'visto', 'en_proceso', 'solucionado'], // solo hay estas 4 opciones
            default: 'entregado'
        },
        creadoPor: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Usuario', // referencia a que debe ser creado por un empleado
            required: true // es obligatorio ya que el empleado es quien crea el ticket
        },
        asignadoA: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Usuario' // este es el tecnico que recibe el ticket. Como el ticket tiene el estado de entregado y visto, puede no ser obligatorio
                           // la asignacion a un tecnico, puesto que en caso de que todos tengan el estado no disponible, el ticket quedaria en estado de
                           // entregado y no visto, aunque debe ser muy raro que justo al mismo tiempo todos esten de vacaciones
        }
    },
    {timestamps: true}
);

module.exports = mongoose.model('Ticket', ticketSchema);