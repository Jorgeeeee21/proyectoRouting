import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-componente1',
  templateUrl: './componente1.component.html',
  styleUrls: ['./componente1.component.css']
})
export class Componente1Component implements OnInit {
  fechaActual: Date = new Date();
  diasRestantes: number = 0;

  ngOnInit(): void {
    const finDeAno = new Date(this.fechaActual.getFullYear(), 11, 31); // 31 diciembre
    const diferencia = finDeAno.getTime() - this.fechaActual.getTime();
    this.diasRestantes = Math.ceil(diferencia / (1000 * 60 * 60 * 24));
  }
}
