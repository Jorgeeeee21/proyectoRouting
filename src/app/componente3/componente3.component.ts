import { Component, OnInit } from '@angular/core';
import { FacturaService } from '../factura.service';

@Component({
  selector: 'app-componente3',
  templateUrl: './componente3.component.html',
  styleUrls: ['./componente3.component.css']
})
export class Componente3Component implements OnInit {
  a: number = 120; 
  b: number = 5;   
  total: number = 0;

  constructor(private facturaService: FacturaService) {}

  ngOnInit(): void {
    this.total = this.facturaService.calcularTotal(this.a, this.b);
  }
}