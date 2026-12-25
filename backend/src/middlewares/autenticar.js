// Deja pasar solo las peticiones con un token válido: "Authorization: Bearer <token>"
import jwt from 'jsonwebtoken';

export function autenticar(req, res, next) {
    const [tipo, token] = (req.headers.authorization ?? '').split(' ');
    if (tipo !== 'Bearer' || !token) {
        return res.status(401).json({ mensaje: 'Debe iniciar sesión' });
    }

    try {
        jwt.verify(token, process.env.JWT_SECRET, { algorithms: ['HS256'] });
    } catch {
        return res.status(401).json({ mensaje: 'Token inválido o vencido' });
    }
    next();
}
