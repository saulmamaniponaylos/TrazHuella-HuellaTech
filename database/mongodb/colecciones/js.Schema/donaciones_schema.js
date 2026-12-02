// TrazHuella - colección donaciones: validador $jsonSchema e índices
const tdb = db.getSiblingDB("trazhuella");

tdb.donaciones.drop();

// donaciones: donación con comprobante y detalle de bienes
tdb.createCollection("donaciones", {
  validator: { $jsonSchema: {
      bsonType: "object",
      title: "Donación con comprobante y detalle de bienes",
      required: ["_id", "id_albergue", "id_donante", "fecha", "tipo"],
      properties: {
        _id: { bsonType: "int", minimum: 1, description: "PK de donacion" },
        id_albergue: { bsonType: "int", minimum: 1, description: "Referencia a albergues" },
        id_donante: { bsonType: "int", minimum: 1, description: "Referencia a donantes" },
        fecha: { bsonType: "date" },
        tipo: {
          enum: ["MONETARIA", "ESPECIE"]
        },
        medio_pago: {
          enum: ["BANCARIO_DIGITAL", "BILLETERA_DIGITAL", "EFECTIVO", "DEPOSITO"]
        },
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
        },
        detalles: {
          bsonType: "array",
          items: {
            bsonType: "object",
            required: ["id_detalle", "descripcion_bien", "cantidad", "unidad"],
            properties: {
              id_detalle: { bsonType: "int", minimum: 1 },
              descripcion_bien: { bsonType: "string" },
              cantidad: { bsonType: "double", minimum: 0 },
              unidad: { bsonType: "string" }
            }
          }
        }
      }
    } },
  validationLevel: "strict",
  validationAction: "error"
});
tdb.donaciones.createIndex({ id_albergue: 1, fecha: -1 }, { name: "ix_donacion_albergue_fecha" });
tdb.donaciones.createIndex({ id_donante: 1 }, { name: "ix_donacion_donante" });

printjson(tdb.getCollectionInfos({ name: "donaciones" })[0].options);
