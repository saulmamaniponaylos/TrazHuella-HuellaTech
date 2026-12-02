// TrazHuella - colección atenciones: validador $jsonSchema e índices
const tdb = db.getSiblingDB("trazhuella");

tdb.atenciones.drop();

// atenciones: atención veterinaria con triaje, exámenes, diagnósticos y tratamientos
tdb.createCollection("atenciones", {
  validator: { $jsonSchema: {
      bsonType: "object",
      title: "Atención veterinaria con triaje, exámenes, diagnósticos y tratamientos",
      required: ["_id", "id_animal", "id_clinica", "id_veterinario", "fecha", "motivo", "diagnosticos"],
      properties: {
        _id: { bsonType: "int", minimum: 1, description: "PK de atencion_veterinaria" },
        id_animal: { bsonType: "int", minimum: 1, description: "Referencia a animales" },
        id_clinica: { bsonType: "int", minimum: 1, description: "Referencia a clinicas" },
        id_veterinario: { bsonType: "int", minimum: 1, description: "Referencia a veterinarios" },
        fecha: { bsonType: "date" },
        motivo: { bsonType: "string", maxLength: 500 },
        peso_kg: { bsonType: "double", minimum: 0 },
        triaje: {
          bsonType: "object",
          required: ["temperatura_c"],
          properties: {
            temperatura_c: { bsonType: "double", minimum: 30, maximum: 45 },
            frecuencia_cardiaca: { bsonType: "int", minimum: 20, maximum: 300 },
            frecuencia_respiratoria: { bsonType: "int", minimum: 5, maximum: 100 },
            peso_kg: { bsonType: "double", minimum: 0 },
            condicion_corporal: { bsonType: "int", minimum: 1, maximum: 9 },
            mucosas: {
              enum: ["ROSADAS", "PALIDAS", "CONGESTIVAS", "CIANOTICAS", "ICTERICAS"]
            }
          }
        },
        examenes: {
          bsonType: "array",
          items: {
            bsonType: "object",
            required: ["tipo", "resultado"],
            properties: {
              tipo: {
                enum: [
                  "HEMOGRAMA",
                  "BIOQUIMICA",
                  "COPROPARASITOLOGICO",
                  "RADIOGRAFIA",
                  "ECOGRAFIA",
                  "RASPADO_CUTANEO",
                  "OTRO"
                ]
              },
              resultado: { bsonType: "string" },
              fecha: { bsonType: "date" },
              archivo_url: { bsonType: "string", pattern: "^https://" }
            }
          }
        },
        adjuntos: {
          bsonType: "array",
          maxItems: 20,
          items: {
            bsonType: "object",
            required: ["tipo", "url"],
            properties: {
              tipo: {
                enum: ["FOTO", "IMAGEN_DIAGNOSTICA", "RECETA", "OTRO"]
              },
              url: { bsonType: "string", pattern: "^https://" },
              descripcion: { bsonType: "string" }
            }
          }
        },
        diagnosticos: {
          bsonType: "array",
          minItems: 1,
          items: {
            bsonType: "object",
            required: ["id_diagnostico", "descripcion", "fecha"],
            properties: {
              id_diagnostico: { bsonType: "int", minimum: 1 },
              descripcion: { bsonType: "string" },
              fecha: { bsonType: "date" },
              observaciones: { bsonType: "string" },
              tratamientos: {
                bsonType: "array",
                items: {
                  bsonType: "object",
                  required: ["id_tratamiento", "tipo", "fecha_inicio"],
                  properties: {
                    id_tratamiento: { bsonType: "int", minimum: 1 },
                    tipo: {
                      enum: ["VACUNA", "DESPARASITACION", "ESTERILIZACION", "MEDICACION", "CIRUGIA", "OTRO"]
                    },
                    medicamento: { bsonType: "string" },
                    motivo: { bsonType: "string" },
                    indicaciones: { bsonType: "string" },
                    fecha_inicio: { bsonType: "date" },
                    fecha_fin: { bsonType: "date" },
                    fecha_proximo_control: { bsonType: "date" }
                  }
                }
              }
            }
          }
        },
        observaciones: { bsonType: "string" }
      }
    } },
  validationLevel: "strict",
  validationAction: "error"
});
tdb.atenciones.createIndex({ id_animal: 1, fecha: -1 }, { name: "ix_atencion_animal_fecha" });
tdb.atenciones.createIndex({ "diagnosticos.tratamientos.id_tratamiento": 1 }, { name: "ix_atencion_tratamiento" });

printjson(tdb.getCollectionInfos({ name: "atenciones" })[0].options);
