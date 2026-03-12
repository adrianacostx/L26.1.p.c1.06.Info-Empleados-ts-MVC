export default class Cl_vEmpleado {
    inNombre;
    inTipo;
    inSueldo;
    btCancelar;
    btAceptar;
    vista;
    constructor() {
        this.vista = document.getElementById("empleado");
        this.inNombre = document.getElementById("empleado_inNombre");
        this.inTipo = document.getElementById("empleado_inTipo");
        this.inSueldo = document.getElementById("empleado_inSueldo");
        this.btCancelar = document.getElementById("empleado_btCancelar");
        this.btAceptar = document.getElementById("empleado_btAceptar");
        this.mostrar();
    }
    get nombre() {
        return this.inNombre.value;
    }
    get tipo() {
        return this.inTipo.value;
    }
    get sueldo() {
        return +this.inSueldo.value;
    }
    mostrar() {
        if (this.vista)
            this.vista.hidden = false;
    }
    ocultar() {
        if (this.vista)
            this.vista.hidden = true;
    }
}
//# sourceMappingURL=Cl_vEmpleado.js.map