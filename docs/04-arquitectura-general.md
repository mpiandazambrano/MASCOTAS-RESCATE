# 4. Arquitectura general del sistema

La arquitectura lógica se organiza con el patrón MVC más una capa de datos. Los patrones que aparecen en cada capa se explican en [05-patrones-de-diseno.md](05-patrones-de-diseno.md).

## 4.1 Capas y componentes

```mermaid
flowchart TB
    Reportante(["Ciudadano / Reportante"])
    Personal(["Voluntario / Veterinario"])
    Admin(["Administrador del Refugio"])

    subgraph Vista["VISTA"]
        VR["VistaReporte"]
        VP["VistaPanelCasos"]
    end

    subgraph Controlador["CONTROLADOR"]
        CC["CasoController"]
        PC["PersonalController"]
    end

    subgraph Modelo["MODELO"]
        GC["GestorCasos (Singleton y Sujeto)"]
        CR["CasoRescate"]
        FM["CreadorExpediente (Factory Method)"]
        EX["Expediente: Perro, Gato, Fauna Silvestre"]
        OB["Observador: Voluntario, Veterinario"]
    end

    subgraph Datos["DATOS"]
        BD[("ConexionBD (Singleton)")]
    end

    Reportante --> VR
    Personal --> VP
    Admin --> VP
    VR --> CC
    VP --> CC
    VP --> PC
    CC --> GC
    PC --> GC
    GC --> CR
    GC --> FM
    FM --> EX
    GC -. notifica .-> OB
    GC --> BD
```

| Capa | Componentes | Responsabilidad |
|---|---|---|
| Vista | `VistaReporte`, `VistaPanelCasos` | Mostrar la información y capturar las acciones de los actores. |
| Controlador | `CasoController`, `PersonalController` | Recibir las acciones, llamar al modelo y actualizar la vista. |
| Modelo | `GestorCasos`, `CasoRescate`, `Expediente`, creadores y observadores | Lógica de negocio: crear casos, categorizar especie, asignar encargado, gestionar estados y notificar. |
| Datos | `ConexionBD` | Guardar y recuperar la información de los casos. |

Las dependencias van en un solo sentido (vista → controlador → modelo → datos), por lo que una capa se puede modificar sin afectar a las que están por encima.

## 4.2 Integración con el flujo de versiones

El diseño se versiona en GitHub con Gitflow. Los avances se registran como commits en la rama `feature/diseno-arquitectura`, se integran en `develop` y la versión estable pasa a `master`.

```mermaid
flowchart LR
    F["feature/diseno-arquitectura<br/>avances del diseño"] --> D["develop<br/>integración"] --> M["master<br/>versión estable"]
```

| Avance del diseño | Documento | Rama donde se registró |
|---|---|---|
| Análisis del problema | `docs/01-analisis-del-problema.md` | `feature/diseno-arquitectura` |
| Diagrama de casos de uso | `docs/02-diagrama-casos-de-uso.md` | `feature/diseno-arquitectura` |
| Diagrama de clases | `docs/03-diagrama-de-clases.md` | `feature/diseno-arquitectura` |
| Arquitectura general | `docs/04-arquitectura-general.md` | `feature/diseno-arquitectura` |
| Patrones de diseño | `docs/05-patrones-de-diseno.md` | `feature/diseno-arquitectura` |
| Uso de Gitflow | `docs/06-gitflow.md` | `feature/diseno-arquitectura` |

Cada avance tiene su propio commit, de modo que en el historial se puede ver qué parte de la arquitectura se agregó en cada momento.
