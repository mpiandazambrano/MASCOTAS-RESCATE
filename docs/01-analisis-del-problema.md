# 1. Análisis del problema

## 1.1 Descripción del caso

Se requiere un sistema orientado a la gestión de casos en un refugio animal. El sistema debe permitir reportar ingresos de animales rescatados (perros, gatos, fauna silvestre), asignar voluntarios o veterinarios encargados y gestionar los estados del proceso (Rescatado, En Tratamiento, Adopción).

## 1.2 Actores principales

| Actor | Descripción | Interacción con el sistema |
|---|---|---|
| Ciudadano / Reportante | Persona que encuentra o entrega un animal rescatado. | Reporta el ingreso del animal, con lo que se crea el caso de rescate. |
| Voluntario / Veterinario | Personal encargado de atender los casos. | Recibe la notificación de los nuevos rescates, atiende los casos que se le asignan y actualiza su estado. |
| Administrador del Refugio | Responsable de la gestión del refugio. | Categoriza la especie del animal, asigna al voluntario o veterinario encargado y gestiona los estados del proceso. |

## 1.3 Requerimientos funcionales

| Código | Requerimiento | Actor |
|---|---|---|
| RF01 | **Crear caso de rescate:** el sistema debe permitir reportar el ingreso de un animal rescatado, registrando fecha, ubicación y descripción. | Ciudadano / Reportante |
| RF02 | **Categorizar especie:** el sistema debe permitir clasificar al animal como perro, gato o fauna silvestre y crear el expediente que corresponde a esa especie. | Administrador del Refugio |
| RF03 | **Asignar voluntario:** el sistema debe permitir asignar a cada caso un voluntario o veterinario encargado. | Administrador del Refugio |
| RF04 | **Gestionar estados:** el sistema debe permitir cambiar el estado del caso entre Rescatado, En Tratamiento y Adopción. | Voluntario / Veterinario, Administrador del Refugio |
| RF05 | **Notificar nuevos rescates:** el sistema debe notificar automáticamente a los voluntarios cuando ingresa un nuevo rescate. | Voluntario / Veterinario |

## 1.4 Requerimientos no funcionales

| Código | Requerimiento | Cómo se atiende en el diseño |
|---|---|---|
| RNF01 | **Escalabilidad:** el sistema debe poder crecer en cantidad de casos, especies y usuarios sin tener que rediseñarlo. | Organización en capas con MVC y creación de expedientes con Factory Method, que permite agregar especies sin modificar lo existente. |
| RNF02 | **Mantenibilidad:** un cambio en una parte del sistema no debe obligar a modificar las demás. | Clases con una sola responsabilidad y dependencias hacia abstracciones (principios SOLID); notificaciones desacopladas con Observer. |
| RNF03 | **Trazabilidad de versiones:** debe poder verificarse qué cambió en el proyecto, cuándo y en qué avance. | Repositorio público en GitHub bajo el modelo Gitflow (`master`, `develop` y rama `feature/`) con commits descriptivos. |
