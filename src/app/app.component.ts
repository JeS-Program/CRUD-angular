import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  username: string = '';
  email: string = '';
  password: string = '';
  mostrarUsers: boolean = false;

  usuarios = [
    {
      username: '',
      email: '',
      password: '',
    },
  ];

  addUser() {
    const newUser: any = {
      username: this.username,
      email: this.email,
      password: this.password,
    };

    this.usuarios.push(newUser);

    alert('Registro exitoso');
  }

  mostrarData(user: any) {
    alert(
      `Hola, ${user.username}. Tu correo es ${user.email} y tu contraseña es ${user.password}`
    );
  }
}
