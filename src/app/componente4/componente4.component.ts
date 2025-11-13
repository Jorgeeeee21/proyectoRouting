import { Component } from '@angular/core';

@Component({
  selector: 'app-componente4',
  templateUrl: './componente4.component.html',
  styleUrls: ['./componente4.component.css']
})
export class Componente4Component {
  email: string = '';
  password: string = '';
  submitted: boolean = false;

  onSubmit() {
    this.submitted = true;
  }

  onReset(event: Event) {
    event.preventDefault();
    this.email = '';
    this.password = '';
    this.submitted = false;
  }
}