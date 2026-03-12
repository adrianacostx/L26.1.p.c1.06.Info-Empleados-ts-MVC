export default class Cl_mEmpleado {
    _nombre = "";
    _tipo = "";
    _sueldo = 0;
    constructor({ nombre, tipo, sueldo } = {
        nombre: "",
        tipo: "",
        sueldo: 0,
    }) {
        this.nombre = nombre;
        this.tipo = tipo;
        this.sueldo = sueldo;
    }
    set nombre(nombre) {
        this._nombre = nombre;
    }
    get nombre() {
        return this._nombre;
    }
    set tipo(tipo) {
        this._tipo = tipo;
    }
    get tipo() {
        return this._tipo;
    }
    set sueldo(sueldo) {
        this._sueldo = +sueldo;
    }
    get sueldo() {
        return this._sueldo;
    }
}
//# sourceMappingURL=Cl_mEmpleado.js.map