/* ==========================================================
   TrazHuella - Eliminar todos los datos
   Borra los registros de las 27 tablas (no borra las tablas)
   y reinicia los contadores IDENTITY para que la próxima carga
   (TrazHuella_inserts.sql o Inserts_por_integrante) empiece en 1.
   ========================================================== */

USE TrazHuella;
GO
SET NOCOUNT ON;
SET XACT_ABORT ON;
GO

BEGIN TRY
    BEGIN TRANSACTION;

    /* 1. Tablas hijas primero (orden inverso a las claves foráneas) */
    DELETE FROM reporte_gasto;
    DELETE FROM alerta;
    DELETE FROM bitacora_auditoria;
    DELETE FROM detalle_donacion;
    DELETE FROM donacion;
    DELETE FROM gasto;
    DELETE FROM reporte;
    DELETE FROM comprobante;
    DELETE FROM seguimiento_post_adopcion;
    DELETE FROM adopcion;
    DELETE FROM solicitud_adopcion;
    DELETE FROM tratamiento;
    DELETE FROM diagnostico;
    DELETE FROM atencion_veterinaria;
    DELETE FROM veterinario_especialidad;
    DELETE FROM veterinario_clinica;
    DELETE FROM clinica_albergue;
    DELETE FROM animal;
    DELETE FROM administrador;
    DELETE FROM raza;

    /* 2. Tablas maestras sin dependencias */
    DELETE FROM especie;
    DELETE FROM albergue;
    DELETE FROM adoptante;
    DELETE FROM veterinario;
    DELETE FROM especialidad;
    DELETE FROM clinica_veterinaria;
    DELETE FROM donante;

    /* 3. Reinicio de IDENTITY: el próximo id será 1.
          Solo se reinician las tablas que ya generaron algún id
          (en una tabla nunca usada, RESEED 0 haría que empiece en 0). */
    DECLARE @tabla SYSNAME, @sql NVARCHAR(400);
    DECLARE c CURSOR LOCAL FAST_FORWARD FOR
        SELECT t.name
        FROM sys.identity_columns ic
        JOIN sys.tables t ON t.object_id = ic.object_id
        WHERE ic.last_value IS NOT NULL;
    OPEN c;
    FETCH NEXT FROM c INTO @tabla;
    WHILE @@FETCH_STATUS = 0
    BEGIN
        SET @sql = N'DBCC CHECKIDENT (' + QUOTENAME(@tabla, '''') + N', RESEED, 0) WITH NO_INFOMSGS;';
        EXEC sp_executesql @sql;
        FETCH NEXT FROM c INTO @tabla;
    END
    CLOSE c;
    DEALLOCATE c;

    COMMIT TRANSACTION;
    PRINT 'Datos eliminados y contadores IDENTITY reiniciados.';
END TRY
BEGIN CATCH
    IF @@TRANCOUNT > 0 ROLLBACK TRANSACTION;
    PRINT 'Error: ' + ERROR_MESSAGE() + ' No se borró ningún dato.';
    THROW;
END CATCH;
GO

/* Verificación: todas las tablas deben mostrar 0 filas */
SELECT t.name AS tabla, SUM(p.rows) AS filas
FROM sys.tables t
JOIN sys.partitions p ON p.object_id = t.object_id AND p.index_id IN (0, 1)
GROUP BY t.name
ORDER BY t.name;
GO
