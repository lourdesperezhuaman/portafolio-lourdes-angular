import { Component } from '@angular/core';
import { MateriasCiclo } from '../materias-ciclo/materias-ciclo';
import { RendimientoAcademico } from '../rendimiento-academico/rendimiento-academico';
import { Materia } from '../../modelos/materia';

@Component({
  selector: 'app-universidad',
  imports: [MateriasCiclo, RendimientoAcademico],
  templateUrl: './universidad.html',
  styleUrl: './universidad.css',
})
export class Universidad {
  scroll(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  // Datos completos para enviar al HIJO con @Input()
  materiasCiclo: Materia[] = [
    {
      nombre: 'Programación Web',
      icono: '💻',
      creditos: 4,
      horasSemana: 6,
      descripcion: 'Desarrollo de aplicaciones web modernas con HTML, CSS, JavaScript y frameworks actuales. Enfoque en diseño responsivo y mejores prácticas.',
      temas: ['HTML5', 'CSS', 'JavaScript'],
      color: 'programacion'
    },
    {
      nombre: 'Base de Datos II',
      icono: '🗄️',
      creditos: 4,
      horasSemana: 6,
      descripcion: 'Bases de datos avanzadas, optimización de consultas, transacciones, administración y bases de datos NoSQL.',
      temas: ['SQL Avanzado', 'MongoDB', 'Optimización', 'PL/SQL'],
      color: 'bd'
    },
    {
      nombre: 'Sistemas de Información',
      icono: '🌐',
      creditos: 4,
      horasSemana: 6,
      descripcion: 'Análisis, diseño e implementación de sistemas de información empresariales. Gestión de proyectos y metodologías de desarrollo.',
      temas: ['UML', 'Análisis', 'Diseño', 'ERP'],
      color: 'redes'
    },
    {
      nombre: 'Sistemas Operativos',
      icono: '🖥️',
      creditos: 4,
      horasSemana: 6,
      descripcion: 'Fundamentos de sistemas operativos, gestión de procesos, memoria, archivos y dispositivos. Trabajo con Linux y Windows.',
      temas: ['Linux', 'Procesos', 'Memoria', 'Shell'],
      color: 'electivo'
    },
    {
      nombre: 'Ecuaciones Diferenciales',
      icono: '📐',
      creditos: 4,
      horasSemana: 4,
      descripcion: 'Métodos de resolución de ecuaciones diferenciales ordinarias y aplicaciones en modelamiento de sistemas y problemas de ingeniería.',
      temas: ['EDO', 'Laplace', 'Series', 'Modelamiento'],
      color: 'programacion'
    },
    {
      nombre: 'Desarrollo Experimental e Innovación Tecnológica',
      icono: '🚀',
      creditos: 3,
      horasSemana: 4,
      descripcion: 'Innovación tecnológica, metodologías de investigación experimental y desarrollo de proyectos tecnológicos aplicados.',
      temas: ['Innovación', 'I+D', 'Proyectos', 'Tecnología'],
      color: 'ia'
    }
  ];

  // Promedio para enviar al HIJO con @Input()
  promedio: number = 13.5;

  // Método que recibe el evento del HIJO con @Output()
  cambiarPromedio(nuevoPromedio: number): void {
    this.promedio = nuevoPromedio;
  }
}
