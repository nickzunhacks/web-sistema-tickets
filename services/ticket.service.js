const Ticket = require('../models/Ticket.model')

const crearTicket = async(datos) => {
    
    try{
        // creamos ticket
        const ticket = new Ticket(datos);
        // guardamos en la db y retornamos el retorno de esa funcion .save()
        return await ticket.save();
    }catch(err){
        if(err.name === "ValidationError"){
            throw new Error("Datos invalidos: "+ err.message);
        }
        throw err
    };
    
};

const mostrarTicketsTodos = async() => {
    try{
        return await Ticket.find().populate('creadoPor', 'nombre rol');
    }catch(err){
        throw err.message;
    };
};

const mostrarTicketsUsuario = async (usuarioId) => {
    try{
        console.log(usuarioId);
        return await Ticket.find({creadoPor: usuarioId});
    }catch(err){
        throw err.message;
    };
};

module.exports = {
    crearTicket,
    mostrarTicketsTodos,
    mostrarTicketsUsuario,
};