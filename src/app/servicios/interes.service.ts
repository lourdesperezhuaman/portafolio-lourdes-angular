import { Injectable } from '@angular/core';
import { Interes } from '../modelos/interes';

@Injectable({
  providedIn: 'root'
})
export class InteresService {
    // Lista de intereses
  private intereses: Interes[] = [
    {
      icono: '💻',
      titulo: 'Tecnología',
      descripcion: 'Apasionado por las últimas tendencias en desarrollo de software, inteligencia artificial y nuevas tecnologías.',
      destacado: true
    },
    {
      icono: '⚽',
      titulo: 'Deportes',
      descripcion: 'Practico fútbol y básquetbol regularmente. El deporte me ayuda a mantener un equilibrio saludable.',
      destacado: true
    },
    {
      icono: '🎮',
      titulo: 'Videojuegos',
      descripcion: 'Los videojuegos son mi forma favorita de relajarme y también me inspiran para crear mis propios proyectos.',
      destacado: false
    },
    {
      icono: '🍕',
      titulo: 'Gastronomía',
      descripcion: 'Me encanta explorar nuevos sabores y cocinar recetas de diferentes culturas del mundo.',
      destacado: false
    },
    {
      icono: '🎵',
      titulo: 'Música',
      descripcion: 'La música es mi compañera constante mientras programo. Disfruto diversos géneros musicales.',
      destacado: true
    }
  ];

  constructor() { }

  // Método para obtener todos los intereses
  obtenerIntereses(): Interes[] {
    return this.intereses;
  }

  // Método para obtener solo los intereses destacados
  obtenerInteresesDestacados(): Interes[] {
    return this.intereses.filter(interes => interes.destacado);
  }
}
