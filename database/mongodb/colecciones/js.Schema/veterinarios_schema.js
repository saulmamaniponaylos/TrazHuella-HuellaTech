// TrazHuella - colección veterinarios: validador $jsonSchema e índices
const tdb = db.getSiblingDB("trazhuella");

tdb.veterinarios.drop();

// veterinarios: veterinario con especialidades y afiliaciones a clínicas
tdb.createCollection("veterinarios", {
  validator: { $jsonSchema: {
      bsonType: "object",
      title: "Veterinario con especialidades y afiliaciones a clínicas",
      required: ["_id", "documento_identidad", "nombres", "apellidos", "colegiatura"],
      properties: {
        _id: { bsonType: "int", minimum: 1, description: "PK de veterinario" },
        documento_identidad: { bsonType: "string", pattern: "^[0-9]{8}$" },
        nombres: { bsonType: "string" },
        apellidos: { bsonType: "string" },
        correo: { bsonType: "string", pattern: "^[^@]+@[^@]+$" },
        telefono: { bsonType: "string", pattern: "^9[0-9]{8}$" },
        colegiatura: { bsonType: "string", pattern: "^CMVP-[0-9]{5}$" },
        especialidades: {
          bsonType: "array",
          items: {
            bsonType: "object",
            required: ["id_especialidad", "nombre"],
            properties: {
              id_especialidad: { bsonType: "int", minimum: 1 },
              nombre: { bsonType: "string" },
              fecha_acreditacion: { bsonType: "date" }
            }
          }
        },
        afiliaciones: {
          bsonType: "array",
          items: {
            bsonType: "object",
            required: ["id_clinica", "fecha_inicio"],
            properties: {
              id_clinica: { bsonType: "int", minimum: 1, description: "Referencia a clinicas" },
              fecha_inicio: { bsonType: "date" },
              fecha_fin: { bsonType: "date" }
            }
          }
        }
      }
    } },
  validationLevel: "strict",
  validationAction: "error"
});
tdb.veterinarios.createIndex({ colegiatura: 1 }, { name: "ux_veterinario_colegiatura", unique: true });
tdb.veterinarios.createIndex({ "afiliaciones.id_clinica": 1 }, { name: "ix_veterinario_clinica" });

printjson(tdb.getCollectionInfos({ name: "veterinarios" })[0].options);
