import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { NuevoRescate, Rescate } from '../models/rescate';

// Peticiones HTTP a los endpoints /rescates de la API
@Injectable({ providedIn: 'root' })
export class RescateService {
  private readonly http = inject(HttpClient);
  private readonly url = `${environment.apiUrl}/rescates`;

  listar() {
    return this.http.get<Rescate[]>(this.url);
  }

  crear(caso: NuevoRescate) {
    return this.http.post<Rescate>(this.url, caso);
  }

  actualizarEstado(id: string, estado: string) {
    return this.http.put<Rescate>(`${this.url}/${id}`, { estado });
  }

  eliminar(id: string) {
    return this.http.delete(`${this.url}/${id}`);
  }
}
