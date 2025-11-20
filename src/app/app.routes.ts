import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login.component';
import { HomeComponent} from './pages/home/home.component'; 
import { DashboardComponent } from './pages/dashboard/dashboard.component'; 

// 1. Importamos o nosso guarda
import { authGuard } from './auth.guard'; // (Verifique se o caminho './auth.guard' está correto)

export const routes: Routes = [
  // A rota de login NÃO é protegida
  { path: 'login', component: LoginComponent },

  // 2. Para proteger a rota 'home'
  { 
    path: 'home', 
    component: HomeComponent,
    canActivate: [authGuard] // <-- Adicionamos o guarda aqui
  },

  // 3. Para proteger a rota 'dashboard'
  { 
    path: 'dashboard', 
    component: DashboardComponent,
    canActivate: [authGuard] // <-- E aqui também
  },

  // 4. Adicionamos uma rota padrão (para a raiz do site)
  { path: '', redirectTo: '/login', pathMatch: 'full' } 
];