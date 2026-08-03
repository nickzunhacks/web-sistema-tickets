const Usuario = require('../models/Usuario.model');

crearUsuario = async(datos) => {

    try{
        //tratamos de con los datos obtenidos, guardarlos en la db
        const usuario = new Usuario(datos);
        return await usuario.save();
    }catch(err){
        // si falla es porque alguna validacion del esquema fallo
        if(err.name === "ValidationError"){
            throw new Error('Datos invalidos: ' + err.message);
        }
        // si no es una validacion del esquema mostramos los otros errores posibles
        throw err;
    }

}

mostrarTodosUsuarios = async() => {
    try{
        return await Usuario.find();
    } catch (err) {
        throw err.message
    }
}

module.exports = {
    crearUsuario,
    mostrarTodosUsuarios,
}