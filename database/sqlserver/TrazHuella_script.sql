/* ==========================================================
   TrazHuella - Script DDL para SQL Server
   Generado a partir de trazHuellas_erd_v2.1.erd.json
   ========================================================== */

SET ANSI_NULLS ON;
SET QUOTED_IDENTIFIER ON;
GO

IF DB_ID(N'TrazHuella') IS NULL
    CREATE DATABASE TrazHuella;
GO
USE TrazHuella;
GO

CREATE TABLE especie (
    id_especie INT IDENTITY(1,1) NOT NULL,
    nombre_especie NVARCHAR(50) NOT NULL CONSTRAINT UQ_especie_nombre_especie UNIQUE,
    descripcion NVARCHAR(200) NULL,
    CONSTRAINT PK_especie PRIMARY KEY (id_especie)
);
GO

CREATE TABLE raza (
    id_raza INT IDENTITY(1,1) NOT NULL,
    id_especie INT NOT NULL,
    nombre_raza NVARCHAR(60) NOT NULL CONSTRAINT DF_raza_nombre_raza DEFAULT ('Mestizo'),
    descripcion NVARCHAR(200) NULL,
    CONSTRAINT PK_raza PRIMARY KEY (id_raza),
    CONSTRAINT UQ_raza_especie_nombre UNIQUE (id_especie, nombre_raza)
);
GO

CREATE TABLE albergue (
    id_albergue INT IDENTITY(1,1) NOT NULL,
    nombre NVARCHAR(80) NOT NULL,
    direccion NVARCHAR(120) NOT NULL,
    distrito NVARCHAR(60) NOT NULL,
    telefono VARCHAR(15) NULL CONSTRAINT UQ_albergue_telefono UNIQUE,
    correo NVARCHAR(120) NOT NULL CONSTRAINT UQ_albergue_correo UNIQUE,
    estado_albergue VARCHAR(15) NOT NULL CONSTRAINT DF_albergue_estado_albergue DEFAULT ('INACTIVO') CONSTRAINT CK_albergue_estado_albergue CHECK (estado_albergue IN ('ACTIVO','INACTIVO','CLAUSURADO')),
    CONSTRAINT PK_albergue PRIMARY KEY (id_albergue)
);
GO

CREATE TABLE administrador (
    id_administrador INT IDENTITY(1,1) NOT NULL,
    id_albergue INT NOT NULL,
    documento_identidad VARCHAR(15) NOT NULL CONSTRAINT UQ_administrador_documento_identidad UNIQUE,
    nombres NVARCHAR(80) NOT NULL,
    apellidos NVARCHAR(80) NOT NULL,
    correo NVARCHAR(120) NOT NULL CONSTRAINT UQ_administrador_correo UNIQUE,
    telefono VARCHAR(15) NOT NULL CONSTRAINT UQ_administrador_telefono UNIQUE,
    fecha_registro DATETIME2 NOT NULL CONSTRAINT DF_administrador_fecha_registro DEFAULT (SYSDATETIME()),
    CONSTRAINT PK_administrador PRIMARY KEY (id_administrador),
    CONSTRAINT UQ_administrador_albergue UNIQUE (id_administrador, id_albergue)
);
GO

CREATE TABLE animal (
    id_animal INT IDENTITY(1,1) NOT NULL,
    id_raza INT NOT NULL,
    id_albergue INT NOT NULL,
    id_administrador_registro INT NOT NULL,
    nombre NVARCHAR(60) NOT NULL,
    fecha_nacimiento DATE NULL CONSTRAINT CK_animal_fecha_nacimiento CHECK (fecha_nacimiento IS NULL OR fecha_nacimiento <= CONVERT(date, GETDATE())),
    sexo CHAR(1) NOT NULL CONSTRAINT CK_animal_sexo CHECK (sexo IN ('M','H')),
    tamanio VARCHAR(10) NULL CONSTRAINT CK_animal_tamanio CHECK (tamanio IN ('PEQUENO','MEDIANO','GRANDE')),
    color NVARCHAR(40) NOT NULL,
    temperamento NVARCHAR(200) NULL,
    peso_kg DECIMAL(6,2) NULL CONSTRAINT CK_animal_peso_kg CHECK (peso_kg IS NULL OR peso_kg > 0),
    fecha_ingreso DATE NOT NULL CONSTRAINT DF_animal_fecha_ingreso DEFAULT (CONVERT(date, GETDATE())),
    lugar_rescate NVARCHAR(150) NULL,
    estado_animal VARCHAR(15) NOT NULL CONSTRAINT DF_animal_estado_animal DEFAULT ('EN_ALBERGUE') CONSTRAINT CK_animal_estado_animal CHECK (estado_animal IN ('EN_ALBERGUE','EN_ADOPCION','ADOPTADO','FALLECIDO')),
    CONSTRAINT PK_animal PRIMARY KEY (id_animal)
);
GO

