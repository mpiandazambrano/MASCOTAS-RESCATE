import { Component, inject, signal } from '@angular/core';
import { ESTADOS, Rescate } from '../../models/rescate';
import { AuthService } from '../../services/auth.service';
import { mensajeError } from '../../services/mensaje-error';
import { RescateService } from '../../services/rescate.service';

// Tabla de casos. Con sesión iniciada permite cambiar el estado y eliminar
@Component({
  selector: 'app-listado-casos',
  templateUrl: './listado-casos.html',
})
export class ListadoCasos {
  private readonly servicio = inject(RescateService);

  protected readonly conSesion = inject(AuthService).conSesion;
  protected readonly estados = ESTADOS;
  protected readonly casos = signal<Rescate[] | null>(null);
  protected readonly error = signal('');

  constructor() {
    this.servicio.listar().subscribe({
      next: (casos) => this.casos.set(casos),
      error: (e) => this.error.set(mensajeError(e)),
    });
  }

  protected cambiarEstado(caso: Rescate, lista: HTMLSelectElement) {
    this.error.set('');
    this.servicio.actualizarEstado(caso.id, lista.value).subscribe({
      next: (nuevo) => this.casos.update((casos) => casos!.map((c) => (c.id === nuevo.id ? nuevo : c))),
      error: (e) => {
        lista.value = caso.estado; // no se guardó: vuelve al estado anterior
        this.error.set(mensajeError(e));
      },
    });
  }

  protected eliminar(caso: Rescate) {
    if (!confirm(`¿Eliminar el caso "${caso.titulo}"? Esta acción no se puede deshacer.`)) return;

    this.error.set('');
    this.servicio.eliminar(caso.id).subscribe({
      next: () => this.casos.update((casos) => casos!.filter((c) => c.id !== caso.id)),
      error: (e) => this.error.set(mensajeError(e)),
    });
  }
}
