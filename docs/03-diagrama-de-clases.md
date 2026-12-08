# 3. Diagrama de clases UML

Diagrama de clases donde se evidencian los objetos del sistema y sus relaciones bajo los principios SOLID.

```mermaid
classDiagram
    direction TB

    class Usuario {
        <<abstract>>
        #int id
        #String nombres
        #String correo
        +iniciarSesion(correo, clave) bool
    }
    class Encargado {
        <<interface>>
        +recibirAsignacion(caso) void
    }
    class Observador {
        <<interface>>
        +actualizar(caso) void
    }
    class Voluntario {
        -String turno
        +recibirAsignacion(caso) void
        +actualizar(caso) void
    }
    class Veterinario {
        -String registroProfesional
        +recibirAsignacion(caso) void
        +actualizar(caso) void
    }
    class AdministradorRefugio {
        +categorizarEspecie(caso, especie) void
        +asignarEncargado(caso, encargado) void
    }
    class Reportante {
        -String nombres
        -String telefono
    }

    class CasoRescate {
        -String codigo
        -Date fechaIngreso
        -String ubicacion
        -String descripcion
        -EstadoCaso estado
        +asignarEncargado(encargado) void
        +cambiarEstado(nuevo) void
    }
    class Expediente {
        <<abstract>>
        #String nombreAnimal
        #String sexo
        #int edadAproximada
        +protocoloAtencion()* String
    }
    class ExpedientePerro {
        -String raza
        +protocoloAtencion() String
    }
    class ExpedienteGato {
        -bool esterilizado
        +protocoloAtencion() String
    }
    class ExpedienteFaunaSilvestre {
        -String nombreCientifico
        +protocoloAtencion() String
    }

    class CreadorExpediente {
        <<abstract>>
        +crearExpediente()* Expediente
    }
    class GestorCasos {
        <<singleton>>
        -GestorCasos instancia$
        -List~Observador~ observadores
        -GestorCasos()
        +getInstancia()$ GestorCasos
        +crearCaso(datos) CasoRescate
        +categorizar(caso, creador) void
        +suscribir(observador) void
        +notificar(caso) void
    }
    class ConexionBD {
        <<singleton>>
        -ConexionBD instancia$
        -ConexionBD()
        +getInstancia()$ ConexionBD
        +ejecutar(sentencia) void
    }

    class EstadoCaso {
        <<enumeration>>
        RESCATADO
        EN_TRATAMIENTO
        ADOPCION
    }
    class Especie {
        <<enumeration>>
        PERRO
        GATO
        FAUNA_SILVESTRE
    }

    Usuario <|-- Voluntario
    Usuario <|-- Veterinario
    Usuario <|-- AdministradorRefugio
    Encargado <|.. Voluntario
    Encargado <|.. Veterinario
    Observador <|.. Voluntario
    Observador <|.. Veterinario

    Expediente <|-- ExpedientePerro
    Expediente <|-- ExpedienteGato
    Expediente <|-- ExpedienteFaunaSilvestre

    Reportante "1" --> "1..*" CasoRescate : reporta
    CasoRescate "0..*" --> "0..1" Encargado : asignado a
    CasoRescate "1" *-- "0..1" Expediente : tiene

    GestorCasos "1" o-- "0..*" CasoRescate : gestiona
    GestorCasos "1" o-- "0..*" Observador : notifica
    GestorCasos ..> CreadorExpediente : usa
    GestorCasos ..> ConexionBD : usa
    CreadorExpediente ..> Expediente : crea

    CasoRescate ..> EstadoCaso
    Expediente ..> Especie
```

## 3.1 Relaciones

- **Herencia:** `Voluntario`, `Veterinario` y `AdministradorRefugio` heredan de `Usuario`. Los tres tipos de expediente heredan de `Expediente`.
- **Realización:** `Voluntario` y `Veterinario` implementan las interfaces `Encargado` (pueden recibir casos) y `Observador` (reciben notificaciones).
- **Composición:** el `Expediente` no existe sin su `CasoRescate`.
- **Agregación:** `GestorCasos` agrupa los casos y la lista de observadores.
- **Dependencia:** `GestorCasos` usa `CreadorExpediente` y `ConexionBD`.

## 3.2 Principios SOLID

| Principio | Cómo se aplica en el diagrama |
|---|---|
| **S** – Responsabilidad única | Cada clase tiene una sola responsabilidad: `CasoRescate` maneja el caso y su estado, `Expediente` los datos del animal, `GestorCasos` coordina la gestión y `ConexionBD` el acceso a datos. |
| **O** – Abierto / cerrado | Para atender una nueva especie se agrega una subclase de `Expediente` y su creador, sin modificar `CasoRescate` ni `GestorCasos`. |
| **L** – Sustitución de Liskov | Cualquier subclase de `Expediente` puede usarse donde se espera un `Expediente`, y cualquier `Encargado` (voluntario o veterinario) puede recibir un caso. |
| **I** – Segregación de interfaces | `Encargado` y `Observador` son interfaces pequeñas y separadas; ninguna clase está obligada a implementar métodos que no usa. |
| **D** – Inversión de dependencias | `CasoRescate` depende de la interfaz `Encargado`, y `GestorCasos` depende de `Observador` y `CreadorExpediente`, que son abstracciones y no clases concretas. |
