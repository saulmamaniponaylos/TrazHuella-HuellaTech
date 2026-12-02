// TrazHuella - colección animales: validador $jsonSchema e índices
const tdb = db.getSiblingDB("trazhuella");

tdb.animales.drop();

// animales: animal con especie, raza y perfil público de adopción
tdb.createCollection("animales", {
  validator: { $jsonSchema: {
      bsonType: "object",
      title: "Animal con especie, raza y perfil público de adopción",
      required: ["_id", "id_albergue", "nombre", "especie", "raza", "sexo", "estado", "fecha_ingreso"],
      properties: {
        _id: { bsonType: "int", minimum: 1, description: "PK de animal" },
        id_albergue: { bsonType: "int", minimum: 1, description: "Referencia a albergues" },
        id_administrador_registro: {
          bsonType: "int",
          minimum: 1,
          description: "Referencia a albergues.administradores"
        },
        nombre: { bsonType: "string", maxLength: 60 },
        especie: {
          bsonType: "object",
          required: ["id_especie", "nombre"],
          properties: {
            id_especie: { bsonType: "int", minimum: 1 },
            nombre: { bsonType: "string" }
          }
        },
        raza: {
          bsonType: "object",
          required: ["id_raza", "nombre"],
          properties: {
            id_raza: { bsonType: "int", minimum: 1 },
            nombre: { bsonType: "string" }
          }
        },
        fecha_nacimiento: { bsonType: "date" },
        sexo: {
          enum: ["M", "H"]
        },
        tamanio: {
          enum: ["PEQUENO", "MEDIANO", "GRANDE"]
        },
        color: { bsonType: "string" },
        temperamento: { bsonType: "string" },
        peso_kg: { bsonType: "double", minimum: 0 },
        fecha_ingreso: { bsonType: "date" },
        lugar_rescate: { bsonType: "string" },
        estado: {
          enum: ["EN_ALBERGUE", "EN_ADOPCION", "ADOPTADO", "FALLECIDO"]
        },
        perfil_publico: {
          bsonType: "object",
          required: ["publicado"],
          properties: {
            publicado: { bsonType: "bool" },
            historia: { bsonType: "string", maxLength: 2000 },
            fotos: {
              bsonType: "array",
              maxItems: 15,
              items: {
                bsonType: "object",
                required: ["url", "principal"],
                properties: {
                  url: { bsonType: "string", pattern: "^https://" },
                  principal: { bsonType: "bool" },
                  fecha: { bsonType: "date" }
                }
              }
            },
            etiquetas: {
              bsonType: "array",
              items: { bsonType: "string" }
            },
            compatibilidad: {
              bsonType: "object",
              properties: {
                ninos: { bsonType: "bool" },
                perros: { bsonType: "bool" },
                gatos: { bsonType: "bool" },
                departamento: { bsonType: "bool" }
              }
            },
            necesidades_especiales: {
              bsonType: "array",
              items: { bsonType: "string" }
            },
            visitas: { bsonType: "int", minimum: 0 }
          }
        }
      }
    } },
  validationLevel: "strict",
  validationAction: "error"
});
tdb.animales.createIndex({ id_albergue: 1, estado: 1 }, { name: "ix_animal_albergue_estado" });
tdb.animales.createIndex({ "perfil_publico.etiquetas": 1 }, { name: "ix_animal_etiquetas" });

printjson(tdb.getCollectionInfos({ name: "animales" })[0].options);
