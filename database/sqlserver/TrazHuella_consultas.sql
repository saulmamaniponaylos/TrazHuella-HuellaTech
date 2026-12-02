-- TrazHuella: consultas SQL (3 por integrante)

USE TrazHuella;
GO
SET NOCOUNT ON;
GO

-- ===== 01. Abendaño Huarancca, Loy Berry =====

-- C01. Animales disponibles para adopción por albergue, con especie y raza
SELECT al.nombre                 AS albergue,
       a.nombre                  AS animal,
       e.nombre_especie          AS especie,
       r.nombre_raza             AS raza,
       a.sexo, a.tamanio, a.temperamento
FROM animal a
JOIN raza r     ON r.id_raza     = a.id_raza
JOIN especie e  ON e.id_especie  = r.id_especie
JOIN albergue al ON al.id_albergue = a.id_albergue
WHERE a.estado_animal = 'EN_ADOPCION'
ORDER BY al.nombre, a.nombre;
GO

-- C02. Función: edad aproximada del animal en años
CREATE OR ALTER FUNCTION dbo.fn_edad_animal (@id_animal INT)
RETURNS INT
AS
BEGIN
    DECLARE @nac DATE = (SELECT fecha_nacimiento FROM animal WHERE id_animal = @id_animal);
    IF @nac IS NULL RETURN NULL;
    RETURN DATEDIFF(YEAR, @nac, GETDATE())
         - CASE WHEN DATEADD(YEAR, DATEDIFF(YEAR, @nac, GETDATE()), @nac) > CAST(GETDATE() AS DATE) THEN 1 ELSE 0 END;
END;
GO
SELECT TOP 5 id_animal, nombre, fecha_nacimiento, dbo.fn_edad_animal(id_animal) AS edad_anios
FROM animal ORDER BY id_animal;
GO

-- C03. Procedimiento: resumen de un albergue
CREATE OR ALTER PROCEDURE dbo.sp_resumen_albergue @id_albergue INT
AS
BEGIN
    SET NOCOUNT ON;
    SELECT al.nombre, al.distrito, al.estado_albergue,
           CONCAT(ad.nombres, ' ', ad.apellidos) AS administrador
    FROM albergue al
    LEFT JOIN administrador ad ON ad.id_albergue = al.id_albergue
    WHERE al.id_albergue = @id_albergue;

    SELECT estado_animal, COUNT(*) AS cantidad
    FROM animal
    WHERE id_albergue = @id_albergue
    GROUP BY estado_animal;
END;
GO
EXEC dbo.sp_resumen_albergue @id_albergue = 1;
GO

-- ===== 02. Alcántara Espinoza, Aldair Victor =====

-- C04. Historial clínico completo de un animal: atención -> diagnóstico -> tratamiento
SELECT av.fecha_atencion, cv.nombre AS clinica,
       CONCAT(v.nombres, ' ', v.apellidos) AS veterinario,
       av.motivo_atencion, d.descripcion AS diagnostico,
       t.tipo_tratamiento, t.medicamento, t.fecha_proximo_control
FROM atencion_veterinaria av
JOIN veterinario v          ON v.id_veterinario = av.id_veterinario
JOIN clinica_veterinaria cv ON cv.id_clinica    = av.id_clinica
LEFT JOIN diagnostico d     ON d.id_atencion    = av.id_atencion
LEFT JOIN tratamiento t     ON t.id_diagnostico = d.id_diagnostico
WHERE av.id_animal = 1
ORDER BY av.fecha_atencion;
GO

-- C05. Veterinarios con su especialidad y clínica vigente, y número de atenciones realizadas
SELECT CONCAT(v.nombres, ' ', v.apellidos) AS veterinario,
       v.numero_colegiatura, es.nombre_especialidad, cv.nombre AS clinica,
       (SELECT COUNT(*) FROM atencion_veterinaria av WHERE av.id_veterinario = v.id_veterinario) AS atenciones
FROM veterinario v
JOIN veterinario_especialidad ve ON ve.id_veterinario = v.id_veterinario
JOIN especialidad es             ON es.id_especialidad = ve.id_especialidad
JOIN veterinario_clinica vc      ON vc.id_veterinario  = v.id_veterinario AND vc.fecha_fin IS NULL
JOIN clinica_veterinaria cv      ON cv.id_clinica      = vc.id_clinica
ORDER BY atenciones DESC, veterinario;
GO

