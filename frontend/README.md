# Frontend - Sistema de Control de Rescate y Adopción Animal

Single Page Application en Angular 22 que consume la API REST de la carpeta [backend](../backend/README.md).

## Componentes

| Componente | Ruta | Función |
|---|---|---|
| `navegacion` | Todas | Menú principal |
| `dashboard` | `/` | Totales por estado y categoría |
| `registro-rescate` | `/reportar` | Formulario para registrar un caso (requiere sesión) |
| `listado-casos` | `/casos` | Lista los casos; con sesión permite cambiar el estado y eliminar |
| `sesion` | `/sesion` | Inicio de sesión y creación de cuenta |

Los servicios de `src/app/services` hacen las peticiones HTTP y manejan la sesión. Los estilos son el UI Kit (`ui-kit/style.css`) y el layout responsivo (`assets/css/layout.css`) de la Unidad 3.

## Ejecución

Con el backend en ejecución en `http://localhost:3000`:

```
cd frontend
npm install
npm start
```

La aplicación queda en `http://localhost:4200`.

| Comando | Uso |
|---|---|
| `npm test` | Pruebas unitarias |
| `npm run build` | Compilación de producción en `dist/frontend/browser` |

La URL de la API está en `src/environments`: `environment.development.ts` para desarrollo y `environment.ts` para producción.

## Seguridad (XSS)

- Los datos se muestran con la interpolación `{{ }}` de Angular, que los trata como texto. No se usa `innerHTML`.
- La cabecera `Content-Security-Policy` definida en `render.yaml` solo permite ejecutar los scripts de la aplicación.
- La API valida los datos y guarda únicamente los campos permitidos.

## Capturas

![Dashboard](../docs/capturas/spa-dashboard.png)

![Registro de un rescate](../docs/capturas/spa-registro.png)

![Listado de casos](../docs/capturas/spa-casos.png)
