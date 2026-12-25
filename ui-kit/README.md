# UI Kit - Guía básica de uso

Librería de componentes en CSS3 puro para el Sistema de Control de Rescate y Adopción Animal.

- `style.css`: hoja de estilos con las variables y los componentes.
- `index.html`: página de demostración con cada componente.

## Cómo usarlo

Enlazar la hoja de estilos en el `<head>` de la página:

```html
<link rel="stylesheet" href="ui-kit/style.css">
```

## Componentes

| Componente | Clases | Ejemplo |
|---|---|---|
| Botón | `btn` + `btn-primario`, `btn-secundario` o `btn-peligro` | `<button class="btn btn-primario">Guardar</button>` |
| Campo de texto | `campo` | `<input class="campo" type="text">` |
| Lista desplegable | `campo` | `<select class="campo">...</select>` |
| Etiqueta de campo | `etiqueta` dentro de `grupo-campo` | `<label class="etiqueta" for="nombre">Nombre</label>` |
| Tarjeta | `tarjeta`, `tarjeta-titulo`, `tarjeta-datos` | `<article class="tarjeta">...</article>` |
| Badge de urgencia | `badge` + `badge-alta`, `badge-media` o `badge-baja` | `<span class="badge badge-alta">Alta</span>` |
| Badge de estado | `badge badge-estado` | `<span class="badge badge-estado">Rescatado</span>` |

## Colores

Los colores se cambian en un solo lugar, en las variables de `:root` al inicio de `style.css` (`--color-primario`, `--color-secundario`, `--color-exito`, `--color-error`, `--color-advertencia`).
