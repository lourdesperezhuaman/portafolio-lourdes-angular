import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-deportes',
  imports: [CommonModule, FormsModule],
  templateUrl: './deportes.html',
  styleUrl: './deportes.css',
})
export class Deportes {
  // Variable para mostrar/ocultar el loading
  cargando: boolean = true;

  ngOnInit(): void {
    // Simulamos carga de datos
    this.cargarDatos();
  }

  // Método simple que simula carga con setTimeout
  cargarDatos(): void {
    this.cargando = true;
    
    // Simulamos 2 segundos de carga
    setTimeout(() => {
      this.cargando = false;
    }, 2000);
  }

  // Método para hacer scroll
  scroll(seccionId: string): void {
    const elemento = document.getElementById(seccionId);
    if (elemento) {
      elemento.scrollIntoView({ behavior: 'smooth' });
    }
  }
}