-- C06. Procedimiento: registrar una atención validando que el veterinario esté afiliado a la clínica
CREATE OR ALTER PROCEDURE dbo.sp_registrar_atencion
    @id_animal INT, @id_clinica INT, @id_veterinario INT,
    @motivo NVARCHAR(500), @peso_kg DECIMAL(6,2) = NULL
AS
BEGIN
    SET NOCOUNT ON;
    IF NOT EXISTS (SELECT 1 FROM veterinario_clinica
                   WHERE id_clinica = @id_clinica AND id_veterinario = @id_veterinario AND fecha_fin IS NULL)
        THROW 50001, 'El veterinario no tiene una afiliación vigente con la clínica.', 1;
    INSERT INTO atencion_veterinaria (id_animal, id_clinica, id_veterinario, motivo_atencion, peso_kg)
    VALUES (@id_animal, @id_clinica, @id_veterinario, @motivo, @peso_kg);
    SELECT SCOPE_IDENTITY() AS id_atencion_creada;
END;
GO
BEGIN TRANSACTION;
    EXEC dbo.sp_registrar_atencion @id_animal = 2, @id_clinica = 2, @id_veterinario = 2, @motivo = N'Control post adopción', @peso_kg = 6.5;
ROLLBACK TRANSACTION;
GO

-- ===== 03. Arana Concepcion, Paulo Mattias =====

-- C07. Tiempo promedio de resolución de solicitudes por estado
SELECT estado_solicitud,
       COUNT(*) AS solicitudes,
       AVG(DATEDIFF(DAY, fecha_solicitud, fecha_resolucion)) AS dias_promedio_resolucion
FROM solicitud_adopcion
GROUP BY estado_solicitud;
GO

-- C08. Tasa de devolución o revocación de adopciones
SELECT COUNT(*) AS total_adopciones,
       SUM(CASE WHEN estado_adopcion IN ('DEVUELTA', 'REVOCADA') THEN 1 ELSE 0 END) AS devueltas_o_revocadas,
       CAST(100.0 * SUM(CASE WHEN estado_adopcion IN ('DEVUELTA', 'REVOCADA') THEN 1 ELSE 0 END) / COUNT(*) AS DECIMAL(5,2)) AS tasa_devolucion_pct
FROM adopcion;
GO

-- C09. Función de tabla: estado del seguimiento post-adopción por adopción
CREATE OR ALTER FUNCTION dbo.fn_cumplimiento_seguimiento ()
RETURNS TABLE
AS
RETURN
    SELECT ad.id_adopcion, a.nombre AS animal,
           COUNT(s.id_seguimiento) AS controles,
           SUM(CASE WHEN s.estado_seguimiento = 'COMPLETADO' THEN 1 ELSE 0 END) AS completados,
           CAST(100.0 * SUM(CASE WHEN s.estado_seguimiento = 'COMPLETADO' THEN 1 ELSE 0 END)
                / NULLIF(COUNT(s.id_seguimiento), 0) AS DECIMAL(5,2)) AS cumplimiento_pct
    FROM adopcion ad
    JOIN animal a ON a.id_animal = ad.id_animal
    LEFT JOIN seguimiento_post_adopcion s ON s.id_adopcion = ad.id_adopcion
    GROUP BY ad.id_adopcion, a.nombre;
GO
SELECT CAST(AVG(cumplimiento_pct) AS DECIMAL(5,2)) AS cumplimiento_promedio_pct FROM dbo.fn_cumplimiento_seguimiento();
GO

-- ===== 04. Ticlla Quispe, Erick Jhampiere =====

-- C10. Alertas pendientes o enviadas por canal y tipo
SELECT canal, tipo_alerta, estado_alerta, COUNT(*) AS cantidad
FROM alerta
GROUP BY canal, tipo_alerta, estado_alerta
ORDER BY canal, tipo_alerta;
GO

-- C11. Vista: próximos controles médicos con el origen de la alerta
CREATE OR ALTER VIEW dbo.vw_proximos_controles
AS
SELECT t.id_tratamiento, a.nombre AS animal, al.nombre AS albergue,
       t.tipo_tratamiento, t.fecha_proximo_control,
       CASE WHEN EXISTS (SELECT 1 FROM alerta x WHERE x.id_tratamiento = t.id_tratamiento)
            THEN 'CON ALERTA' ELSE 'SIN ALERTA' END AS alerta_programada
