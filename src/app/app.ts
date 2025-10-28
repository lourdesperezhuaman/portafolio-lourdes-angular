import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { PiePagina } from './componentes/pie-pagina/pie-pagina';
import { Navegacion } from './componentes/navegacion/navegacion';
import { Cabecera } from "./componentes/cabecera/cabecera";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, PiePagina, Navegacion, Cabecera],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('portafolio-lourdes-angular');
}
