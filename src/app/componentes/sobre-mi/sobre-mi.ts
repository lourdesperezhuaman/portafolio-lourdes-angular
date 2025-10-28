import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Interes } from '../../modelos/interes';
import { InteresService } from '../../servicios/interes.service';
import { TextoTransformarPipe } from '../../pipes/texto-transformar-pipe';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-sobre-mi',
  imports: [CommonModule, FormsModule, RouterLink, TextoTransformarPipe],
  templateUrl: './sobre-mi.html',
  styleUrl: './sobre-mi.css',
})
export class SobreMi {
  // Método para hacer scroll a una sección
  scroll(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
    // Lista de intereses que viene del servicio
  listaIntereses: Interes[] = [];
  
  // Variable para mostrar u ocultar intereses destacados
  mostrarSoloDestacados: boolean = false;

  constructor(private interesesService: InteresService) { }

  ngOnInit(): void {
    // Obtenemos los intereses del servicio
    this.listaIntereses = this.interesesService.obtenerIntereses();
  }

  // Método para alternar entre mostrar todos o solo destacados
  alternarDestacados(): void {
    this.mostrarSoloDestacados = !this.mostrarSoloDestacados;
    
    if (this.mostrarSoloDestacados) {
      this.listaIntereses = this.interesesService.obtenerInteresesDestacados();
    } else {
      this.listaIntereses = this.interesesService.obtenerIntereses();
    }
  }
}
