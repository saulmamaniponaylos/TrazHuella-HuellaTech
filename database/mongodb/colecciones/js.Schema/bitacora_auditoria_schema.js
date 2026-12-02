// TrazHuella - colección bitacora_auditoria: validador $jsonSchema e índices
const tdb = db.getSiblingDB("trazhuella");

tdb.bitacora_auditoria.drop();

// bitacora_auditoria: registro de auditoría de cambios
tdb.createCollection("bitacora_auditoria", {
  validator: { $jsonSchema: {
      bsonType: "object",
      title: "Registro de auditoría de cambios",
      required: ["_id", "id_administrador", "tabla_afectada", "id_registro", "accion", "fecha_hora"],
      properties: {
        _id: { bsonType: "int", minimum: 1, description: "PK de bitacora_auditoria" },
        id_administrador: {
          bsonType: "int",
          minimum: 1,
          description: "Referencia a albergues.administradores"
        },
        tabla_afectada: { bsonType: "string", maxLength: 50 },
        id_registro: { bsonType: "int", minimum: 1 },
        accion: {
          enum: ["INSERT", "UPDATE", "DELETE"]
        },
        fecha_hora: { bsonType: "date" },
        detalle: { bsonType: "string", maxLength: 255 }
      }
    } },
  validationLevel: "strict",
  validationAction: "error"
});
tdb.bitacora_auditoria.createIndex({ tabla_afectada: 1, fecha_hora: -1 }, { name: "ix_bitacora_tabla_fecha" });

printjson(tdb.getCollectionInfos({ name: "bitacora_auditoria" })[0].options);