CREATE TABLE adoptante (
    id_adoptante INT IDENTITY(1,1) NOT NULL,
    documento_identidad VARCHAR(15) NOT NULL CONSTRAINT UQ_adoptante_documento_identidad UNIQUE,
    nombres NVARCHAR(80) NOT NULL,
    apellidos NVARCHAR(80) NOT NULL,
    correo NVARCHAR(120) NOT NULL CONSTRAINT UQ_adoptante_correo UNIQUE,
    telefono VARCHAR(15) NULL CONSTRAINT UQ_adoptante_telefono UNIQUE,
    distrito_residencia NVARCHAR(60) NULL,
    CONSTRAINT PK_adoptante PRIMARY KEY (id_adoptante)
);
GO

CREATE TABLE solicitud_adopcion (
    id_solicitud INT IDENTITY(1,1) NOT NULL,
    id_animal INT NOT NULL,
    id_adoptante INT NOT NULL,
    id_administrador_evaluador INT NULL,
    fecha_solicitud DATE NOT NULL CONSTRAINT DF_solicitud_adopcion_fecha_solicitud DEFAULT (CONVERT(date, GETDATE())),
    estado_solicitud VARCHAR(12) NOT NULL CONSTRAINT DF_solicitud_adopcion_estado_solicitud DEFAULT ('PENDIENTE') CONSTRAINT CK_solicitud_adopcion_estado_solicitud CHECK (estado_solicitud IN ('PENDIENTE','EN_REVISION','APROBADA','RECHAZADA','CANCELADA')),
    motivo_solicitud NVARCHAR(200) NULL,
    fecha_resolucion DATE NULL,
    CONSTRAINT PK_solicitud_adopcion PRIMARY KEY (id_solicitud),
    CONSTRAINT UQ_solicitud_animal UNIQUE (id_solicitud, id_animal),
    CONSTRAINT CK_solicitud_fechas CHECK (fecha_resolucion IS NULL OR fecha_resolucion >= fecha_solicitud)
);
GO

CREATE TABLE adopcion (
    id_adopcion INT IDENTITY(1,1) NOT NULL,
    id_solicitud INT NOT NULL,
    id_animal INT NOT NULL,
    fecha_adopcion DATE NOT NULL CONSTRAINT DF_adopcion_fecha_adopcion DEFAULT (CONVERT(date, GETDATE())),
    fecha_entrega DATE NULL,
    numero_contrato VARCHAR(30) NULL CONSTRAINT UQ_adopcion_numero_contrato UNIQUE,
    estado_adopcion VARCHAR(10) NOT NULL CONSTRAINT DF_adopcion_estado_adopcion DEFAULT ('VIGENTE') CONSTRAINT CK_adopcion_estado_adopcion CHECK (estado_adopcion IN ('VIGENTE','DEVUELTA','REVOCADA')),
    CONSTRAINT PK_adopcion PRIMARY KEY (id_adopcion),
    CONSTRAINT UQ_adopcion_solicitud UNIQUE (id_solicitud),
    CONSTRAINT CK_adopcion_fechas CHECK (fecha_entrega IS NULL OR fecha_entrega >= fecha_adopcion)
);
GO