FROM tratamiento t
JOIN diagnostico d           ON d.id_diagnostico = t.id_diagnostico
JOIN atencion_veterinaria av ON av.id_atencion   = d.id_atencion
JOIN animal a                ON a.id_animal      = av.id_animal
JOIN albergue al             ON al.id_albergue   = a.id_albergue
WHERE t.fecha_proximo_control IS NOT NULL;
GO
SELECT TOP 10 * FROM dbo.vw_proximos_controles ORDER BY fecha_proximo_control;
GO

-- C12. Procedimiento: programar automáticamente la alerta de un tratamiento
CREATE OR ALTER PROCEDURE dbo.sp_programar_alerta_tratamiento @id_tratamiento INT, @canal VARCHAR(10) = 'SISTEMA'
AS
BEGIN
    SET NOCOUNT ON;
    DECLARE @tipo VARCHAR(25), @control DATE, @admin INT, @animal NVARCHAR(60);
    SELECT @tipo = CASE WHEN t.tipo_tratamiento = 'VACUNA' THEN 'VACUNACION' ELSE 'CONTROL_MEDICO' END,
           @control = t.fecha_proximo_control,
           @admin = ad.id_administrador, @animal = a.nombre
    FROM tratamiento t
    JOIN diagnostico d           ON d.id_diagnostico = t.id_diagnostico
    JOIN atencion_veterinaria av ON av.id_atencion   = d.id_atencion
    JOIN animal a                ON a.id_animal      = av.id_animal
    JOIN administrador ad        ON ad.id_albergue   = a.id_albergue
    WHERE t.id_tratamiento = @id_tratamiento;
    IF @control IS NULL THROW 50002, 'El tratamiento no tiene fecha de próximo control.', 1;
    INSERT INTO alerta (id_tratamiento, id_administrador, tipo_alerta, canal, mensaje, fecha_programada)
    VALUES (@id_tratamiento, @admin, @tipo, @canal,
            CONCAT(N'Control programado para el animal ', @animal),
            DATEADD(HOUR, 8, CAST(DATEADD(DAY, -1, @control) AS DATETIME2)));
    SELECT * FROM alerta WHERE id_alerta = SCOPE_IDENTITY();
END;
GO
BEGIN TRANSACTION;
    EXEC dbo.sp_programar_alerta_tratamiento @id_tratamiento = 20, @canal = 'EMAIL';
ROLLBACK TRANSACTION;
GO

-- ===== 05. Cruz Lozano, Luis Angel =====

-- C13. Total recaudado por albergue según tipo de donación
SELECT al.nombre AS albergue,
       SUM(CASE WHEN d.tipo_donacion = 'MONETARIA' THEN d.monto ELSE 0 END) AS total_monetario,
       SUM(CASE WHEN d.tipo_donacion = 'ESPECIE' THEN 1 ELSE 0 END)        AS donaciones_en_especie,
       COUNT(dd.id_detalle) AS items_en_especie
FROM albergue al
JOIN donacion d              ON d.id_albergue  = al.id_albergue
LEFT JOIN detalle_donacion dd ON dd.id_donacion = d.id_donacion
GROUP BY al.nombre
ORDER BY total_monetario DESC;
GO

-- C14. Porcentaje de donaciones monetarias con comprobante
SELECT COUNT(*) AS donaciones_monetarias,
       SUM(CASE WHEN id_comprobante IS NOT NULL THEN 1 ELSE 0 END) AS con_comprobante,
       CAST(100.0 * SUM(CASE WHEN id_comprobante IS NOT NULL THEN 1 ELSE 0 END) / COUNT(*) AS DECIMAL(5,2)) AS porcentaje
FROM donacion
WHERE tipo_donacion = 'MONETARIA';
GO

-- C15. Procedimiento: historial de aportes de un donante con sus comprobantes
CREATE OR ALTER PROCEDURE dbo.sp_historial_donante @id_donante INT
AS
BEGIN
    SET NOCOUNT ON;
    SELECT d.fecha_donacion, al.nombre AS albergue, d.tipo_donacion, d.medio_pago, d.monto,
           c.tipo_comprobante, c.numero_comprobante, c.archivo_url,
           STRING_AGG(CASE WHEN dd.id_detalle IS NOT NULL
                             THEN CONCAT(dd.descripcion_bien, ' (', dd.cantidad, ' ', dd.unidad, ')') END, '; ') AS bienes
    FROM donacion d
    JOIN albergue al              ON al.id_albergue    = d.id_albergue
    LEFT JOIN comprobante c       ON c.id_comprobante  = d.id_comprobante
    LEFT JOIN detalle_donacion dd ON dd.id_donacion    = d.id_donacion
    WHERE d.id_donante = @id_donante
    GROUP BY d.fecha_donacion, al.nombre, d.tipo_donacion, d.medio_pago, d.monto,
             c.tipo_comprobante, c.numero_comprobante, c.archivo_url
    ORDER BY d.fecha_donacion;
