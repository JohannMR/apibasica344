const mongoose = require('mongoose');

const conectarDB = async () => {
    try {
        // Aquí se usa la variable que tienes en el .env
        await mongoose.connect(process.env.MONGOURI); 
        console.log('¡Conexión exitosa a MongoDB Atlas!');
    } catch (error) {
        console.error('Error al conectar a la base de datos:', error.message);
        process.exit(1); // Detiene el proceso si falla
    }
};

module.exports = conectarDB;