CREATE TABLE seguimiento_post_adopcion (
    id_seguimiento INT IDENTITY(1,1) NOT NULL,
    id_adopcion INT NOT NULL,
    fecha_programada DATE NOT NULL,
    fecha_reporte DATE NULL,
    estado_seguimiento VARCHAR(10) NOT NULL CONSTRAINT DF_seguimiento_post_adopcion_estado_seguimiento DEFAULT ('PENDIENTE') CONSTRAINT CK_seguimiento_post_adopcion_estado_seguimiento CHECK (estado_seguimiento IN ('PENDIENTE','COMPLETADO','VENCIDO')),
    estado_salud VARCHAR(10) NULL CONSTRAINT CK_seguimiento_post_adopcion_estado_salud CHECK (estado_salud IS NULL OR estado_salud IN ('EXCELENTE','BUENO','REGULAR','MALO')),
    puntaje_bienestar TINYINT NULL CONSTRAINT CK_seguimiento_post_adopcion_puntaje_bienestar CHECK (puntaje_bienestar IS NULL OR puntaje_bienestar BETWEEN 1 AND 5),
    observaciones NVARCHAR(500) NULL,
    id_documento_mongo VARCHAR(24) NULL,
    CONSTRAINT PK_seguimiento_post_adopcion PRIMARY KEY (id_seguimiento),
    CONSTRAINT UQ_seguimiento_fecha UNIQUE (id_adopcion, fecha_programada),
    CONSTRAINT CK_seguimiento_completado CHECK (estado_seguimiento <> 'COMPLETADO' OR fecha_reporte IS NOT NULL)
);
GO

CREATE TABLE clinica_veterinaria (
    id_clinica INT IDENTITY(1,1) NOT NULL,
    nombre NVARCHAR(80) NOT NULL CONSTRAINT UQ_clinica_veterinaria_nombre UNIQUE,
    direccion NVARCHAR(120) NOT NULL,
    distrito NVARCHAR(60) NOT NULL,
    telefono VARCHAR(15) NOT NULL CONSTRAINT UQ_clinica_veterinaria_telefono UNIQUE,
    correo NVARCHAR(120) NOT NULL CONSTRAINT UQ_clinica_veterinaria_correo UNIQUE,
    CONSTRAINT PK_clinica_veterinaria PRIMARY KEY (id_clinica)
);
GO

CREATE TABLE clinica_albergue (
    id_clinica INT NOT NULL,
    id_albergue INT NOT NULL,
    fecha_convenio DATE NOT NULL CONSTRAINT DF_clinica_albergue_fecha_convenio DEFAULT (CONVERT(date, GETDATE())),
    CONSTRAINT PK_clinica_albergue PRIMARY KEY (id_clinica, id_albergue)
);
GO

CREATE TABLE veterinario (
    id_veterinario INT IDENTITY(1,1) NOT NULL,
    documento_identidad VARCHAR(15) NOT NULL CONSTRAINT UQ_veterinario_documento_identidad UNIQUE,
    nombres NVARCHAR(80) NOT NULL,
    apellidos NVARCHAR(80) NOT NULL,
    correo NVARCHAR(120) NOT NULL CONSTRAINT UQ_veterinario_correo UNIQUE,
    telefono VARCHAR(15) NOT NULL CONSTRAINT UQ_veterinario_telefono UNIQUE,
    numero_colegiatura VARCHAR(15) NOT NULL CONSTRAINT UQ_veterinario_numero_colegiatura UNIQUE,
    CONSTRAINT PK_veterinario PRIMARY KEY (id_veterinario)
);
GO

CREATE TABLE veterinario_clinica (
    id_clinica INT NOT NULL,
    id_veterinario INT NOT NULL,
    fecha_inicio DATE NOT NULL CONSTRAINT DF_veterinario_clinica_fecha_inicio DEFAULT (CONVERT(date, GETDATE())),
    fecha_fin DATE NULL,
    CONSTRAINT PK_veterinario_clinica PRIMARY KEY (id_clinica, id_veterinario),
    CONSTRAINT CK_veterinario_clinica_fechas CHECK (fecha_fin IS NULL OR fecha_fin >= fecha_inicio)
);
GO

CREATE TABLE especialidad (
    id_especialidad INT IDENTITY(1,1) NOT NULL,
    nombre_especialidad NVARCHAR(80) NOT NULL CONSTRAINT UQ_especialidad_nombre_especialidad UNIQUE,
    descripcion NVARCHAR(120) NOT NULL,
    CONSTRAINT PK_especialidad PRIMARY KEY (id_especialidad)
);
GO

