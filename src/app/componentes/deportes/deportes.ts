import { Component } from '@angular/core';

@Component({
  selector: 'app-deportes',
  imports: [],
  templateUrl: './deportes.html',
  styleUrl: './deportes.css',
})
export class Deportes {
  scroll(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
