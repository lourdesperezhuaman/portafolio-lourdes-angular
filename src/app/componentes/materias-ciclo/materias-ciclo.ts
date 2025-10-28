import { Component, Input } from '@angular/core';
import { Materia } from '../../modelos/materia';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-materias-ciclo',
  imports: [FormsModule, CommonModule],
  templateUrl: './materias-ciclo.html',
  styleUrl: './materias-ciclo.css',
})
export class MateriasCiclo {
  // @Input() - Recibe las materias del PADRE
  @Input() materias: Materia[] = [];

  // Método simple para ver detalles
  verDetalle(materia: Materia): void {
    alert(`📚 ${materia.nombre}\n📊 Créditos: ${materia.creditos}\n⏰ Horas: ${materia.horasSemana}/semana`);
  }
}
