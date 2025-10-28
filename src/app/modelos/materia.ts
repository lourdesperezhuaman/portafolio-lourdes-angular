// Modelo para las materias con toda la información
export interface Materia {
  nombre: string;
  icono: string;
  creditos: number;
  horasSemana: number;
  descripcion: string;
  temas: string[];
  color: string;
}