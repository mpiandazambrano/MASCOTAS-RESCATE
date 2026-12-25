// Punto de entrada: conecta la base de datos y levanta el servidor
import app from './app.js';
import { conectarBD } from './config/db.js';

const { PORT = 3000, MONGODB_URI, JWT_SECRET } = process.env;

if (!MONGODB_URI || !JWT_SECRET) {
    console.error('Faltan MONGODB_URI o JWT_SECRET en el archivo .env');
    process.exit(1);
}

try {
    await conectarBD(MONGODB_URI);
} catch (error) {
    console.error('No se pudo conectar a MongoDB:', error.message);
    process.exit(1);
}

app.listen(PORT, (error) => {
    if (error) throw error;   // por ejemplo, si el puerto ya está ocupado
    console.log(`API escuchando en http://localhost:${PORT}`);
});
