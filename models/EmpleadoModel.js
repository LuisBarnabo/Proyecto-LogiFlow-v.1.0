class Empleado {
    constructor(id, nombre, documento, direccion, telefono, rol, area){
        this.id = id;
        this.nombre = nombre;
        this.documento = documento;
        this.direccion = direccion;
        this.telefono = telefono;
        this.rol = rol;
        this.area = area;
        
        this.activo = true;
        this.fechaAlta = new Date().toISOString();
    }
}

export default Empleado;