END;
GO
EXEC dbo.sp_historial_donante @id_donante = 1;
GO

-- ===== 06. Mamani Ponaylos, Saul =====

-- C16. Gastos por albergue y categoría con su comprobante
SELECT al.nombre AS albergue, g.categoria, COUNT(*) AS gastos, SUM(g.monto) AS total,
       STRING_AGG(c.numero_comprobante, ', ') AS comprobantes
FROM gasto g
JOIN albergue al   ON al.id_albergue   = g.id_albergue
JOIN comprobante c ON c.id_comprobante = g.id_comprobante
GROUP BY al.nombre, g.categoria
ORDER BY al.nombre, total DESC;
GO

-- C17. Función: balance de transparencia de un albergue
CREATE OR ALTER FUNCTION dbo.fn_balance_albergue (@id_albergue INT)
RETURNS TABLE
AS
RETURN
    SELECT al.nombre AS albergue,
           ISNULL((SELECT SUM(monto) FROM donacion WHERE id_albergue = @id_albergue AND tipo_donacion = 'MONETARIA'), 0) AS ingresos,
           ISNULL((SELECT SUM(monto) FROM gasto WHERE id_albergue = @id_albergue), 0) AS gastos,
           ISNULL((SELECT SUM(monto) FROM donacion WHERE id_albergue = @id_albergue AND tipo_donacion = 'MONETARIA'), 0)
         - ISNULL((SELECT SUM(monto) FROM gasto WHERE id_albergue = @id_albergue), 0) AS saldo
    FROM albergue al
    WHERE al.id_albergue = @id_albergue;
GO
SELECT b.* FROM albergue al CROSS APPLY dbo.fn_balance_albergue(al.id_albergue) b WHERE al.id_albergue <= 5;
GO

-- C18. Procedimiento: registrar un gasto con su comprobante y dejarlo en la bitácora de auditoría
CREATE OR ALTER PROCEDURE dbo.sp_registrar_gasto
    @id_albergue INT, @id_administrador INT, @id_comprobante INT,
    @categoria VARCHAR(15), @descripcion NVARCHAR(200), @monto DECIMAL(10,2)
AS
BEGIN
    SET NOCOUNT ON;
    SET XACT_ABORT ON;
    IF NOT EXISTS (SELECT 1 FROM administrador WHERE id_administrador = @id_administrador AND id_albergue = @id_albergue)
        THROW 50003, 'El administrador no pertenece a ese albergue.', 1;
    IF NOT EXISTS (SELECT 1 FROM comprobante WHERE id_comprobante = @id_comprobante)
        THROW 50004, 'El comprobante no existe.', 1;

    BEGIN TRANSACTION;
        INSERT INTO gasto (id_albergue, id_administrador_registro, id_comprobante, categoria, descripcion, monto)
        VALUES (@id_albergue, @id_administrador, @id_comprobante, @categoria, @descripcion, @monto);
        DECLARE @id_gasto INT = SCOPE_IDENTITY();

        INSERT INTO bitacora_auditoria (id_administrador, tabla_afectada, id_registro_modificado, accion, detalle_cambio)
        VALUES (@id_administrador, 'gasto', @id_gasto, 'INSERT',
                CONCAT(N'Gasto de ', @categoria, N' por S/ ', @monto, N' registrado'));
    COMMIT TRANSACTION;

    SELECT g.id_gasto, g.categoria, g.monto, b.id_auditoria, b.accion, b.fecha_hora
    FROM gasto g
    JOIN bitacora_auditoria b ON b.tabla_afectada = 'gasto' AND b.id_registro_modificado = g.id_gasto
    WHERE g.id_gasto = @id_gasto;
END;
GO
BEGIN TRANSACTION;
    EXEC dbo.sp_registrar_gasto @id_albergue = 1, @id_administrador = 1, @id_comprobante = 16,
         @categoria = 'ALIMENTO', @descripcion = N'Compra de alimento balanceado', @monto = 180.00;
ROLLBACK TRANSACTION;
GO
