export default class Cl_vEmpleado {
  inNombre: HTMLInputElement;
  inTipo: HTMLInputElement;
  inSueldo: HTMLInputElement;
  btCancelar: HTMLButtonElement;
  btAceptar: HTMLButtonElement;
  vista: HTMLElement;

  constructor() {
    this.vista = document.getElementById("empleado") as HTMLElement;
    this.inNombre = document.getElementById("empleado_inNombre") as HTMLInputElement;
    this.inTipo = document.getElementById("empleado_inTipo") as HTMLInputElement;
    this.inSueldo = document.getElementById("empleado_inSueldo") as HTMLInputElement;
    this.btCancelar = document.getElementById("empleado_btCancelar") as HTMLButtonElement;
    this.btAceptar = document.getElementById("empleado_btAceptar") as HTMLButtonElement;
    this.mostrar();
  }

  get nombre(): string {
    return this.inNombre.value;
  }

  get tipo(): string {
    return this.inTipo.value;
  }

  get sueldo(): number {
    return +this.inSueldo.value;
  }

  mostrar(): void {
    if (this.vista) this.vista.hidden = false;
  }

  ocultar(): void {
    if (this.vista) this.vista.hidden = true;
  }
}