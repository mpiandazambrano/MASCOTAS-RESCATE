// Rutas de /rescates. Consultar es libre; crear, actualizar y eliminar requiere iniciar sesión
import { Router } from 'express';
import { listar, obtener, crear, actualizar, eliminar } from '../controllers/rescate.controller.js';
import { autenticar } from '../middlewares/autenticar.js';

const router = Router();

router.get('/', listar);
router.get('/:id', obtener);
router.post('/', autenticar, crear);
router.put('/:id', autenticar, actualizar);
router.delete('/:id', autenticar, eliminar);

export default router;