CREATE TABLE veterinario_especialidad (
    id_veterinario INT NOT NULL,
    id_especialidad INT NOT NULL,
    fecha_acreditacion DATE NOT NULL CONSTRAINT DF_veterinario_especialidad_fecha_acreditacion DEFAULT (CONVERT(date, GETDATE())),
    CONSTRAINT PK_veterinario_especialidad PRIMARY KEY (id_veterinario, id_especialidad)
);
GO

CREATE TABLE atencion_veterinaria (
    id_atencion INT IDENTITY(1,1) NOT NULL,
    id_animal INT NOT NULL,
    id_clinica INT NOT NULL,
    id_veterinario INT NOT NULL,
    fecha_atencion DATE NOT NULL CONSTRAINT DF_atencion_veterinaria_fecha_atencion DEFAULT (CONVERT(date, GETDATE())),
    motivo_atencion NVARCHAR(500) NOT NULL,
    peso_kg DECIMAL(6,2) NULL CONSTRAINT CK_atencion_veterinaria_peso_kg CHECK (peso_kg IS NULL OR peso_kg > 0),
    id_documento_mongo VARCHAR(24) NULL,
    CONSTRAINT PK_atencion_veterinaria PRIMARY KEY (id_atencion)
);
GO

CREATE TABLE diagnostico (
    id_diagnostico INT IDENTITY(1,1) NOT NULL,
    id_atencion INT NOT NULL,
    descripcion NVARCHAR(500) NOT NULL,
    fecha_diagnostico DATE NOT NULL CONSTRAINT DF_diagnostico_fecha_diagnostico DEFAULT (CONVERT(date, GETDATE())),
    observaciones NVARCHAR(500) NULL,
    CONSTRAINT PK_diagnostico PRIMARY KEY (id_diagnostico)
);
GO

CREATE TABLE tratamiento (
    id_tratamiento INT IDENTITY(1,1) NOT NULL,
    id_diagnostico INT NOT NULL,
    tipo_tratamiento VARCHAR(20) NOT NULL CONSTRAINT CK_tratamiento_tipo_tratamiento CHECK (tipo_tratamiento IN ('VACUNA','DESPARASITACION','ESTERILIZACION','MEDICACION','OTRO')),
    medicamento NVARCHAR(120) NULL,
    motivo NVARCHAR(200) NOT NULL,
    indicaciones NVARCHAR(500) NOT NULL,
    fecha_inicio DATE NOT NULL CONSTRAINT DF_tratamiento_fecha_inicio DEFAULT (CONVERT(date, GETDATE())),
    fecha_fin DATE NULL,
    fecha_proximo_control DATE NULL,
    CONSTRAINT PK_tratamiento PRIMARY KEY (id_tratamiento),
    CONSTRAINT CK_tratamiento_fecha_fin CHECK (fecha_fin IS NULL OR fecha_fin >= fecha_inicio),
    CONSTRAINT CK_tratamiento_proximo_control CHECK (fecha_proximo_control IS NULL OR fecha_proximo_control >= fecha_inicio)
);
GO

CREATE TABLE donante (
    id_donante INT IDENTITY(1,1) NOT NULL,
    tipo_donante VARCHAR(10) NOT NULL CONSTRAINT CK_donante_tipo_donante CHECK (tipo_donante IN ('PERSONA','EMPRESA')),
    documento_identidad VARCHAR(15) NOT NULL CONSTRAINT UQ_donante_documento_identidad UNIQUE,
    nombre NVARCHAR(150) NOT NULL,
    correo NVARCHAR(120) NOT NULL CONSTRAINT UQ_donante_correo UNIQUE,
    telefono VARCHAR(15) NOT NULL CONSTRAINT UQ_donante_telefono UNIQUE,
    CONSTRAINT PK_donante PRIMARY KEY (id_donante)
);
GO

