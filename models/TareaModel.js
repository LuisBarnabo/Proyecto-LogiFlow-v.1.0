class Tarea {
    constructor(idTarea, titulo, descripcion, area, prioridad, empleadoId, fechaVencimiento) {
        this.idTarea = idTarea;
        this.titulo = titulo;
        this.descripcion = descripcion;
        this.area = area;
        this.prioridad = prioridad;
        this.empleadoId = empleadoId;
        this.fechaVencimiento = fechaVencimiento;
        
        this.estado = 'pendiente';
        this.fechaCreacion = new Date().toISOString();
        this.fechaFinalizacion = null;
    }
}

export default Tarea;