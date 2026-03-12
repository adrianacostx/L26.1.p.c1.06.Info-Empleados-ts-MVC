import Cl_mEmpleado from "../models/Cl_mEmpleado.js";
import Cl_mEmpresa from "../models/Cl_mEmpresa.js";

export default class Cl_vEmpresa {
  lblNombre: HTMLElement;
  lblTipo: HTMLElement;
  lblSueldo: HTMLElement;
  lblTotalObreros: HTMLElement;
  lblPromedioObreros: HTMLElement;
  lblTotalAdministrativos: HTMLElement;
  lblPromedioAdministrativos: HTMLElement;
  btProcesar1Empleado: HTMLButtonElement;

  constructor() {
    this.lblNombre = document.getElementById("empresa_lblNombre") as HTMLElement;
    this.lblTipo = document.getElementById("empresa_lblTipo") as HTMLElement;
    this.lblSueldo = document.getElementById("empresa_lblSueldo") as HTMLElement;
    this.lblTotalObreros = document.getElementById("empresa_lblTotalObreros") as HTMLElement;
    this.lblPromedioObreros = document.getElementById("empresa_lblPromedioObreros") as HTMLElement;
    this.lblTotalAdministrativos = document.getElementById("empresa_lblTotalAdministrativos") as HTMLElement;
    this.lblPromedioAdministrativos = document.getElementById("empresa_lblPromedioAdministrativos") as HTMLElement;
    this.btProcesar1Empleado = document.getElementById("empresa_btProcesar1Empleado") as HTMLButtonElement;
  }

  reportar({ empresa, empleado }: { empresa: Cl_mEmpresa; empleado: Cl_mEmpleado }): void {
    this.lblNombre.innerHTML = empleado.nombre;
    this.lblTipo.innerHTML = empleado.tipo;
    this.lblSueldo.innerHTML = empleado.sueldo.toFixed(2);
    this.lblTotalObreros.innerHTML = empresa.totalObreros.toFixed(2);
    this.lblPromedioObreros.innerHTML = empresa.promedioObreros.toFixed(2);
    this.lblTotalAdministrativos.innerHTML = empresa.totalAdministrativos.toFixed(2);
    this.lblPromedioAdministrativos.innerHTML = empresa.promedioAdministrativos.toFixed(2);
  }
}