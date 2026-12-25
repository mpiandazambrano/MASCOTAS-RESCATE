import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navegacion } from './components/navegacion/navegacion';

// Estructura común de todas las páginas
@Component({
  imports: [RouterOutlet, Navegacion],
  selector: 'app-root',
  templateUrl: './app.html',
})
export class App {}
