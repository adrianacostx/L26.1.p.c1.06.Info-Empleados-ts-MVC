import Cl_mEmpresa from "../models/Cl_mEmpresa.js";
import Cl_vEmpresa from "../views/Cl_vEmpresa.js";
import Cl_cEmpleado from "./Cl_cEmpleado.js";

export default class Cl_cEmpresa {
  private mEmpresa: Cl_mEmpresa = new Cl_mEmpresa();
  private vEmpresa: Cl_vEmpresa = new Cl_vEmpresa();

  constructor() {
    this.vEmpresa.btProcesar1Empleado.onclick = () => this.procesar1Empleado();
  }

  procesar1Empleado(): void {
    new Cl_cEmpleado({
      callback: (empleado) => {
        if (empleado) {
          this.mEmpresa.procesarEmpleado(empleado);
          this.vEmpresa.reportar({
            empresa: this.mEmpresa,
            empleado,
          });
        }
      },
    });
  }
}