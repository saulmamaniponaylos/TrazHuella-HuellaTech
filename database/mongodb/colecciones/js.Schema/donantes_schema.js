// TrazHuella - colección donantes: validador $jsonSchema e índices
const tdb = db.getSiblingDB("trazhuella");

tdb.donantes.drop();

// donantes: donante persona o empresa
tdb.createCollection("donantes", {
  validator: { $jsonSchema: {
      bsonType: "object",
      title: "Donante persona o empresa",
      required: ["_id", "tipo", "documento_identidad", "nombre", "correo"],
      properties: {
        _id: { bsonType: "int", minimum: 1, description: "PK de donante" },
        tipo: {
          enum: ["PERSONA", "EMPRESA"]
        },
        documento_identidad: { bsonType: "string", pattern: "^[0-9]{8}([0-9]{3})?$" },
        nombre: { bsonType: "string" },
        correo: { bsonType: "string", pattern: "^[^@]+@[^@]+$" },
        telefono: { bsonType: "string", pattern: "^[0-9]{9}$" }
      }
    } },
  validationLevel: "strict",
  validationAction: "error"
});
tdb.donantes.createIndex({ documento_identidad: 1 }, { name: "ux_donante_documento", unique: true });

printjson(tdb.getCollectionInfos({ name: "donantes" })[0].options);
