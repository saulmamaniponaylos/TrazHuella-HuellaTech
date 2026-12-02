// TrazHuella - carga de documentos de la colección bitacora_auditoria
// Ejecutar después de bitacora_auditoria_schema.js
const tdb = db.getSiblingDB("trazhuella");

tdb.bitacora_auditoria.insertMany([
  {
    _id: NumberInt(1),
    id_administrador: NumberInt(1),
    tabla_afectada: "adopcion",
    id_registro: NumberInt(1),
    accion: "INSERT",
    fecha_hora: ISODate("2025-02-02T09:01:00Z"),
    detalle: "Registro creado en adopcion"
  },
  {
    _id: NumberInt(2),
    id_administrador: NumberInt(2),
    tabla_afectada: "donacion",
    id_registro: NumberInt(2),
    accion: "INSERT",
    fecha_hora: ISODate("2025-03-03T10:02:00Z"),
    detalle: "Registro creado en donacion"
  },
  {
    _id: NumberInt(3),
    id_administrador: NumberInt(3),
    tabla_afectada: "gasto",
    id_registro: NumberInt(3),
    accion: "INSERT",
    fecha_hora: ISODate("2025-04-04T11:03:00Z"),
    detalle: "Registro creado en gasto"
  },
  {
    _id: NumberInt(4),
    id_administrador: NumberInt(4),
    tabla_afectada: "solicitud_adopcion",
    id_registro: NumberInt(4),
    accion: "UPDATE",
    fecha_hora: ISODate("2025-05-05T12:04:00Z"),
    detalle: "Registro actualizado en solicitud_adopcion"
  },
  {
    _id: NumberInt(5),
    id_administrador: NumberInt(5),
    tabla_afectada: "animal",
    id_registro: NumberInt(5),
    accion: "INSERT",
    fecha_hora: ISODate("2025-06-06T13:05:00Z"),
    detalle: "Registro creado en animal"
  },
  {
    _id: NumberInt(6),
    id_administrador: NumberInt(6),
    tabla_afectada: "adopcion",
    id_registro: NumberInt(6),
    accion: "INSERT",
    fecha_hora: ISODate("2025-07-07T14:06:00Z"),
    detalle: "Registro creado en adopcion"
  },
  {
    _id: NumberInt(7),
    id_administrador: NumberInt(7),
    tabla_afectada: "donacion",
    id_registro: NumberInt(7),
    accion: "INSERT",
    fecha_hora: ISODate("2025-08-08T15:07:00Z"),
    detalle: "Registro creado en donacion"
  },
  {
    _id: NumberInt(8),
    id_administrador: NumberInt(8),
    tabla_afectada: "gasto",
    id_registro: NumberInt(8),
    accion: "UPDATE",
    fecha_hora: ISODate("2025-09-09T16:08:00Z"),
    detalle: "Registro actualizado en gasto"
  },
  {
    _id: NumberInt(9),
    id_administrador: NumberInt(9),
    tabla_afectada: "solicitud_adopcion",
    id_registro: NumberInt(9),
    accion: "INSERT",
    fecha_hora: ISODate("2025-10-10T17:09:00Z"),
    detalle: "Registro creado en solicitud_adopcion"
  },
  {
    _id: NumberInt(10),
    id_administrador: NumberInt(10),
    tabla_afectada: "animal",
    id_registro: NumberInt(10),
    accion: "INSERT",
    fecha_hora: ISODate("2025-11-11T08:10:00Z"),
    detalle: "Registro creado en animal"
  },
  {
    _id: NumberInt(11),
    id_administrador: NumberInt(11),
    tabla_afectada: "adopcion",
    id_registro: NumberInt(11),
    accion: "INSERT",
    fecha_hora: ISODate("2025-12-12T09:11:00Z"),
    detalle: "Registro creado en adopcion"
  },
  {
    _id: NumberInt(12),
    id_administrador: NumberInt(12),
    tabla_afectada: "donacion",
    id_registro: NumberInt(12),
    accion: "UPDATE",
    fecha_hora: ISODate("2025-01-13T10:12:00Z"),
    detalle: "Registro actualizado en donacion"
  },
  {
    _id: NumberInt(13),
    id_administrador: NumberInt(13),
    tabla_afectada: "gasto",
    id_registro: NumberInt(13),
    accion: "INSERT",
    fecha_hora: ISODate("2025-02-14T11:13:00Z"),
    detalle: "Registro creado en gasto"
  },
  {
    _id: NumberInt(14),
    id_administrador: NumberInt(14),
    tabla_afectada: "solicitud_adopcion",
    id_registro: NumberInt(14),
    accion: "INSERT",
    fecha_hora: ISODate("2025-03-15T12:14:00Z"),
    detalle: "Registro creado en solicitud_adopcion"
  },
  {
    _id: NumberInt(15),
    id_administrador: NumberInt(15),
    tabla_afectada: "animal",
    id_registro: NumberInt(15),
    accion: "INSERT",
    fecha_hora: ISODate("2025-04-16T13:15:00Z"),
    detalle: "Registro creado en animal"
  },
  {
    _id: NumberInt(16),
    id_administrador: NumberInt(16),
    tabla_afectada: "adopcion",
    id_registro: NumberInt(16),
    accion: "UPDATE",
    fecha_hora: ISODate("2025-05-17T14:16:00Z"),
    detalle: "Registro actualizado en adopcion"
  },
  {
    _id: NumberInt(17),
    id_administrador: NumberInt(17),
    tabla_afectada: "donacion",
    id_registro: NumberInt(17),
    accion: "INSERT",
    fecha_hora: ISODate("2025-06-18T15:17:00Z"),
    detalle: "Registro creado en donacion"
  },
  {
    _id: NumberInt(18),
    id_administrador: NumberInt(18),
    tabla_afectada: "gasto",
    id_registro: NumberInt(18),
    accion: "INSERT",
    fecha_hora: ISODate("2025-07-19T16:18:00Z"),
    detalle: "Registro creado en gasto"
  },
  {
    _id: NumberInt(19),
    id_administrador: NumberInt(19),
    tabla_afectada: "solicitud_adopcion",
    id_registro: NumberInt(19),
    accion: "INSERT",
    fecha_hora: ISODate("2025-08-20T17:19:00Z"),
    detalle: "Registro creado en solicitud_adopcion"
  },
  {
    _id: NumberInt(20),
    id_administrador: NumberInt(20),
    tabla_afectada: "animal",
    id_registro: NumberInt(20),
    accion: "UPDATE",
    fecha_hora: ISODate("2025-09-21T08:20:00Z"),
    detalle: "Registro actualizado en animal"
  },
  {
    _id: NumberInt(21),
    id_administrador: NumberInt(1),
    tabla_afectada: "adopcion",
    id_registro: NumberInt(1),
    accion: "INSERT",
    fecha_hora: ISODate("2025-10-22T09:21:00Z"),
    detalle: "Registro creado en adopcion"
  },
  {
    _id: NumberInt(22),
    id_administrador: NumberInt(2),
    tabla_afectada: "donacion",
    id_registro: NumberInt(2),
    accion: "INSERT",
    fecha_hora: ISODate("2025-11-23T10:22:00Z"),
    detalle: "Registro creado en donacion"
  },
  {
    _id: NumberInt(23),
    id_administrador: NumberInt(3),
    tabla_afectada: "gasto",
    id_registro: NumberInt(3),
    accion: "INSERT",
    fecha_hora: ISODate("2025-12-24T11:23:00Z"),
    detalle: "Registro creado en gasto"
  },
  {
    _id: NumberInt(24),
    id_administrador: NumberInt(4),
    tabla_afectada: "solicitud_adopcion",
    id_registro: NumberInt(4),
    accion: "UPDATE",
    fecha_hora: ISODate("2025-01-25T12:24:00Z"),
    detalle: "Registro actualizado en solicitud_adopcion"
  },
  {
    _id: NumberInt(25),
    id_administrador: NumberInt(5),
    tabla_afectada: "animal",
    id_registro: NumberInt(5),
    accion: "INSERT",
    fecha_hora: ISODate("2025-02-26T13:25:00Z"),
    detalle: "Registro creado en animal"
  },
  {
    _id: NumberInt(26),
    id_administrador: NumberInt(6),
    tabla_afectada: "adopcion",
    id_registro: NumberInt(6),
    accion: "INSERT",
    fecha_hora: ISODate("2025-03-27T14:26:00Z"),
    detalle: "Registro creado en adopcion"
  },
  {
    _id: NumberInt(27),
    id_administrador: NumberInt(7),
    tabla_afectada: "donacion",
    id_registro: NumberInt(7),
    accion: "INSERT",
    fecha_hora: ISODate("2025-04-28T15:27:00Z"),
    detalle: "Registro creado en donacion"
  },
  {
    _id: NumberInt(28),
    id_administrador: NumberInt(8),
    tabla_afectada: "gasto",
    id_registro: NumberInt(8),
    accion: "UPDATE",
    fecha_hora: ISODate("2025-05-01T16:28:00Z"),
    detalle: "Registro actualizado en gasto"
  },
  {
    _id: NumberInt(29),
    id_administrador: NumberInt(9),
    tabla_afectada: "solicitud_adopcion",
    id_registro: NumberInt(9),
    accion: "INSERT",
    fecha_hora: ISODate("2025-06-02T17:29:00Z"),
    detalle: "Registro creado en solicitud_adopcion"
  },
  {
    _id: NumberInt(30),
    id_administrador: NumberInt(10),
    tabla_afectada: "animal",
    id_registro: NumberInt(10),
    accion: "INSERT",
    fecha_hora: ISODate("2025-07-03T08:30:00Z"),
    detalle: "Registro creado en animal"
  }
]);

print("bitacora_auditoria: " + tdb.bitacora_auditoria.countDocuments() + " documentos");
