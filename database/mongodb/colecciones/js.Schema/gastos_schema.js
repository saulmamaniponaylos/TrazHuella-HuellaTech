// TrazHuella - colección gastos: validador $jsonSchema e índices
const tdb = db.getSiblingDB("trazhuella");

tdb.gastos.drop();

// gastos: gasto de un albergue con su comprobante
tdb.createCollection("gastos", {
  validator: { $jsonSchema: {
      bsonType: "object",
      title: "Gasto de un albergue con su comprobante",
      required: ["_id", "id_albergue", "id_administrador_registro", "fecha", "categoria", "monto", "comprobante"],
      properties: {
        _id: { bsonType: "int", minimum: 1, description: "PK de gasto" },
        id_albergue: { bsonType: "int", minimum: 1, description: "Referencia a albergues" },
        id_administrador_registro: {
          bsonType: "int",
          minimum: 1,
          description: "Referencia a albergues.administradores"
        },
        fecha: { bsonType: "date" },
        categoria: {
          enum: ["ALIMENTO", "MEDICINA", "SERVICIOS", "ALQUILER", "LIMPIEZA", "OTROS"]
        },
        descripcion: { bsonType: "string", maxLength: 200 },
        monto: { bsonType: "double", minimum: 0 },
        comprobante: {
          bsonType: "object",
          required: ["id_comprobante", "tipo", "numero", "fecha_emision"],
          properties: {
            id_comprobante: { bsonType: "int", minimum: 1 },
            tipo: {
              enum: ["BOLETA", "FACTURA", "RECIBO", "VOUCHER", "OTRO"]
            },
            numero: { bsonType: "string" },
            fecha_emision: { bsonType: "date" },
            monto: { bsonType: "double", minimum: 0 },
            archivo_url: { bsonType: "string", pattern: "^https://" }
          }
        }
      }
    } },
  validationLevel: "strict",
  validationAction: "error"
});
tdb.gastos.createIndex({ id_albergue: 1, fecha: -1 }, { name: "ix_gasto_albergue_fecha" });

printjson(tdb.getCollectionInfos({ name: "gastos" })[0].options);
