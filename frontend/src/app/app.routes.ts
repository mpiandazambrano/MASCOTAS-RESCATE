import { inject } from '@angular/core';
import { Router, Routes } from '@angular/router';
import { Dashboard } from './components/dashboard/dashboard';
import { ListadoCasos } from './components/listado-casos/listado-casos';
import { RegistroRescate } from './components/registro-rescate/registro-rescate';
import { Sesion } from './components/sesion/sesion';
import { AuthService } from './services/auth.service';

// Sin sesión no se entra al formulario: lleva al inicio de sesión
const requiereSesion = () => inject(AuthService).conSesion() || inject(Router).createUrlTree(['/sesion']);

export const routes: Routes = [
  { path: '', component: Dashboard, title: 'Inicio - Control de Rescate y Adopción Animal' },
  { path: 'reportar', component: RegistroRescate, canActivate: [requiereSesion], title: 'Reportar rescate - Control de Rescate y Adopción Animal' },
  { path: 'casos', component: ListadoCasos, title: 'Casos registrados - Control de Rescate y Adopción Animal' },
  { path: 'sesion', component: Sesion, title: 'Iniciar sesión - Control de Rescate y Adopción Animal' },
  { path: '**', redirectTo: '' },
];
