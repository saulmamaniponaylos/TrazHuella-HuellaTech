/* ==========================================================
   TrazHuella - Borrar la base y volver a crearla limpia
   Usar cuando la base se creó con otro script (por ejemplo,
   TrazHuella_export_corregido.sql) y no coincide con el informe.

   Pasos:
     1. Ejecutar este archivo.
     2. Ejecutar TrazHuella_script.sql   (crea las 27 tablas).
     3. Ejecutar TrazHuella_inserts.sql  (o Inserts_por_integrante en orden).
   ========================================================== */

USE master;
GO
IF DB_ID(N'TrazHuella') IS NOT NULL
BEGIN
    ALTER DATABASE TrazHuella SET SINGLE_USER WITH ROLLBACK IMMEDIATE;  -- cierra otras pestañas conectadas
    DROP DATABASE TrazHuella;
    PRINT 'Base TrazHuella eliminada. Ahora ejecuta TrazHuella_script.sql.';
END
GO