CREATE TABLE comprobante (
    id_comprobante INT IDENTITY(1,1) NOT NULL,
    tipo_comprobante VARCHAR(10) NOT NULL CONSTRAINT CK_comprobante_tipo_comprobante CHECK (tipo_comprobante IN ('BOLETA','FACTURA','RECIBO','VOUCHER','OTRO')),
    numero_comprobante VARCHAR(30) NOT NULL,
    fecha_emision DATE NOT NULL,
    monto DECIMAL(10,2) NULL CONSTRAINT CK_comprobante_monto CHECK (monto IS NULL OR monto > 0),
    archivo_url NVARCHAR(300) NULL,
    CONSTRAINT PK_comprobante PRIMARY KEY (id_comprobante),
    CONSTRAINT UQ_comprobante_tipo_numero UNIQUE (tipo_comprobante, numero_comprobante)
);
GO

CREATE TABLE donacion (
    id_donacion INT IDENTITY(1,1) NOT NULL,
    id_albergue INT NOT NULL,
    id_donante INT NOT NULL,
    id_comprobante INT NULL,
    fecha_donacion DATETIME2 NOT NULL CONSTRAINT DF_donacion_fecha_donacion DEFAULT (SYSDATETIME()),
    tipo_donacion VARCHAR(10) NOT NULL CONSTRAINT CK_donacion_tipo_donacion CHECK (tipo_donacion IN ('MONETARIA','ESPECIE')),
    medio_pago VARCHAR(20) NULL CONSTRAINT CK_donacion_medio_pago CHECK (medio_pago IS NULL OR medio_pago IN ('BANCARIO_DIGITAL','BILLETERA_DIGITAL','EFECTIVO','DEPOSITO')),
    monto DECIMAL(10,2) NULL CONSTRAINT CK_donacion_monto CHECK (monto IS NULL OR monto > 0),
    CONSTRAINT PK_donacion PRIMARY KEY (id_donacion),
    CONSTRAINT CK_donacion_tipo_monto CHECK ((tipo_donacion = 'MONETARIA' AND monto IS NOT NULL AND medio_pago IS NOT NULL) OR (tipo_donacion = 'ESPECIE' AND monto IS NULL AND medio_pago IS NULL))
);
GO

CREATE TABLE detalle_donacion (
    id_detalle INT IDENTITY(1,1) NOT NULL,
    id_donacion INT NOT NULL,
    descripcion_bien NVARCHAR(150) NOT NULL,
    cantidad DECIMAL(10,2) NOT NULL CONSTRAINT CK_detalle_donacion_cantidad CHECK (cantidad > 0),
    unidad VARCHAR(20) NOT NULL,
    CONSTRAINT PK_detalle_donacion PRIMARY KEY (id_detalle)
);
GO

CREATE TABLE gasto (
    id_gasto INT IDENTITY(1,1) NOT NULL,
    id_albergue INT NOT NULL,
    id_administrador_registro INT NOT NULL,
    id_comprobante INT NOT NULL,
    fecha_gasto DATE NOT NULL CONSTRAINT DF_gasto_fecha_gasto DEFAULT (CONVERT(date, GETDATE())),
    categoria VARCHAR(15) NOT NULL CONSTRAINT CK_gasto_categoria CHECK (categoria IN ('ALIMENTO','MEDICINA','SERVICIOS','ALQUILER','LIMPIEZA','OTROS')),
    descripcion NVARCHAR(200) NOT NULL,
    monto DECIMAL(10,2) NOT NULL CONSTRAINT CK_gasto_monto CHECK (monto > 0),
    CONSTRAINT PK_gasto PRIMARY KEY (id_gasto)
);
GO

CREATE TABLE reporte (
    id_reporte INT IDENTITY(1,1) NOT NULL,
    id_albergue INT NOT NULL,
    id_donante INT NULL,
    fecha_reporte DATETIME2 NOT NULL CONSTRAINT DF_reporte_fecha_reporte DEFAULT (SYSDATETIME()),
    periodo_inicio DATE NOT NULL,
    periodo_fin DATE NOT NULL,
    observacion NVARCHAR(500) NULL,
    CONSTRAINT PK_reporte PRIMARY KEY (id_reporte),
    CONSTRAINT CK_reporte_periodo CHECK (periodo_fin >= periodo_inicio)
);
GO

