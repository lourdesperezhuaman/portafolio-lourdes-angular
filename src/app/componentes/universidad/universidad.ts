import { Component } from '@angular/core';
import { MateriasCiclo } from '../materias-ciclo/materias-ciclo';
import { RendimientoAcademico } from '../rendimiento-academico/rendimiento-academico';

@Component({
  selector: 'app-universidad',
  imports: [MateriasCiclo, RendimientoAcademico],
  templateUrl: './universidad.html',
  styleUrl: './universidad.css',
})
export class Universidad {

}
