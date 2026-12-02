// TrazHuella - colección clinicas: validador $jsonSchema e índices
const tdb = db.getSiblingDB("trazhuella");

tdb.clinicas.drop();

// clinicas: clínica veterinaria aliada
tdb.createCollection("clinicas", {
  validator: { $jsonSchema: {
      bsonType: "object",
      title: "Clínica veterinaria aliada",
      required: ["_id", "nombre", "direccion", "distrito"],
      properties: {
        _id: { bsonType: "int", minimum: 1, description: "PK de clinica_veterinaria" },
        nombre: { bsonType: "string" },
        direccion: { bsonType: "string" },
        distrito: { bsonType: "string" },
        telefono: { bsonType: "string", pattern: "^[0-9]{7,9}$" },
        correo: { bsonType: "string", pattern: "^[^@]+@[^@]+$" }
      }
    } },
  validationLevel: "strict",
  validationAction: "error"
});
tdb.clinicas.createIndex({ distrito: 1 }, { name: "ix_clinica_distrito" });

printjson(tdb.getCollectionInfos({ name: "clinicas" })[0].options);