CREATE TABLE reporte_gasto (
    id_reporte INT NOT NULL,
    id_gasto INT NOT NULL,
    CONSTRAINT PK_reporte_gasto PRIMARY KEY (id_reporte, id_gasto)
);
GO

CREATE TABLE alerta (
    id_alerta INT IDENTITY(1,1) NOT NULL,
    id_tratamiento INT NULL,
    id_seguimiento INT NULL,
    id_adoptante INT NULL,
    id_administrador INT NULL,
    tipo_alerta VARCHAR(25) NOT NULL CONSTRAINT CK_alerta_tipo_alerta CHECK (tipo_alerta IN ('VACUNACION','CONTROL_MEDICO','SEGUIMIENTO_POST_ADOPCION','OTRO')),
    canal VARCHAR(10) NOT NULL CONSTRAINT CK_alerta_canal CHECK (canal IN ('EMAIL','WHATSAPP','SMS','SISTEMA')),
    mensaje NVARCHAR(300) NOT NULL,
    fecha_programada DATETIME2 NOT NULL,
    fecha_envio DATETIME2 NULL,
    estado_alerta VARCHAR(10) NOT NULL CONSTRAINT DF_alerta_estado_alerta DEFAULT ('PENDIENTE') CONSTRAINT CK_alerta_estado_alerta CHECK (estado_alerta IN ('PENDIENTE','ENVIADA','ATENDIDA','CANCELADA')),
    CONSTRAINT PK_alerta PRIMARY KEY (id_alerta),
    CONSTRAINT CK_alerta_origen CHECK ((CASE WHEN id_tratamiento IS NULL THEN 0 ELSE 1 END) + (CASE WHEN id_seguimiento IS NULL THEN 0 ELSE 1 END) = 1),
    CONSTRAINT CK_alerta_destinatario CHECK ((CASE WHEN id_adoptante IS NULL THEN 0 ELSE 1 END) + (CASE WHEN id_administrador IS NULL THEN 0 ELSE 1 END) = 1),
    CONSTRAINT CK_alerta_fechas CHECK (fecha_envio IS NULL OR fecha_envio >= fecha_programada)
);
GO

CREATE TABLE bitacora_auditoria (
    id_auditoria INT IDENTITY(1,1) NOT NULL,
    id_administrador INT NOT NULL,
    tabla_afectada VARCHAR(50) NOT NULL,
    id_registro_modificado INT NOT NULL,
    accion VARCHAR(10) NOT NULL CONSTRAINT CK_bitacora_auditoria_accion CHECK (accion IN ('INSERT', 'UPDATE', 'DELETE')),
    fecha_hora DATETIME2 NOT NULL CONSTRAINT DF_bitacora_auditoria_fecha_hora DEFAULT (SYSDATETIME()),
    detalle_cambio NVARCHAR(255) NULL,
    CONSTRAINT PK_bitacora_auditoria PRIMARY KEY (id_auditoria)
);
GO

/* ---------------- Claves foráneas ---------------- */

ALTER TABLE donacion ADD CONSTRAINT FK_donacion_albergue
    FOREIGN KEY (id_albergue) REFERENCES albergue (id_albergue)
    ON DELETE NO ACTION ON UPDATE NO ACTION;
ALTER TABLE gasto ADD CONSTRAINT FK_gasto_comprobante
    FOREIGN KEY (id_comprobante) REFERENCES comprobante (id_comprobante)
    ON DELETE NO ACTION ON UPDATE NO ACTION;
ALTER TABLE atencion_veterinaria ADD CONSTRAINT FK_atencion_veterinaria_veterinario_clinica
    FOREIGN KEY (id_clinica, id_veterinario) REFERENCES veterinario_clinica (id_clinica, id_veterinario)
    ON DELETE NO ACTION ON UPDATE NO ACTION;
ALTER TABLE animal ADD CONSTRAINT FK_animal_raza
    FOREIGN KEY (id_raza) REFERENCES raza (id_raza)
    ON DELETE NO ACTION ON UPDATE NO ACTION;
