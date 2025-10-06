import express from 'express';
import { obtenerTareas, crearTarea, actualizarTarea, cancelarTarea } from '../controllers/TareaController.js';

const router = express.Router();

router.get('/', obtenerTareas);
router.post('/', crearTarea);
router.post('/:idTarea', actualizarTarea);
router.post('/:idTarea/cancelar', cancelarTarea);

export default router;