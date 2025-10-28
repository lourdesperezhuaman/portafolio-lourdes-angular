import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contacto',
  imports: [CommonModule, FormsModule],
  templateUrl: './contacto.html',
  styleUrl: './contacto.css',
})
export class Contacto {
  // Variables para two-way binding [(ngModel)]
  nombre: string = '';
  email: string = '';
  telefono: string = '';
  asunto: string = '';
  mensaje: string = '';

  // Variables para property binding
  formularioEnviado: boolean = false;
  botonDeshabilitado: boolean = false;
  contadorCaracteres: number = 0;
  colorBoton: string = '#667eea';

  // Variable para mostrar/ocultar secciones
  mostrarFormulario: boolean = true;

  constructor() { }

  // Event binding - (click) para enviar formulario
  enviarFormulario(): void {
    if (this.nombre && this.email && this.mensaje) {
      console.log('Formulario enviado:', {
        nombre: this.nombre,
        email: this.email,
        telefono: this.telefono,
        asunto: this.asunto,
        mensaje: this.mensaje
      });
      
      this.formularioEnviado = true;
      this.mostrarFormulario = false;
      
      // Simulamos que se envió el mensaje
      alert('¡Mensaje enviado con éxito! Gracias por contactarme.');
    } else {
      alert('Por favor completa todos los campos obligatorios.');
    }
  }

  // Event binding - (click) para limpiar formulario
  limpiarFormulario(): void {
    this.nombre = '';
    this.email = '';
    this.telefono = '';
    this.asunto = '';
    this.mensaje = '';
    this.contadorCaracteres = 0;
    this.formularioEnviado = false;
  }

  // Event binding - (input) para contar caracteres del mensaje
  contarCaracteres(): void {
    this.contadorCaracteres = this.mensaje.length;
    
    // Cambia el color según la cantidad de caracteres
    if (this.contadorCaracteres > 200) {
      this.colorBoton = '#28a745'; // Verde si escribió mucho
    } else {
      this.colorBoton = '#667eea'; // Color original
    }
  }

  // Event binding - (click) para mostrar formulario nuevamente
  volverAlFormulario(): void {
    this.mostrarFormulario = true;
    this.formularioEnviado = false;
    this.limpiarFormulario();
  }

  // Event binding - (click) para alternar sección
  alternarSeccion(): void {
    this.mostrarFormulario = !this.mostrarFormulario;
  }
}
