import { Component } from '@angular/core';
import { ApiService } from '../../service/api.service';
import { Router} from '@angular/router';
import { FormsModule} from '@angular/forms';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {

nomeUsuario!: string;
senhaUsuario!: string;

senhaVisivel = false;

public constructor( private apiService: ApiService, private router: Router) {



}

enviarDados() {
  this.apiService.logar(this.nomeUsuario, this.senhaUsuario).subscribe({
    next: (retornoApi) => {
      localStorage.setItem('ford-token', 'usuario_logado')
      this.router.navigate(['/home']);
    },
    error: (erro) => {
      alert('Erro ao fazer login:');
    }
  });


}

senhaVisivelInverte(){
  console.log("chamou")

  this.senhaVisivel = !this.senhaVisivel;
}



}

 
