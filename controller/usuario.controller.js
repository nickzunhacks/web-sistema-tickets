const usuarioService = require('../services/usuario.service')

const registrar = async(req, res) => {
    try{
        //si todo salio bien respondemos con el usuario creado
        const usuario = await usuarioService.crearUsuario(req.body);
        res.status(200).json(usuario);
    }catch(err){
        // si no, respondemos con el error
        res.status(400).json({err: err.message});
    }
};

const mostrarTodos = async(req, res) => {
    try{
        const usuarios = await usuarioService.mostrarTodosUsuarios();
        console.log("Cantidad de usuarios totales: " + usuarios.length);

        //verificamos que la cantidad de usuarios no sea 0
        if(usuarios.length === 0){
            // enviamos mensaje para no confundirse en caso de no haber usuarios en la db
            res.json({"Mensaje" : "no existen usuarios en la db!"});
        } else{
            res.status(200).json(usuarios);
        }
    }catch(err){
        // si existe un error se envia 
        res.status(500).json(err.message);
    }
}

module.exports = {
    registrar,
    mostrarTodos,
}