ALTER TABLE raza ADD CONSTRAINT FK_raza_especie
    FOREIGN KEY (id_especie) REFERENCES especie (id_especie)
    ON DELETE NO ACTION ON UPDATE NO ACTION;
ALTER TABLE bitacora_auditoria ADD CONSTRAINT FK_bitacora_auditoria_administrador
    FOREIGN KEY (id_administrador) REFERENCES administrador (id_administrador)
    ON DELETE NO ACTION ON UPDATE NO ACTION;
ALTER TABLE alerta ADD CONSTRAINT FK_alerta_seguimiento_post_adopcion
    FOREIGN KEY (id_seguimiento) REFERENCES seguimiento_post_adopcion (id_seguimiento)
    ON DELETE NO ACTION ON UPDATE NO ACTION;
ALTER TABLE veterinario_especialidad ADD CONSTRAINT FK_veterinario_especialidad_especialidad
    FOREIGN KEY (id_especialidad) REFERENCES especialidad (id_especialidad)
    ON DELETE NO ACTION ON UPDATE NO ACTION;
ALTER TABLE reporte ADD CONSTRAINT FK_reporte_albergue
    FOREIGN KEY (id_albergue) REFERENCES albergue (id_albergue)
    ON DELETE NO ACTION ON UPDATE NO ACTION;
ALTER TABLE diagnostico ADD CONSTRAINT FK_diagnostico_atencion_veterinaria
    FOREIGN KEY (id_atencion) REFERENCES atencion_veterinaria (id_atencion)
    ON DELETE NO ACTION ON UPDATE NO ACTION;
ALTER TABLE donacion ADD CONSTRAINT FK_donacion_comprobante
    FOREIGN KEY (id_comprobante) REFERENCES comprobante (id_comprobante)
    ON DELETE NO ACTION ON UPDATE NO ACTION;
ALTER TABLE veterinario_especialidad ADD CONSTRAINT FK_veterinario_especialidad_veterinario
    FOREIGN KEY (id_veterinario) REFERENCES veterinario (id_veterinario)
    ON DELETE NO ACTION ON UPDATE NO ACTION;
ALTER TABLE donacion ADD CONSTRAINT FK_donacion_donante
    FOREIGN KEY (id_donante) REFERENCES donante (id_donante)
    ON DELETE NO ACTION ON UPDATE NO ACTION;
ALTER TABLE solicitud_adopcion ADD CONSTRAINT FK_solicitud_adopcion_adoptante
    FOREIGN KEY (id_adoptante) REFERENCES adoptante (id_adoptante)
    ON DELETE NO ACTION ON UPDATE NO ACTION;
ALTER TABLE administrador ADD CONSTRAINT FK_administrador_albergue
    FOREIGN KEY (id_albergue) REFERENCES albergue (id_albergue)
    ON DELETE NO ACTION ON UPDATE NO ACTION;
ALTER TABLE atencion_veterinaria ADD CONSTRAINT FK_atencion_veterinaria_animal
    FOREIGN KEY (id_animal) REFERENCES animal (id_animal)
    ON DELETE NO ACTION ON UPDATE NO ACTION;
ALTER TABLE seguimiento_post_adopcion ADD CONSTRAINT FK_seguimiento_post_adopcion_adopcion
    FOREIGN KEY (id_adopcion) REFERENCES adopcion (id_adopcion)
    ON DELETE NO ACTION ON UPDATE NO ACTION;
ALTER TABLE reporte_gasto ADD CONSTRAINT FK_reporte_gasto_gasto
    FOREIGN KEY (id_gasto) REFERENCES gasto (id_gasto)
    ON DELETE NO ACTION ON UPDATE NO ACTION;
ALTER TABLE tratamiento ADD CONSTRAINT FK_tratamiento_diagnostico
    FOREIGN KEY (id_diagnostico) REFERENCES diagnostico (id_diagnostico)
    ON DELETE NO ACTION ON UPDATE NO ACTION;
ALTER TABLE reporte_gasto ADD CONSTRAINT FK_reporte_gasto_reporte
    FOREIGN KEY (id_reporte) REFERENCES reporte (id_reporte)
    ON DELETE NO ACTION ON UPDATE NO ACTION;
