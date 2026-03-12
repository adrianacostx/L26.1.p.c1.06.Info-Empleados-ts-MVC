export default class Cl_vEmpresa {
    lblNombre;
    lblTipo;
    lblSueldo;
    lblTotalObreros;
    lblPromedioObreros;
    lblTotalAdministrativos;
    lblPromedioAdministrativos;
    btProcesar1Empleado;
    constructor() {
        this.lblNombre = document.getElementById("empresa_lblNombre");
        this.lblTipo = document.getElementById("empresa_lblTipo");
        this.lblSueldo = document.getElementById("empresa_lblSueldo");
        this.lblTotalObreros = document.getElementById("empresa_lblTotalObreros");
        this.lblPromedioObreros = document.getElementById("empresa_lblPromedioObreros");
        this.lblTotalAdministrativos = document.getElementById("empresa_lblTotalAdministrativos");
        this.lblPromedioAdministrativos = document.getElementById("empresa_lblPromedioAdministrativos");
        this.btProcesar1Empleado = document.getElementById("empresa_btProcesar1Empleado");
    }
    reportar({ empresa, empleado }) {
        this.lblNombre.innerHTML = empleado.nombre;
        this.lblTipo.innerHTML = empleado.tipo;
        this.lblSueldo.innerHTML = empleado.sueldo.toFixed(2);
        this.lblTotalObreros.innerHTML = empresa.totalObreros.toFixed(2);
        this.lblPromedioObreros.innerHTML = empresa.promedioObreros.toFixed(2);
        this.lblTotalAdministrativos.innerHTML = empresa.totalAdministrativos.toFixed(2);
        this.lblPromedioAdministrativos.innerHTML = empresa.promedioAdministrativos.toFixed(2);
    }
}
//# sourceMappingURL=Cl_vEmpresa.js.map