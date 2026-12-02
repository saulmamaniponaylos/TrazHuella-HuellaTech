# TrazHuella · Base de datos

Repositorio del trabajo final del curso **1ASI0787 Base de Datos** (UPC, NRC 7964) de la startup **HuellaTech**.

TrazHuella es una plataforma para albergues de animales que centraliza la información de los animales, las adopciones, la atención veterinaria y las donaciones. Su base de datos combina dos enfoques:

- **Relacional (SQL Server 2022):** 27 tablas en tercera forma normal para los procesos transaccionales.
- **No relacional (MongoDB 9):** 13 colecciones obtenidas al migrar las 27 tablas, con validadores `$jsonSchema`.

## Integrantes

| Integrante | Carrera | Dominio |
|---|---|---|
| Saul Mamani Ponaylos (líder) | Ingeniería de Software | Gastos, reportes de transparencia y auditoría |
| Loy Berry Abendaño Huarancca | Ingeniería de Software | Animales y albergues |
| Aldair Victor Alcántara Espinoza | Ingeniería de Software | Clínicas, veterinarios y atenciones |
| Paulo Mattias Arana Concepcion | Ingeniería de Software | Solicitudes, adopciones y seguimientos |
| Luis Angel Cruz Lozano | Ingeniería de Software | Donaciones y donantes |
| Erick Jhampiere Ticlla Quispe | Ingeniería de Software | Atenciones veterinarias y alertas |

## Estructura

```
database/
  sqlserver/            Scripts de SQL Server y diagrama ERD físico (VS Code ERD Editor)
  mongodb/
    scripts/            01_crear_colecciones.js a 04_pruebas_validacion.js
    consultas/          FIND(), AGGREGATE() y TXT por integrante (listos para pegar en Compass)
    colecciones/        js.Schema y js.Insert por colección
    json/               Documentos de cada colección en EJSON
    hackolade/          Modelo de documentos y diagrama exportado
docs/                   Informe, presentación y reporte de participación del TF1 (PDF)
```

## Cómo ejecutar

### SQL Server

1. Abrir SQL Server Management Studio y conectarse a la instancia.
2. Ejecutar en orden `TrazHuella_script.sql` (estructura) y `TrazHuella_inserts_por_integrante.sql` (datos).
3. Ejecutar `TrazHuella_consultas.sql` y `TrazHuella_reporte_cursor_plan.sql` (procedimiento con cursor y análisis del plan de ejecución).

### MongoDB

1. Abrir MongoDB Compass y conectarse a `mongodb://localhost:27017`.
2. En la pestaña `>_MONGOSH`, pegar y ejecutar en orden el contenido de `database/mongodb/scripts/01_crear_colecciones.js`, `02_cargar_datos.js` y `04_pruebas_validacion.js`.
3. Para las consultas, pegar el archivo de cada integrante de `database/mongodb/consultas/TXT por integrante/`.

## Flujo de trabajo

El repositorio usa **GitFlow**:

- `main`: versiones entregadas, marcadas con tags (`v1.0.0` = TF1).
- `develop`: integración del trabajo en curso.
- `feature/<tema>`: una rama por bloque de trabajo, que se une a `develop` con `--no-ff`.
- `release/<versión>`: preparación de una entrega antes de pasar a `main`.

Los mensajes de commit siguen **Conventional Commits**: `feat`, `fix`, `docs`, `chore`, `refactor`, con el área entre paréntesis. Ejemplo: `feat(mongodb): agrega consultas aggregate con $lookup`.
