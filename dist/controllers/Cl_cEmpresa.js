import Cl_mEmpresa from "../models/Cl_mEmpresa.js";
import Cl_vEmpresa from "../views/Cl_vEmpresa.js";
import Cl_cEmpleado from "./Cl_cEmpleado.js";
export default class Cl_cEmpresa {
    mEmpresa = new Cl_mEmpresa();
    vEmpresa = new Cl_vEmpresa();
    constructor() {
        this.vEmpresa.btProcesar1Empleado.onclick = () => this.procesar1Empleado();
    }
    procesar1Empleado() {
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
//# sourceMappingURL=Cl_cEmpresa.js.map