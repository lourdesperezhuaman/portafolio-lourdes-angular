import { Component } from '@angular/core';

@Component({
  selector: 'app-comidas',
  imports: [],
  templateUrl: './comidas.html',
  styleUrl: './comidas.css',
})
export class Comidas {
  scroll(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
