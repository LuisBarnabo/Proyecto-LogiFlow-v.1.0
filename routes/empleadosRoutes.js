import express from 'express';
import { crearEmpleado, obtenerEmpleados, actualizarEmpleado, darBajaEmpleado } from '../controllers/EmpleadoController.js';

const router = express.Router();

router.post('/', crearEmpleado);
router.get('/', obtenerEmpleados);
router.post('/:id', actualizarEmpleado);
router.post('/:id/darBaja', darBajaEmpleado);

export default router;