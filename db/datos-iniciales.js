// Carga los casos de ejemplo en la colección "rescates".
// Uso: mongosh mongodb://127.0.0.1:27017/rescate_animal db/datos-iniciales.js

if (db.rescates.countDocuments() > 0) {
    print('La colección ya tiene datos, no se hizo ningún cambio.');
} else {
    const resultado = db.rescates.insertMany([
        { titulo: 'Canela', descripcion: 'Perra encontrada en la vía con una herida en la pata trasera.', categoria: 'Perro', urgencia: 'Alta', estado: 'En Tratamiento' },
        { titulo: 'Gato del mercado', descripcion: 'Gato adulto rescatado en el mercado, con bajo peso.', categoria: 'Gato', urgencia: 'Media', estado: 'Rescatado' },
        { titulo: 'Loro herido', descripcion: 'Loro con un ala lastimada, encontrado en un patio.', categoria: 'Silvestre', urgencia: 'Alta', estado: 'En Tratamiento' },
        { titulo: 'Max', descripcion: 'Perro joven y sano, listo para ser adoptado.', categoria: 'Perro', urgencia: 'Baja', estado: 'En Adopción' },
        { titulo: 'Mishi', descripcion: 'Gata entregada por sus dueños, sin lesiones.', categoria: 'Gato', urgencia: 'Baja', estado: 'Rescatado' },
    ]);
    print(`Casos insertados: ${Object.keys(resultado.insertedIds).length}`);
}
