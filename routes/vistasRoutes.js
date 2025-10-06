import express from 'express';
import { mostrarVistas, mostrarListaEmpleados, mostrarFormularioEmpleado, mostrarFormularioEdicionEmpleado, mostrarListaTareas, mostrarFormularioTarea, mostrarFormularioEdicionTarea } from '../controllers/VistasController.js';

const router = express.Router();

router.get('/', mostrarVistas);
router.get('/empleados/nuevo', mostrarFormularioEmpleado);
router.get('/empleados', mostrarListaEmpleados);
router.get('/empleados/:id/editar', mostrarFormularioEdicionEmpleado);

router.get('/tareas/nueva', mostrarFormularioTarea);
router.get('/tareas', mostrarListaTareas);
router.get('/tareas/:idTarea/editar',mostrarFormularioEdicionTarea);

export default router;