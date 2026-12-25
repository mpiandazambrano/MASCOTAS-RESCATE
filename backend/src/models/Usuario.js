// Modelo de la colección "usuarios". La clave se guarda cifrada (hash), nunca en texto plano
import mongoose from 'mongoose';

const usuarioSchema = new mongoose.Schema(
    {
        correo: {
            type: String,
            required: [true, 'El correo es obligatorio'],
            unique: true,
            lowercase: true,
            trim: true,
            match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'El correo no es válido'],
        },
        clave: { type: String, required: true },
    },
    { collection: 'usuarios', versionKey: false }
);

export default mongoose.model('Usuario', usuarioSchema);
