import { HttpClient } from '@angular/common/http';
import { computed, inject, Injectable, signal } from '@angular/core';
import { switchMap, tap } from 'rxjs';
import { environment } from '../../environments/environment';

const CLAVE_TOKEN = 'token';

export interface Credenciales {
  correo: string;
  clave: string;
}

// Registro, inicio y cierre de sesión. El token se borra al cerrar la pestaña
@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly url = `${environment.apiUrl}/auth`;

  readonly token = signal(sessionStorage.getItem(CLAVE_TOKEN));
  readonly conSesion = computed(() => this.token() !== null);

  iniciarSesion(credenciales: Credenciales) {
    return this.http.post<{ token: string }>(`${this.url}/login`, credenciales).pipe(
      tap(({ token }) => {
        sessionStorage.setItem(CLAVE_TOKEN, token);
        this.token.set(token);
      }),
    );
  }

  registrar(credenciales: Credenciales) {
    return this.http
      .post(`${this.url}/registro`, credenciales)
      .pipe(switchMap(() => this.iniciarSesion(credenciales)));
  }

  cerrarSesion() {
    sessionStorage.removeItem(CLAVE_TOKEN);
    this.token.set(null);
  }
}
