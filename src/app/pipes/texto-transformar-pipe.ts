import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'textoTransformar'
})
export class TextoTransformarPipe implements PipeTransform {
   // Este pipe transforma el texto según el tipo que le pases
  transform(valor: string, tipo: string = 'mayusculas'): string {
    
    if (!valor) return '';
    
    if (tipo === 'mayusculas') {
      return valor.toUpperCase();
    } else if (tipo === 'minusculas') {
      return valor.toLowerCase();
    } else if (tipo === 'capitalizar') {
      // Pone la primera letra en mayúscula
      return valor.charAt(0).toUpperCase() + valor.slice(1).toLowerCase();
    }
    
    return valor;
  }

}
