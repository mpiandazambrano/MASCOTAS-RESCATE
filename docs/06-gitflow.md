# 6. Uso de Gitflow

**Repositorio:** https://github.com/mpiandazambrano/MASCOTAS-RESCATE

## 6.1 Justificación

Se usó Gitflow porque permite cumplir el requerimiento no funcional de **trazabilidad de versiones**:

- `master` mantiene la versión estable del proyecto.
- `develop` es la rama donde se integran los avances antes de pasar a la versión estable.
- La rama `feature/` aísla el trabajo en curso, de modo que `master` y `develop` no se ven afectadas mientras el avance no está terminado.
- Cada commit deja registrado qué se hizo y cuándo, y el merge con `--no-ff` deja marcado en el historial de qué rama vino el avance.

## 6.2 Estructura de ramas

| Rama | Uso |
|---|---|
| `master` | Versión estable. Recibe el merge de `develop` cuando el avance está completo. |
| `develop` | Rama de integración. |
| `feature/diseno-arquitectura` | Avances del diseño de la arquitectura lógica (Actividad #1). |

```mermaid
%%{init: {'gitGraph': {'mainBranchName': 'master'}}}%%
gitGraph
    commit id: "Commit inicial"
    branch develop
    checkout develop
    branch feature/diseno-arquitectura
    commit id: "Análisis"
    commit id: "Casos de uso"
    commit id: "Clases"
    commit id: "Arquitectura"
    commit id: "Patrones"
    commit id: "Gitflow y README"
    checkout develop
    merge feature/diseno-arquitectura
    checkout master
    merge develop
```

## 6.3 Comandos utilizados

Creación de la estructura de ramas:

```
git clone https://github.com/mpiandazambrano/MASCOTAS-RESCATE.git
git add README.md
git commit -m "Commit inicial: README del proyecto"
git branch -M master
git push -u origin master
git checkout -b develop
git push -u origin develop
```

Registro de los avances en la rama feature:

```
git checkout -b feature/diseno-arquitectura
git add docs/01-analisis-del-problema.md
git commit -m "Agrega analisis del problema: actores y requerimientos"
git push -u origin feature/diseno-arquitectura
```

Integración en develop y master:

```
git checkout develop
git merge --no-ff feature/diseno-arquitectura -m "Merge feature/diseno-arquitectura en develop"
git push origin develop
git checkout master
git merge --no-ff develop -m "Merge develop en master"
git push origin master
```

Las capturas de pantalla del historial de ramas y commits se incluyen en el informe de la actividad.
