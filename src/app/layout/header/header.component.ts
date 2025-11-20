// import { CommonModule } from '@angular/common';
// import { RouterModule } from '@angular/router';
// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-header',
//   imports: [RouterModule, CommonModule],
//   templateUrl: './header.component.html',
//   styleUrl: './header.component.css'
// })
// export class HeaderComponent {
//   menuEstaAberto = false;


//   toggleMenu() {
//   this.menuEstaAberto = !this.menuEstaAberto;

// }


// }


import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router'; // 1. Importe o Router
import { Component } from '@angular/core';

@Component({
  selector: 'app-header',
  imports: [RouterModule, CommonModule], // 2. O 'Router' (maiúsculo) NÃO vai aqui
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {
  
  menuEstaAberto = false;

  // 3. O 'constructor' é adicionado para "injetar" o Router
  constructor(private router: Router) { }

  toggleMenu() {
    this.menuEstaAberto = !this.menuEstaAberto;
  }

  // 4. Esta é a sua nova função de Logout
  logout() {
    // Limpa o "bilhete" (token) do navegador
    localStorage.removeItem('ford-token');
    
    // Navega o usuário de volta para a página de login
    this.router.navigate(['/login']);
  }

}

