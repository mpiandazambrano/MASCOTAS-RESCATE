import { Component, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { mensajeError } from '../../services/mensaje-error';

// Inicio de sesión y creación de cuenta con el mismo formulario
@Component({
  selector: 'app-sesion',
  imports: [ReactiveFormsModule],
  templateUrl: './sesion.html',
})
export class Sesion {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  protected readonly error = signal('');
  protected readonly enviando = signal(false);

  protected readonly formulario = inject(NonNullableFormBuilder).group({
    correo: ['', [Validators.required, Validators.email]],
    clave: ['', [Validators.required, Validators.minLength(8)]],
  });

  protected enviar(accion: 'iniciarSesion' | 'registrar') {
    this.enviando.set(true);
    this.error.set('');
    this.auth[accion](this.formulario.getRawValue()).subscribe({
      next: () => this.router.navigate(['/casos']),
      error: (e) => {
        this.error.set(mensajeError(e));
        this.enviando.set(false);
      },
    });
  }
}
