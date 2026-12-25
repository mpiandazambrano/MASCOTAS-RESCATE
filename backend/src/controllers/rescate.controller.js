// Controlador de rescates: las operaciones CRUD de la API
import Rescate from '../models/Rescate.js';

const CAMPOS = ['titulo', 'descripcion', 'categoria', 'urgencia', 'estado'];

// Toma del cuerpo de la petición solo los campos permitidos
function leerDatos(body = {}) {
    return Object.fromEntries(CAMPOS.filter((campo) => campo in body).map((campo) => [campo, body[campo]]));
}

function casoNoEncontrado(res) {
    return res.status(404).json({ mensaje: 'Caso no encontrado' });
}

// GET /rescates: lista todos los casos
export async function listar(req, res) {
    res.json(await Rescate.find());
}

// GET /rescates/:id: busca un caso
export async function obtener(req, res) {
    const caso = await Rescate.findById(req.params.id);
    if (!caso) return casoNoEncontrado(res);
    res.json(caso);
}

// POST /rescates: registra un nuevo animal rescatado
export async function crear(req, res) {
    const caso = await Rescate.create(leerDatos(req.body));
    res.status(201).location(`/rescates/${caso.id}`).json(caso);
}

// PUT /rescates/:id: actualiza el estado o los detalles de un caso
export async function actualizar(req, res) {
    const caso = await Rescate.findById(req.params.id);
    if (!caso) return casoNoEncontrado(res);
    caso.set(leerDatos(req.body));   // los campos que no se envían conservan su valor
    await caso.save();               // save() vuelve a validar el caso
    res.json(caso);
}

// DELETE /rescates/:id: elimina un registro
export async function eliminar(req, res) {
    const caso = await Rescate.findByIdAndDelete(req.params.id);
    if (!caso) return casoNoEncontrado(res);
    res.json({ mensaje: 'Caso eliminado', caso });
}
