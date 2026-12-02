// TrazHuella - carga de documentos de la colección solicitudes_adopcion
// Ejecutar después de solicitudes_adopcion_schema.js
const tdb = db.getSiblingDB("trazhuella");

tdb.solicitudes_adopcion.insertMany([
  {
    _id: NumberInt(1),
    id_animal: NumberInt(1),
    id_adoptante: NumberInt(1),
    id_administrador_evaluador: NumberInt(1),
    fecha_solicitud: ISODate("2025-01-08T00:00:00Z"),
    estado: "APROBADA",
    motivo: "Deseo darle un hogar responsable",
    fecha_resolucion: ISODate("2025-01-15T00:00:00Z"),
    evaluacion: {
      vivienda: { tipo: "DEPARTAMENTO", propia: false, metros_cuadrados: NumberInt(75), personas: NumberInt(4) },
      experiencia: { tuvo_mascotas: false },
      referencias: [
        { nombre: "Luis Soto", relacion: "VETERINARIO", telefono: "940432459" }
      ],
      checklist: [
        { item: "Acepta visitas de seguimiento", cumple: true },
        { item: "Todos en casa están de acuerdo", cumple: true },
        { item: "Tiene tiempo para paseos y cuidado", cumple: true },
        { item: "Puede cubrir gastos veterinarios", cumple: false },
        { item: "Vivienda con espacio seguro", cumple: true }
      ],
      puntaje: NumberInt(81),
      resultado: "APTO"
    },
    adopcion: {
      id_adopcion: NumberInt(1),
      fecha_adopcion: ISODate("2025-01-15T00:00:00Z"),
      fecha_entrega: ISODate("2025-01-18T00:00:00Z"),
      numero_contrato: "CT-2025-0001",
      estado: "DEVUELTA",
      seguimientos: [
        {
          id_seguimiento: NumberInt(1),
          fecha_programada: ISODate("2025-02-17T00:00:00Z"),
          fecha_reporte: ISODate("2025-02-19T00:00:00Z"),
          estado: "COMPLETADO",
          estado_salud: "BUENO",
          puntaje_bienestar: NumberInt(4),
          observaciones: "Mascota adaptada al nuevo hogar",
          encuesta: {
            version_formulario: NumberInt(2),
            respuestas: [
              { clave: "alimentacion_adecuada", pregunta: "¿La mascota se alimenta con normalidad?", tipo: "SI_NO", valor: "SI" },
              { clave: "adaptacion_hogar", pregunta: "Del 1 al 5, ¿cómo se adaptó al hogar?", tipo: "ESCALA", valor: NumberInt(4) },
              { clave: "visita_veterinaria", pregunta: "¿Asistió a control veterinario este mes?", tipo: "SI_NO", valor: "SI" },
              { clave: "conducta", pregunta: "Describa la conducta de la mascota", tipo: "TEXTO", valor: "Juguetón y tranquilo con la familia" },
              { clave: "espacio_vivienda", pregunta: "Tipo de espacio donde vive", tipo: "OPCION", valor: "DEPARTAMENTO" }
            ],
            fotos: ["https://storage.huellitas.pe/seguimiento/66a000000000000000000001-1.jpg"]
          }
        }
      ]
    }
  },
  {
    _id: NumberInt(2),
    id_animal: NumberInt(2),
    id_adoptante: NumberInt(2),
    id_administrador_evaluador: NumberInt(2),
    fecha_solicitud: ISODate("2025-01-11T00:00:00Z"),
    estado: "APROBADA",
    motivo: "Deseo darle un hogar responsable",
    fecha_resolucion: ISODate("2025-01-18T00:00:00Z"),
    evaluacion: {
      vivienda: { tipo: "DEPARTAMENTO", propia: false, metros_cuadrados: NumberInt(45), personas: NumberInt(1) },
      experiencia: { tuvo_mascotas: false },
      referencias: [
        { nombre: "Jorge Ríos", relacion: "AMIGO", telefono: "923711300" },
        { nombre: "Luis Soto", relacion: "VETERINARIO", telefono: "936401454" }
      ],
      checklist: [
        { item: "Acepta visitas de seguimiento", cumple: true },
        { item: "Todos en casa están de acuerdo", cumple: true },
        { item: "Tiene tiempo para paseos y cuidado", cumple: false },
        { item: "Puede cubrir gastos veterinarios", cumple: true },
        { item: "Vivienda con espacio seguro", cumple: true }
      ],
      puntaje: NumberInt(82),
      resultado: "APTO"
    },
    adopcion: {
      id_adopcion: NumberInt(2),
      fecha_adopcion: ISODate("2025-01-18T00:00:00Z"),
      fecha_entrega: ISODate("2025-01-21T00:00:00Z"),
      numero_contrato: "CT-2025-0002",
      estado: "REVOCADA",
      seguimientos: [
        {
          id_seguimiento: NumberInt(2),
          fecha_programada: ISODate("2025-02-20T00:00:00Z"),
          fecha_reporte: ISODate("2025-02-22T00:00:00Z"),
          estado: "COMPLETADO",
          estado_salud: "REGULAR",
          puntaje_bienestar: NumberInt(5),
          observaciones: "Mascota adaptada al nuevo hogar",
          encuesta: {
            version_formulario: NumberInt(1),
            respuestas: [
              { clave: "alimentacion_adecuada", pregunta: "¿La mascota se alimenta con normalidad?", tipo: "SI_NO", valor: "SI" },
              { clave: "adaptacion_hogar", pregunta: "Del 1 al 5, ¿cómo se adaptó al hogar?", tipo: "ESCALA", valor: NumberInt(5) },
              { clave: "visita_veterinaria", pregunta: "¿Asistió a control veterinario este mes?", tipo: "SI_NO", valor: "SI" },
              { clave: "conducta", pregunta: "Describa la conducta de la mascota", tipo: "TEXTO", valor: "Juguetón y tranquilo con la familia" }
            ],
            fotos: ["https://storage.huellitas.pe/seguimiento/66a000000000000000000002-1.jpg", "https://storage.huellitas.pe/seguimiento/66a000000000000000000002-2.jpg"]
          }
        }
      ]
    }
  },
  {
    _id: NumberInt(3),
    id_animal: NumberInt(3),
    id_adoptante: NumberInt(3),
    id_administrador_evaluador: NumberInt(3),
    fecha_solicitud: ISODate("2025-01-14T00:00:00Z"),
    estado: "APROBADA",
    motivo: "Deseo darle un hogar responsable",
    fecha_resolucion: ISODate("2025-01-21T00:00:00Z"),
    evaluacion: {
      vivienda: { tipo: "CASA_SIN_JARDIN", propia: false, metros_cuadrados: NumberInt(45), personas: NumberInt(2) },
      experiencia: { tuvo_mascotas: false },
      referencias: [
        { nombre: "Iván Salas", relacion: "AMIGO", telefono: "968240437" }
      ],
      checklist: [
        { item: "Acepta visitas de seguimiento", cumple: true },
        { item: "Todos en casa están de acuerdo", cumple: true },
        { item: "Tiene tiempo para paseos y cuidado", cumple: true },
        { item: "Puede cubrir gastos veterinarios", cumple: false },
        { item: "Vivienda con espacio seguro", cumple: true }
      ],
      puntaje: NumberInt(83),
      resultado: "APTO"
    },
    adopcion: {
      id_adopcion: NumberInt(3),
      fecha_adopcion: ISODate("2025-01-21T00:00:00Z"),
      fecha_entrega: ISODate("2025-01-24T00:00:00Z"),
      numero_contrato: "CT-2025-0003",
      estado: "DEVUELTA",
      seguimientos: [
        {
          id_seguimiento: NumberInt(3),
          fecha_programada: ISODate("2025-02-23T00:00:00Z"),
          fecha_reporte: ISODate("2025-02-25T00:00:00Z"),
          estado: "COMPLETADO",
          estado_salud: "BUENO",
          puntaje_bienestar: NumberInt(3),
          observaciones: "Mascota adaptada al nuevo hogar",
          encuesta: {
            version_formulario: NumberInt(2),
            respuestas: [
              { clave: "alimentacion_adecuada", pregunta: "¿La mascota se alimenta con normalidad?", tipo: "SI_NO", valor: "SI" },
              { clave: "adaptacion_hogar", pregunta: "Del 1 al 5, ¿cómo se adaptó al hogar?", tipo: "ESCALA", valor: NumberInt(3) },
              { clave: "visita_veterinaria", pregunta: "¿Asistió a control veterinario este mes?", tipo: "SI_NO", valor: "SI" },
              { clave: "conducta", pregunta: "Describa la conducta de la mascota", tipo: "TEXTO", valor: "Algo ansioso al quedarse solo" },
              { clave: "espacio_vivienda", pregunta: "Tipo de espacio donde vive", tipo: "OPCION", valor: "CASA_CON_JARDIN" }
            ],
            fotos: []
          }
        }
      ]
    }
  },
  {
    _id: NumberInt(4),
    id_animal: NumberInt(4),
    id_adoptante: NumberInt(4),
    id_administrador_evaluador: NumberInt(4),
    fecha_solicitud: ISODate("2025-01-17T00:00:00Z"),
    estado: "APROBADA",
    motivo: "Deseo darle un hogar responsable",
    fecha_resolucion: ISODate("2025-01-24T00:00:00Z"),
    evaluacion: {
      vivienda: { tipo: "CASA_CON_JARDIN", propia: true, metros_cuadrados: NumberInt(45), personas: NumberInt(1) },
      experiencia: { tuvo_mascotas: false },
      referencias: [
        { nombre: "Carla Peña", relacion: "VETERINARIO", telefono: "998027796" }
      ],
      checklist: [
        { item: "Acepta visitas de seguimiento", cumple: true },
        { item: "Todos en casa están de acuerdo", cumple: false },
        { item: "Tiene tiempo para paseos y cuidado", cumple: false },
        { item: "Puede cubrir gastos veterinarios", cumple: true },
        { item: "Vivienda con espacio seguro", cumple: true }
      ],
      puntaje: NumberInt(74),
      resultado: "OBSERVADO",
      observaciones: "Se aprobó con compromiso de mejorar las condiciones observadas"
    },
    adopcion: {
      id_adopcion: NumberInt(4),
      fecha_adopcion: ISODate("2025-01-24T00:00:00Z"),
      fecha_entrega: ISODate("2025-01-27T00:00:00Z"),
      numero_contrato: "CT-2025-0004",
      estado: "REVOCADA",
      seguimientos: [
        {
          id_seguimiento: NumberInt(4),
          fecha_programada: ISODate("2025-02-26T00:00:00Z"),
          fecha_reporte: ISODate("2025-02-28T00:00:00Z"),
          estado: "COMPLETADO",
          estado_salud: "EXCELENTE",
          puntaje_bienestar: NumberInt(4),
          observaciones: "Mascota adaptada al nuevo hogar",
          encuesta: {
            version_formulario: NumberInt(1),
            respuestas: [
              { clave: "alimentacion_adecuada", pregunta: "¿La mascota se alimenta con normalidad?", tipo: "SI_NO", valor: "SI" },
              { clave: "adaptacion_hogar", pregunta: "Del 1 al 5, ¿cómo se adaptó al hogar?", tipo: "ESCALA", valor: NumberInt(4) },
              { clave: "visita_veterinaria", pregunta: "¿Asistió a control veterinario este mes?", tipo: "SI_NO", valor: "NO" },
              { clave: "conducta", pregunta: "Describa la conducta de la mascota", tipo: "TEXTO", valor: "Juguetón y tranquilo con la familia" }
            ],
            fotos: ["https://storage.huellitas.pe/seguimiento/66a000000000000000000004-1.jpg"]
          }
        }
      ]
    }
  },
  {
    _id: NumberInt(5),
    id_animal: NumberInt(5),
    id_adoptante: NumberInt(5),
    id_administrador_evaluador: NumberInt(5),
    fecha_solicitud: ISODate("2025-01-20T00:00:00Z"),
    estado: "APROBADA",
    motivo: "Deseo darle un hogar responsable",
    fecha_resolucion: ISODate("2025-01-27T00:00:00Z"),
    evaluacion: {
      vivienda: { tipo: "DEPARTAMENTO", propia: true, metros_cuadrados: NumberInt(150), personas: NumberInt(3) },
      experiencia: { tuvo_mascotas: true },
      referencias: [
        { nombre: "Rosa Vega", relacion: "AMIGO", telefono: "938325623" }
      ],
      checklist: [
        { item: "Acepta visitas de seguimiento", cumple: true },
        { item: "Todos en casa están de acuerdo", cumple: true },
        { item: "Tiene tiempo para paseos y cuidado", cumple: true },
        { item: "Puede cubrir gastos veterinarios", cumple: true },
        { item: "Vivienda con espacio seguro", cumple: true }
      ],
      puntaje: NumberInt(96),
      resultado: "APTO"
    },
    adopcion: {
      id_adopcion: NumberInt(5),
      fecha_adopcion: ISODate("2025-01-27T00:00:00Z"),
      fecha_entrega: ISODate("2025-01-30T00:00:00Z"),
      numero_contrato: "CT-2025-0005",
      estado: "DEVUELTA",
      seguimientos: [
        {
          id_seguimiento: NumberInt(5),
          fecha_programada: ISODate("2025-03-01T00:00:00Z"),
          fecha_reporte: ISODate("2025-03-03T00:00:00Z"),
          estado: "COMPLETADO",
          estado_salud: "EXCELENTE",
          puntaje_bienestar: NumberInt(5),
          observaciones: "Mascota adaptada al nuevo hogar",
          encuesta: {
            version_formulario: NumberInt(2),
            respuestas: [
              { clave: "alimentacion_adecuada", pregunta: "¿La mascota se alimenta con normalidad?", tipo: "SI_NO", valor: "SI" },
              { clave: "adaptacion_hogar", pregunta: "Del 1 al 5, ¿cómo se adaptó al hogar?", tipo: "ESCALA", valor: NumberInt(5) },
              { clave: "visita_veterinaria", pregunta: "¿Asistió a control veterinario este mes?", tipo: "SI_NO", valor: "SI" },
              { clave: "conducta", pregunta: "Describa la conducta de la mascota", tipo: "TEXTO", valor: "Juguetón y tranquilo con la familia" },
              { clave: "espacio_vivienda", pregunta: "Tipo de espacio donde vive", tipo: "OPCION", valor: "CASA_SIN_JARDIN" }
            ],
            fotos: ["https://storage.huellitas.pe/seguimiento/66a000000000000000000005-1.jpg", "https://storage.huellitas.pe/seguimiento/66a000000000000000000005-2.jpg"]
          }
        }
      ]
    }
  },
  {
    _id: NumberInt(6),
    id_animal: NumberInt(6),
    id_adoptante: NumberInt(6),
    id_administrador_evaluador: NumberInt(6),
    fecha_solicitud: ISODate("2025-01-23T00:00:00Z"),
    estado: "APROBADA",
    motivo: "Deseo darle un hogar responsable",
    fecha_resolucion: ISODate("2025-01-30T00:00:00Z"),
    evaluacion: {
      vivienda: { tipo: "CASA_SIN_JARDIN", propia: true, metros_cuadrados: NumberInt(90), personas: NumberInt(1) },
      experiencia: { tuvo_mascotas: true },
      referencias: [
        { nombre: "Rosa Vega", relacion: "AMIGO", telefono: "981380338" },
        { nombre: "Carla Peña", relacion: "FAMILIAR", telefono: "969072565" },
        { nombre: "Carla Peña", relacion: "FAMILIAR", telefono: "930106149" }
      ],
      checklist: [
        { item: "Acepta visitas de seguimiento", cumple: true },
        { item: "Todos en casa están de acuerdo", cumple: true },
        { item: "Tiene tiempo para paseos y cuidado", cumple: true },
        { item: "Puede cubrir gastos veterinarios", cumple: true },
        { item: "Vivienda con espacio seguro", cumple: true }
      ],
      puntaje: NumberInt(99),
      resultado: "APTO"
    },
    adopcion: {
      id_adopcion: NumberInt(6),
      fecha_adopcion: ISODate("2025-01-30T00:00:00Z"),
      fecha_entrega: ISODate("2025-02-02T00:00:00Z"),
      numero_contrato: "CT-2025-0006",
      estado: "REVOCADA",
      seguimientos: [
        {
          id_seguimiento: NumberInt(6),
          fecha_programada: ISODate("2025-03-04T00:00:00Z"),
          fecha_reporte: ISODate("2025-03-06T00:00:00Z"),
          estado: "COMPLETADO",
          estado_salud: "BUENO",
          puntaje_bienestar: NumberInt(3),
          observaciones: "Mascota adaptada al nuevo hogar",
          encuesta: {
            version_formulario: NumberInt(1),
            respuestas: [
              { clave: "alimentacion_adecuada", pregunta: "¿La mascota se alimenta con normalidad?", tipo: "SI_NO", valor: "NO" },
              { clave: "adaptacion_hogar", pregunta: "Del 1 al 5, ¿cómo se adaptó al hogar?", tipo: "ESCALA", valor: NumberInt(3) },
              { clave: "visita_veterinaria", pregunta: "¿Asistió a control veterinario este mes?", tipo: "SI_NO", valor: "SI" },
              { clave: "conducta", pregunta: "Describa la conducta de la mascota", tipo: "TEXTO", valor: "Algo ansioso al quedarse solo" }
            ],
            fotos: []
          }
        }
      ]
    }
  },
  {
    _id: NumberInt(7),
    id_animal: NumberInt(7),
    id_adoptante: NumberInt(7),
    id_administrador_evaluador: NumberInt(7),
    fecha_solicitud: ISODate("2025-01-26T00:00:00Z"),
    estado: "APROBADA",
    motivo: "Deseo darle un hogar responsable",
    fecha_resolucion: ISODate("2025-02-02T00:00:00Z"),
    evaluacion: {
      vivienda: { tipo: "DEPARTAMENTO", propia: false, metros_cuadrados: NumberInt(60), personas: NumberInt(4) },
      experiencia: {
        tuvo_mascotas: true,
        mascotas_actuales: [
          { especie: "Perro", cantidad: NumberInt(1) }
        ]
      },
      referencias: [
        { nombre: "Iván Salas", relacion: "FAMILIAR", telefono: "918505221" },
        { nombre: "Iván Salas", relacion: "VECINO", telefono: "992212100" },
        { nombre: "Luis Soto", relacion: "VECINO", telefono: "970712824" }
      ],
      checklist: [
        { item: "Acepta visitas de seguimiento", cumple: true },
        { item: "Todos en casa están de acuerdo", cumple: true },
        { item: "Tiene tiempo para paseos y cuidado", cumple: true },
        { item: "Puede cubrir gastos veterinarios", cumple: true },
        { item: "Vivienda con espacio seguro", cumple: true }
      ],
      puntaje: NumberInt(97),
      resultado: "APTO"
    },
    adopcion: {
      id_adopcion: NumberInt(7),
      fecha_adopcion: ISODate("2025-02-02T00:00:00Z"),
      fecha_entrega: ISODate("2025-02-05T00:00:00Z"),
      numero_contrato: "CT-2025-0007",
      estado: "DEVUELTA",
      seguimientos: [
        {
          id_seguimiento: NumberInt(7),
          fecha_programada: ISODate("2025-03-07T00:00:00Z"),
          fecha_reporte: ISODate("2025-03-09T00:00:00Z"),
          estado: "COMPLETADO",
          estado_salud: "REGULAR",
          puntaje_bienestar: NumberInt(4),
          observaciones: "Mascota adaptada al nuevo hogar",
          encuesta: {
            version_formulario: NumberInt(2),
            respuestas: [
              { clave: "alimentacion_adecuada", pregunta: "¿La mascota se alimenta con normalidad?", tipo: "SI_NO", valor: "SI" },
              { clave: "adaptacion_hogar", pregunta: "Del 1 al 5, ¿cómo se adaptó al hogar?", tipo: "ESCALA", valor: NumberInt(4) },
              { clave: "visita_veterinaria", pregunta: "¿Asistió a control veterinario este mes?", tipo: "SI_NO", valor: "SI" },
              { clave: "conducta", pregunta: "Describa la conducta de la mascota", tipo: "TEXTO", valor: "Juguetón y tranquilo con la familia" },
              { clave: "espacio_vivienda", pregunta: "Tipo de espacio donde vive", tipo: "OPCION", valor: "DEPARTAMENTO" }
            ],
            fotos: ["https://storage.huellitas.pe/seguimiento/66a000000000000000000007-1.jpg"]
          }
        }
      ]
    }
  },
  {
    _id: NumberInt(8),
    id_animal: NumberInt(8),
    id_adoptante: NumberInt(8),
    id_administrador_evaluador: NumberInt(8),
    fecha_solicitud: ISODate("2025-01-29T00:00:00Z"),
    estado: "APROBADA",
    motivo: "Deseo darle un hogar responsable",
    fecha_resolucion: ISODate("2025-02-05T00:00:00Z"),
    evaluacion: {
      vivienda: { tipo: "CASA_CON_JARDIN", propia: true, metros_cuadrados: NumberInt(150), personas: NumberInt(2) },
      experiencia: {
        tuvo_mascotas: true,
        mascotas_actuales: [
          { especie: "Gato", cantidad: NumberInt(1) }
        ]
      },
      referencias: [
        { nombre: "Luis Soto", relacion: "VETERINARIO", telefono: "919814103" },
        { nombre: "Luis Soto", relacion: "VECINO", telefono: "926421523" },
        { nombre: "Carla Peña", relacion: "VECINO", telefono: "929190316" }
      ],
      checklist: [
        { item: "Acepta visitas de seguimiento", cumple: true },
        { item: "Todos en casa están de acuerdo", cumple: true },
        { item: "Tiene tiempo para paseos y cuidado", cumple: true },
        { item: "Puede cubrir gastos veterinarios", cumple: true },
        { item: "Vivienda con espacio seguro", cumple: true }
      ],
      puntaje: NumberInt(98),
      resultado: "APTO"
    },
    adopcion: {
      id_adopcion: NumberInt(8),
      fecha_adopcion: ISODate("2025-02-05T00:00:00Z"),
      fecha_entrega: ISODate("2025-02-08T00:00:00Z"),
      numero_contrato: "CT-2025-0008",
      estado: "REVOCADA",
      seguimientos: [
        {
          id_seguimiento: NumberInt(8),
          fecha_programada: ISODate("2025-03-10T00:00:00Z"),
          fecha_reporte: ISODate("2025-03-12T00:00:00Z"),
          estado: "COMPLETADO",
          estado_salud: "BUENO",
          puntaje_bienestar: NumberInt(5),
          observaciones: "Mascota adaptada al nuevo hogar",
          encuesta: {
            version_formulario: NumberInt(1),
            respuestas: [
              { clave: "alimentacion_adecuada", pregunta: "¿La mascota se alimenta con normalidad?", tipo: "SI_NO", valor: "SI" },
              { clave: "adaptacion_hogar", pregunta: "Del 1 al 5, ¿cómo se adaptó al hogar?", tipo: "ESCALA", valor: NumberInt(5) },
              { clave: "visita_veterinaria", pregunta: "¿Asistió a control veterinario este mes?", tipo: "SI_NO", valor: "NO" },
              { clave: "conducta", pregunta: "Describa la conducta de la mascota", tipo: "TEXTO", valor: "Juguetón y tranquilo con la familia" }
            ],
            fotos: ["https://storage.huellitas.pe/seguimiento/66a000000000000000000008-1.jpg", "https://storage.huellitas.pe/seguimiento/66a000000000000000000008-2.jpg"]
          }
        }
      ]
    }
  },
  {
    _id: NumberInt(9),
    id_animal: NumberInt(9),
    id_adoptante: NumberInt(9),
    id_administrador_evaluador: NumberInt(9),
    fecha_solicitud: ISODate("2025-02-01T00:00:00Z"),
    estado: "APROBADA",
    motivo: "Deseo darle un hogar responsable",
    fecha_resolucion: ISODate("2025-02-08T00:00:00Z"),
    evaluacion: {
      vivienda: { tipo: "CASA_CON_JARDIN", propia: true, metros_cuadrados: NumberInt(45), personas: NumberInt(1) },
      experiencia: { tuvo_mascotas: false },
      referencias: [
        { nombre: "Rosa Vega", relacion: "VECINO", telefono: "966542771" },
        { nombre: "Luis Soto", relacion: "VECINO", telefono: "952751778" },
        { nombre: "Jorge Ríos", relacion: "VECINO", telefono: "912614954" }
      ],
      checklist: [
        { item: "Acepta visitas de seguimiento", cumple: true },
        { item: "Todos en casa están de acuerdo", cumple: true },
        { item: "Tiene tiempo para paseos y cuidado", cumple: true },
        { item: "Puede cubrir gastos veterinarios", cumple: true },
        { item: "Vivienda con espacio seguro", cumple: true }
      ],
      puntaje: NumberInt(92),
      resultado: "APTO"
    },
    adopcion: {
      id_adopcion: NumberInt(9),
      fecha_adopcion: ISODate("2025-02-08T00:00:00Z"),
      fecha_entrega: ISODate("2025-02-11T00:00:00Z"),
      numero_contrato: "CT-2025-0009",
      estado: "DEVUELTA",
      seguimientos: [
        {
          id_seguimiento: NumberInt(9),
          fecha_programada: ISODate("2025-03-13T00:00:00Z"),
          fecha_reporte: ISODate("2025-03-15T00:00:00Z"),
          estado: "COMPLETADO",
          estado_salud: "EXCELENTE",
          puntaje_bienestar: NumberInt(3),
          observaciones: "Mascota adaptada al nuevo hogar",
          encuesta: {
            version_formulario: NumberInt(2),
            respuestas: [
              { clave: "alimentacion_adecuada", pregunta: "¿La mascota se alimenta con normalidad?", tipo: "SI_NO", valor: "SI" },
              { clave: "adaptacion_hogar", pregunta: "Del 1 al 5, ¿cómo se adaptó al hogar?", tipo: "ESCALA", valor: NumberInt(3) },
              { clave: "visita_veterinaria", pregunta: "¿Asistió a control veterinario este mes?", tipo: "SI_NO", valor: "SI" },
              { clave: "conducta", pregunta: "Describa la conducta de la mascota", tipo: "TEXTO", valor: "Algo ansioso al quedarse solo" },
              { clave: "espacio_vivienda", pregunta: "Tipo de espacio donde vive", tipo: "OPCION", valor: "CASA_CON_JARDIN" }
            ],
            fotos: []
          }
        }
      ]
    }
  },
  {
    _id: NumberInt(10),
    id_animal: NumberInt(10),
    id_adoptante: NumberInt(10),
    id_administrador_evaluador: NumberInt(10),
    fecha_solicitud: ISODate("2025-02-04T00:00:00Z"),
    estado: "APROBADA",
    motivo: "Deseo darle un hogar responsable",
    fecha_resolucion: ISODate("2025-02-11T00:00:00Z"),
    evaluacion: {
      vivienda: { tipo: "CASA_CON_JARDIN", propia: false, metros_cuadrados: NumberInt(75), personas: NumberInt(4) },
      experiencia: { tuvo_mascotas: false },
      referencias: [
        { nombre: "Jorge Ríos", relacion: "VECINO", telefono: "946496546" }
      ],
      checklist: [
        { item: "Acepta visitas de seguimiento", cumple: true },
        { item: "Todos en casa están de acuerdo", cumple: true },
        { item: "Tiene tiempo para paseos y cuidado", cumple: true },
        { item: "Puede cubrir gastos veterinarios", cumple: true },
        { item: "Vivienda con espacio seguro", cumple: true }
      ],
      puntaje: NumberInt(95),
      resultado: "APTO"
    },
    adopcion: {
      id_adopcion: NumberInt(10),
      fecha_adopcion: ISODate("2025-02-11T00:00:00Z"),
      fecha_entrega: ISODate("2025-02-14T00:00:00Z"),
      numero_contrato: "CT-2025-0010",
      estado: "REVOCADA",
      seguimientos: [
        {
          id_seguimiento: NumberInt(10),
          fecha_programada: ISODate("2025-03-16T00:00:00Z"),
          fecha_reporte: ISODate("2025-03-18T00:00:00Z"),
          estado: "COMPLETADO",
          estado_salud: "EXCELENTE",
          puntaje_bienestar: NumberInt(4),
          observaciones: "Mascota adaptada al nuevo hogar",
          encuesta: {
            version_formulario: NumberInt(1),
            respuestas: [
              { clave: "alimentacion_adecuada", pregunta: "¿La mascota se alimenta con normalidad?", tipo: "SI_NO", valor: "SI" },
              { clave: "adaptacion_hogar", pregunta: "Del 1 al 5, ¿cómo se adaptó al hogar?", tipo: "ESCALA", valor: NumberInt(4) },
              { clave: "visita_veterinaria", pregunta: "¿Asistió a control veterinario este mes?", tipo: "SI_NO", valor: "SI" },
              { clave: "conducta", pregunta: "Describa la conducta de la mascota", tipo: "TEXTO", valor: "Juguetón y tranquilo con la familia" }
            ],
            fotos: ["https://storage.huellitas.pe/seguimiento/66a000000000000000000010-1.jpg"]
          }
        }
      ]
    }
  },
  {
    _id: NumberInt(11),
    id_animal: NumberInt(11),
    id_adoptante: NumberInt(11),
    id_administrador_evaluador: NumberInt(11),
    fecha_solicitud: ISODate("2025-02-07T00:00:00Z"),
    estado: "APROBADA",
    motivo: "Deseo darle un hogar responsable",
    fecha_resolucion: ISODate("2025-02-14T00:00:00Z"),
    evaluacion: {
      vivienda: { tipo: "CASA_CON_JARDIN", propia: false, metros_cuadrados: NumberInt(45), personas: NumberInt(3) },
      experiencia: { tuvo_mascotas: true },
      referencias: [
        { nombre: "Pedro Cruz", relacion: "FAMILIAR", telefono: "947455108" },
        { nombre: "Ana Torres", relacion: "AMIGO", telefono: "967085086" }
      ],
      checklist: [
        { item: "Acepta visitas de seguimiento", cumple: false },
        { item: "Todos en casa están de acuerdo", cumple: true },
        { item: "Tiene tiempo para paseos y cuidado", cumple: true },
        { item: "Puede cubrir gastos veterinarios", cumple: true },
        { item: "Vivienda con espacio seguro", cumple: true }
      ],
      puntaje: NumberInt(89),
      resultado: "APTO"
    },
    adopcion: {
      id_adopcion: NumberInt(11),
      fecha_adopcion: ISODate("2025-02-14T00:00:00Z"),
      fecha_entrega: ISODate("2025-02-17T00:00:00Z"),
      numero_contrato: "CT-2025-0011",
      estado: "DEVUELTA",
      seguimientos: [
        {
          id_seguimiento: NumberInt(11),
          fecha_programada: ISODate("2025-03-19T00:00:00Z"),
          fecha_reporte: ISODate("2025-03-21T00:00:00Z"),
          estado: "COMPLETADO",
          estado_salud: "BUENO",
          puntaje_bienestar: NumberInt(5),
          observaciones: "Mascota adaptada al nuevo hogar",
          encuesta: {
            version_formulario: NumberInt(2),
            respuestas: [
              { clave: "alimentacion_adecuada", pregunta: "¿La mascota se alimenta con normalidad?", tipo: "SI_NO", valor: "SI" },
              { clave: "adaptacion_hogar", pregunta: "Del 1 al 5, ¿cómo se adaptó al hogar?", tipo: "ESCALA", valor: NumberInt(5) },
              { clave: "visita_veterinaria", pregunta: "¿Asistió a control veterinario este mes?", tipo: "SI_NO", valor: "SI" },
              { clave: "conducta", pregunta: "Describa la conducta de la mascota", tipo: "TEXTO", valor: "Juguetón y tranquilo con la familia" },
              { clave: "espacio_vivienda", pregunta: "Tipo de espacio donde vive", tipo: "OPCION", valor: "CASA_SIN_JARDIN" }
            ],
            fotos: ["https://storage.huellitas.pe/seguimiento/66a000000000000000000011-1.jpg", "https://storage.huellitas.pe/seguimiento/66a000000000000000000011-2.jpg"]
          }
        }
      ]
    }
  },
  {
    _id: NumberInt(12),
    id_animal: NumberInt(12),
    id_adoptante: NumberInt(12),
    id_administrador_evaluador: NumberInt(12),
    fecha_solicitud: ISODate("2025-02-10T00:00:00Z"),
    estado: "APROBADA",
    motivo: "Deseo darle un hogar responsable",
    fecha_resolucion: ISODate("2025-02-17T00:00:00Z"),
    evaluacion: {
      vivienda: { tipo: "CASA_CON_JARDIN", propia: false, metros_cuadrados: NumberInt(75), personas: NumberInt(3) },
      experiencia: {
        tuvo_mascotas: true,
        mascotas_actuales: [
          { especie: "Gato", cantidad: NumberInt(2) }
        ]
      },
      referencias: [
        { nombre: "Carla Peña", relacion: "FAMILIAR", telefono: "980721337" },
        { nombre: "Luis Soto", relacion: "FAMILIAR", telefono: "931669330" },
        { nombre: "María León", relacion: "FAMILIAR", telefono: "934313000" }
      ],
      checklist: [
        { item: "Acepta visitas de seguimiento", cumple: true },
        { item: "Todos en casa están de acuerdo", cumple: true },
        { item: "Tiene tiempo para paseos y cuidado", cumple: true },
        { item: "Puede cubrir gastos veterinarios", cumple: true },
        { item: "Vivienda con espacio seguro", cumple: true }
      ],
      puntaje: NumberInt(99),
      resultado: "APTO"
    },
    adopcion: {
      id_adopcion: NumberInt(12),
      fecha_adopcion: ISODate("2025-02-17T00:00:00Z"),
      fecha_entrega: ISODate("2025-02-20T00:00:00Z"),
      numero_contrato: "CT-2025-0012",
      estado: "REVOCADA",
      seguimientos: [
        {
          id_seguimiento: NumberInt(12),
          fecha_programada: ISODate("2025-03-22T00:00:00Z"),
          fecha_reporte: ISODate("2025-03-24T00:00:00Z"),
          estado: "COMPLETADO",
          estado_salud: "REGULAR",
          puntaje_bienestar: NumberInt(3),
          observaciones: "Mascota adaptada al nuevo hogar",
          encuesta: {
            version_formulario: NumberInt(1),
            respuestas: [
              { clave: "alimentacion_adecuada", pregunta: "¿La mascota se alimenta con normalidad?", tipo: "SI_NO", valor: "NO" },
              { clave: "adaptacion_hogar", pregunta: "Del 1 al 5, ¿cómo se adaptó al hogar?", tipo: "ESCALA", valor: NumberInt(3) },
              { clave: "visita_veterinaria", pregunta: "¿Asistió a control veterinario este mes?", tipo: "SI_NO", valor: "NO" },
              { clave: "conducta", pregunta: "Describa la conducta de la mascota", tipo: "TEXTO", valor: "Algo ansioso al quedarse solo" }
            ],
            fotos: []
          }
        }
      ]
    }
  },
  {
    _id: NumberInt(13),
    id_animal: NumberInt(13),
    id_adoptante: NumberInt(13),
    id_administrador_evaluador: NumberInt(13),
    fecha_solicitud: ISODate("2025-02-13T00:00:00Z"),
    estado: "APROBADA",
    motivo: "Deseo darle un hogar responsable",
    fecha_resolucion: ISODate("2025-02-20T00:00:00Z"),
    evaluacion: {
      vivienda: { tipo: "CASA_CON_JARDIN", propia: true, metros_cuadrados: NumberInt(90), personas: NumberInt(5) },
      experiencia: { tuvo_mascotas: false },
      referencias: [
        { nombre: "Ana Torres", relacion: "FAMILIAR", telefono: "977867728" }
      ],
      checklist: [
        { item: "Acepta visitas de seguimiento", cumple: true },
        { item: "Todos en casa están de acuerdo", cumple: true },
        { item: "Tiene tiempo para paseos y cuidado", cumple: true },
        { item: "Puede cubrir gastos veterinarios", cumple: false },
        { item: "Vivienda con espacio seguro", cumple: true }
      ],
      puntaje: NumberInt(85),
      resultado: "APTO"
    },
    adopcion: {
      id_adopcion: NumberInt(13),
      fecha_adopcion: ISODate("2025-02-20T00:00:00Z"),
      fecha_entrega: ISODate("2025-02-23T00:00:00Z"),
      numero_contrato: "CT-2025-0013",
      estado: "DEVUELTA",
      seguimientos: [
        {
          id_seguimiento: NumberInt(13),
          fecha_programada: ISODate("2025-03-25T00:00:00Z"),
          fecha_reporte: ISODate("2025-03-27T00:00:00Z"),
          estado: "COMPLETADO",
          estado_salud: "BUENO",
          puntaje_bienestar: NumberInt(4),
          observaciones: "Mascota adaptada al nuevo hogar",
          encuesta: {
            version_formulario: NumberInt(2),
            respuestas: [
              { clave: "alimentacion_adecuada", pregunta: "¿La mascota se alimenta con normalidad?", tipo: "SI_NO", valor: "SI" },
              { clave: "adaptacion_hogar", pregunta: "Del 1 al 5, ¿cómo se adaptó al hogar?", tipo: "ESCALA", valor: NumberInt(4) },
              { clave: "visita_veterinaria", pregunta: "¿Asistió a control veterinario este mes?", tipo: "SI_NO", valor: "SI" },
              { clave: "conducta", pregunta: "Describa la conducta de la mascota", tipo: "TEXTO", valor: "Juguetón y tranquilo con la familia" },
              { clave: "espacio_vivienda", pregunta: "Tipo de espacio donde vive", tipo: "OPCION", valor: "DEPARTAMENTO" }
            ],
            fotos: ["https://storage.huellitas.pe/seguimiento/66a000000000000000000013-1.jpg"]
          }
        }
      ]
    }
  },
  {
    _id: NumberInt(14),
    id_animal: NumberInt(14),
    id_adoptante: NumberInt(14),
    id_administrador_evaluador: NumberInt(14),
    fecha_solicitud: ISODate("2025-02-16T00:00:00Z"),
    estado: "APROBADA",
    motivo: "Deseo darle un hogar responsable",
    fecha_resolucion: ISODate("2025-02-23T00:00:00Z"),
    evaluacion: {
      vivienda: { tipo: "CASA_SIN_JARDIN", propia: true, metros_cuadrados: NumberInt(45), personas: NumberInt(1) },
      experiencia: { tuvo_mascotas: false },
      referencias: [
        { nombre: "Luis Soto", relacion: "AMIGO", telefono: "955997036" },
        { nombre: "Luis Soto", relacion: "AMIGO", telefono: "964317606" }
      ],
      checklist: [
        { item: "Acepta visitas de seguimiento", cumple: false },
        { item: "Todos en casa están de acuerdo", cumple: false },
        { item: "Tiene tiempo para paseos y cuidado", cumple: false },
        { item: "Puede cubrir gastos veterinarios", cumple: true },
        { item: "Vivienda con espacio seguro", cumple: true }
      ],
      puntaje: NumberInt(62),
      resultado: "OBSERVADO",
      observaciones: "Se aprobó con compromiso de mejorar las condiciones observadas"
    },
    adopcion: {
      id_adopcion: NumberInt(14),
      fecha_adopcion: ISODate("2025-02-23T00:00:00Z"),
      fecha_entrega: ISODate("2025-02-26T00:00:00Z"),
      numero_contrato: "CT-2025-0014",
      estado: "REVOCADA",
      seguimientos: [
        {
          id_seguimiento: NumberInt(14),
          fecha_programada: ISODate("2025-03-28T00:00:00Z"),
          fecha_reporte: ISODate("2025-03-30T00:00:00Z"),
          estado: "COMPLETADO",
          estado_salud: "EXCELENTE",
          puntaje_bienestar: NumberInt(5),
          observaciones: "Mascota adaptada al nuevo hogar",
          encuesta: {
            version_formulario: NumberInt(1),
            respuestas: [
              { clave: "alimentacion_adecuada", pregunta: "¿La mascota se alimenta con normalidad?", tipo: "SI_NO", valor: "SI" },
              { clave: "adaptacion_hogar", pregunta: "Del 1 al 5, ¿cómo se adaptó al hogar?", tipo: "ESCALA", valor: NumberInt(5) },
              { clave: "visita_veterinaria", pregunta: "¿Asistió a control veterinario este mes?", tipo: "SI_NO", valor: "SI" },
              { clave: "conducta", pregunta: "Describa la conducta de la mascota", tipo: "TEXTO", valor: "Juguetón y tranquilo con la familia" }
            ],
            fotos: ["https://storage.huellitas.pe/seguimiento/66a000000000000000000014-1.jpg", "https://storage.huellitas.pe/seguimiento/66a000000000000000000014-2.jpg"]
          }
        }
      ]
    }
  },
  {
    _id: NumberInt(15),
    id_animal: NumberInt(15),
    id_adoptante: NumberInt(15),
    id_administrador_evaluador: NumberInt(15),
    fecha_solicitud: ISODate("2025-02-19T00:00:00Z"),
    estado: "APROBADA",
    motivo: "Deseo darle un hogar responsable",
    fecha_resolucion: ISODate("2025-02-26T00:00:00Z"),
    evaluacion: {
      vivienda: { tipo: "DEPARTAMENTO", propia: true, metros_cuadrados: NumberInt(60), personas: NumberInt(1) },
      experiencia: { tuvo_mascotas: false },
      referencias: [
        { nombre: "María León", relacion: "AMIGO", telefono: "949333645" },
        { nombre: "Ana Torres", relacion: "VETERINARIO", telefono: "934877528" },
        { nombre: "Carla Peña", relacion: "VECINO", telefono: "969837566" }
      ],
      checklist: [
        { item: "Acepta visitas de seguimiento", cumple: true },
        { item: "Todos en casa están de acuerdo", cumple: true },
        { item: "Tiene tiempo para paseos y cuidado", cumple: true },
        { item: "Puede cubrir gastos veterinarios", cumple: false },
        { item: "Vivienda con espacio seguro", cumple: false }
      ],
      puntaje: NumberInt(72),
      resultado: "OBSERVADO",
      observaciones: "Se aprobó con compromiso de mejorar las condiciones observadas"
    },
    adopcion: {
      id_adopcion: NumberInt(15),
      fecha_adopcion: ISODate("2025-02-26T00:00:00Z"),
      fecha_entrega: ISODate("2025-03-01T00:00:00Z"),
      numero_contrato: "CT-2025-0015",
      estado: "DEVUELTA",
      seguimientos: [
        {
          id_seguimiento: NumberInt(15),
          fecha_programada: ISODate("2025-03-31T00:00:00Z"),
          fecha_reporte: ISODate("2025-04-02T00:00:00Z"),
          estado: "COMPLETADO",
          estado_salud: "EXCELENTE",
          puntaje_bienestar: NumberInt(3),
          observaciones: "Mascota adaptada al nuevo hogar",
          encuesta: {
            version_formulario: NumberInt(2),
            respuestas: [
              { clave: "alimentacion_adecuada", pregunta: "¿La mascota se alimenta con normalidad?", tipo: "SI_NO", valor: "SI" },
              { clave: "adaptacion_hogar", pregunta: "Del 1 al 5, ¿cómo se adaptó al hogar?", tipo: "ESCALA", valor: NumberInt(3) },
              { clave: "visita_veterinaria", pregunta: "¿Asistió a control veterinario este mes?", tipo: "SI_NO", valor: "SI" },
              { clave: "conducta", pregunta: "Describa la conducta de la mascota", tipo: "TEXTO", valor: "Algo ansioso al quedarse solo" },
              { clave: "espacio_vivienda", pregunta: "Tipo de espacio donde vive", tipo: "OPCION", valor: "CASA_CON_JARDIN" }
            ],
            fotos: []
          }
        }
      ]
    }
  },
  {
    _id: NumberInt(16),
    id_animal: NumberInt(16),
    id_adoptante: NumberInt(16),
    id_administrador_evaluador: NumberInt(16),
    fecha_solicitud: ISODate("2025-02-22T00:00:00Z"),
    estado: "APROBADA",
    motivo: "Deseo darle un hogar responsable",
    fecha_resolucion: ISODate("2025-03-01T00:00:00Z"),
    evaluacion: {
      vivienda: { tipo: "CASA_SIN_JARDIN", propia: false, metros_cuadrados: NumberInt(150), personas: NumberInt(5) },
      experiencia: {
        tuvo_mascotas: true,
        mascotas_actuales: [
          { especie: "Perro", cantidad: NumberInt(1) }
        ]
      },
      referencias: [
        { nombre: "Ana Torres", relacion: "FAMILIAR", telefono: "945456120" },
        { nombre: "Jorge Ríos", relacion: "AMIGO", telefono: "963621481" },
        { nombre: "Ana Torres", relacion: "VETERINARIO", telefono: "913019113" }
      ],
      checklist: [
        { item: "Acepta visitas de seguimiento", cumple: true },
        { item: "Todos en casa están de acuerdo", cumple: true },
        { item: "Tiene tiempo para paseos y cuidado", cumple: true },
        { item: "Puede cubrir gastos veterinarios", cumple: false },
        { item: "Vivienda con espacio seguro", cumple: false }
      ],
      puntaje: NumberInt(76),
      resultado: "OBSERVADO",
      observaciones: "Se aprobó con compromiso de mejorar las condiciones observadas"
    },
    adopcion: {
      id_adopcion: NumberInt(16),
      fecha_adopcion: ISODate("2025-03-01T00:00:00Z"),
      fecha_entrega: ISODate("2025-03-04T00:00:00Z"),
      numero_contrato: "CT-2025-0016",
      estado: "REVOCADA",
      seguimientos: [
        {
          id_seguimiento: NumberInt(16),
          fecha_programada: ISODate("2025-04-03T00:00:00Z"),
          fecha_reporte: ISODate("2025-04-05T00:00:00Z"),
          estado: "COMPLETADO",
          estado_salud: "BUENO",
          puntaje_bienestar: NumberInt(4),
          observaciones: "Mascota adaptada al nuevo hogar",
          encuesta: {
            version_formulario: NumberInt(1),
            respuestas: [
              { clave: "alimentacion_adecuada", pregunta: "¿La mascota se alimenta con normalidad?", tipo: "SI_NO", valor: "SI" },
              { clave: "adaptacion_hogar", pregunta: "Del 1 al 5, ¿cómo se adaptó al hogar?", tipo: "ESCALA", valor: NumberInt(4) },
              { clave: "visita_veterinaria", pregunta: "¿Asistió a control veterinario este mes?", tipo: "SI_NO", valor: "NO" },
              { clave: "conducta", pregunta: "Describa la conducta de la mascota", tipo: "TEXTO", valor: "Juguetón y tranquilo con la familia" }
            ],
            fotos: ["https://storage.huellitas.pe/seguimiento/66a000000000000000000016-1.jpg"]
          }
        }
      ]
    }
  },
  {
    _id: NumberInt(17),
    id_animal: NumberInt(17),
    id_adoptante: NumberInt(17),
    id_administrador_evaluador: NumberInt(17),
    fecha_solicitud: ISODate("2025-02-25T00:00:00Z"),
    estado: "APROBADA",
    motivo: "Deseo darle un hogar responsable",
    fecha_resolucion: ISODate("2025-03-04T00:00:00Z"),
    evaluacion: {
      vivienda: { tipo: "CASA_SIN_JARDIN", propia: false, metros_cuadrados: NumberInt(150), personas: NumberInt(2) },
      experiencia: { tuvo_mascotas: false },
      referencias: [
        { nombre: "Iván Salas", relacion: "AMIGO", telefono: "948141534" },
        { nombre: "Carla Peña", relacion: "FAMILIAR", telefono: "978851172" },
        { nombre: "Rosa Vega", relacion: "AMIGO", telefono: "980297512" }
      ],
      checklist: [
        { item: "Acepta visitas de seguimiento", cumple: true },
        { item: "Todos en casa están de acuerdo", cumple: true },
        { item: "Tiene tiempo para paseos y cuidado", cumple: true },
        { item: "Puede cubrir gastos veterinarios", cumple: true },
        { item: "Vivienda con espacio seguro", cumple: true }
      ],
      puntaje: NumberInt(95),
      resultado: "APTO"
    },
    adopcion: {
      id_adopcion: NumberInt(17),
      fecha_adopcion: ISODate("2025-03-04T00:00:00Z"),
      fecha_entrega: ISODate("2025-03-07T00:00:00Z"),
      numero_contrato: "CT-2025-0017",
      estado: "DEVUELTA",
      seguimientos: [
        {
          id_seguimiento: NumberInt(17),
          fecha_programada: ISODate("2025-04-06T00:00:00Z"),
          fecha_reporte: ISODate("2025-04-08T00:00:00Z"),
          estado: "COMPLETADO",
          estado_salud: "REGULAR",
          puntaje_bienestar: NumberInt(5),
          observaciones: "Mascota adaptada al nuevo hogar",
          encuesta: {
            version_formulario: NumberInt(2),
            respuestas: [
              { clave: "alimentacion_adecuada", pregunta: "¿La mascota se alimenta con normalidad?", tipo: "SI_NO", valor: "SI" },
              { clave: "adaptacion_hogar", pregunta: "Del 1 al 5, ¿cómo se adaptó al hogar?", tipo: "ESCALA", valor: NumberInt(5) },
              { clave: "visita_veterinaria", pregunta: "¿Asistió a control veterinario este mes?", tipo: "SI_NO", valor: "SI" },
              { clave: "conducta", pregunta: "Describa la conducta de la mascota", tipo: "TEXTO", valor: "Juguetón y tranquilo con la familia" },
              { clave: "espacio_vivienda", pregunta: "Tipo de espacio donde vive", tipo: "OPCION", valor: "CASA_SIN_JARDIN" }
            ],
            fotos: ["https://storage.huellitas.pe/seguimiento/66a000000000000000000017-1.jpg", "https://storage.huellitas.pe/seguimiento/66a000000000000000000017-2.jpg"]
          }
        }
      ]
    }
  },
  {
    _id: NumberInt(18),
    id_animal: NumberInt(18),
    id_adoptante: NumberInt(18),
    id_administrador_evaluador: NumberInt(18),
    fecha_solicitud: ISODate("2025-02-28T00:00:00Z"),
    estado: "APROBADA",
    motivo: "Deseo darle un hogar responsable",
    fecha_resolucion: ISODate("2025-03-07T00:00:00Z"),
    evaluacion: {
      vivienda: { tipo: "CASA_CON_JARDIN", propia: false, metros_cuadrados: NumberInt(45), personas: NumberInt(4) },
      experiencia: {
        tuvo_mascotas: true,
        mascotas_actuales: [
          { especie: "Gato", cantidad: NumberInt(1) }
        ]
      },
      referencias: [
        { nombre: "Iván Salas", relacion: "FAMILIAR", telefono: "994257475" },
        { nombre: "Ana Torres", relacion: "AMIGO", telefono: "975671971" }
      ],
      checklist: [
        { item: "Acepta visitas de seguimiento", cumple: true },
        { item: "Todos en casa están de acuerdo", cumple: true },
        { item: "Tiene tiempo para paseos y cuidado", cumple: true },
        { item: "Puede cubrir gastos veterinarios", cumple: false },
        { item: "Vivienda con espacio seguro", cumple: false }
      ],
      puntaje: NumberInt(75),
      resultado: "OBSERVADO",
      observaciones: "Se aprobó con compromiso de mejorar las condiciones observadas"
    },
    adopcion: {
      id_adopcion: NumberInt(18),
      fecha_adopcion: ISODate("2025-03-07T00:00:00Z"),
      fecha_entrega: ISODate("2025-03-10T00:00:00Z"),
      numero_contrato: "CT-2025-0018",
      estado: "REVOCADA",
      seguimientos: [
        {
          id_seguimiento: NumberInt(18),
          fecha_programada: ISODate("2025-04-09T00:00:00Z"),
          fecha_reporte: ISODate("2025-04-11T00:00:00Z"),
          estado: "COMPLETADO",
          estado_salud: "BUENO",
          puntaje_bienestar: NumberInt(3),
          observaciones: "Mascota adaptada al nuevo hogar",
          encuesta: {
            version_formulario: NumberInt(1),
            respuestas: [
              { clave: "alimentacion_adecuada", pregunta: "¿La mascota se alimenta con normalidad?", tipo: "SI_NO", valor: "NO" },
              { clave: "adaptacion_hogar", pregunta: "Del 1 al 5, ¿cómo se adaptó al hogar?", tipo: "ESCALA", valor: NumberInt(3) },
              { clave: "visita_veterinaria", pregunta: "¿Asistió a control veterinario este mes?", tipo: "SI_NO", valor: "SI" },
              { clave: "conducta", pregunta: "Describa la conducta de la mascota", tipo: "TEXTO", valor: "Algo ansioso al quedarse solo" }
            ],
            fotos: []
          }
        }
      ]
    }
  },
  {
    _id: NumberInt(19),
    id_animal: NumberInt(19),
    id_adoptante: NumberInt(19),
    id_administrador_evaluador: NumberInt(19),
    fecha_solicitud: ISODate("2025-03-03T00:00:00Z"),
    estado: "APROBADA",
    motivo: "Deseo darle un hogar responsable",
    fecha_resolucion: ISODate("2025-03-10T00:00:00Z"),
    evaluacion: {
      vivienda: { tipo: "CASA_SIN_JARDIN", propia: true, metros_cuadrados: NumberInt(60), personas: NumberInt(3) },
      experiencia: { tuvo_mascotas: false },
      referencias: [
        { nombre: "Luis Soto", relacion: "AMIGO", telefono: "940968878" },
        { nombre: "Iván Salas", relacion: "VETERINARIO", telefono: "961346398" }
      ],
      checklist: [
        { item: "Acepta visitas de seguimiento", cumple: true },
        { item: "Todos en casa están de acuerdo", cumple: false },
        { item: "Tiene tiempo para paseos y cuidado", cumple: true },
        { item: "Puede cubrir gastos veterinarios", cumple: true },
        { item: "Vivienda con espacio seguro", cumple: true }
      ],
      puntaje: NumberInt(81),
      resultado: "APTO"
    },
    adopcion: {
      id_adopcion: NumberInt(19),
      fecha_adopcion: ISODate("2025-03-10T00:00:00Z"),
      fecha_entrega: ISODate("2025-03-13T00:00:00Z"),
      numero_contrato: "CT-2025-0019",
      estado: "VIGENTE",
      seguimientos: [
        {
          id_seguimiento: NumberInt(19),
          fecha_programada: ISODate("2025-04-12T00:00:00Z"),
          fecha_reporte: ISODate("2025-04-14T00:00:00Z"),
          estado: "COMPLETADO",
          estado_salud: "EXCELENTE",
          puntaje_bienestar: NumberInt(4),
          observaciones: "Mascota adaptada al nuevo hogar",
          encuesta: {
            version_formulario: NumberInt(2),
            respuestas: [
              { clave: "alimentacion_adecuada", pregunta: "¿La mascota se alimenta con normalidad?", tipo: "SI_NO", valor: "SI" },
              { clave: "adaptacion_hogar", pregunta: "Del 1 al 5, ¿cómo se adaptó al hogar?", tipo: "ESCALA", valor: NumberInt(4) },
              { clave: "visita_veterinaria", pregunta: "¿Asistió a control veterinario este mes?", tipo: "SI_NO", valor: "SI" },
              { clave: "conducta", pregunta: "Describa la conducta de la mascota", tipo: "TEXTO", valor: "Juguetón y tranquilo con la familia" },
              { clave: "espacio_vivienda", pregunta: "Tipo de espacio donde vive", tipo: "OPCION", valor: "DEPARTAMENTO" }
            ],
            fotos: ["https://storage.huellitas.pe/seguimiento/66a000000000000000000019-1.jpg"]
          }
        }
      ]
    }
  },
  {
    _id: NumberInt(20),
    id_animal: NumberInt(20),
    id_adoptante: NumberInt(20),
    id_administrador_evaluador: NumberInt(20),
    fecha_solicitud: ISODate("2025-03-06T00:00:00Z"),
    estado: "APROBADA",
    motivo: "Deseo darle un hogar responsable",
    fecha_resolucion: ISODate("2025-03-13T00:00:00Z"),
    evaluacion: {
      vivienda: { tipo: "CASA_SIN_JARDIN", propia: true, metros_cuadrados: NumberInt(45), personas: NumberInt(4) },
      experiencia: { tuvo_mascotas: true },
      referencias: [
        { nombre: "Carla Peña", relacion: "FAMILIAR", telefono: "974749410" },
        { nombre: "Ana Torres", relacion: "VETERINARIO", telefono: "946074069" },
        { nombre: "Jorge Ríos", relacion: "AMIGO", telefono: "975714920" }
      ],
      checklist: [
        { item: "Acepta visitas de seguimiento", cumple: true },
        { item: "Todos en casa están de acuerdo", cumple: true },
        { item: "Tiene tiempo para paseos y cuidado", cumple: true },
        { item: "Puede cubrir gastos veterinarios", cumple: true },
        { item: "Vivienda con espacio seguro", cumple: true }
      ],
      puntaje: NumberInt(99),
      resultado: "APTO"
    },
    adopcion: {
      id_adopcion: NumberInt(20),
      fecha_adopcion: ISODate("2025-03-13T00:00:00Z"),
      fecha_entrega: ISODate("2025-03-16T00:00:00Z"),
      numero_contrato: "CT-2025-0020",
      estado: "VIGENTE",
      seguimientos: [
        {
          id_seguimiento: NumberInt(20),
          fecha_programada: ISODate("2025-04-15T00:00:00Z"),
          fecha_reporte: ISODate("2025-04-17T00:00:00Z"),
          estado: "COMPLETADO",
          estado_salud: "EXCELENTE",
          puntaje_bienestar: NumberInt(5),
          observaciones: "Mascota adaptada al nuevo hogar",
          encuesta: {
            version_formulario: NumberInt(1),
            respuestas: [
              { clave: "alimentacion_adecuada", pregunta: "¿La mascota se alimenta con normalidad?", tipo: "SI_NO", valor: "SI" },
              { clave: "adaptacion_hogar", pregunta: "Del 1 al 5, ¿cómo se adaptó al hogar?", tipo: "ESCALA", valor: NumberInt(5) },
              { clave: "visita_veterinaria", pregunta: "¿Asistió a control veterinario este mes?", tipo: "SI_NO", valor: "NO" },
              { clave: "conducta", pregunta: "Describa la conducta de la mascota", tipo: "TEXTO", valor: "Juguetón y tranquilo con la familia" }
            ],
            fotos: ["https://storage.huellitas.pe/seguimiento/66a000000000000000000020-1.jpg", "https://storage.huellitas.pe/seguimiento/66a000000000000000000020-2.jpg"]
          }
        }
      ]
    }
  },
  {
    _id: NumberInt(21),
    id_animal: NumberInt(1),
    id_adoptante: NumberInt(8),
    id_administrador_evaluador: NumberInt(1),
    fecha_solicitud: ISODate("2025-09-22T00:00:00Z"),
    estado: "APROBADA",
    motivo: "Deseo darle un hogar responsable",
    fecha_resolucion: ISODate("2025-09-29T00:00:00Z"),
    evaluacion: {
      vivienda: { tipo: "CASA_CON_JARDIN", propia: false, metros_cuadrados: NumberInt(60), personas: NumberInt(4) },
      experiencia: {
        tuvo_mascotas: true,
        mascotas_actuales: [
          { especie: "Gato", cantidad: NumberInt(2) }
        ]
      },
      referencias: [
        { nombre: "Luis Soto", relacion: "AMIGO", telefono: "920014369" },
        { nombre: "Jorge Ríos", relacion: "AMIGO", telefono: "980338909" }
      ],
      checklist: [
        { item: "Acepta visitas de seguimiento", cumple: true },
        { item: "Todos en casa están de acuerdo", cumple: true },
        { item: "Tiene tiempo para paseos y cuidado", cumple: true },
        { item: "Puede cubrir gastos veterinarios", cumple: true },
        { item: "Vivienda con espacio seguro", cumple: true }
      ],
      puntaje: NumberInt(95),
      resultado: "APTO"
    },
    adopcion: {
      id_adopcion: NumberInt(21),
      fecha_adopcion: ISODate("2025-09-29T00:00:00Z"),
      fecha_entrega: ISODate("2025-10-02T00:00:00Z"),
      numero_contrato: "CT-2025-0021",
      estado: "VIGENTE",
      seguimientos: [
        {
          id_seguimiento: NumberInt(21),
          fecha_programada: ISODate("2025-11-01T00:00:00Z"),
          fecha_reporte: ISODate("2025-11-03T00:00:00Z"),
          estado: "COMPLETADO",
          estado_salud: "BUENO",
          puntaje_bienestar: NumberInt(3),
          observaciones: "Mascota adaptada al nuevo hogar",
          encuesta: {
            version_formulario: NumberInt(2),
            respuestas: [
              { clave: "alimentacion_adecuada", pregunta: "¿La mascota se alimenta con normalidad?", tipo: "SI_NO", valor: "SI" },
              { clave: "adaptacion_hogar", pregunta: "Del 1 al 5, ¿cómo se adaptó al hogar?", tipo: "ESCALA", valor: NumberInt(3) },
              { clave: "visita_veterinaria", pregunta: "¿Asistió a control veterinario este mes?", tipo: "SI_NO", valor: "SI" },
              { clave: "conducta", pregunta: "Describa la conducta de la mascota", tipo: "TEXTO", valor: "Algo ansioso al quedarse solo" },
              { clave: "espacio_vivienda", pregunta: "Tipo de espacio donde vive", tipo: "OPCION", valor: "CASA_CON_JARDIN" }
            ],
            fotos: []
          }
        }
      ]
    }
  },
  {
    _id: NumberInt(22),
    id_animal: NumberInt(2),
    id_adoptante: NumberInt(9),
    id_administrador_evaluador: NumberInt(2),
    fecha_solicitud: ISODate("2025-09-23T00:00:00Z"),
    estado: "APROBADA",
    motivo: "Deseo darle un hogar responsable",
    fecha_resolucion: ISODate("2025-09-30T00:00:00Z"),
    evaluacion: {
      vivienda: { tipo: "CASA_SIN_JARDIN", propia: false, metros_cuadrados: NumberInt(150), personas: NumberInt(3) },
      experiencia: {
        tuvo_mascotas: true,
        mascotas_actuales: [
          { especie: "Gato", cantidad: NumberInt(2) }
        ]
      },
      referencias: [
        { nombre: "María León", relacion: "AMIGO", telefono: "965858894" },
        { nombre: "Pedro Cruz", relacion: "VETERINARIO", telefono: "952423277" }
      ],
      checklist: [
        { item: "Acepta visitas de seguimiento", cumple: true },
        { item: "Todos en casa están de acuerdo", cumple: true },
        { item: "Tiene tiempo para paseos y cuidado", cumple: true },
        { item: "Puede cubrir gastos veterinarios", cumple: true },
        { item: "Vivienda con espacio seguro", cumple: true }
      ],
      puntaje: NumberInt(96),
      resultado: "APTO"
    },
    adopcion: {
      id_adopcion: NumberInt(22),
      fecha_adopcion: ISODate("2025-09-30T00:00:00Z"),
      fecha_entrega: ISODate("2025-10-03T00:00:00Z"),
      numero_contrato: "CT-2025-0022",
      estado: "VIGENTE",
      seguimientos: [
        {
          id_seguimiento: NumberInt(22),
          fecha_programada: ISODate("2025-11-02T00:00:00Z"),
          fecha_reporte: ISODate("2025-11-04T00:00:00Z"),
          estado: "COMPLETADO",
          estado_salud: "REGULAR",
          puntaje_bienestar: NumberInt(4),
          observaciones: "Mascota adaptada al nuevo hogar",
          encuesta: {
            version_formulario: NumberInt(1),
            respuestas: [
              { clave: "alimentacion_adecuada", pregunta: "¿La mascota se alimenta con normalidad?", tipo: "SI_NO", valor: "SI" },
              { clave: "adaptacion_hogar", pregunta: "Del 1 al 5, ¿cómo se adaptó al hogar?", tipo: "ESCALA", valor: NumberInt(4) },
              { clave: "visita_veterinaria", pregunta: "¿Asistió a control veterinario este mes?", tipo: "SI_NO", valor: "SI" },
              { clave: "conducta", pregunta: "Describa la conducta de la mascota", tipo: "TEXTO", valor: "Juguetón y tranquilo con la familia" }
            ],
            fotos: ["https://storage.huellitas.pe/seguimiento/66a000000000000000000022-1.jpg"]
          }
        }
      ]
    }
  },
  {
    _id: NumberInt(23),
    id_animal: NumberInt(3),
    id_adoptante: NumberInt(10),
    id_administrador_evaluador: NumberInt(3),
    fecha_solicitud: ISODate("2025-09-24T00:00:00Z"),
    estado: "APROBADA",
    motivo: "Deseo darle un hogar responsable",
    fecha_resolucion: ISODate("2025-10-01T00:00:00Z"),
    evaluacion: {
      vivienda: { tipo: "CASA_SIN_JARDIN", propia: false, metros_cuadrados: NumberInt(200), personas: NumberInt(4) },
      experiencia: {
        tuvo_mascotas: true,
        mascotas_actuales: [
          { especie: "Perro", cantidad: NumberInt(2) }
        ]
      },
      referencias: [
        { nombre: "María León", relacion: "FAMILIAR", telefono: "947666555" },
        { nombre: "Jorge Ríos", relacion: "FAMILIAR", telefono: "998849207" }
      ],
      checklist: [
        { item: "Acepta visitas de seguimiento", cumple: true },
        { item: "Todos en casa están de acuerdo", cumple: false },
        { item: "Tiene tiempo para paseos y cuidado", cumple: true },
        { item: "Puede cubrir gastos veterinarios", cumple: true },
        { item: "Vivienda con espacio seguro", cumple: true }
      ],
      puntaje: NumberInt(86),
      resultado: "APTO"
    },
    adopcion: {
      id_adopcion: NumberInt(23),
      fecha_adopcion: ISODate("2025-10-01T00:00:00Z"),
      fecha_entrega: ISODate("2025-10-04T00:00:00Z"),
      numero_contrato: "CT-2025-0023",
      estado: "VIGENTE",
      seguimientos: [
        {
          id_seguimiento: NumberInt(23),
          fecha_programada: ISODate("2025-11-03T00:00:00Z"),
          fecha_reporte: ISODate("2025-11-05T00:00:00Z"),
          estado: "COMPLETADO",
          estado_salud: "BUENO",
          puntaje_bienestar: NumberInt(5),
          observaciones: "Mascota adaptada al nuevo hogar",
          encuesta: {
            version_formulario: NumberInt(2),
            respuestas: [
              { clave: "alimentacion_adecuada", pregunta: "¿La mascota se alimenta con normalidad?", tipo: "SI_NO", valor: "SI" },
              { clave: "adaptacion_hogar", pregunta: "Del 1 al 5, ¿cómo se adaptó al hogar?", tipo: "ESCALA", valor: NumberInt(5) },
              { clave: "visita_veterinaria", pregunta: "¿Asistió a control veterinario este mes?", tipo: "SI_NO", valor: "SI" },
              { clave: "conducta", pregunta: "Describa la conducta de la mascota", tipo: "TEXTO", valor: "Juguetón y tranquilo con la familia" },
              { clave: "espacio_vivienda", pregunta: "Tipo de espacio donde vive", tipo: "OPCION", valor: "CASA_SIN_JARDIN" }
            ],
            fotos: ["https://storage.huellitas.pe/seguimiento/66a000000000000000000023-1.jpg", "https://storage.huellitas.pe/seguimiento/66a000000000000000000023-2.jpg"]
          }
        }
      ]
    }
  },
  {
    _id: NumberInt(24),
    id_animal: NumberInt(4),
    id_adoptante: NumberInt(11),
    id_administrador_evaluador: NumberInt(4),
    fecha_solicitud: ISODate("2025-09-25T00:00:00Z"),
    estado: "APROBADA",
    motivo: "Deseo darle un hogar responsable",
    fecha_resolucion: ISODate("2025-10-02T00:00:00Z"),
    evaluacion: {
      vivienda: { tipo: "CASA_CON_JARDIN", propia: true, metros_cuadrados: NumberInt(150), personas: NumberInt(3) },
      experiencia: { tuvo_mascotas: false },
      referencias: [
        { nombre: "Rosa Vega", relacion: "AMIGO", telefono: "920814848" },
        { nombre: "Ana Torres", relacion: "VETERINARIO", telefono: "970513461" },
        { nombre: "Carla Peña", relacion: "VECINO", telefono: "975172784" }
      ],
      checklist: [
        { item: "Acepta visitas de seguimiento", cumple: true },
        { item: "Todos en casa están de acuerdo", cumple: false },
        { item: "Tiene tiempo para paseos y cuidado", cumple: true },
        { item: "Puede cubrir gastos veterinarios", cumple: true },
        { item: "Vivienda con espacio seguro", cumple: true }
      ],
      puntaje: NumberInt(82),
      resultado: "APTO"
    },
    adopcion: {
      id_adopcion: NumberInt(24),
      fecha_adopcion: ISODate("2025-10-02T00:00:00Z"),
      fecha_entrega: ISODate("2025-10-05T00:00:00Z"),
      numero_contrato: "CT-2025-0024",
      estado: "VIGENTE",
      seguimientos: [
        {
          id_seguimiento: NumberInt(24),
          fecha_programada: ISODate("2025-11-04T00:00:00Z"),
          fecha_reporte: ISODate("2025-11-06T00:00:00Z"),
          estado: "COMPLETADO",
          estado_salud: "EXCELENTE",
          puntaje_bienestar: NumberInt(3),
          observaciones: "Mascota adaptada al nuevo hogar",
          encuesta: {
            version_formulario: NumberInt(1),
            respuestas: [
              { clave: "alimentacion_adecuada", pregunta: "¿La mascota se alimenta con normalidad?", tipo: "SI_NO", valor: "NO" },
              { clave: "adaptacion_hogar", pregunta: "Del 1 al 5, ¿cómo se adaptó al hogar?", tipo: "ESCALA", valor: NumberInt(3) },
              { clave: "visita_veterinaria", pregunta: "¿Asistió a control veterinario este mes?", tipo: "SI_NO", valor: "NO" },
              { clave: "conducta", pregunta: "Describa la conducta de la mascota", tipo: "TEXTO", valor: "Algo ansioso al quedarse solo" }
            ],
            fotos: []
          }
        }
      ]
    }
  },
  {
    _id: NumberInt(25),
    id_animal: NumberInt(5),
    id_adoptante: NumberInt(12),
    id_administrador_evaluador: NumberInt(5),
    fecha_solicitud: ISODate("2025-09-26T00:00:00Z"),
    estado: "APROBADA",
    motivo: "Deseo darle un hogar responsable",
    fecha_resolucion: ISODate("2025-10-03T00:00:00Z"),
    evaluacion: {
      vivienda: { tipo: "CASA_SIN_JARDIN", propia: true, metros_cuadrados: NumberInt(120), personas: NumberInt(2) },
      experiencia: {
        tuvo_mascotas: true,
        mascotas_actuales: [
          { especie: "Gato", cantidad: NumberInt(1) }
        ]
      },
      referencias: [
        { nombre: "Carla Peña", relacion: "FAMILIAR", telefono: "937900177" }
      ],
      checklist: [
        { item: "Acepta visitas de seguimiento", cumple: true },
        { item: "Todos en casa están de acuerdo", cumple: true },
        { item: "Tiene tiempo para paseos y cuidado", cumple: true },
        { item: "Puede cubrir gastos veterinarios", cumple: true },
        { item: "Vivienda con espacio seguro", cumple: true }
      ],
      puntaje: NumberInt(98),
      resultado: "APTO"
    },
    adopcion: {
      id_adopcion: NumberInt(25),
      fecha_adopcion: ISODate("2025-10-03T00:00:00Z"),
      fecha_entrega: ISODate("2025-10-06T00:00:00Z"),
      numero_contrato: "CT-2025-0025",
      estado: "VIGENTE",
      seguimientos: [
        { id_seguimiento: NumberInt(25), fecha_programada: ISODate("2025-11-05T00:00:00Z"), estado: "VENCIDO", observaciones: "Adoptante no respondió" }
      ]
    }
  },
  {
    _id: NumberInt(26),
    id_animal: NumberInt(6),
    id_adoptante: NumberInt(13),
    id_administrador_evaluador: NumberInt(6),
    fecha_solicitud: ISODate("2025-09-27T00:00:00Z"),
    estado: "APROBADA",
    motivo: "Deseo darle un hogar responsable",
    fecha_resolucion: ISODate("2025-10-04T00:00:00Z"),
    evaluacion: {
      vivienda: { tipo: "CASA_CON_JARDIN", propia: true, metros_cuadrados: NumberInt(75), personas: NumberInt(1) },
      experiencia: {
        tuvo_mascotas: true,
        mascotas_actuales: [
          { especie: "Perro", cantidad: NumberInt(2) }
        ]
      },
      referencias: [
        { nombre: "Pedro Cruz", relacion: "VECINO", telefono: "986452799" }
      ],
      checklist: [
        { item: "Acepta visitas de seguimiento", cumple: true },
        { item: "Todos en casa están de acuerdo", cumple: true },
        { item: "Tiene tiempo para paseos y cuidado", cumple: false },
        { item: "Puede cubrir gastos veterinarios", cumple: true },
        { item: "Vivienda con espacio seguro", cumple: true }
      ],
      puntaje: NumberInt(86),
      resultado: "APTO"
    },
    adopcion: {
      id_adopcion: NumberInt(26),
      fecha_adopcion: ISODate("2025-10-04T00:00:00Z"),
      fecha_entrega: ISODate("2025-10-07T00:00:00Z"),
      numero_contrato: "CT-2025-0026",
      estado: "VIGENTE",
      seguimientos: [
        { id_seguimiento: NumberInt(26), fecha_programada: ISODate("2025-11-06T00:00:00Z"), estado: "VENCIDO", observaciones: "Adoptante no respondió" }
      ]
    }
  },
  {
    _id: NumberInt(27),
    id_animal: NumberInt(7),
    id_adoptante: NumberInt(14),
    id_administrador_evaluador: NumberInt(7),
    fecha_solicitud: ISODate("2025-09-28T00:00:00Z"),
    estado: "APROBADA",
    motivo: "Deseo darle un hogar responsable",
    fecha_resolucion: ISODate("2025-10-05T00:00:00Z"),
    evaluacion: {
      vivienda: { tipo: "CASA_SIN_JARDIN", propia: true, metros_cuadrados: NumberInt(90), personas: NumberInt(4) },
      experiencia: { tuvo_mascotas: true },
      referencias: [
        { nombre: "Luis Soto", relacion: "FAMILIAR", telefono: "946375806" }
      ],
      checklist: [
        { item: "Acepta visitas de seguimiento", cumple: false },
        { item: "Todos en casa están de acuerdo", cumple: true },
        { item: "Tiene tiempo para paseos y cuidado", cumple: true },
        { item: "Puede cubrir gastos veterinarios", cumple: true },
        { item: "Vivienda con espacio seguro", cumple: true }
      ],
      puntaje: NumberInt(85),
      resultado: "APTO"
    },
    adopcion: {
      id_adopcion: NumberInt(27),
      fecha_adopcion: ISODate("2025-10-05T00:00:00Z"),
      fecha_entrega: ISODate("2025-10-08T00:00:00Z"),
      numero_contrato: "CT-2025-0027",
      estado: "VIGENTE",
      seguimientos: [
        { id_seguimiento: NumberInt(27), fecha_programada: ISODate("2025-11-07T00:00:00Z"), estado: "VENCIDO", observaciones: "Adoptante no respondió" }
      ]
    }
  },
  {
    _id: NumberInt(28),
    id_animal: NumberInt(8),
    id_adoptante: NumberInt(15),
    id_administrador_evaluador: NumberInt(8),
    fecha_solicitud: ISODate("2025-09-29T00:00:00Z"),
    estado: "APROBADA",
    motivo: "Deseo darle un hogar responsable",
    fecha_resolucion: ISODate("2025-10-06T00:00:00Z"),
    evaluacion: {
      vivienda: { tipo: "DEPARTAMENTO", propia: true, metros_cuadrados: NumberInt(200), personas: NumberInt(1) },
      experiencia: {
        tuvo_mascotas: true,
        mascotas_actuales: [
          { especie: "Gato", cantidad: NumberInt(2) }
        ]
      },
      referencias: [
        { nombre: "Jorge Ríos", relacion: "AMIGO", telefono: "930720316" }
      ],
      checklist: [
        { item: "Acepta visitas de seguimiento", cumple: true },
        { item: "Todos en casa están de acuerdo", cumple: false },
        { item: "Tiene tiempo para paseos y cuidado", cumple: true },
        { item: "Puede cubrir gastos veterinarios", cumple: false },
        { item: "Vivienda con espacio seguro", cumple: true }
      ],
      puntaje: NumberInt(78),
      resultado: "OBSERVADO",
      observaciones: "Se aprobó con compromiso de mejorar las condiciones observadas"
    },
    adopcion: {
      id_adopcion: NumberInt(28),
      fecha_adopcion: ISODate("2025-10-06T00:00:00Z"),
      fecha_entrega: ISODate("2025-10-09T00:00:00Z"),
      numero_contrato: "CT-2025-0028",
      estado: "VIGENTE",
      seguimientos: [
        { id_seguimiento: NumberInt(28), fecha_programada: ISODate("2025-11-08T00:00:00Z"), estado: "PENDIENTE" }
      ]
    }
  },
  {
    _id: NumberInt(29),
    id_animal: NumberInt(9),
    id_adoptante: NumberInt(16),
    id_administrador_evaluador: NumberInt(9),
    fecha_solicitud: ISODate("2025-09-30T00:00:00Z"),
    estado: "APROBADA",
    motivo: "Deseo darle un hogar responsable",
    fecha_resolucion: ISODate("2025-10-07T00:00:00Z"),
    evaluacion: {
      vivienda: { tipo: "CASA_CON_JARDIN", propia: true, metros_cuadrados: NumberInt(120), personas: NumberInt(2) },
      experiencia: { tuvo_mascotas: false },
      referencias: [
        { nombre: "Ana Torres", relacion: "VECINO", telefono: "927175419" }
      ],
      checklist: [
        { item: "Acepta visitas de seguimiento", cumple: true },
        { item: "Todos en casa están de acuerdo", cumple: true },
        { item: "Tiene tiempo para paseos y cuidado", cumple: true },
        { item: "Puede cubrir gastos veterinarios", cumple: true },
        { item: "Vivienda con espacio seguro", cumple: true }
      ],
      puntaje: NumberInt(92),
      resultado: "APTO"
    },
    adopcion: {
      id_adopcion: NumberInt(29),
      fecha_adopcion: ISODate("2025-10-07T00:00:00Z"),
      fecha_entrega: ISODate("2025-10-10T00:00:00Z"),
      numero_contrato: "CT-2025-0029",
      estado: "VIGENTE",
      seguimientos: [
        { id_seguimiento: NumberInt(29), fecha_programada: ISODate("2025-11-09T00:00:00Z"), estado: "PENDIENTE" }
      ]
    }
  },
  {
    _id: NumberInt(30),
    id_animal: NumberInt(10),
    id_adoptante: NumberInt(17),
    id_administrador_evaluador: NumberInt(10),
    fecha_solicitud: ISODate("2025-10-01T00:00:00Z"),
    estado: "APROBADA",
    motivo: "Deseo darle un hogar responsable",
    fecha_resolucion: ISODate("2025-10-08T00:00:00Z"),
    evaluacion: {
      vivienda: { tipo: "CASA_SIN_JARDIN", propia: true, metros_cuadrados: NumberInt(90), personas: NumberInt(3) },
      experiencia: { tuvo_mascotas: true },
      referencias: [
        { nombre: "Ana Torres", relacion: "VECINO", telefono: "971832849" }
      ],
      checklist: [
        { item: "Acepta visitas de seguimiento", cumple: true },
        { item: "Todos en casa están de acuerdo", cumple: true },
        { item: "Tiene tiempo para paseos y cuidado", cumple: false },
        { item: "Puede cubrir gastos veterinarios", cumple: true },
        { item: "Vivienda con espacio seguro", cumple: true }
      ],
      puntaje: NumberInt(89),
      resultado: "APTO"
    },
    adopcion: {
      id_adopcion: NumberInt(30),
      fecha_adopcion: ISODate("2025-10-08T00:00:00Z"),
      fecha_entrega: ISODate("2025-10-11T00:00:00Z"),
      numero_contrato: "CT-2025-0030",
      estado: "VIGENTE",
      seguimientos: [
        { id_seguimiento: NumberInt(30), fecha_programada: ISODate("2025-11-10T00:00:00Z"), estado: "PENDIENTE" }
      ]
    }
  }
]);

print("solicitudes_adopcion: " + tdb.solicitudes_adopcion.countDocuments() + " documentos");
