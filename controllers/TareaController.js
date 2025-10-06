import Tarea from "../models/TareaModel.js";
import { leerJson, escribirJson, obtenerSiguienteId } from "../utils/manejadorJson.js";

const ARCHIVO_TAREAS = 'tareas.json';

function toISOStringSafe(dateString) {
    if (!dateString) return null;

    const date = new Date(dateString);
    return isNaN(date.getTime()) ? null : date.toISOString();
}

async function obtenerTareas(req, res, internalCall = false) {
    const { estado, prioridad, area, creacion_desde, creacion_hasta, vencimiento_hasta } = req.query;
    let tareas = await leerJson(ARCHIVO_TAREAS);

    if (estado) {
        tareas = tareas.filter(t => t.estado === estado);
    }

    if (prioridad) {
        tareas = tareas.filter(t => t.prioridad === prioridad);
    }

    if (area) {
        tareas = tareas.filter(t => t.area === area);
    }

    if (creacion_desde) {
        const fechaLimite = new Date(creacion_desde);
        tareas = tareas.filter(t => new Date(t.fechaCreacion) >= fechaLimite);
    }

    if (creacion_hasta) {
        const fechaLimite = new Date(creacion_hasta);
        tareas = tareas.filter(t => new Date(t.fechaCreacion) <= fechaLimite);
    }

    if (vencimiento_hasta) {
        const fechaLimite = new Date(vencimiento_hasta);
        tareas = tareas.filter(t => new Date(t.fechaVencimiento) <= fechaLimite);
    }

    if (internalCall) {
        return tareas;
    }
    res.json(tareas);
}

async function crearTarea(req, res) {
    const {titulo, descripcion, area, prioridad,empleadoId, fechaVencimiento} = req.body;

    if (!titulo || !area || !prioridad || !empleadoId || !fechaVencimiento) {
        return res.status(400).json({ error: 'Faltan campos obligatorios para crear la tarea.' });
    }

    const fechaVencimientoISO = toISOStringSafe(fechaVencimiento);

    const nuevoId = await obtenerSiguienteId(ARCHIVO_TAREAS, 'idTarea');

    const nuevaTarea = new Tarea(
        nuevoId, titulo, descripcion, area, prioridad, parseInt(empleadoId), fechaVencimientoISO
    )

    const tareas = await leerJson(ARCHIVO_TAREAS);
    tareas.push(nuevaTarea);
    await escribirJson(ARCHIVO_TAREAS, tareas);

    if (req.query.api === 'true') {
        return res.status(201).json(nuevaTarea);
    } else {
        return res.redirect('/tareas');
    }
    
}

async function actualizarTarea(req, res) {
    const tareaId = parseInt(req.params.idTarea);
    const { titulo, descripcion, area, prioridad, empleadoId, fechaVencimiento, estado} = req.body;

    if (!titulo || !area || !prioridad || !empleadoId || !fechaVencimiento || !estado) {
        return res.status(400).send('Faltan campos obligatorios para actualizar la tarea.');
    }

    try {
        const tareas = await leerJson(ARCHIVO_TAREAS);
        const tareaIndex = tareas.findIndex(t => t.idTarea === tareaId);

        if (tareaIndex === -1) {
            return res.status(404).send('Tarea no encontrada para actualizar.');
        }

        const fechaVencimientoISO = toISOStringSafe(fechaVencimiento);

        tareas[tareaIndex].titulo = titulo;
        tareas[tareaIndex].descripcion = descripcion;
        tareas[tareaIndex].area = area;
        tareas[tareaIndex].prioridad = prioridad;
        tareas[tareaIndex].empleadoId = parseInt(empleadoId);
        tareas[tareaIndex].fechaVencimiento = fechaVencimientoISO;
        tareas[tareaIndex].estado = estado;

        if (estado === 'finalizada' && !tareas[tareaIndex].fechaFinalizacion) {
             tareas[tareaIndex].fechaFinalizacion = new Date().toISOString();
        } else if (estado !== 'finalizada') {
             tareas[tareaIndex].fechaFinalizacion = null;
        }

        await escribirJson(ARCHIVO_TAREAS, tareas);

        res.redirect('/tareas');
    } catch (error) {
        console.error('Error al actualizar la tarea:', error);
        res.status(500).send('Error interno al actualizar la tarea.');
    }
}

async function cancelarTarea(req, res) {
    const tareaId = parseInt(req.params.idTarea);

    try {
        const tareas = await leerJson(ARCHIVO_TAREAS);
        const tareaIndex = tareas.findIndex(t => t.idTarea === tareaId);

        if (tareaIndex === -1) {
            return res.status(404).send('Tarea no encontrada para cancelar.');
        }

        tareas[tareaIndex].estado = 'Cancelada';
        tareas[tareaIndex].fechaFinalizacion = new Date().toISOString();

        await escribirJson(ARCHIVO_TAREAS, tareas);

        res.redirect('/tareas');
    } catch (error) {
        console.error('Error al cancelar la tarea:', error);
        res.status(500).send('Error interno al cancelar la tarea.');
    }
}

export {
    obtenerTareas,
    crearTarea,
    actualizarTarea,
    cancelarTarea
}