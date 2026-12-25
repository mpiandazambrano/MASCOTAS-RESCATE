import { Component, computed, inject, signal } from '@angular/core';
import { CATEGORIAS, ESTADOS, Rescate } from '../../models/rescate';
import { mensajeError } from '../../services/mensaje-error';
import { RescateService } from '../../services/rescate.service';

// Resumen del refugio, calculado con los casos de la base de datos
@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.html',
})
export class Dashboard {
  private readonly casos = signal<Rescate[] | null>(null);
  protected readonly error = signal('');

  protected readonly resumen = computed(() => {
    const casos = this.casos();
    return casos && {
      total: casos.length,
      estados: ESTADOS.map((nombre) => ({ nombre, total: casos.filter((c) => c.estado === nombre).length })),
      categorias: CATEGORIAS.map((nombre) => ({ nombre, total: casos.filter((c) => c.categoria === nombre).length })),
    };
  });

  constructor() {
    inject(RescateService).listar().subscribe({
      next: (casos) => this.casos.set(casos),
      error: (e) => this.error.set(mensajeError(e)),
    });
  }
}
