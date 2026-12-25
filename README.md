# Sistema de Control de Rescate y Adopción Animal

**Asignatura:** Desarrollo de Sistemas Informáticos
**Unidad 1:** Desarrollo de software: Introducción y Paradigmas de diseño
**Actividad #1:** Estudio de caso
**Autor:** Miguel Pianda Zambrano

Repositorio de la Actividad #1: diseño de la arquitectura lógica de un sistema para la gestión de casos en un refugio animal, trabajado con el modelo de ramas Gitflow.

## Contenido

| # | Documento | Descripción |
|---|---|---|
| 1 | [Análisis del problema](docs/01-analisis-del-problema.md) | Actores, requerimientos funcionales y no funcionales |
| 2 | [Diagrama de casos de uso](docs/02-diagrama-casos-de-uso.md) | Interacciones del personal con la plataforma |
| 3 | [Diagrama de clases UML](docs/03-diagrama-de-clases.md) | Objetos y relaciones bajo principios SOLID |
| 4 | [Arquitectura general](docs/04-arquitectura-general.md) | Capas del sistema e integración con el flujo de versiones |
| 5 | [Patrones de diseño](docs/05-patrones-de-diseno.md) | Singleton, Observer, Factory Method y MVC, con diagramas de clases y secuencia |
| 6 | [Gitflow](docs/06-gitflow.md) | Justificación y estructura de ramas |

## Backend (Actividad #8)

API REST con Node.js, Express y MongoDB. Las dependencias, las instrucciones de ejecución y las capturas de las pruebas están en [backend/README.md](backend/README.md).

## Frontend y despliegue (Actividad #9)

Aplicación Angular conectada a la API. Los componentes, la ejecución local y las capturas están en [frontend/README.md](frontend/README.md).

| Parte | Servicio | Dirección pública |
|---|---|---|
| Base de datos | MongoDB Atlas | No es pública |
| Backend | Render (servicio web) | https://mascotas-rescate-api.onrender.com/rescates |
| Frontend | Render (sitio estático) | https://mascotas-rescate.onrender.com |

Con el plan gratuito, el backend se suspende cuando no se usa y la primera consulta puede tardar cerca de un minuto.

### Replicar el entorno desde cero

1. Requisitos: Node.js 26 y MongoDB. Clonar el repositorio y cambiar a la rama `develop`.
2. Iniciar el backend según [backend/README.md](backend/README.md) y el frontend según [frontend/README.md](frontend/README.md).
3. Para publicarlo, crear un clúster gratuito en MongoDB Atlas, con un usuario de base de datos y acceso de red desde `0.0.0.0/0` (el plan gratuito de Render no tiene IP fija). Copiar la cadena de conexión y agregarle el nombre de la base: `/rescate_animal`.
4. En Render, crear un Blueprint con este repositorio y la rama `develop`. El archivo [render.yaml](render.yaml) crea los dos servicios; Render solo pide el valor de `MONGODB_URI`.
5. Si Render asigna otra dirección a los servicios, actualizarla en `render.yaml` y en `frontend/src/environments/environment.ts`.

Cada push a `develop` vuelve a publicar los servicios.

## Ramas

- `master`: versión estable.
- `develop`: integración.
- `feature/diseno-arquitectura`: avances de la Actividad #1.
- `feature/backend-api`: servidor y base de datos de la Actividad #8.
- `feature/frontend-spa`: aplicación Angular y despliegue de la Actividad #9.
