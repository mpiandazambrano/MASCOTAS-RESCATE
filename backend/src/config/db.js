// Conexión a MongoDB. Mongoose reutiliza una sola conexión en toda la aplicación
import mongoose from 'mongoose';

export async function conectarBD(uri) {
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 });
    console.log(`Conectado a MongoDB, base de datos "${mongoose.connection.name}"`);
}