ALTER TABLE clinica_albergue ADD CONSTRAINT FK_clinica_albergue_albergue
    FOREIGN KEY (id_albergue) REFERENCES albergue (id_albergue)
    ON DELETE NO ACTION ON UPDATE NO ACTION;
ALTER TABLE detalle_donacion ADD CONSTRAINT FK_detalle_donacion_donacion
    FOREIGN KEY (id_donacion) REFERENCES donacion (id_donacion)
    ON DELETE NO ACTION ON UPDATE NO ACTION;
ALTER TABLE gasto ADD CONSTRAINT FK_gasto_administrador
    FOREIGN KEY (id_administrador_registro, id_albergue) REFERENCES administrador (id_administrador, id_albergue)
    ON DELETE NO ACTION ON UPDATE NO ACTION;
ALTER TABLE veterinario_clinica ADD CONSTRAINT FK_veterinario_clinica_clinica_veterinaria
    FOREIGN KEY (id_clinica) REFERENCES clinica_veterinaria (id_clinica)
    ON DELETE NO ACTION ON UPDATE NO ACTION;
ALTER TABLE reporte ADD CONSTRAINT FK_reporte_donante
    FOREIGN KEY (id_donante) REFERENCES donante (id_donante)
    ON DELETE NO ACTION ON UPDATE NO ACTION;
ALTER TABLE solicitud_adopcion ADD CONSTRAINT FK_solicitud_adopcion_animal
    FOREIGN KEY (id_animal) REFERENCES animal (id_animal)
    ON DELETE NO ACTION ON UPDATE NO ACTION;
ALTER TABLE adopcion ADD CONSTRAINT FK_adopcion_solicitud_adopcion
    FOREIGN KEY (id_solicitud, id_animal) REFERENCES solicitud_adopcion (id_solicitud, id_animal)
    ON DELETE NO ACTION ON UPDATE NO ACTION;
ALTER TABLE alerta ADD CONSTRAINT FK_alerta_tratamiento
    FOREIGN KEY (id_tratamiento) REFERENCES tratamiento (id_tratamiento)
    ON DELETE NO ACTION ON UPDATE NO ACTION;
ALTER TABLE solicitud_adopcion ADD CONSTRAINT FK_solicitud_adopcion_administrador
    FOREIGN KEY (id_administrador_evaluador) REFERENCES administrador (id_administrador)
    ON DELETE NO ACTION ON UPDATE NO ACTION;
ALTER TABLE veterinario_clinica ADD CONSTRAINT FK_veterinario_clinica_veterinario
    FOREIGN KEY (id_veterinario) REFERENCES veterinario (id_veterinario)
    ON DELETE NO ACTION ON UPDATE NO ACTION;
ALTER TABLE alerta ADD CONSTRAINT FK_alerta_administrador
    FOREIGN KEY (id_administrador) REFERENCES administrador (id_administrador)
    ON DELETE NO ACTION ON UPDATE NO ACTION;
ALTER TABLE clinica_albergue ADD CONSTRAINT FK_clinica_albergue_clinica_veterinaria
    FOREIGN KEY (id_clinica) REFERENCES clinica_veterinaria (id_clinica)
    ON DELETE NO ACTION ON UPDATE NO ACTION;
ALTER TABLE alerta ADD CONSTRAINT FK_alerta_adoptante
    FOREIGN KEY (id_adoptante) REFERENCES adoptante (id_adoptante)
    ON DELETE NO ACTION ON UPDATE NO ACTION;
ALTER TABLE animal ADD CONSTRAINT FK_animal_administrador
    FOREIGN KEY (id_administrador_registro, id_albergue) REFERENCES administrador (id_administrador, id_albergue)
    ON DELETE NO ACTION ON UPDATE NO ACTION;
GO

/* ---------------- Índices únicos filtrados ---------------- */

CREATE UNIQUE INDEX UX_solicitud_activa ON solicitud_adopcion (id_adoptante, id_animal)
    WHERE estado_solicitud IN ('PENDIENTE', 'EN_REVISION');
CREATE UNIQUE INDEX UX_adopcion_vigente ON adopcion (id_animal)
    WHERE estado_adopcion = 'VIGENTE';
GO
