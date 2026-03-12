import Cl_mEmpleado from "./Cl_mEmpleado.js";

export default class Cl_mEmpresa {
  private _acObreros: number = 0;
  private _acAdministrativos: number = 0;
  private _contObreros: number = 0;
  private _contAdministrativos: number = 0;

  procesarEmpleado(empleado: Cl_mEmpleado): void {
    if (empleado.tipo === 'obrero') {
      this._acObreros += empleado.sueldo;
      this._contObreros++;
    } else if (empleado.tipo === 'administrativo') {
      this._acAdministrativos += empleado.sueldo;
      this._contAdministrativos++;
    }
  }

  get totalObreros(): number {
    return this._acObreros;
  }

  get totalAdministrativos(): number {
    return this._acAdministrativos;
  }

  get promedioObreros(): number {
    if (this._contObreros === 0) return 0;
    return this._acObreros / this._contObreros;
  }

  get promedioAdministrativos(): number {
    if (this._contAdministrativos === 0) return 0;
    return this._acAdministrativos / this._contAdministrativos;
  }

  get contObreros(): number {
    return this._contObreros;
  }

  get contAdministrativos(): number {
    return this._contAdministrativos;
  }
}