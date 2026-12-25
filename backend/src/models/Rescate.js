// Modelo de la colección "rescates"
import mongoose from 'mongoose';

const rescateSchema = new mongoose.Schema(
    {
        titulo: {
            type: String,
            required: [true, 'El título es obligatorio'],
            trim: true,
            maxlength: [100, 'El título no puede pasar de 100 caracteres'],
        },
        descripcion: {
            type: String,
            required: [true, 'La descripción es obligatoria'],
            trim: true,
            maxlength: [1000, 'La descripción no puede pasar de 1000 caracteres'],
        },
        categoria: {
            type: String,
            required: [true, 'La categoría es obligatoria'],
            enum: { values: ['Perro', 'Gato', 'Silvestre'], message: 'La categoría debe ser Perro, Gato o Silvestre' },
        },
        urgencia: {
            type: String,
            required: [true, 'La urgencia es obligatoria'],
            enum: { values: ['Alta', 'Media', 'Baja'], message: 'La urgencia debe ser Alta, Media o Baja' },
        },
        estado: {
            type: String,
            required: [true, 'El estado es obligatorio'],
            enum: {
                values: ['Rescatado', 'En Tratamiento', 'En Adopción', 'Adoptado'],
                message: 'El estado debe ser Rescatado, En Tratamiento, En Adopción o Adoptado',
            },
            default: 'Rescatado',
        },
    },
    {
        collection: 'rescates',
        versionKey: false,
        // En las respuestas se envía "id" en lugar del "_id" interno de MongoDB
        toJSON: {
            transform: (_doc, { _id, ...datos }) => ({ id: _id, ...datos }),
        },
    }
);

export default mongoose.model('Rescate', rescateSchema);
