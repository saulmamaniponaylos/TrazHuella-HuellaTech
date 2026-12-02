// TrazHuella - colección albergues: validador $jsonSchema e índices
const tdb = db.getSiblingDB("trazhuella");

tdb.albergues.drop();

// albergues: albergue con sus administradores y convenios con clínicas
tdb.createCollection("albergues", {
  validator: { $jsonSchema: {
      bsonType: "object",
      title: "Albergue con sus administradores y convenios con clínicas",
      required: ["_id", "nombre", "direccion", "distrito", "estado", "administradores"],
      properties: {
        _id: { bsonType: "int", minimum: 1, description: "PK de albergue" },
        nombre: { bsonType: "string", maxLength: 120 },
        direccion: { bsonType: "string" },
        distrito: { bsonType: "string" },
        telefono: { bsonType: "string", pattern: "^[0-9]{7,9}$" },
        correo: { bsonType: "string", pattern: "^[^@]+@[^@]+$" },
        estado: {
          enum: ["ACTIVO", "INACTIVO", "CLAUSURADO"]
        },
        administradores: {
          bsonType: "array",
          minItems: 1,
          items: {
            bsonType: "object",
            required: ["id_administrador", "documento_identidad", "nombres", "apellidos"],
            properties: {
              id_administrador: { bsonType: "int", minimum: 1 },
              documento_identidad: { bsonType: "string", pattern: "^[0-9]{8}$" },
              nombres: { bsonType: "string" },
              apellidos: { bsonType: "string" },
              correo: { bsonType: "string", pattern: "^[^@]+@[^@]+$" },
              telefono: { bsonType: "string", pattern: "^9[0-9]{8}$" },
              fecha_registro: { bsonType: "date" }
            }
          }
        },
        convenios_clinica: {
          bsonType: "array",
          items: {
            bsonType: "object",
            required: ["id_clinica", "fecha_convenio"],
            properties: {
              id_clinica: { bsonType: "int", minimum: 1, description: "Referencia a clinicas" },
              fecha_convenio: { bsonType: "date" }
            }
          }
        }
      }
    } },
  validationLevel: "strict",
  validationAction: "error"
});
tdb.albergues.createIndex({ "administradores.id_administrador": 1 }, { name: "ux_albergue_administrador", unique: true });
tdb.albergues.createIndex({ distrito: 1 }, { name: "ix_albergue_distrito" });

printjson(tdb.getCollectionInfos({ name: "albergues" })[0].options);
