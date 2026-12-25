import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { environment } from '../../../environments/environment';
import { authInterceptor } from '../../services/auth.interceptor';
import { AuthService } from '../../services/auth.service';
import { ListadoCasos } from './listado-casos';

const URL = `${environment.apiUrl}/rescates`;
const CASO = {
  id: '1',
  titulo: '<img src=x onerror="alert(1)">',
  descripcion: '<script>alert(1)</script>',
  categoria: 'Perro',
  urgencia: 'Alta',
  estado: 'Rescatado',
};

describe('ListadoCasos', () => {
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(withInterceptors([authInterceptor])), provideHttpClientTesting()],
    });
    http = TestBed.inject(HttpTestingController);
  });

  async function mostrar() {
    const pantalla = TestBed.createComponent(ListadoCasos);
    http.expectOne(URL).flush([CASO]);
    await pantalla.whenStable();
    return { pantalla, html: pantalla.nativeElement as HTMLElement };
  }

  it('muestra el HTML de los datos como texto (XSS)', async () => {
    const { html } = await mostrar();
    expect(html.querySelector('td')!.textContent).toBe(CASO.titulo);
    expect(html.querySelector('img, script')).toBeNull();
  });

  it('sin sesión no permite modificar', async () => {
    const { html } = await mostrar();
    expect(html.querySelector('select, button')).toBeNull();
  });

  it('con sesión envía el token y, si falla, restaura el estado', async () => {
    TestBed.inject(AuthService).token.set('abc');
    const { pantalla, html } = await mostrar();
    const lista = html.querySelector('select')!;
    lista.value = 'Adoptado';
    lista.dispatchEvent(new Event('change'));

    const peticion = http.expectOne(`${URL}/1`);
    expect(peticion.request.headers.get('Authorization')).toBe('Bearer abc');
    expect(peticion.request.body).toEqual({ estado: 'Adoptado' });

    peticion.flush({ mensaje: 'Caso no encontrado' }, { status: 404, statusText: 'Not Found' });
    await pantalla.whenStable();
    expect(lista.value).toBe('Rescatado');
    expect(html.querySelector('[role=alert]')!.textContent).toBe('Caso no encontrado');
  });
});
