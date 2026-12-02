// TrazHuella - colección reportes: validador $jsonSchema e índices
const tdb = db.getSiblingDB("trazhuella");

tdb.reportes.drop();

// reportes: reporte de transparencia con sus gastos y su publicación
tdb.createCollection("reportes", {
  validator: { $jsonSchema: {
      bsonType: "object",
      title: "Reporte de transparencia con sus gastos y su publicación",
      required: ["_id", "id_albergue", "fecha", "periodo_inicio", "periodo_fin", "gastos"],
      properties: {
        _id: { bsonType: "int", minimum: 1, description: "PK de reporte" },
        id_albergue: { bsonType: "int", minimum: 1, description: "Referencia a albergues" },
        id_donante: { bsonType: "int", minimum: 1, description: "Referencia a donantes" },
        fecha: { bsonType: "date" },
        periodo_inicio: { bsonType: "date" },
        periodo_fin: { bsonType: "date" },
        observacion: { bsonType: "string", maxLength: 500 },
        gastos: {
          bsonType: "array",
          items: { bsonType: "int", minimum: 1, description: "Referencia a gastos" }
        },
        publicacion: {
          bsonType: "object",
          required: ["estado"],
          properties: {
            estado: {
              enum: ["BORRADOR", "PUBLICADO", "ARCHIVADO"]
            },
            fecha: { bsonType: "date" },
            canales: {
              bsonType: "array",
              items: {
                enum: ["WEB", "FACEBOOK", "INSTAGRAM", "CORREO"]
              }
            },
            interacciones: {
              bsonType: "object",
              properties: {
                vistas: { bsonType: "int", minimum: 0 },
                descargas: { bsonType: "int", minimum: 0 },
                compartidos: { bsonType: "int", minimum: 0 }
              }
            },
            comentarios: {
              bsonType: "array",
              items: {
                bsonType: "object",
                required: ["autor", "texto", "fecha"],
                properties: {
                  autor: {
                    enum: ["DONANTE", "PUBLICO", "ADMINISTRADOR"]
                  },
                  id_donante: { bsonType: "int", minimum: 1 },
                  texto: { bsonType: "string", maxLength: 500 },
                  fecha: { bsonType: "date" },
                  respondido: { bsonType: "bool" }
                }
              }
            },
            evidencias: {
              bsonType: "array",
              items: {
                bsonType: "object",
                required: ["id_gasto", "tipo", "url"],
                properties: {
                  id_gasto: { bsonType: "int", minimum: 1 },
                  tipo: {
                    enum: ["FOTO_COMPRA", "COMPROBANTE_ESCANEADO", "FOTO_USO"]
                  },
                  url: { bsonType: "string", pattern: "^https://" }
                }
              }
            }
          }
        }
      }
    } },
  validationLevel: "strict",
  validationAction: "error"
});
tdb.reportes.createIndex({ id_albergue: 1, periodo_inicio: 1 }, { name: "ix_reporte_albergue_periodo" });

printjson(tdb.getCollectionInfos({ name: "reportes" })[0].options);
