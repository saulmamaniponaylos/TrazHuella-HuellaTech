// TrazHuella - colección solicitudes_adopcion: validador $jsonSchema e índices
const tdb = db.getSiblingDB("trazhuella");

tdb.solicitudes_adopcion.drop();

// solicitudes_adopcion: solicitud con evaluación, adopción y seguimientos
tdb.createCollection("solicitudes_adopcion", {
  validator: { $jsonSchema: {
      bsonType: "object",
      title: "Solicitud con evaluación, adopción y seguimientos",
      required: ["_id", "id_animal", "id_adoptante", "fecha_solicitud", "estado"],
      properties: {
        _id: { bsonType: "int", minimum: 1, description: "PK de solicitud_adopcion" },
        id_animal: { bsonType: "int", minimum: 1, description: "Referencia a animales" },
        id_adoptante: { bsonType: "int", minimum: 1, description: "Referencia a adoptantes" },
        id_administrador_evaluador: {
          bsonType: "int",
          minimum: 1,
          description: "Referencia a albergues.administradores"
        },
        fecha_solicitud: { bsonType: "date" },
        estado: {
          enum: ["PENDIENTE", "EN_EVALUACION", "APROBADA", "RECHAZADA", "CANCELADA"]
        },
        motivo: { bsonType: "string" },
        fecha_resolucion: { bsonType: "date" },
        evaluacion: {
          bsonType: "object",
          required: ["puntaje", "resultado"],
          properties: {
            vivienda: {
              bsonType: "object",
              required: ["tipo"],
              properties: {
                tipo: {
                  enum: ["CASA_CON_JARDIN", "CASA_SIN_JARDIN", "DEPARTAMENTO"]
                },
                propia: { bsonType: "bool" },
                metros_cuadrados: { bsonType: "int", minimum: 10 },
                personas: { bsonType: "int", minimum: 1 }
              }
            },
            experiencia: {
              bsonType: "object",
              properties: {
                tuvo_mascotas: { bsonType: "bool" },
                mascotas_actuales: {
                  bsonType: "array",
                  items: {
                    bsonType: "object",
                    required: ["especie", "cantidad"],
                    properties: {
                      especie: { bsonType: "string" },
                      cantidad: { bsonType: "int", minimum: 1 }
                    }
                  }
                }
              }
            },
            referencias: {
              bsonType: "array",
              maxItems: 3,
              items: {
                bsonType: "object",
                required: ["nombre", "relacion"],
                properties: {
                  nombre: { bsonType: "string" },
                  relacion: {
                    enum: ["FAMILIAR", "AMIGO", "VECINO", "VETERINARIO", "OTRO"]
                  },
                  telefono: { bsonType: "string", pattern: "^9[0-9]{8}$" }
                }
              }
            },
            checklist: {
              bsonType: "array",
              items: {
                bsonType: "object",
                required: ["item", "cumple"],
                properties: {
                  item: { bsonType: "string" },
                  cumple: { bsonType: "bool" }
                }
              }
            },
            puntaje: { bsonType: "int", minimum: 0, maximum: 100 },
            resultado: {
              enum: ["APTO", "OBSERVADO", "NO_APTO"]
            },
            observaciones: { bsonType: "string" }
          }
        },
        adopcion: {
          bsonType: "object",
          required: ["id_adopcion", "fecha_adopcion", "numero_contrato", "estado"],
          properties: {
            id_adopcion: { bsonType: "int", minimum: 1 },
            fecha_adopcion: { bsonType: "date" },
            fecha_entrega: { bsonType: "date" },
            numero_contrato: { bsonType: "string", pattern: "^CT-[0-9]{4}-[0-9]{4}$" },
            estado: {
              enum: ["VIGENTE", "DEVUELTA", "REVOCADA"]
            },
            seguimientos: {
              bsonType: "array",
              items: {
                bsonType: "object",
                required: ["id_seguimiento", "fecha_programada", "estado"],
                properties: {
                  id_seguimiento: { bsonType: "int", minimum: 1 },
                  fecha_programada: { bsonType: "date" },
                  fecha_reporte: { bsonType: "date" },
                  estado: {
                    enum: ["PENDIENTE", "COMPLETADO", "VENCIDO"]
                  },
                  estado_salud: {
                    enum: ["EXCELENTE", "BUENO", "REGULAR", "MALO"]
                  },
                  puntaje_bienestar: { bsonType: "int", minimum: 1, maximum: 5 },
                  observaciones: { bsonType: "string" },
                  encuesta: {
                    bsonType: "object",
                    required: ["version_formulario", "respuestas"],
                    properties: {
                      version_formulario: { bsonType: "int", minimum: 1 },
                      respuestas: {
                        bsonType: "array",
                        minItems: 1,
                        items: {
                          bsonType: "object",
                          required: ["clave", "tipo", "valor"],
                          properties: {
                            clave: { bsonType: "string" },
                            pregunta: { bsonType: "string" },
                            tipo: {
                              enum: ["SI_NO", "ESCALA", "TEXTO", "OPCION"]
                            },
                            valor: {
                              bsonType: ["string", "int"]
                            }
                          }
                        }
                      },
                      fotos: {
                        bsonType: "array",
                        maxItems: 10,
                        items: { bsonType: "string", pattern: "^https://" }
                      }
                    }
                  }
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
tdb.solicitudes_adopcion.createIndex({ id_animal: 1, estado: 1 }, { name: "ix_solicitud_animal_estado" });
tdb.solicitudes_adopcion.createIndex({ "adopcion.seguimientos.id_seguimiento": 1 }, { name: "ix_solicitud_seguimiento" });

printjson(tdb.getCollectionInfos({ name: "solicitudes_adopcion" })[0].options);
