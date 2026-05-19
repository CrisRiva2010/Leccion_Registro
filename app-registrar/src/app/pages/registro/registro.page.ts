import { Component, OnInit } from '@angular/core';
import { NgForm, FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';

@Component({
  selector: 'app-registro',
  templateUrl: './registro.page.html',
  styleUrls: ['./registro.page.scss'],
  standalone: true,  // ✅ Confirma que es standalone
  imports: [CommonModule, FormsModule, IonicModule]  // ✅ Necesario en standalone
})
export class RegistroPage implements OnInit {

  usuario = {
    nombre: '',
    email: '',
    password: '',
    confirmPassword: ''
  };

  constructor() {}

  ngOnInit() {}

  onSubmit(formulario: NgForm) {
    if (formulario.invalid || this.usuario.password !== this.usuario.confirmPassword) {
      return;
    }
    console.log('--- FORMULARIO VÁLIDO ---');
    console.log('Información del Usuario:');
    console.log(this.usuario);
  }
}