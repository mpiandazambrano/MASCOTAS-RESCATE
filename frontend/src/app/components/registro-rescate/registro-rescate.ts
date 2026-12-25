import { Component, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CATEGORIAS, URGENCIAS } from '../../models/rescate';
import { mensajeError } from '../../services/mensaje-error';
import { RescateService } from '../../services/rescate.service';

// Formulario para registrar un animal rescatado
@Component({
  selector: 'app-registro-rescate',
  imports: [ReactiveFormsModule],
  templateUrl: './registro-rescate.html',
})
export class RegistroRescate {
  private readonly servicio = inject(RescateService);
  private readonly router = inject(Router);

  protected readonly categorias = CATEGORIAS;
  protected readonly urgencias = URGENCIAS;
  protected readonly error = signal('');
  protected readonly enviando = signal(false);

  // Los límites son los mismos que valida la API
  protected readonly formulario = inject(NonNullableFormBuilder).group({
    titulo: ['', [Validators.required, Validators.maxLength(100)]],
    categoria: ['', Validators.required],
    urgencia: ['', Validators.required],
    descripcion: ['', [Validators.required, Validators.maxLength(1000)]],
  });

  protected registrar() {
    this.enviando.set(true);
    this.error.set('');
    this.servicio.crear(this.formulario.getRawValue()).subscribe({
      next: () => this.router.navigate(['/casos']),
      error: (e) => {
        this.error.set(mensajeError(e));
        this.enviando.set(false);
      },
    });
  }
}
