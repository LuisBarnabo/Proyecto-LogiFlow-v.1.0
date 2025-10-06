import { obtenerEmpleados } from "./EmpleadoController.js";
import { obtenerTareas } from "./TareaController.js";

function mostrarVistas(req, res) {
    res.render('index', {
        titulo: 'Inicio - LogiFlow'
    });
}

async function mostrarListaEmpleados(req, res) {
    try {
        
        const empleados = await obtenerEmpleados(req, res, true);
        
        res.render('listadoEmpleados', { 
            titulo: 'Listado de Empleados',
            empleados: empleados 
        });

    } catch (error) {
        console.error('Error al obtener el listado de empleados:', error);
        res.status(500).send('Error interno al cargar la lista.');
    }
}

function mostrarFormularioEmpleado(req, res) {
    res.render('nuevoEmpleado', {
        titulo: 'Crear Nuevo Empleado'
    });
}

async function mostrarFormularioEdicionEmpleado(req, res) {
    const empleadoId = parseInt(req.params.id);

    try {
        const empleados = await obtenerEmpleados(req, res, true);
        const empleadoAEditar = empleados.find(emp => emp.id === empleadoId);

        if (!empleadoAEditar) {
            return res.status(404).send('Empleado no encontrado para edición.');
        }

        res.render('editarEmpleado', {
            titulo: `Editar Empleado ${empleadoAEditar.nombre}`,
            empleado: empleadoAEditar
        });
    } catch (error) {
        console.error('Error al cargar el formulario de edición:', error);
        res.status(404).send('Error interno al cargar el formulario de edición.');
    }
}

async function mostrarListaTareas(req, res) {
    try {
        // Obtenemos los datos con los filtros aplicados (estado, prioridad, fechas...)
        const tareas = await obtenerTareas(req, res, true); 
        
        const { estado, prioridad, creacion_desde, creacion_hasta, vencimiento_hasta } = req.query;

        res.render('listadoTareas', { 
            titulo: 'Listado de Tareas',
            tareas: tareas,
            filtroEstado: estado || '',
            filtroPrioridad: prioridad || '',
            filtroCreacionDesde: creacion_desde || '',
            filtroVencimientoHasta: vencimiento_hasta || ''
        });

    } catch (error) {
        console.error('Error al obtener el listado de tareas:', error);
        res.status(500).send('Error interno al cargar la lista de tareas.');
    }
}

async function mostrarFormularioTarea(req, res) {
    try {
        req.query.estado = 'activos';
        const empleados = await obtenerEmpleados(req, res, true);
        delete req.query.estado;

        res.render('nuevaTarea', {
            titulo: 'Crear Nueva Tarea',
            empleados: empleados
        });
    } catch (error) {
        console.error('Error al obtener empleados para el formulario:', error);
        res.status(500).send('Error al cargar el formulario.');
    }
    
}

async function mostrarFormularioEdicionTarea(req, res) {
    const tareaId = parseInt(req.params.idTarea);
    console.log('🚩 Bandera 1: ID de la URL (después de parseInt):', tareaId, ' | Tipo:', typeof tareaId);
    
    try {
        const tareas = await obtenerTareas(req, res, true);

        if (tareas.length > 0) {
             console.log('🚩 Bandera 2: ID y Tipo de la PRIMERA tarea en el JSON:', tareas[0].idTarea, ' | Tipo:', typeof tareas[0].idTarea);
        } else {
             console.log('🚩 Bandera 2: El array de tareas está vacío.');
        }

        const tareaAEditar = tareas.find(t => Number(t.idTarea) === tareaId);

        if (tareaAEditar) {
            console.log('✅ Bandera 3: ¡TAREA ENCONTRADA!');
        } else {
            console.log('❌ Bandera 3: Búsqueda FALLIDA. No se encontró la tarea.');
        }

        if (!tareaAEditar) {
            return res.status(404).send('Tarea no encontrada para edición.');
        }

        res.render('editarTarea', {
            titulo: `Editar Tarea ${tareaAEditar.titulo}`,
            tarea: tareaAEditar
        });

    } catch (error) {
        console.error('Error al cargar el formulario de edición de tarea:', error);
        res.status(500).send('Error interno al cargar el formulario de edición de tarea.');
    }
}

export {
    mostrarVistas,
    mostrarListaEmpleados,
    mostrarFormularioEmpleado,
    mostrarFormularioEdicionEmpleado,
    mostrarListaTareas,
    mostrarFormularioTarea,
    mostrarFormularioEdicionTarea
};