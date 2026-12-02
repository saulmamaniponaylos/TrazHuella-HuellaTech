/* =====================================================================
   TrazHuella - Reporte con cursor y análisis del plan de ejecución
   Autor: Saul Mamani Ponaylos (dominio de transparencia: donaciones y gastos)
   Base: TrazHuella_prueba (SQL Server 2022)
   ===================================================================== */
USE TrazHuella_prueba;
GO

/* ---------------------------------------------------------------------
   1. Procedimiento que genera un reporte usando CURSOR, IF-ELSE,
      HAVING, subconsulta y manejo de errores (TRY/CATCH + THROW).
      Para cada albergue activo con gastos en el año, calcula lo recibido
      en donaciones de dinero (subconsulta), el saldo y lo clasifica.
   --------------------------------------------------------------------- */
CREATE OR ALTER PROCEDURE dbo.sp_reporte_balance_anual
    @anio INT
AS
BEGIN
    SET NOCOUNT ON;

    IF @anio IS NULL OR @anio < 2020 OR @anio > YEAR(GETDATE())
        THROW 50101, 'El año del reporte no es válido.', 1;

    DECLARE @desde DATE = DATEFROMPARTS(@anio, 1, 1),
            @hasta DATE = DATEFROMPARTS(@anio + 1, 1, 1);

    DECLARE @reporte TABLE (
        albergue     NVARCHAR(100),
        gastos       DECIMAL(12,2),
        ingresos     DECIMAL(12,2),
        saldo        DECIMAL(12,2),
        cobertura    DECIMAL(6,1),
        situacion    VARCHAR(20)
    );
    DECLARE @id INT, @nombre NVARCHAR(100), @gastos DECIMAL(12,2),
            @ingresos DECIMAL(12,2), @saldo DECIMAL(12,2), @situacion VARCHAR(20);

    BEGIN TRY
        DECLARE cur_albergues CURSOR LOCAL FAST_FORWARD FOR
            SELECT a.id_albergue, a.nombre, SUM(g.monto) AS total_gastos
            FROM dbo.albergue a
            JOIN dbo.gasto g ON g.id_albergue = a.id_albergue
            WHERE a.estado_albergue = 'ACTIVO'
              AND g.fecha_gasto >= @desde AND g.fecha_gasto < @hasta
            GROUP BY a.id_albergue, a.nombre
            HAVING SUM(g.monto) > 0;

        OPEN cur_albergues;
        FETCH NEXT FROM cur_albergues INTO @id, @nombre, @gastos;

        WHILE @@FETCH_STATUS = 0
        BEGIN
            -- subconsulta: donaciones en dinero recibidas por el albergue en el año
            SET @ingresos = ISNULL((SELECT SUM(d.monto)
                                    FROM dbo.donacion d
                                    WHERE d.id_albergue = @id
                                      AND d.tipo_donacion = 'MONETARIA'
                                      AND d.fecha_donacion >= @desde
                                      AND d.fecha_donacion < @hasta), 0);
            SET @saldo = @ingresos - @gastos;

            IF @saldo > 0
                SET @situacion = 'SUPERAVIT';
            ELSE IF @saldo = 0
                SET @situacion = 'EQUILIBRIO';
            ELSE IF @ingresos = 0
                SET @situacion = 'SIN DONACIONES';
            ELSE
                SET @situacion = 'DEFICIT';

            INSERT INTO @reporte
            VALUES (@nombre, @gastos, @ingresos, @saldo,
                    CAST(100.0 * @ingresos / @gastos AS DECIMAL(6,1)), @situacion);

            FETCH NEXT FROM cur_albergues INTO @id, @nombre, @gastos;
        END;

        CLOSE cur_albergues;
        DEALLOCATE cur_albergues;

        IF NOT EXISTS (SELECT 1 FROM @reporte)
            THROW 50102, 'No hay albergues activos con gastos en el año indicado.', 1;

        SELECT albergue, gastos, ingresos, saldo,
               cobertura AS cobertura_pct, situacion
        FROM @reporte
        ORDER BY saldo;
    END TRY
    BEGIN CATCH
        IF CURSOR_STATUS('local', 'cur_albergues') >= -1
        BEGIN
            IF CURSOR_STATUS('local', 'cur_albergues') >= 0 CLOSE cur_albergues;
            DEALLOCATE cur_albergues;
        END;
        THROW;
    END CATCH
END;
GO

-- Prueba 1: reporte del año 2025
EXEC dbo.sp_reporte_balance_anual @anio = 2025;
GO
-- Prueba 2: año sin movimientos (manejo de errores)
BEGIN TRY
    EXEC dbo.sp_reporte_balance_anual @anio = 2021;
END TRY
BEGIN CATCH
    SELECT ERROR_NUMBER() AS error_num, ERROR_MESSAGE() AS mensaje_error;
END CATCH;
GO

/* ---------------------------------------------------------------------
   2. Análisis del plan de ejecución de la subconsulta del cursor.
      La subconsulta se ejecuta una vez por cada albergue.
   --------------------------------------------------------------------- */
SET STATISTICS IO ON;
GO
-- 2.1 Antes: donacion solo tiene su clave primaria (Clustered Index Scan)
SELECT SUM(d.monto) AS ingresos
FROM dbo.donacion d
WHERE d.id_albergue = 15
  AND d.tipo_donacion = 'MONETARIA'
  AND d.fecha_donacion >= '2025-01-01' AND d.fecha_donacion < '2026-01-01';
GO
-- 2.2 Mejora: índice compuesto que cubre la subconsulta
IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE name = 'IX_donacion_albergue_tipo_fecha')
    CREATE NONCLUSTERED INDEX IX_donacion_albergue_tipo_fecha
        ON dbo.donacion (id_albergue, tipo_donacion, fecha_donacion)
        INCLUDE (monto);
GO
-- 2.3 Después: la misma consulta usa Index Seek sobre el nuevo índice
SELECT SUM(d.monto) AS ingresos
FROM dbo.donacion d
WHERE d.id_albergue = 15
  AND d.tipo_donacion = 'MONETARIA'
  AND d.fecha_donacion >= '2025-01-01' AND d.fecha_donacion < '2026-01-01';
GO
SET STATISTICS IO OFF;
GO
