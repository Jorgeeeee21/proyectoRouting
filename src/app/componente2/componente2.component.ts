import { Component } from '@angular/core';

@Component({
  selector: 'app-componente2',
  templateUrl: './componente2.component.html',
  styleUrls: ['./componente2.component.css'],
})
export class Componente2Component {
  cursos = [
    { nombre: 'Angular', nivel: 'Intermedio', duracion: '20 horas' },
    { nombre: 'TypeScript', nivel: 'Principiante', duracion: '12 horas' },
    { nombre: 'RxJS', nivel: 'Avanzado', duracion: '16 horas' },
  ];
}
