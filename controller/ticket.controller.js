const ticketService = require('../services/ticket.service');

// se envia el ticket si todo bien, se envia error si algo no salio como se esperaba
const registrar = async(req, res) => {
    try{
        const ticket = await ticketService.crearTicket(req.body);
        return res.status(200).json(ticket);
    } catch(err){
        res.status(400).json({err: err.message});
    };
};

// se muestran todos los tickets existenes, si algo sale inesperado, se envia el error
const mostrarTodos = async(req, res) => {
    try{
        const tickets = await ticketService.mostrarTicketsTodos();
        return res.render('ticket/list',{tickets: tickets});
    } catch(err){
        res.status(500).json({err: err.message})
    };
};

const mostrarDeUsuario = async(req, res) => {
    try{
        const tickets = await ticketService.mostrarTicketsUsuario(req.body.usuarioId)
        return res.render('ticket/list',{tickets: tickets});
    } catch (err) {
        res.status(500).json({err: err.message});
    };
};

module.exports = {
    registrar,
    mostrarTodos,
    mostrarDeUsuario,
}