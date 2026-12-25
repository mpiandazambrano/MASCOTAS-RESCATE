import { HttpErrorResponse } from '@angular/common/http';

// Convierte un error de la API en un texto para el usuario
export function mensajeError({ status, error }: HttpErrorResponse): string {
  if (status === 0) return 'No se pudo conectar con el servidor. Intente de nuevo en un momento.';
  return error?.errores?.join('. ') ?? error?.mensaje ?? 'Ocurrió un error inesperado.';
}
