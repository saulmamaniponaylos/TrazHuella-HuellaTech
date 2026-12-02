// TrazHuella - carga de documentos de la colección alertas
// Ejecutar después de alertas_schema.js
const tdb = db.getSiblingDB("trazhuella");

tdb.alertas.insertMany([
  {
    _id: NumberInt(1),
    tipo: "VACUNACION",
    canal: "SISTEMA",
    mensaje: "Control programado para el animal Firulais",
    fecha_programada: ISODate("2024-04-08T08:00:00Z"),
    fecha_envio: ISODate("2024-04-08T08:05:00Z"),
    estado: "ATENDIDA",
    origen: { tipo: "TRATAMIENTO", id_tratamiento: NumberInt(1) },
    destinatario: { tipo: "ADMINISTRADOR", id_administrador: NumberInt(1) },
    intentos: [
      {
        numero: NumberInt(1),
        fecha: ISODate("2024-04-08T08:05:00Z"),
        estado: "ENTREGADO",
        proveedor: "TrazHuella",
        codigo_respuesta: NumberInt(0),
        detalle: "Entregado al destinatario"
      }
    ],
    lectura: { leido: true, fecha_lectura: ISODate("2024-04-08T10:05:00Z") }
  },
  {
    _id: NumberInt(2),
    tipo: "CONTROL_MEDICO",
    canal: "EMAIL",
    mensaje: "Control programado para el animal Michi",
    fecha_programada: ISODate("2024-04-17T08:00:00Z"),
    fecha_envio: ISODate("2024-04-17T08:05:00Z"),
    estado: "ATENDIDA",
    origen: { tipo: "TRATAMIENTO", id_tratamiento: NumberInt(2) },
    destinatario: { tipo: "ADMINISTRADOR", id_administrador: NumberInt(2), correo: "admin02@huellitas.pe", asunto: "Recordatorio de control veterinario" },
    intentos: [
      {
        numero: NumberInt(1),
        fecha: ISODate("2024-04-17T08:02:00Z"),
        estado: "FALLIDO",
        proveedor: "SendGrid",
        codigo_respuesta: NumberInt(503),
        detalle: "Servicio del proveedor no disponible"
      },
      {
        numero: NumberInt(2),
        fecha: ISODate("2024-04-17T08:05:00Z"),
        estado: "ENTREGADO",
        proveedor: "SendGrid",
        codigo_respuesta: NumberInt(200),
        detalle: "Entregado al destinatario"
      }
    ],
    lectura: { leido: true, fecha_lectura: ISODate("2024-04-18T00:05:00Z") }
  },
  {
    _id: NumberInt(3),
    tipo: "CONTROL_MEDICO",
    canal: "SISTEMA",
    mensaje: "Control programado para el animal Rocky",
    fecha_programada: ISODate("2024-04-26T08:00:00Z"),
    fecha_envio: ISODate("2024-04-26T08:05:00Z"),
    estado: "ENVIADA",
    origen: { tipo: "TRATAMIENTO", id_tratamiento: NumberInt(3) },
    destinatario: { tipo: "ADMINISTRADOR", id_administrador: NumberInt(3) },
    intentos: [
      {
        numero: NumberInt(1),
        fecha: ISODate("2024-04-26T08:05:00Z"),
        estado: "ENTREGADO",
        proveedor: "TrazHuella",
        codigo_respuesta: NumberInt(0),
        detalle: "Entregado al destinatario"
      }
    ],
    lectura: { leido: true, fecha_lectura: ISODate("2024-04-27T13:05:00Z") }
  },
  {
    _id: NumberInt(4),
    tipo: "CONTROL_MEDICO",
    canal: "EMAIL",
    mensaje: "Control programado para el animal Luna",
    fecha_programada: ISODate("2024-05-05T08:00:00Z"),
    fecha_envio: ISODate("2024-05-05T08:05:00Z"),
    estado: "ATENDIDA",
    origen: { tipo: "TRATAMIENTO", id_tratamiento: NumberInt(4) },
    destinatario: { tipo: "ADMINISTRADOR", id_administrador: NumberInt(4), correo: "admin04@huellitas.pe", asunto: "Recordatorio de control veterinario" },
    intentos: [
      {
        numero: NumberInt(1),
        fecha: ISODate("2024-05-05T08:05:00Z"),
        estado: "ENTREGADO",
        proveedor: "SendGrid",
        codigo_respuesta: NumberInt(200),
        detalle: "Entregado al destinatario"
      }
    ],
    lectura: { leido: true, fecha_lectura: ISODate("2024-05-05T22:05:00Z") }
  },
  {
    _id: NumberInt(5),
    tipo: "CONTROL_MEDICO",
    canal: "SISTEMA",
    mensaje: "Control programado para el animal Max",
    fecha_programada: ISODate("2024-05-14T08:00:00Z"),
    fecha_envio: ISODate("2024-05-14T08:05:00Z"),
    estado: "ATENDIDA",
    origen: { tipo: "TRATAMIENTO", id_tratamiento: NumberInt(5) },
    destinatario: { tipo: "ADMINISTRADOR", id_administrador: NumberInt(5) },
    intentos: [
      {
        numero: NumberInt(1),
        fecha: ISODate("2024-05-14T08:05:00Z"),
        estado: "ENTREGADO",
        proveedor: "TrazHuella",
        codigo_respuesta: NumberInt(0),
        detalle: "Entregado al destinatario"
      }
    ],
    lectura: { leido: true, fecha_lectura: ISODate("2024-05-14T11:05:00Z") }
  },
  {
    _id: NumberInt(6),
    tipo: "CONTROL_MEDICO",
    canal: "EMAIL",
    mensaje: "Control programado para el animal Nala",
    fecha_programada: ISODate("2024-05-23T08:00:00Z"),
    fecha_envio: ISODate("2024-05-23T08:05:00Z"),
    estado: "ENVIADA",
    origen: { tipo: "TRATAMIENTO", id_tratamiento: NumberInt(6) },
    destinatario: { tipo: "ADMINISTRADOR", id_administrador: NumberInt(6), correo: "admin06@huellitas.pe", asunto: "Recordatorio de control veterinario" },
    intentos: [
      {
        numero: NumberInt(1),
        fecha: ISODate("2024-05-23T08:02:00Z"),
        estado: "FALLIDO",
        proveedor: "SendGrid",
        codigo_respuesta: NumberInt(503),
        detalle: "Servicio del proveedor no disponible"
      },
      {
        numero: NumberInt(2),
        fecha: ISODate("2024-05-23T08:05:00Z"),
        estado: "ENTREGADO",
        proveedor: "SendGrid",
        codigo_respuesta: NumberInt(200),
        detalle: "Entregado al destinatario"
      }
    ],
    lectura: { leido: true, fecha_lectura: ISODate("2024-05-24T06:05:00Z") }
  },
  {
    _id: NumberInt(7),
    tipo: "CONTROL_MEDICO",
    canal: "SISTEMA",
    mensaje: "Control programado para el animal Toby",
    fecha_programada: ISODate("2024-06-01T08:00:00Z"),
    fecha_envio: ISODate("2024-06-01T08:05:00Z"),
    estado: "ATENDIDA",
    origen: { tipo: "TRATAMIENTO", id_tratamiento: NumberInt(7) },
    destinatario: { tipo: "ADMINISTRADOR", id_administrador: NumberInt(7) },
    intentos: [
      {
        numero: NumberInt(1),
        fecha: ISODate("2024-06-01T08:05:00Z"),
        estado: "ENTREGADO",
        proveedor: "TrazHuella",
        codigo_respuesta: NumberInt(0),
        detalle: "Entregado al destinatario"
      }
    ],
    lectura: { leido: true, fecha_lectura: ISODate("2024-06-01T22:05:00Z") }
  },
  {
    _id: NumberInt(8),
    tipo: "CONTROL_MEDICO",
    canal: "EMAIL",
    mensaje: "Control programado para el animal Kira",
    fecha_programada: ISODate("2024-06-10T08:00:00Z"),
    fecha_envio: ISODate("2024-06-10T08:05:00Z"),
    estado: "ATENDIDA",
    origen: { tipo: "TRATAMIENTO", id_tratamiento: NumberInt(8) },
    destinatario: { tipo: "ADMINISTRADOR", id_administrador: NumberInt(8), correo: "admin08@huellitas.pe", asunto: "Recordatorio de control veterinario" },
    intentos: [
      {
        numero: NumberInt(1),
        fecha: ISODate("2024-06-10T08:05:00Z"),
        estado: "ENTREGADO",
        proveedor: "SendGrid",
        codigo_respuesta: NumberInt(200),
        detalle: "Entregado al destinatario"
      }
    ],
    lectura: { leido: true, fecha_lectura: ISODate("2024-06-10T16:05:00Z") }
  },
  {
    _id: NumberInt(9),
    tipo: "VACUNACION",
    canal: "SISTEMA",
    mensaje: "Control programado para el animal Bruno",
    fecha_programada: ISODate("2024-06-19T08:00:00Z"),
    fecha_envio: ISODate("2024-06-19T08:05:00Z"),
    estado: "ENVIADA",
    origen: { tipo: "TRATAMIENTO", id_tratamiento: NumberInt(9) },
    destinatario: { tipo: "ADMINISTRADOR", id_administrador: NumberInt(9) },
    intentos: [
      {
        numero: NumberInt(1),
        fecha: ISODate("2024-06-19T08:05:00Z"),
        estado: "ENTREGADO",
        proveedor: "TrazHuella",
        codigo_respuesta: NumberInt(0),
        detalle: "Entregado al destinatario"
      }
    ],
    lectura: { leido: true, fecha_lectura: ISODate("2024-06-20T00:05:00Z") }
  },
  {
    _id: NumberInt(10),
    tipo: "CONTROL_MEDICO",
    canal: "EMAIL",
    mensaje: "Control programado para el animal Mia",
    fecha_programada: ISODate("2024-06-28T08:00:00Z"),
    fecha_envio: ISODate("2024-06-28T08:05:00Z"),
    estado: "ATENDIDA",
    origen: { tipo: "TRATAMIENTO", id_tratamiento: NumberInt(10) },
    destinatario: { tipo: "ADMINISTRADOR", id_administrador: NumberInt(10), correo: "admin10@huellitas.pe", asunto: "Recordatorio de control veterinario" },
    intentos: [
      {
        numero: NumberInt(1),
        fecha: ISODate("2024-06-28T08:02:00Z"),
        estado: "FALLIDO",
        proveedor: "SendGrid",
        codigo_respuesta: NumberInt(503),
        detalle: "Servicio del proveedor no disponible"
      },
      {
        numero: NumberInt(2),
        fecha: ISODate("2024-06-28T08:05:00Z"),
        estado: "ENTREGADO",
        proveedor: "SendGrid",
        codigo_respuesta: NumberInt(200),
        detalle: "Entregado al destinatario"
      }
    ],
    lectura: { leido: true, fecha_lectura: ISODate("2024-06-28T19:05:00Z") }
  },
  {
    _id: NumberInt(11),
    tipo: "CONTROL_MEDICO",
    canal: "SISTEMA",
    mensaje: "Control programado para el animal Coco",
    fecha_programada: ISODate("2024-07-07T08:00:00Z"),
    fecha_envio: ISODate("2024-07-07T08:05:00Z"),
    estado: "ATENDIDA",
    origen: { tipo: "TRATAMIENTO", id_tratamiento: NumberInt(11) },
    destinatario: { tipo: "ADMINISTRADOR", id_administrador: NumberInt(11) },
    intentos: [
      {
        numero: NumberInt(1),
        fecha: ISODate("2024-07-07T08:05:00Z"),
        estado: "ENTREGADO",
        proveedor: "TrazHuella",
        codigo_respuesta: NumberInt(0),
        detalle: "Entregado al destinatario"
      }
    ],
    lectura: { leido: true, fecha_lectura: ISODate("2024-07-08T07:05:00Z") }
  },
  {
    _id: NumberInt(12),
    tipo: "CONTROL_MEDICO",
    canal: "EMAIL",
    mensaje: "Control programado para el animal Simba",
    fecha_programada: ISODate("2024-07-16T08:00:00Z"),
    fecha_envio: ISODate("2024-07-16T08:05:00Z"),
    estado: "ENVIADA",
    origen: { tipo: "TRATAMIENTO", id_tratamiento: NumberInt(12) },
    destinatario: { tipo: "ADMINISTRADOR", id_administrador: NumberInt(12), correo: "admin12@huellitas.pe", asunto: "Recordatorio de control veterinario" },
    intentos: [
      {
        numero: NumberInt(1),
        fecha: ISODate("2024-07-16T08:05:00Z"),
        estado: "ENTREGADO",
        proveedor: "SendGrid",
        codigo_respuesta: NumberInt(200),
        detalle: "Entregado al destinatario"
      }
    ],
    lectura: { leido: true, fecha_lectura: ISODate("2024-07-17T06:05:00Z") }
  },
  {
    _id: NumberInt(13),
    tipo: "CONTROL_MEDICO",
    canal: "SISTEMA",
    mensaje: "Control programado para el animal Lola",
    fecha_programada: ISODate("2024-07-25T08:00:00Z"),
    fecha_envio: ISODate("2024-07-25T08:05:00Z"),
    estado: "ATENDIDA",
    origen: { tipo: "TRATAMIENTO", id_tratamiento: NumberInt(13) },
    destinatario: { tipo: "ADMINISTRADOR", id_administrador: NumberInt(13) },
    intentos: [
      {
        numero: NumberInt(1),
        fecha: ISODate("2024-07-25T08:05:00Z"),
        estado: "ENTREGADO",
        proveedor: "TrazHuella",
        codigo_respuesta: NumberInt(0),
        detalle: "Entregado al destinatario"
      }
    ],
    lectura: { leido: true, fecha_lectura: ISODate("2024-07-25T21:05:00Z") }
  },
  {
    _id: NumberInt(14),
    tipo: "CONTROL_MEDICO",
    canal: "EMAIL",
    mensaje: "Control programado para el animal Thor",
    fecha_programada: ISODate("2024-08-03T08:00:00Z"),
    fecha_envio: ISODate("2024-08-03T08:05:00Z"),
    estado: "ATENDIDA",
    origen: { tipo: "TRATAMIENTO", id_tratamiento: NumberInt(14) },
    destinatario: { tipo: "ADMINISTRADOR", id_administrador: NumberInt(14), correo: "admin14@huellitas.pe", asunto: "Recordatorio de control veterinario" },
    intentos: [
      {
        numero: NumberInt(1),
        fecha: ISODate("2024-08-03T08:02:00Z"),
        estado: "FALLIDO",
        proveedor: "SendGrid",
        codigo_respuesta: NumberInt(503),
        detalle: "Servicio del proveedor no disponible"
      },
      {
        numero: NumberInt(2),
        fecha: ISODate("2024-08-03T08:05:00Z"),
        estado: "ENTREGADO",
        proveedor: "SendGrid",
        codigo_respuesta: NumberInt(200),
        detalle: "Entregado al destinatario"
      }
    ],
    lectura: { leido: true, fecha_lectura: ISODate("2024-08-04T10:05:00Z") }
  },
  {
    _id: NumberInt(15),
    tipo: "CONTROL_MEDICO",
    canal: "SISTEMA",
    mensaje: "Control programado para el animal Canela",
    fecha_programada: ISODate("2024-08-12T08:00:00Z"),
    fecha_envio: ISODate("2024-08-12T08:05:00Z"),
    estado: "ENVIADA",
    origen: { tipo: "TRATAMIENTO", id_tratamiento: NumberInt(15) },
    destinatario: { tipo: "ADMINISTRADOR", id_administrador: NumberInt(15) },
    intentos: [
      {
        numero: NumberInt(1),
        fecha: ISODate("2024-08-12T08:05:00Z"),
        estado: "ENTREGADO",
        proveedor: "TrazHuella",
        codigo_respuesta: NumberInt(0),
        detalle: "Entregado al destinatario"
      }
    ],
    lectura: { leido: true, fecha_lectura: ISODate("2024-08-12T18:05:00Z") }
  },
  {
    _id: NumberInt(16),
    tipo: "SEGUIMIENTO_POST_ADOPCION",
    canal: "EMAIL",
    mensaje: "Recuerde completar el seguimiento de su mascota adoptada",
    fecha_programada: ISODate("2025-04-01T09:00:00Z"),
    fecha_envio: ISODate("2025-04-01T09:01:00Z"),
    estado: "ENVIADA",
    origen: { tipo: "SEGUIMIENTO", id_seguimiento: NumberInt(16) },
    destinatario: { tipo: "ADOPTANTE", id_adoptante: NumberInt(16), correo: "adoptante16@gmail.com", asunto: "Seguimiento de su mascota adoptada" },
    intentos: [
      {
        numero: NumberInt(1),
        fecha: ISODate("2025-04-01T09:01:00Z"),
        estado: "ENTREGADO",
        proveedor: "SendGrid",
        codigo_respuesta: NumberInt(200),
        detalle: "Entregado al destinatario"
      }
    ],
    lectura: { leido: false }
  },
  {
    _id: NumberInt(17),
    tipo: "SEGUIMIENTO_POST_ADOPCION",
    canal: "WHATSAPP",
    mensaje: "Recuerde completar el seguimiento de su mascota adoptada",
    fecha_programada: ISODate("2025-04-04T09:00:00Z"),
    fecha_envio: ISODate("2025-04-04T09:01:00Z"),
    estado: "ENVIADA",
    origen: { tipo: "SEGUIMIENTO", id_seguimiento: NumberInt(17) },
    destinatario: { tipo: "ADOPTANTE", id_adoptante: NumberInt(17), telefono: "972000017", plantilla: "seguimiento_post_adopcion_v1" },
    intentos: [
      {
        numero: NumberInt(1),
        fecha: ISODate("2025-04-04T09:01:00Z"),
        estado: "ENTREGADO",
        proveedor: "Twilio",
        codigo_respuesta: NumberInt(200),
        detalle: "Entregado al destinatario"
      }
    ],
    lectura: { leido: true, fecha_lectura: ISODate("2025-04-04T19:01:00Z") }
  },
  {
    _id: NumberInt(18),
    tipo: "SEGUIMIENTO_POST_ADOPCION",
    canal: "EMAIL",
    mensaje: "Recuerde completar el seguimiento de su mascota adoptada",
    fecha_programada: ISODate("2025-04-07T09:00:00Z"),
    fecha_envio: ISODate("2025-04-07T09:01:00Z"),
    estado: "ENVIADA",
    origen: { tipo: "SEGUIMIENTO", id_seguimiento: NumberInt(18) },
    destinatario: { tipo: "ADOPTANTE", id_adoptante: NumberInt(18), correo: "adoptante18@gmail.com", asunto: "Seguimiento de su mascota adoptada" },
    intentos: [
      {
        numero: NumberInt(1),
        fecha: ISODate("2025-04-07T09:00:00Z"),
        estado: "FALLIDO",
        proveedor: "SendGrid",
        codigo_respuesta: NumberInt(503),
        detalle: "Servicio del proveedor no disponible"
      },
      {
        numero: NumberInt(2),
        fecha: ISODate("2025-04-07T09:01:00Z"),
        estado: "ENTREGADO",
        proveedor: "SendGrid",
        codigo_respuesta: NumberInt(200),
        detalle: "Entregado al destinatario"
      }
    ],
    lectura: { leido: false }
  },
  {
    _id: NumberInt(19),
    tipo: "SEGUIMIENTO_POST_ADOPCION",
    canal: "WHATSAPP",
    mensaje: "Recuerde completar el seguimiento de su mascota adoptada",
    fecha_programada: ISODate("2025-04-10T09:00:00Z"),
    fecha_envio: ISODate("2025-04-10T09:01:00Z"),
    estado: "ENVIADA",
    origen: { tipo: "SEGUIMIENTO", id_seguimiento: NumberInt(19) },
    destinatario: { tipo: "ADOPTANTE", id_adoptante: NumberInt(19), telefono: "972000019", plantilla: "seguimiento_post_adopcion_v1" },
    intentos: [
      {
        numero: NumberInt(1),
        fecha: ISODate("2025-04-10T09:00:00Z"),
        estado: "FALLIDO",
        proveedor: "Twilio",
        codigo_respuesta: NumberInt(503),
        detalle: "Servicio del proveedor no disponible"
      },
      {
        numero: NumberInt(2),
        fecha: ISODate("2025-04-10T09:01:00Z"),
        estado: "ENTREGADO",
        proveedor: "Twilio",
        codigo_respuesta: NumberInt(200),
        detalle: "Entregado al destinatario"
      }
    ],
    lectura: { leido: true, fecha_lectura: ISODate("2025-04-11T14:01:00Z") }
  },
  {
    _id: NumberInt(20),
    tipo: "SEGUIMIENTO_POST_ADOPCION",
    canal: "EMAIL",
    mensaje: "Recuerde completar el seguimiento de su mascota adoptada",
    fecha_programada: ISODate("2025-04-13T09:00:00Z"),
    fecha_envio: ISODate("2025-04-13T09:01:00Z"),
    estado: "ENVIADA",
    origen: { tipo: "SEGUIMIENTO", id_seguimiento: NumberInt(20) },
    destinatario: { tipo: "ADOPTANTE", id_adoptante: NumberInt(20), correo: "adoptante20@gmail.com", asunto: "Seguimiento de su mascota adoptada" },
    intentos: [
      {
        numero: NumberInt(1),
        fecha: ISODate("2025-04-13T09:01:00Z"),
        estado: "ENTREGADO",
        proveedor: "SendGrid",
        codigo_respuesta: NumberInt(200),
        detalle: "Entregado al destinatario"
      }
    ],
    lectura: { leido: true, fecha_lectura: ISODate("2025-04-14T01:01:00Z") }
  },
  {
    _id: NumberInt(21),
    tipo: "SEGUIMIENTO_POST_ADOPCION",
    canal: "WHATSAPP",
    mensaje: "Recuerde completar el seguimiento de su mascota adoptada",
    fecha_programada: ISODate("2025-10-30T09:00:00Z"),
    fecha_envio: ISODate("2025-10-30T09:01:00Z"),
    estado: "ENVIADA",
    origen: { tipo: "SEGUIMIENTO", id_seguimiento: NumberInt(21) },
    destinatario: { tipo: "ADOPTANTE", id_adoptante: NumberInt(8), telefono: "972000008", plantilla: "seguimiento_post_adopcion_v1" },
    intentos: [
      {
        numero: NumberInt(1),
        fecha: ISODate("2025-10-30T09:01:00Z"),
        estado: "ENTREGADO",
        proveedor: "Twilio",
        codigo_respuesta: NumberInt(200),
        detalle: "Entregado al destinatario"
      }
    ],
    lectura: { leido: false }
  },
  {
    _id: NumberInt(22),
    tipo: "SEGUIMIENTO_POST_ADOPCION",
    canal: "EMAIL",
    mensaje: "Recuerde completar el seguimiento de su mascota adoptada",
    fecha_programada: ISODate("2025-10-31T09:00:00Z"),
    fecha_envio: ISODate("2025-10-31T09:01:00Z"),
    estado: "ENVIADA",
    origen: { tipo: "SEGUIMIENTO", id_seguimiento: NumberInt(22) },
    destinatario: { tipo: "ADOPTANTE", id_adoptante: NumberInt(9), correo: "adoptante09@gmail.com", asunto: "Seguimiento de su mascota adoptada" },
    intentos: [
      {
        numero: NumberInt(1),
        fecha: ISODate("2025-10-31T09:01:00Z"),
        estado: "ENTREGADO",
        proveedor: "SendGrid",
        codigo_respuesta: NumberInt(200),
        detalle: "Entregado al destinatario"
      }
    ],
    lectura: { leido: true, fecha_lectura: ISODate("2025-10-31T11:01:00Z") }
  },
  {
    _id: NumberInt(23),
    tipo: "SEGUIMIENTO_POST_ADOPCION",
    canal: "WHATSAPP",
    mensaje: "Recuerde completar el seguimiento de su mascota adoptada",
    fecha_programada: ISODate("2025-11-01T09:00:00Z"),
    fecha_envio: ISODate("2025-11-01T09:01:00Z"),
    estado: "ENVIADA",
    origen: { tipo: "SEGUIMIENTO", id_seguimiento: NumberInt(23) },
    destinatario: { tipo: "ADOPTANTE", id_adoptante: NumberInt(10), telefono: "972000010", plantilla: "seguimiento_post_adopcion_v1" },
    intentos: [
      {
        numero: NumberInt(1),
        fecha: ISODate("2025-11-01T09:00:00Z"),
        estado: "FALLIDO",
        proveedor: "Twilio",
        codigo_respuesta: NumberInt(503),
        detalle: "Servicio del proveedor no disponible"
      },
      {
        numero: NumberInt(2),
        fecha: ISODate("2025-11-01T09:01:00Z"),
        estado: "ENTREGADO",
        proveedor: "Twilio",
        codigo_respuesta: NumberInt(200),
        detalle: "Entregado al destinatario"
      }
    ],
    lectura: { leido: false }
  },
  {
    _id: NumberInt(24),
    tipo: "SEGUIMIENTO_POST_ADOPCION",
    canal: "EMAIL",
    mensaje: "Recuerde completar el seguimiento de su mascota adoptada",
    fecha_programada: ISODate("2025-11-02T09:00:00Z"),
    fecha_envio: ISODate("2025-11-02T09:01:00Z"),
    estado: "ENVIADA",
    origen: { tipo: "SEGUIMIENTO", id_seguimiento: NumberInt(24) },
    destinatario: { tipo: "ADOPTANTE", id_adoptante: NumberInt(11), correo: "adoptante11@gmail.com", asunto: "Seguimiento de su mascota adoptada" },
    intentos: [
      {
        numero: NumberInt(1),
        fecha: ISODate("2025-11-02T09:00:00Z"),
        estado: "FALLIDO",
        proveedor: "SendGrid",
        codigo_respuesta: NumberInt(503),
        detalle: "Servicio del proveedor no disponible"
      },
      {
        numero: NumberInt(2),
        fecha: ISODate("2025-11-02T09:01:00Z"),
        estado: "ENTREGADO",
        proveedor: "SendGrid",
        codigo_respuesta: NumberInt(200),
        detalle: "Entregado al destinatario"
      }
    ],
    lectura: { leido: true, fecha_lectura: ISODate("2025-11-03T05:01:00Z") }
  },
  {
    _id: NumberInt(25),
    tipo: "SEGUIMIENTO_POST_ADOPCION",
    canal: "WHATSAPP",
    mensaje: "Recuerde completar el seguimiento de su mascota adoptada",
    fecha_programada: ISODate("2025-11-03T09:00:00Z"),
    fecha_envio: ISODate("2025-11-03T09:01:00Z"),
    estado: "ENVIADA",
    origen: { tipo: "SEGUIMIENTO", id_seguimiento: NumberInt(25) },
    destinatario: { tipo: "ADOPTANTE", id_adoptante: NumberInt(12), telefono: "972000012", plantilla: "seguimiento_post_adopcion_v1" },
    intentos: [
      {
        numero: NumberInt(1),
        fecha: ISODate("2025-11-03T09:00:00Z"),
        estado: "FALLIDO",
        proveedor: "Twilio",
        codigo_respuesta: NumberInt(503),
        detalle: "Servicio del proveedor no disponible"
      },
      {
        numero: NumberInt(2),
        fecha: ISODate("2025-11-03T09:01:00Z"),
        estado: "ENTREGADO",
        proveedor: "Twilio",
        codigo_respuesta: NumberInt(200),
        detalle: "Entregado al destinatario"
      }
    ],
    lectura: { leido: true, fecha_lectura: ISODate("2025-11-03T11:01:00Z") }
  },
  {
    _id: NumberInt(26),
    tipo: "SEGUIMIENTO_POST_ADOPCION",
    canal: "EMAIL",
    mensaje: "Recuerde completar el seguimiento de su mascota adoptada",
    fecha_programada: ISODate("2025-11-04T09:00:00Z"),
    fecha_envio: ISODate("2025-11-04T09:01:00Z"),
    estado: "ENVIADA",
    origen: { tipo: "SEGUIMIENTO", id_seguimiento: NumberInt(26) },
    destinatario: { tipo: "ADOPTANTE", id_adoptante: NumberInt(13), correo: "adoptante13@gmail.com", asunto: "Seguimiento de su mascota adoptada" },
    intentos: [
      {
        numero: NumberInt(1),
        fecha: ISODate("2025-11-04T09:01:00Z"),
        estado: "ENTREGADO",
        proveedor: "SendGrid",
        codigo_respuesta: NumberInt(200),
        detalle: "Entregado al destinatario"
      }
    ],
    lectura: { leido: true, fecha_lectura: ISODate("2025-11-05T08:01:00Z") }
  },
  {
    _id: NumberInt(27),
    tipo: "SEGUIMIENTO_POST_ADOPCION",
    canal: "WHATSAPP",
    mensaje: "Recuerde completar el seguimiento de su mascota adoptada",
    fecha_programada: ISODate("2025-11-05T09:00:00Z"),
    fecha_envio: ISODate("2025-11-05T09:01:00Z"),
    estado: "ENVIADA",
    origen: { tipo: "SEGUIMIENTO", id_seguimiento: NumberInt(27) },
    destinatario: { tipo: "ADOPTANTE", id_adoptante: NumberInt(14), telefono: "972000014", plantilla: "seguimiento_post_adopcion_v1" },
    intentos: [
      {
        numero: NumberInt(1),
        fecha: ISODate("2025-11-05T09:01:00Z"),
        estado: "ENTREGADO",
        proveedor: "Twilio",
        codigo_respuesta: NumberInt(200),
        detalle: "Entregado al destinatario"
      }
    ],
    lectura: { leido: false }
  },
  {
    _id: NumberInt(28),
    tipo: "SEGUIMIENTO_POST_ADOPCION",
    canal: "EMAIL",
    mensaje: "Recuerde completar el seguimiento de su mascota adoptada",
    fecha_programada: ISODate("2025-11-06T09:00:00Z"),
    estado: "PENDIENTE",
    origen: { tipo: "SEGUIMIENTO", id_seguimiento: NumberInt(28) },
    destinatario: { tipo: "ADOPTANTE", id_adoptante: NumberInt(15), correo: "adoptante15@gmail.com", asunto: "Seguimiento de su mascota adoptada" },
    intentos: [
      {
        numero: NumberInt(1),
        fecha: ISODate("2025-11-06T09:15:00Z"),
        estado: "FALLIDO",
        proveedor: "SendGrid",
        codigo_respuesta: NumberInt(550),
        detalle: "Destino no disponible, se reintentará"
      },
      {
        numero: NumberInt(2),
        fecha: ISODate("2025-11-06T09:30:00Z"),
        estado: "FALLIDO",
        proveedor: "SendGrid",
        codigo_respuesta: NumberInt(550),
        detalle: "Destino no disponible, se reintentará"
      }
    ],
    lectura: { leido: false }
  },
  {
    _id: NumberInt(29),
    tipo: "SEGUIMIENTO_POST_ADOPCION",
    canal: "WHATSAPP",
    mensaje: "Recuerde completar el seguimiento de su mascota adoptada",
    fecha_programada: ISODate("2025-11-07T09:00:00Z"),
    estado: "PENDIENTE",
    origen: { tipo: "SEGUIMIENTO", id_seguimiento: NumberInt(29) },
    destinatario: { tipo: "ADOPTANTE", id_adoptante: NumberInt(16), telefono: "972000016", plantilla: "seguimiento_post_adopcion_v1" },
    intentos: [
      {
        numero: NumberInt(1),
        fecha: ISODate("2025-11-07T09:15:00Z"),
        estado: "REBOTADO",
        proveedor: "Twilio",
        codigo_respuesta: NumberInt(470),
        detalle: "Destino no disponible, se reintentará"
      },
      {
        numero: NumberInt(2),
        fecha: ISODate("2025-11-07T09:30:00Z"),
        estado: "REBOTADO",
        proveedor: "Twilio",
        codigo_respuesta: NumberInt(470),
        detalle: "Destino no disponible, se reintentará"
      }
    ],
    lectura: { leido: false }
  },
  {
    _id: NumberInt(30),
    tipo: "SEGUIMIENTO_POST_ADOPCION",
    canal: "EMAIL",
    mensaje: "Recuerde completar el seguimiento de su mascota adoptada",
    fecha_programada: ISODate("2025-11-08T09:00:00Z"),
    estado: "PENDIENTE",
    origen: { tipo: "SEGUIMIENTO", id_seguimiento: NumberInt(30) },
    destinatario: { tipo: "ADOPTANTE", id_adoptante: NumberInt(17), correo: "adoptante17@gmail.com", asunto: "Seguimiento de su mascota adoptada" },
    intentos: [
      {
        numero: NumberInt(1),
        fecha: ISODate("2025-11-08T09:15:00Z"),
        estado: "FALLIDO",
        proveedor: "SendGrid",
        codigo_respuesta: NumberInt(550),
        detalle: "Destino no disponible, se reintentará"
      },
      {
        numero: NumberInt(2),
        fecha: ISODate("2025-11-08T09:30:00Z"),
        estado: "FALLIDO",
        proveedor: "SendGrid",
        codigo_respuesta: NumberInt(550),
        detalle: "Destino no disponible, se reintentará"
      }
    ],
    lectura: { leido: false }
  }
]);

print("alertas: " + tdb.alertas.countDocuments() + " documentos");
