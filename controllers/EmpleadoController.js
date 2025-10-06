import Empleado from "../models/EmpleadoModel.js";
import { leerJson, escribirJson, obtenerSiguienteId } from "../utils/manejadorJson.js";

const ARCHIVO_EMPLEADOS = 'empleados.json';

async function crearEmpleado(req, res) {
    const { nombre, documento, direccion, telefono, rol, area } = req.body;

    if (!nombre || !documento || !area || !rol) {
        return res.status(400).json({ error: 'Faltan campos obligatorios: nombre, documento, área y rol.' });
    }

    const nuevoId = await obtenerSiguienteId(ARCHIVO_EMPLEADOS, 'id');

    const nuevoEmpleado = new Empleado(
        nuevoId, nombre, documento, direccion, telefono, rol, area
    );

    const empleados = await leerJson(ARCHIVO_EMPLEADOS);
    empleados.push(nuevoEmpleado);
    await escribirJson(ARCHIVO_EMPLEADOS, empleados);

    if (req.query.api === 'true') {
        return res.status(201).json(nuevoEmpleado);
    } else {
        return res.redirect('/empleados');
    }
    
}

async function obtenerEmpleados(req, res, internalCall = false) {
    const { estado, area} = req.query;
    let empleados = await leerJson(ARCHIVO_EMPLEADOS);

    if (estado) {
        if (estado === 'activos') {
        empleados = empleados.filter(e => e.activo === true);
        } else if (estado === 'inactivos') {
            empleados = empleados.filter(e => e.activo === false);
        }
    }

    if (area) {
        empleados = empleados.filter(e => e.area === area);
    }

    if (internalCall) {
        return empleados;
    }
    
    res.json(empleados);
}

async function actualizarEmpleado(req, res) {
    const empleadoId = parseInt(req.params.id);
    const { nombre, documento, direccion, telefono, rol, area, activo } = req.body;

    if (!nombre || !documento || !area || !rol) {
        return res.status(400).json({ error: 'Faltan campos obligatorios para la actualización' });
    }

    try {
        const empleados = await leerJson(ARCHIVO_EMPLEADOS);
        const empleadoIndex = empleados.findIndex(emp => emp.id === empleadoId);

        if (empleadoIndex === -1) {
            return res.status(404).send('Empleado no encontrado para actualizar.');
        }

        empleados[empleadoIndex].nombre = nombre;
        empleados[empleadoIndex].documento = documento;
        empleados[empleadoIndex].direccion = direccion;
        empleados[empleadoIndex].telefono = telefono;
        empleados[empleadoIndex].rol = rol;
        empleados[empleadoIndex].area = area;
        empleados[empleadoIndex].activo = activo === 'true';

        await escribirJson(ARCHIVO_EMPLEADOS, empleados);

        res.redirect('/empleados');
    } catch (error) {
        console.error('Error al actualizar el empleado:', error);
        res.status(500).send('Error interno al actualizar el empleado.');
    }
}

async function darBajaEmpleado(req, res) {
    const empleadoId = parseInt(req.params.id);

    try {
        const empleados = await leerJson(ARCHIVO_EMPLEADOS);
        const empleadoIndex = empleados.findIndex(emp => emp.id === empleadoId);

        if(empleadoIndex === -1) {
            return res.status(404).send('Empleado no encontrado');
        }

        empleados[empleadoIndex].activo = false;
        await escribirJson(ARCHIVO_EMPLEADOS, empleados);

        if (req.query.api === 'true') {
            res.json({ message: 'Empleado dado de baja exitosamente.' });
        } else {
            res.redirect('/empleados');
        }

    } catch (error) {
        console.error('Error al dar de baja al empleado:', error);
        res.status(500).send('Error interno al procesar la solicitud.');
    }
}

export {
    crearEmpleado,
    obtenerEmpleados,
    actualizarEmpleado,
    darBajaEmpleado
}