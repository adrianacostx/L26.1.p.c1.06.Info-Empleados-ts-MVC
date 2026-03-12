export default class Cl_mEmpleado {
  private _nombre: string = "";
  private _tipo: string = "";
  private _sueldo: number = 0;

  constructor(
    { nombre, tipo, sueldo }: { nombre: string; tipo: string; sueldo: number } = {
      nombre: "",
      tipo: "",
      sueldo: 0,
    }
  ) {
    this.nombre = nombre;
    this.tipo = tipo;
    this.sueldo = sueldo;
  }

  set nombre(nombre: string) {
    this._nombre = nombre;
  }
  get nombre(): string {
    return this._nombre;
  }

  set tipo(tipo: string) {
    this._tipo = tipo;
  }
  get tipo(): string {
    return this._tipo;
  }

  set sueldo(sueldo: number) {
    this._sueldo = +sueldo;
  }
  get sueldo(): number {
    return this._sueldo;
  }
}