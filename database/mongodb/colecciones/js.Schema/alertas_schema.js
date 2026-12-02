// TrazHuella - colección alertas: validador $jsonSchema e índices
const tdb = db.getSiblingDB("trazhuella");

tdb.alertas.drop();

// alertas: alerta con su origen, destinatario e intentos de envío
tdb.createCollection("alertas", {
  validator: { $jsonSchema: {
      bsonType: "object",
      title: "Alerta con su origen, destinatario e intentos de envío",
      required: ["_id", "tipo", "canal", "mensaje", "fecha_programada", "estado", "origen", "destinatario"],
      properties: {
        _id: { bsonType: "int", minimum: 1, description: "PK de alerta" },
        tipo: {
          enum: ["VACUNACION", "CONTROL_MEDICO", "SEGUIMIENTO_POST_ADOPCION", "OTRO"]
        },
        canal: {
          enum: ["EMAIL", "WHATSAPP", "SMS", "SISTEMA"]
        },
        mensaje: { bsonType: "string", maxLength: 300 },
        fecha_programada: { bsonType: "date" },
        fecha_envio: { bsonType: "date" },
        estado: {
          enum: ["PENDIENTE", "ENVIADA", "ATENDIDA", "CANCELADA"]
        },
        origen: {
          bsonType: "object",
          required: ["tipo"],
          properties: {
            tipo: {
              enum: ["TRATAMIENTO", "SEGUIMIENTO"]
            },
            id_tratamiento: {
              bsonType: "int",
              minimum: 1,
              description: "Referencia a atenciones.diagnosticos.tratamientos"
            },
            id_seguimiento: {
              bsonType: "int",
              minimum: 1,
              description: "Referencia a solicitudes_adopcion.adopcion.seguimientos"
            }
          }
        },
        destinatario: {
          bsonType: "object",
          required: ["tipo"],
          properties: {
            tipo: {
              enum: ["ADMINISTRADOR", "ADOPTANTE"]
            },
            id_administrador: { bsonType: "int", minimum: 1 },
            id_adoptante: { bsonType: "int", minimum: 1, description: "Referencia a adoptantes" },
            correo: { bsonType: "string", pattern: "^[^@]+@[^@]+$" },
            telefono: { bsonType: "string", pattern: "^9[0-9]{8}$" },
            asunto: { bsonType: "string" },
            plantilla: { bsonType: "string" }
          }
        },
        intentos: {
          bsonType: "array",
          maxItems: 5,
          items: {
            bsonType: "object",
            required: ["numero", "fecha", "estado"],
            properties: {
              numero: { bsonType: "int", minimum: 1 },
              fecha: { bsonType: "date" },
              estado: {
                enum: ["ENTREGADO", "FALLIDO", "REBOTADO"]
              },
              proveedor: { bsonType: "string" },
              codigo_respuesta: { bsonType: "int" },
              detalle: { bsonType: "string" }
            }
          }
        },
        lectura: {
          bsonType: "object",
          properties: {
            leido: { bsonType: "bool" },
            fecha_lectura: { bsonType: "date" }
          }
        }
      }
    } },
  validationLevel: "strict",
  validationAction: "error"
});
tdb.alertas.createIndex({ estado: 1, fecha_programada: 1 }, { name: "ix_alerta_estado_fecha" });

printjson(tdb.getCollectionInfos({ name: "alertas" })[0].options);
