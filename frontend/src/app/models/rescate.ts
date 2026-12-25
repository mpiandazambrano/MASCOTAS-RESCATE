// Valores que acepta la API (los mismos del modelo del backend)
export const CATEGORIAS = ['Perro', 'Gato', 'Silvestre'];
export const URGENCIAS = ['Alta', 'Media', 'Baja'];
export const ESTADOS = ['Rescatado', 'En Tratamiento', 'En Adopción', 'Adoptado'];

export interface Rescate {
  id: string;
  titulo: string;
  descripcion: string;
  categoria: string;
  urgencia: string;
  estado: string;
}

export type NuevoRescate = Omit<Rescate, 'id' | 'estado'>;
