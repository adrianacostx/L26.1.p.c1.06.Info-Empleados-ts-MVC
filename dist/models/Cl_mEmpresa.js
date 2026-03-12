export default class Cl_mEmpresa {
    _acObreros = 0;
    _acAdministrativos = 0;
    _contObreros = 0;
    _contAdministrativos = 0;
    procesarEmpleado(empleado) {
        if (empleado.tipo === 'obrero') {
            this._acObreros += empleado.sueldo;
            this._contObreros++;
        }
        else if (empleado.tipo === 'administrativo') {
            this._acAdministrativos += empleado.sueldo;
            this._contAdministrativos++;
        }
    }
    get totalObreros() {
        return this._acObreros;
    }
    get totalAdministrativos() {
        return this._acAdministrativos;
    }
    get promedioObreros() {
        if (this._contObreros === 0)
            return 0;
        return this._acObreros / this._contObreros;
    }
    get promedioAdministrativos() {
        if (this._contAdministrativos === 0)
            return 0;
        return this._acAdministrativos / this._contAdministrativos;
    }
    get contObreros() {
        return this._contObreros;
    }
    get contAdministrativos() {
        return this._contAdministrativos;
    }
}
//# sourceMappingURL=Cl_mEmpresa.js.map