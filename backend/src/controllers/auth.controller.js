// Controlador de autenticación: registro e inicio de sesión
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import Usuario from '../models/Usuario.js';

// Solo se acepta texto: así no se pueden enviar operadores de MongoDB como {"$ne": null}
function leerCredenciales({ correo, clave } = {}) {
    if (typeof correo !== 'string' || typeof clave !== 'string') return null;
    return { correo: correo.trim().toLowerCase(), clave };
}

// POST /auth/registro
export async function registrar(req, res) {
    const datos = leerCredenciales(req.body);
    if (!datos) return res.status(400).json({ mensaje: 'Debe enviar correo y clave' });

    // bcrypt solo toma en cuenta los primeros 72 bytes
    if (datos.clave.length < 8 || Buffer.byteLength(datos.clave) > 72) {
        return res.status(400).json({ mensaje: 'La clave debe tener entre 8 y 72 caracteres' });
    }

    const usuario = await Usuario.create({ correo: datos.correo, clave: await bcrypt.hash(datos.clave, 10) });
    res.status(201).json({ id: usuario.id, correo: usuario.correo });
}

// POST /auth/login: devuelve el token que se usa en las demás peticiones
export async function iniciarSesion(req, res) {
    const datos = leerCredenciales(req.body);
    if (!datos) return res.status(400).json({ mensaje: 'Debe enviar correo y clave' });

    const usuario = await Usuario.findOne({ correo: datos.correo });
    if (!usuario || !(await bcrypt.compare(datos.clave, usuario.clave))) {
        return res.status(401).json({ mensaje: 'Correo o clave incorrectos' });
    }

    const token = jwt.sign({ correo: usuario.correo }, process.env.JWT_SECRET, { subject: usuario.id, expiresIn: '2h' });
    res.json({ token });
}
