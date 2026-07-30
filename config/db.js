const mongoose = require('mongoose');

const conectDB = async() => {
    
    try{
        await mongoose.connect(process.env.MONGODB_URI); // conectamos con la db
        console.log("conectado a mongoDB !!!");
    } catch (err) {
        console.log("Error en la coneccion con mongoDB: ", err.message);
        process.exit(1); // Cerramos la aplicacion a la fuerza para no iniciar app en estado corrupto
    }

};

module.exports = conectDB;