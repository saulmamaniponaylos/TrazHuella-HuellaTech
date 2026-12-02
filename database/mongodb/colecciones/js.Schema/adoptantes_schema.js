// TrazHuella - colección adoptantes: validador $jsonSchema e índices
const tdb = db.getSiblingDB("trazhuella");

tdb.adoptantes.drop();

// adoptantes: adoptante o postulante
tdb.createCollection("adoptantes", {
  validator: { $jsonSchema: {
      bsonType: "object",
      title: "Adoptante o postulante",
      required: ["_id", "documento_identidad", "nombres", "apellidos", "correo"],
      properties: {
        _id: { bsonType: "int", minimum: 1, description: "PK de adoptante" },
        documento_identidad: { bsonType: "string", pattern: "^[0-9]{8}$" },
        nombres: { bsonType: "string" },
        apellidos: { bsonType: "string" },
        correo: { bsonType: "string", pattern: "^[^@]+@[^@]+$" },
        telefono: { bsonType: "string", pattern: "^9[0-9]{8}$" },
        distrito: { bsonType: "string" }
      }
    } },
  validationLevel: "strict",
  validationAction: "error"
});
tdb.adoptantes.createIndex({ documento_identidad: 1 }, { name: "ux_adoptante_documento", unique: true });

printjson(tdb.getCollectionInfos({ name: "adoptantes" })[0].options);
