// Configuración de Express: lectura de JSON, rutas y manejo de errores
import cors from 'cors';
import express from 'express';
import authRoutes from './routes/auth.routes.js';
import rescateRoutes from './routes/rescate.routes.js';
import { noEncontrado, manejarErrores } from './middlewares/errores.js';

const app = express();

app.disable('x-powered-by');   // no revelar la tecnología del servidor
app.set('json spaces', 2);     // respuestas JSON con sangría, más fáciles de leer
app.use(cors({ origin: process.env.FRONTEND_URL ?? 'http://localhost:4200' }));   // solo el frontend puede usar la API desde el navegador
app.use(express.json());

app.use('/auth', authRoutes);
app.use('/rescates', rescateRoutes);

app.use(noEncontrado);
app.use(manejarErrores);

export default app;
