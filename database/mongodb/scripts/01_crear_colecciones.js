// TrazHuella: creación de las 13 colecciones con validación $jsonSchema e índices
const tdb = db.getSiblingDB("trazhuella");

// se eliminan las colecciones previas para empezar desde cero
tdb.getCollectionNames().forEach(c => tdb.getCollection(c).drop());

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

// alertas: alerta con su origen, destinatario e intentos de envío
tdb.createCollection("alertas", {
  validator: { $jsonSchema: {
      bsonType: "object",
      title: "Alerta con su origen, destinatario e intentos de envío",
      required: ["_id", "tipo", "canal", "mensaje", "fecha_programada", "estado", "origen", "destinatario"],
      properties: {
        _id: { bsonType: "int", minimum: 1, description: "PK de alerta" },
        tipo: {
          enum: ["VACUNACION", "CONTROL_MEDICO", "SEGUIMIENTO_POST_ADOPCION", "OTRO"]
        },
        canal: {
          enum: ["EMAIL", "WHATSAPP", "SMS", "SISTEMA"]
        },
        mensaje: { bsonType: "string", maxLength: 300 },
        fecha_programada: { bsonType: "date" },
        fecha_envio: { bsonType: "date" },
        estado: {
          enum: ["PENDIENTE", "ENVIADA", "ATENDIDA", "CANCELADA"]
        },
        origen: {
          bsonType: "object",
          required: ["tipo"],
          properties: {
            tipo: {
              enum: ["TRATAMIENTO", "SEGUIMIENTO"]
            },
            id_tratamiento: {
              bsonType: "int",
              minimum: 1,
              description: "Referencia a atenciones.diagnosticos.tratamientos"
            },
            id_seguimiento: {
              bsonType: "int",
              minimum: 1,
              description: "Referencia a solicitudes_adopcion.adopcion.seguimientos"
            }
          }
        },
        destinatario: {
          bsonType: "object",
          required: ["tipo"],
          properties: {
            tipo: {
              enum: ["ADMINISTRADOR", "ADOPTANTE"]
            },
            id_administrador: { bsonType: "int", minimum: 1 },
            id_adoptante: { bsonType: "int", minimum: 1, description: "Referencia a adoptantes" },
            correo: { bsonType: "string", pattern: "^[^@]+@[^@]+$" },
            telefono: { bsonType: "string", pattern: "^9[0-9]{8}$" },
            asunto: { bsonType: "string" },
            plantilla: { bsonType: "string" }
          }
        },
        intentos: {
          bsonType: "array",
          maxItems: 5,
          items: {
            bsonType: "object",
            required: ["numero", "fecha", "estado"],
            properties: {
              numero: { bsonType: "int", minimum: 1 },
              fecha: { bsonType: "date" },
              estado: {
                enum: ["ENTREGADO", "FALLIDO", "REBOTADO"]
              },
              proveedor: { bsonType: "string" },
              codigo_respuesta: { bsonType: "int" },
              detalle: { bsonType: "string" }
            }
          }
        },
        lectura: {
          bsonType: "object",
          properties: {
            leido: { bsonType: "bool" },
            fecha_lectura: { bsonType: "date" }
          }
        }
      }
    } },
  validationLevel: "strict",
  validationAction: "error"
});
tdb.alertas.createIndex({ estado: 1, fecha_programada: 1 }, { name: "ix_alerta_estado_fecha" });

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

// gastos: gasto de un albergue con su comprobante
tdb.createCollection("gastos", {
  validator: { $jsonSchema: {
      bsonType: "object",
      title: "Gasto de un albergue con su comprobante",
      required: ["_id", "id_albergue", "id_administrador_registro", "fecha", "categoria", "monto", "comprobante"],
      properties: {
        _id: { bsonType: "int", minimum: 1, description: "PK de gasto" },
        id_albergue: { bsonType: "int", minimum: 1, description: "Referencia a albergues" },
        id_administrador_registro: {
          bsonType: "int",
          minimum: 1,
          description: "Referencia a albergues.administradores"
        },
        fecha: { bsonType: "date" },
        categoria: {
          enum: ["ALIMENTO", "MEDICINA", "SERVICIOS", "ALQUILER", "LIMPIEZA", "OTROS"]
        },
        descripcion: { bsonType: "string", maxLength: 200 },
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
        }
      }
    } },
  validationLevel: "strict",
  validationAction: "error"
});
tdb.gastos.createIndex({ id_albergue: 1, fecha: -1 }, { name: "ix_gasto_albergue_fecha" });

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

// bitacora_auditoria: registro de auditoría de cambios
tdb.createCollection("bitacora_auditoria", {
  validator: { $jsonSchema: {
      bsonType: "object",
      title: "Registro de auditoría de cambios",
      required: ["_id", "id_administrador", "tabla_afectada", "id_registro", "accion", "fecha_hora"],
      properties: {
        _id: { bsonType: "int", minimum: 1, description: "PK de bitacora_auditoria" },
        id_administrador: {
          bsonType: "int",
          minimum: 1,
          description: "Referencia a albergues.administradores"
        },
        tabla_afectada: { bsonType: "string", maxLength: 50 },
        id_registro: { bsonType: "int", minimum: 1 },
        accion: {
          enum: ["INSERT", "UPDATE", "DELETE"]
        },
        fecha_hora: { bsonType: "date" },
        detalle: { bsonType: "string", maxLength: 255 }
      }
    } },
  validationLevel: "strict",
  validationAction: "error"
});
tdb.bitacora_auditoria.createIndex({ tabla_afectada: 1, fecha_hora: -1 }, { name: "ix_bitacora_tabla_fecha" });

print("Colecciones creadas: " + tdb.getCollectionNames().sort().join(", "));
