# 2. Diagrama de casos de uso

Muestra las interacciones del reportante y del personal del refugio con la plataforma.

```mermaid
flowchart LR
    Reportante(["👤 Ciudadano / Reportante"])
    Personal(["👤 Voluntario / Veterinario"])
    Admin(["👤 Administrador del Refugio"])

    subgraph Sistema["Sistema de Control de Rescate y Adopción Animal"]
        CU01(["CU01 Crear caso de rescate"])
        CU02(["CU02 Categorizar especie"])
        CU03(["CU03 Asignar voluntario o veterinario"])
        CU04(["CU04 Gestionar estado del caso"])
        CU05(["CU05 Notificar nuevo rescate"])
        CU06(["CU06 Consultar casos asignados"])
    end

    Reportante --- CU01
    Admin --- CU02
    Admin --- CU03
    Admin --- CU04
    Personal --- CU04
    Personal --- CU06
    CU05 --- Personal

    CU01 -. include .-> CU05
```

## 2.1 Descripción de los casos de uso

| Caso de uso | Actor | Descripción |
|---|---|---|
| CU01 Crear caso de rescate | Ciudadano / Reportante | Reporta el ingreso de un animal rescatado. El caso se crea en estado *Rescatado*. |
| CU02 Categorizar especie | Administrador del Refugio | Clasifica al animal como perro, gato o fauna silvestre; el sistema crea el expediente de esa especie. |
| CU03 Asignar voluntario o veterinario | Administrador del Refugio | Asigna al encargado del caso. |
| CU04 Gestionar estado del caso | Voluntario / Veterinario, Administrador del Refugio | Cambia el estado del caso: Rescatado, En Tratamiento o Adopción. |
| CU05 Notificar nuevo rescate | Voluntario / Veterinario (recibe) | El sistema avisa automáticamente al personal cuando ingresa un rescate. |
| CU06 Consultar casos asignados | Voluntario / Veterinario | Revisa los casos que tiene a su cargo. |

**Relación include:** CU01 incluye a CU05, porque cada vez que se crea un caso de rescate el sistema notifica a los voluntarios.
