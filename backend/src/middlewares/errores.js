// Manejo de errores en un solo lugar. Todas las respuestas son JSON
export function noEncontrado(req, res) {
    res.status(404).json({ mensaje: 'Ruta no encontrada' });
}

// Express reconoce este middleware como manejador de errores por sus cuatro parámetros
export function manejarErrores(error, req, res, next) {
    // Datos que no cumplen las reglas del modelo
    if (error.name === 'ValidationError') {
        const errores = Object.values(error.errors).map((e) => e.message);
        return res.status(400).json({ mensaje: 'Datos no válidos', errores });
    }
    // El id no tiene el formato de MongoDB
    if (error.name === 'CastError') {
        return res.status(400).json({ mensaje: 'El id no es válido' });
    }
    // Valor repetido en un campo único (correo)
    if (error.code === 11000) {
        return res.status(409).json({ mensaje: 'El correo ya está registrado' });
    }
    // Errores de la petición detectados por Express, por ejemplo un JSON mal escrito
    if (error.status >= 400 && error.status < 500) {
        return res.status(error.status).json({ mensaje: 'La petición no es válida' });
    }

    console.error(error);   // el detalle queda en el servidor, no se envía al cliente
    res.status(500).json({ mensaje: 'Error interno del servidor' });
}
