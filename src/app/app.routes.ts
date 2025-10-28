import { Routes } from '@angular/router';
import { Inicio } from './componentes/inicio/inicio';
import { SobreMi } from './componentes/sobre-mi/sobre-mi';
import { Comidas } from './componentes/comidas/comidas';
import { Deportes } from './componentes/deportes/deportes';
import { Universidad } from './componentes/universidad/universidad';
import { Hobbies } from './componentes/hobbies/hobbies';
import { Galeria } from './componentes/galeria/galeria';
import { Contacto } from './componentes/contacto/contacto';
import { MateriasCiclo } from './componentes/materias-ciclo/materias-ciclo';
import { RendimientoAcademico } from './componentes/rendimiento-academico/rendimiento-academico';

export const routes: Routes = [
    {path: '', component:Inicio, title: 'Inicio'},
    {path: 'sobre-mi', component: SobreMi, title: 'Sobre Mí'},
    {path: 'comidas', component: Comidas, title: 'Comidas'},
    {path: 'deportes', component: Deportes, title: 'Deportes'},
    {path: 'universidad', component: Universidad, title: 'Universidad'},
    {path: 'hobbies', component: Hobbies, title: 'Hobbies'},
    {path: 'galeria', component: Galeria, title: 'Galeria'},
    {path: 'contacto', component: Contacto, title: 'Contacto'},
    {path: 'materiasdeciclo', component: MateriasCiclo, title: 'Materias del Ciclo'},
    {path: 'rendimientoacademico', component: RendimientoAcademico, title: 'Rendimiento Académico'},
];
