import { inject } from '@angular/core'; // 1. Importamos o 'inject'
import { CanActivateFn, Router } from '@angular/router'; // 2. Importamos o 'Router'

export const authGuard: CanActivateFn = (route, state) => {
  
  // 3. Pegamos a ferramenta de Roteamento
  const router = inject(Router); 

  // 4. Checamos o 'bilhete' (o token) no localStorage
  const token = localStorage.getItem('ford-token');

  // 5. A Lógica de Segurança
  if (token) {
    return true; // ✅ Tem o bilhete? Pode entrar.
  } else {
    // ❌ Não tem o bilhete?
    alert('Você precisa estar logado para acessar esta página!'); // (Opcional, mas bom)
    router.navigate(['/login']); // Te levo para a página de login
    return false; // ❌ E impeço a entrada.
  }
};