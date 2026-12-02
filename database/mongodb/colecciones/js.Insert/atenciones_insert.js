// TrazHuella - carga de documentos de la colección atenciones
// Ejecutar después de atenciones_schema.js
const tdb = db.getSiblingDB("trazhuella");

tdb.atenciones.insertMany([
  {
    _id: NumberInt(1),
    id_animal: NumberInt(1),
    id_clinica: NumberInt(1),
    id_veterinario: NumberInt(1),
    fecha: ISODate("2024-03-10T00:00:00Z"),
    motivo: "Vacunación anual",
    peso_kg: Double(4.9),
    triaje: {
      temperatura_c: Double(38.2),
      frecuencia_cardiaca: NumberInt(87),
      frecuencia_respiratoria: NumberInt(21),
      peso_kg: Double(4.9),
      condicion_corporal: NumberInt(4),
      mucosas: "ROSADAS"
    },
    adjuntos: [
      { tipo: "FOTO", url: "https://storage.huellitas.pe/fotos/77b000000000000000000001.jpg", descripcion: "Foto de ingreso a consulta" }
    ],
    diagnosticos: [
      {
        id_diagnostico: NumberInt(1),
        descripcion: "Requiere refuerzo de vacuna",
        fecha: ISODate("2024-03-10T00:00:00Z"),
        observaciones: "Seguimiento según indicaciones",
        tratamientos: [
          {
            id_tratamiento: NumberInt(1),
            tipo: "VACUNA",
            medicamento: "Vacuna séxtuple",
            motivo: "Requiere refuerzo de vacuna",
            indicaciones: "Seguir indicaciones del veterinario",
            fecha_inicio: ISODate("2024-03-10T00:00:00Z"),
            fecha_fin: ISODate("2024-03-17T00:00:00Z"),
            fecha_proximo_control: ISODate("2024-04-09T00:00:00Z")
          }
        ]
      }
    ],
    observaciones: "Paciente estable al alta"
  },
  {
    _id: NumberInt(2),
    id_animal: NumberInt(2),
    id_clinica: NumberInt(2),
    id_veterinario: NumberInt(2),
    fecha: ISODate("2024-03-19T00:00:00Z"),
    motivo: "Desparasitación",
    peso_kg: Double(5.8),
    triaje: {
      temperatura_c: Double(38.4),
      frecuencia_cardiaca: NumberInt(94),
      frecuencia_respiratoria: NumberInt(24),
      peso_kg: Double(5.8),
      condicion_corporal: NumberInt(5),
      mucosas: "PALIDAS"
    },
    examenes: [
      { tipo: "COPROPARASITOLOGICO", resultado: "Presencia de huevos de Toxocara", fecha: ISODate("2024-03-19T00:00:00Z") }
    ],
    adjuntos: [
      { tipo: "FOTO", url: "https://storage.huellitas.pe/fotos/77b000000000000000000002.jpg", descripcion: "Foto de ingreso a consulta" }
    ],
    diagnosticos: [
      {
        id_diagnostico: NumberInt(2),
        descripcion: "Parásitos intestinales",
        fecha: ISODate("2024-03-19T00:00:00Z"),
        observaciones: "Seguimiento según indicaciones",
        tratamientos: [
          {
            id_tratamiento: NumberInt(2),
            tipo: "DESPARASITACION",
            medicamento: "Albendazol",
            motivo: "Parásitos intestinales",
            indicaciones: "Seguir indicaciones del veterinario",
            fecha_inicio: ISODate("2024-03-19T00:00:00Z"),
            fecha_fin: ISODate("2024-03-26T00:00:00Z"),
            fecha_proximo_control: ISODate("2024-04-18T00:00:00Z")
          }
        ]
      }
    ],
    observaciones: "Paciente estable al alta"
  },
  {
    _id: NumberInt(3),
    id_animal: NumberInt(3),
    id_clinica: NumberInt(3),
    id_veterinario: NumberInt(3),
    fecha: ISODate("2024-03-28T00:00:00Z"),
    motivo: "Esterilización",
    peso_kg: Double(6.7),
    triaje: {
      temperatura_c: Double(38.6),
      frecuencia_cardiaca: NumberInt(101),
      frecuencia_respiratoria: NumberInt(27),
      peso_kg: Double(6.7),
      condicion_corporal: NumberInt(6),
      mucosas: "ROSADAS"
    },
    examenes: [
      { tipo: "HEMOGRAMA", resultado: "Apto para cirugía", fecha: ISODate("2024-03-28T00:00:00Z") },
      { tipo: "BIOQUIMICA", resultado: "Función renal normal", fecha: ISODate("2024-03-28T00:00:00Z") }
    ],
    adjuntos: [
      { tipo: "FOTO", url: "https://storage.huellitas.pe/fotos/77b000000000000000000003.jpg", descripcion: "Foto de ingreso a consulta" }
    ],
    diagnosticos: [
      {
        id_diagnostico: NumberInt(3),
        descripcion: "Apto para esterilización",
        fecha: ISODate("2024-03-28T00:00:00Z"),
        tratamientos: [
          {
            id_tratamiento: NumberInt(3),
            tipo: "ESTERILIZACION",
            motivo: "Apto para esterilización",
            indicaciones: "Seguir indicaciones del veterinario",
            fecha_inicio: ISODate("2024-03-28T00:00:00Z"),
            fecha_fin: ISODate("2024-04-04T00:00:00Z"),
            fecha_proximo_control: ISODate("2024-04-27T00:00:00Z")
          }
        ]
      }
    ],
    observaciones: "Requiere control en 30 días"
  },
  {
    _id: NumberInt(4),
    id_animal: NumberInt(4),
    id_clinica: NumberInt(4),
    id_veterinario: NumberInt(4),
    fecha: ISODate("2024-04-06T00:00:00Z"),
    motivo: "Herida en pata",
    peso_kg: Double(7.6),
    triaje: {
      temperatura_c: Double(38.8),
      frecuencia_cardiaca: NumberInt(108),
      frecuencia_respiratoria: NumberInt(30),
      peso_kg: Double(7.6),
      condicion_corporal: NumberInt(7),
      mucosas: "CONGESTIVAS"
    },
    examenes: [
      { tipo: "RADIOGRAFIA", resultado: "Sin compromiso óseo", fecha: ISODate("2024-04-06T00:00:00Z"), archivo_url: "https://storage.huellitas.pe/examenes/77b000000000000000000004-1.pdf" }
    ],
    adjuntos: [
      { tipo: "FOTO", url: "https://storage.huellitas.pe/fotos/77b000000000000000000004.jpg", descripcion: "Foto de ingreso a consulta" },
      { tipo: "IMAGEN_DIAGNOSTICA", url: "https://storage.huellitas.pe/imagenes/77b000000000000000000004.dcm", descripcion: "Radiografia" }
    ],
    diagnosticos: [
      {
        id_diagnostico: NumberInt(4),
        descripcion: "Laceración leve",
        fecha: ISODate("2024-04-06T00:00:00Z"),
        observaciones: "Seguimiento según indicaciones",
        tratamientos: [
          {
            id_tratamiento: NumberInt(4),
            tipo: "MEDICACION",
            medicamento: "Amoxicilina",
            motivo: "Laceración leve",
            indicaciones: "Seguir indicaciones del veterinario",
            fecha_inicio: ISODate("2024-04-06T00:00:00Z"),
            fecha_fin: ISODate("2024-04-13T00:00:00Z"),
            fecha_proximo_control: ISODate("2024-05-06T00:00:00Z")
          }
        ]
      }
    ],
    observaciones: "Paciente estable al alta"
  },
  {
    _id: NumberInt(5),
    id_animal: NumberInt(5),
    id_clinica: NumberInt(5),
    id_veterinario: NumberInt(5),
    fecha: ISODate("2024-04-15T00:00:00Z"),
    motivo: "Problema digestivo",
    peso_kg: Double(8.5),
    triaje: {
      temperatura_c: Double(39.0),
      frecuencia_cardiaca: NumberInt(115),
      frecuencia_respiratoria: NumberInt(33),
      peso_kg: Double(8.5),
      condicion_corporal: NumberInt(3),
      mucosas: "ROSADAS"
    },
    examenes: [
      { tipo: "COPROPARASITOLOGICO", resultado: "Negativo", fecha: ISODate("2024-04-15T00:00:00Z") },
      { tipo: "ECOGRAFIA", resultado: "Leve engrosamiento intestinal", fecha: ISODate("2024-04-15T00:00:00Z"), archivo_url: "https://storage.huellitas.pe/examenes/77b000000000000000000005-2.pdf" }
    ],
    adjuntos: [
      { tipo: "FOTO", url: "https://storage.huellitas.pe/fotos/77b000000000000000000005.jpg", descripcion: "Foto de ingreso a consulta" },
      { tipo: "IMAGEN_DIAGNOSTICA", url: "https://storage.huellitas.pe/imagenes/77b000000000000000000005.dcm", descripcion: "Ecografia" }
    ],
    diagnosticos: [
      {
        id_diagnostico: NumberInt(5),
        descripcion: "Gastroenteritis",
        fecha: ISODate("2024-04-15T00:00:00Z"),
        observaciones: "Seguimiento según indicaciones",
        tratamientos: [
          {
            id_tratamiento: NumberInt(5),
            tipo: "MEDICACION",
            medicamento: "Metronidazol",
            motivo: "Gastroenteritis",
            indicaciones: "Seguir indicaciones del veterinario",
            fecha_inicio: ISODate("2024-04-15T00:00:00Z"),
            fecha_fin: ISODate("2024-04-22T00:00:00Z"),
            fecha_proximo_control: ISODate("2024-05-15T00:00:00Z")
          }
        ]
      }
    ],
    observaciones: "Paciente estable al alta"
  },
  {
    _id: NumberInt(6),
    id_animal: NumberInt(6),
    id_clinica: NumberInt(6),
    id_veterinario: NumberInt(6),
    fecha: ISODate("2024-04-24T00:00:00Z"),
    motivo: "Revisión dental",
    peso_kg: Double(9.4),
    triaje: {
      temperatura_c: Double(39.2),
      frecuencia_cardiaca: NumberInt(122),
      frecuencia_respiratoria: NumberInt(36),
      peso_kg: Double(9.4),
      condicion_corporal: NumberInt(4),
      mucosas: "ROSADAS"
    },
    adjuntos: [
      { tipo: "FOTO", url: "https://storage.huellitas.pe/fotos/77b000000000000000000006.jpg", descripcion: "Foto de ingreso a consulta" }
    ],
    diagnosticos: [
      {
        id_diagnostico: NumberInt(6),
        descripcion: "Sarro dental",
        fecha: ISODate("2024-04-24T00:00:00Z"),
        tratamientos: [
          {
            id_tratamiento: NumberInt(6),
            tipo: "OTRO",
            motivo: "Sarro dental",
            indicaciones: "Seguir indicaciones del veterinario",
            fecha_inicio: ISODate("2024-04-24T00:00:00Z"),
            fecha_fin: ISODate("2024-05-01T00:00:00Z"),
            fecha_proximo_control: ISODate("2024-05-24T00:00:00Z")
          }
        ]
      }
    ],
    observaciones: "Requiere control en 30 días"
  },
  {
    _id: NumberInt(7),
    id_animal: NumberInt(7),
    id_clinica: NumberInt(7),
    id_veterinario: NumberInt(7),
    fecha: ISODate("2024-05-03T00:00:00Z"),
    motivo: "Dermatitis",
    peso_kg: Double(10.3),
    triaje: {
      temperatura_c: Double(39.8),
      frecuencia_cardiaca: NumberInt(129),
      frecuencia_respiratoria: NumberInt(19),
      peso_kg: Double(10.3),
      condicion_corporal: NumberInt(5),
      mucosas: "PALIDAS"
    },
    examenes: [
      { tipo: "RASPADO_CUTANEO", resultado: "Negativo a ácaros", fecha: ISODate("2024-05-03T00:00:00Z") }
    ],
    adjuntos: [
      { tipo: "FOTO", url: "https://storage.huellitas.pe/fotos/77b000000000000000000007.jpg", descripcion: "Foto de ingreso a consulta" }
    ],
    diagnosticos: [
      {
        id_diagnostico: NumberInt(7),
        descripcion: "Dermatitis alérgica",
        fecha: ISODate("2024-05-03T00:00:00Z"),
        observaciones: "Seguimiento según indicaciones",
        tratamientos: [
          {
            id_tratamiento: NumberInt(7),
            tipo: "MEDICACION",
            medicamento: "Prednisolona",
            motivo: "Dermatitis alérgica",
            indicaciones: "Seguir indicaciones del veterinario",
            fecha_inicio: ISODate("2024-05-03T00:00:00Z"),
            fecha_fin: ISODate("2024-05-10T00:00:00Z"),
            fecha_proximo_control: ISODate("2024-06-02T00:00:00Z")
          }
        ]
      }
    ],
    observaciones: "Paciente estable al alta"
  },
  {
    _id: NumberInt(8),
    id_animal: NumberInt(8),
    id_clinica: NumberInt(8),
    id_veterinario: NumberInt(8),
    fecha: ISODate("2024-05-12T00:00:00Z"),
    motivo: "Control general",
    peso_kg: Double(11.2),
    triaje: {
      temperatura_c: Double(39.6),
      frecuencia_cardiaca: NumberInt(136),
      frecuencia_respiratoria: NumberInt(22),
      peso_kg: Double(11.2),
      condicion_corporal: NumberInt(6),
      mucosas: "ROSADAS"
    },
    examenes: [
      { tipo: "HEMOGRAMA", resultado: "Valores dentro de rango", fecha: ISODate("2024-05-12T00:00:00Z") }
    ],
    adjuntos: [
      { tipo: "FOTO", url: "https://storage.huellitas.pe/fotos/77b000000000000000000008.jpg", descripcion: "Foto de ingreso a consulta" }
    ],
    diagnosticos: [
      {
        id_diagnostico: NumberInt(8),
        descripcion: "Animal sano",
        fecha: ISODate("2024-05-12T00:00:00Z"),
        observaciones: "Seguimiento según indicaciones",
        tratamientos: [
          {
            id_tratamiento: NumberInt(8),
            tipo: "OTRO",
            motivo: "Animal sano",
            indicaciones: "Seguir indicaciones del veterinario",
            fecha_inicio: ISODate("2024-05-12T00:00:00Z"),
            fecha_fin: ISODate("2024-05-19T00:00:00Z"),
            fecha_proximo_control: ISODate("2024-06-11T00:00:00Z")
          }
        ]
      }
    ],
    observaciones: "Paciente estable al alta"
  },
  {
    _id: NumberInt(9),
    id_animal: NumberInt(9),
    id_clinica: NumberInt(9),
    id_veterinario: NumberInt(9),
    fecha: ISODate("2024-05-21T00:00:00Z"),
    motivo: "Vacunación anual",
    peso_kg: Double(12.1),
    triaje: {
      temperatura_c: Double(38.0),
      frecuencia_cardiaca: NumberInt(83),
      frecuencia_respiratoria: NumberInt(25),
      peso_kg: Double(12.1),
      condicion_corporal: NumberInt(7),
      mucosas: "CONGESTIVAS"
    },
    adjuntos: [
      { tipo: "FOTO", url: "https://storage.huellitas.pe/fotos/77b000000000000000000009.jpg", descripcion: "Foto de ingreso a consulta" }
    ],
    diagnosticos: [
      {
        id_diagnostico: NumberInt(9),
        descripcion: "Requiere refuerzo de vacuna",
        fecha: ISODate("2024-05-21T00:00:00Z"),
        tratamientos: [
          {
            id_tratamiento: NumberInt(9),
            tipo: "VACUNA",
            medicamento: "Vacuna séxtuple",
            motivo: "Requiere refuerzo de vacuna",
            indicaciones: "Seguir indicaciones del veterinario",
            fecha_inicio: ISODate("2024-05-21T00:00:00Z"),
            fecha_fin: ISODate("2024-05-28T00:00:00Z"),
            fecha_proximo_control: ISODate("2024-06-20T00:00:00Z")
          }
        ]
      }
    ],
    observaciones: "Requiere control en 30 días"
  },
  {
    _id: NumberInt(10),
    id_animal: NumberInt(10),
    id_clinica: NumberInt(10),
    id_veterinario: NumberInt(10),
    fecha: ISODate("2024-05-30T00:00:00Z"),
    motivo: "Desparasitación",
    peso_kg: Double(13.0),
    triaje: {
      temperatura_c: Double(38.2),
      frecuencia_cardiaca: NumberInt(90),
      frecuencia_respiratoria: NumberInt(28),
      peso_kg: Double(13.0),
      condicion_corporal: NumberInt(3),
      mucosas: "ROSADAS"
    },
    examenes: [
      { tipo: "COPROPARASITOLOGICO", resultado: "Presencia de huevos de Toxocara", fecha: ISODate("2024-05-30T00:00:00Z") }
    ],
    adjuntos: [
      { tipo: "FOTO", url: "https://storage.huellitas.pe/fotos/77b000000000000000000010.jpg", descripcion: "Foto de ingreso a consulta" }
    ],
    diagnosticos: [
      {
        id_diagnostico: NumberInt(10),
        descripcion: "Parásitos intestinales",
        fecha: ISODate("2024-05-30T00:00:00Z"),
        observaciones: "Seguimiento según indicaciones",
        tratamientos: [
          {
            id_tratamiento: NumberInt(10),
            tipo: "DESPARASITACION",
            medicamento: "Albendazol",
            motivo: "Parásitos intestinales",
            indicaciones: "Seguir indicaciones del veterinario",
            fecha_inicio: ISODate("2024-05-30T00:00:00Z"),
            fecha_fin: ISODate("2024-06-06T00:00:00Z"),
            fecha_proximo_control: ISODate("2024-06-29T00:00:00Z")
          }
        ]
      }
    ],
    observaciones: "Paciente estable al alta"
  },
  {
    _id: NumberInt(11),
    id_animal: NumberInt(11),
    id_clinica: NumberInt(11),
    id_veterinario: NumberInt(11),
    fecha: ISODate("2024-06-08T00:00:00Z"),
    motivo: "Esterilización",
    peso_kg: Double(13.9),
    triaje: {
      temperatura_c: Double(38.4),
      frecuencia_cardiaca: NumberInt(97),
      frecuencia_respiratoria: NumberInt(31),
      peso_kg: Double(13.9),
      condicion_corporal: NumberInt(4),
      mucosas: "ROSADAS"
    },
    examenes: [
      { tipo: "HEMOGRAMA", resultado: "Apto para cirugía", fecha: ISODate("2024-06-08T00:00:00Z") },
      { tipo: "BIOQUIMICA", resultado: "Función renal normal", fecha: ISODate("2024-06-08T00:00:00Z") }
    ],
    adjuntos: [
      { tipo: "FOTO", url: "https://storage.huellitas.pe/fotos/77b000000000000000000011.jpg", descripcion: "Foto de ingreso a consulta" }
    ],
    diagnosticos: [
      {
        id_diagnostico: NumberInt(11),
        descripcion: "Apto para esterilización",
        fecha: ISODate("2024-06-08T00:00:00Z"),
        observaciones: "Seguimiento según indicaciones",
        tratamientos: [
          {
            id_tratamiento: NumberInt(11),
            tipo: "ESTERILIZACION",
            motivo: "Apto para esterilización",
            indicaciones: "Seguir indicaciones del veterinario",
            fecha_inicio: ISODate("2024-06-08T00:00:00Z"),
            fecha_fin: ISODate("2024-06-15T00:00:00Z"),
            fecha_proximo_control: ISODate("2024-07-08T00:00:00Z")
          }
        ]
      }
    ],
    observaciones: "Paciente estable al alta"
  },
  {
    _id: NumberInt(12),
    id_animal: NumberInt(12),
    id_clinica: NumberInt(12),
    id_veterinario: NumberInt(12),
    fecha: ISODate("2024-06-17T00:00:00Z"),
    motivo: "Herida en pata",
    peso_kg: Double(14.8),
    triaje: {
      temperatura_c: Double(38.6),
      frecuencia_cardiaca: NumberInt(104),
      frecuencia_respiratoria: NumberInt(34),
      peso_kg: Double(14.8),
      condicion_corporal: NumberInt(5),
      mucosas: "PALIDAS"
    },
    examenes: [
      { tipo: "RADIOGRAFIA", resultado: "Sin compromiso óseo", fecha: ISODate("2024-06-17T00:00:00Z"), archivo_url: "https://storage.huellitas.pe/examenes/77b000000000000000000012-1.pdf" }
    ],
    adjuntos: [
      { tipo: "FOTO", url: "https://storage.huellitas.pe/fotos/77b000000000000000000012.jpg", descripcion: "Foto de ingreso a consulta" },
      { tipo: "IMAGEN_DIAGNOSTICA", url: "https://storage.huellitas.pe/imagenes/77b000000000000000000012.dcm", descripcion: "Radiografia" }
    ],
    diagnosticos: [
      {
        id_diagnostico: NumberInt(12),
        descripcion: "Laceración leve",
        fecha: ISODate("2024-06-17T00:00:00Z"),
        tratamientos: [
          {
            id_tratamiento: NumberInt(12),
            tipo: "MEDICACION",
            medicamento: "Amoxicilina",
            motivo: "Laceración leve",
            indicaciones: "Seguir indicaciones del veterinario",
            fecha_inicio: ISODate("2024-06-17T00:00:00Z"),
            fecha_fin: ISODate("2024-06-24T00:00:00Z"),
            fecha_proximo_control: ISODate("2024-07-17T00:00:00Z")
          }
        ]
      }
    ],
    observaciones: "Requiere control en 30 días"
  },
  {
    _id: NumberInt(13),
    id_animal: NumberInt(13),
    id_clinica: NumberInt(13),
    id_veterinario: NumberInt(13),
    fecha: ISODate("2024-06-26T00:00:00Z"),
    motivo: "Problema digestivo",
    peso_kg: Double(15.7),
    triaje: {
      temperatura_c: Double(38.8),
      frecuencia_cardiaca: NumberInt(111),
      frecuencia_respiratoria: NumberInt(37),
      peso_kg: Double(15.7),
      condicion_corporal: NumberInt(6),
      mucosas: "ROSADAS"
    },
    examenes: [
      { tipo: "COPROPARASITOLOGICO", resultado: "Negativo", fecha: ISODate("2024-06-26T00:00:00Z") },
      { tipo: "ECOGRAFIA", resultado: "Leve engrosamiento intestinal", fecha: ISODate("2024-06-26T00:00:00Z"), archivo_url: "https://storage.huellitas.pe/examenes/77b000000000000000000013-2.pdf" }
    ],
    adjuntos: [
      { tipo: "FOTO", url: "https://storage.huellitas.pe/fotos/77b000000000000000000013.jpg", descripcion: "Foto de ingreso a consulta" },
      { tipo: "IMAGEN_DIAGNOSTICA", url: "https://storage.huellitas.pe/imagenes/77b000000000000000000013.dcm", descripcion: "Ecografia" }
    ],
    diagnosticos: [
      {
        id_diagnostico: NumberInt(13),
        descripcion: "Gastroenteritis",
        fecha: ISODate("2024-06-26T00:00:00Z"),
        observaciones: "Seguimiento según indicaciones",
        tratamientos: [
          {
            id_tratamiento: NumberInt(13),
            tipo: "MEDICACION",
            medicamento: "Metronidazol",
            motivo: "Gastroenteritis",
            indicaciones: "Seguir indicaciones del veterinario",
            fecha_inicio: ISODate("2024-06-26T00:00:00Z"),
            fecha_fin: ISODate("2024-07-03T00:00:00Z"),
            fecha_proximo_control: ISODate("2024-07-26T00:00:00Z")
          }
        ]
      }
    ],
    observaciones: "Paciente estable al alta"
  },
  {
    _id: NumberInt(14),
    id_animal: NumberInt(14),
    id_clinica: NumberInt(14),
    id_veterinario: NumberInt(14),
    fecha: ISODate("2024-07-05T00:00:00Z"),
    motivo: "Revisión dental",
    peso_kg: Double(16.6),
    triaje: {
      temperatura_c: Double(39.8),
      frecuencia_cardiaca: NumberInt(118),
      frecuencia_respiratoria: NumberInt(20),
      peso_kg: Double(16.6),
      condicion_corporal: NumberInt(7),
      mucosas: "CONGESTIVAS"
    },
    adjuntos: [
      { tipo: "FOTO", url: "https://storage.huellitas.pe/fotos/77b000000000000000000014.jpg", descripcion: "Foto de ingreso a consulta" }
    ],
    diagnosticos: [
      {
        id_diagnostico: NumberInt(14),
        descripcion: "Sarro dental",
        fecha: ISODate("2024-07-05T00:00:00Z"),
        observaciones: "Seguimiento según indicaciones",
        tratamientos: [
          {
            id_tratamiento: NumberInt(14),
            tipo: "OTRO",
            motivo: "Sarro dental",
            indicaciones: "Seguir indicaciones del veterinario",
            fecha_inicio: ISODate("2024-07-05T00:00:00Z"),
            fecha_fin: ISODate("2024-07-12T00:00:00Z"),
            fecha_proximo_control: ISODate("2024-08-04T00:00:00Z")
          }
        ]
      }
    ],
    observaciones: "Paciente estable al alta"
  },
  {
    _id: NumberInt(15),
    id_animal: NumberInt(15),
    id_clinica: NumberInt(15),
    id_veterinario: NumberInt(15),
    fecha: ISODate("2024-07-14T00:00:00Z"),
    motivo: "Dermatitis",
    peso_kg: Double(17.5),
    triaje: {
      temperatura_c: Double(39.2),
      frecuencia_cardiaca: NumberInt(125),
      frecuencia_respiratoria: NumberInt(23),
      peso_kg: Double(17.5),
      condicion_corporal: NumberInt(3),
      mucosas: "ROSADAS"
    },
    examenes: [
      { tipo: "RASPADO_CUTANEO", resultado: "Negativo a ácaros", fecha: ISODate("2024-07-14T00:00:00Z") }
    ],
    adjuntos: [
      { tipo: "FOTO", url: "https://storage.huellitas.pe/fotos/77b000000000000000000015.jpg", descripcion: "Foto de ingreso a consulta" }
    ],
    diagnosticos: [
      {
        id_diagnostico: NumberInt(15),
        descripcion: "Dermatitis alérgica",
        fecha: ISODate("2024-07-14T00:00:00Z"),
        tratamientos: [
          {
            id_tratamiento: NumberInt(15),
            tipo: "MEDICACION",
            medicamento: "Prednisolona",
            motivo: "Dermatitis alérgica",
            indicaciones: "Seguir indicaciones del veterinario",
            fecha_inicio: ISODate("2024-07-14T00:00:00Z"),
            fecha_fin: ISODate("2024-07-21T00:00:00Z"),
            fecha_proximo_control: ISODate("2024-08-13T00:00:00Z")
          }
        ]
      }
    ],
    observaciones: "Requiere control en 30 días"
  },
  {
    _id: NumberInt(16),
    id_animal: NumberInt(16),
    id_clinica: NumberInt(16),
    id_veterinario: NumberInt(16),
    fecha: ISODate("2024-07-23T00:00:00Z"),
    motivo: "Control general",
    peso_kg: Double(18.4),
    triaje: {
      temperatura_c: Double(39.4),
      frecuencia_cardiaca: NumberInt(132),
      frecuencia_respiratoria: NumberInt(26),
      peso_kg: Double(18.4),
      condicion_corporal: NumberInt(4),
      mucosas: "ROSADAS"
    },
    examenes: [
      { tipo: "HEMOGRAMA", resultado: "Valores dentro de rango", fecha: ISODate("2024-07-23T00:00:00Z") }
    ],
    adjuntos: [
      { tipo: "FOTO", url: "https://storage.huellitas.pe/fotos/77b000000000000000000016.jpg", descripcion: "Foto de ingreso a consulta" }
    ],
    diagnosticos: [
      {
        id_diagnostico: NumberInt(16),
        descripcion: "Animal sano",
        fecha: ISODate("2024-07-23T00:00:00Z"),
        observaciones: "Seguimiento según indicaciones",
        tratamientos: [
          {
            id_tratamiento: NumberInt(16),
            tipo: "OTRO",
            motivo: "Animal sano",
            indicaciones: "Seguir indicaciones del veterinario",
            fecha_inicio: ISODate("2024-07-23T00:00:00Z"),
            fecha_fin: ISODate("2024-07-30T00:00:00Z"),
            fecha_proximo_control: ISODate("2024-08-22T00:00:00Z")
          }
        ]
      }
    ],
    observaciones: "Paciente estable al alta"
  },
  {
    _id: NumberInt(17),
    id_animal: NumberInt(17),
    id_clinica: NumberInt(17),
    id_veterinario: NumberInt(17),
    fecha: ISODate("2024-08-01T00:00:00Z"),
    motivo: "Vacunación anual",
    peso_kg: Double(19.3),
    triaje: {
      temperatura_c: Double(39.6),
      frecuencia_cardiaca: NumberInt(139),
      frecuencia_respiratoria: NumberInt(29),
      peso_kg: Double(19.3),
      condicion_corporal: NumberInt(5),
      mucosas: "PALIDAS"
    },
    adjuntos: [
      { tipo: "FOTO", url: "https://storage.huellitas.pe/fotos/77b000000000000000000017.jpg", descripcion: "Foto de ingreso a consulta" }
    ],
    diagnosticos: [
      {
        id_diagnostico: NumberInt(17),
        descripcion: "Requiere refuerzo de vacuna",
        fecha: ISODate("2024-08-01T00:00:00Z"),
        observaciones: "Seguimiento según indicaciones",
        tratamientos: [
          {
            id_tratamiento: NumberInt(17),
            tipo: "VACUNA",
            medicamento: "Vacuna séxtuple",
            motivo: "Requiere refuerzo de vacuna",
            indicaciones: "Seguir indicaciones del veterinario",
            fecha_inicio: ISODate("2024-08-01T00:00:00Z"),
            fecha_fin: ISODate("2024-08-08T00:00:00Z"),
            fecha_proximo_control: ISODate("2024-08-31T00:00:00Z")
          }
        ]
      }
    ],
    observaciones: "Paciente estable al alta"
  },
  {
    _id: NumberInt(18),
    id_animal: NumberInt(18),
    id_clinica: NumberInt(18),
    id_veterinario: NumberInt(18),
    fecha: ISODate("2024-08-10T00:00:00Z"),
    motivo: "Desparasitación",
    peso_kg: Double(20.2),
    triaje: {
      temperatura_c: Double(38.0),
      frecuencia_cardiaca: NumberInt(86),
      frecuencia_respiratoria: NumberInt(32),
      peso_kg: Double(20.2),
      condicion_corporal: NumberInt(6),
      mucosas: "ROSADAS"
    },
    examenes: [
      { tipo: "COPROPARASITOLOGICO", resultado: "Presencia de huevos de Toxocara", fecha: ISODate("2024-08-10T00:00:00Z") }
    ],
    adjuntos: [
      { tipo: "FOTO", url: "https://storage.huellitas.pe/fotos/77b000000000000000000018.jpg", descripcion: "Foto de ingreso a consulta" }
    ],
    diagnosticos: [
      {
        id_diagnostico: NumberInt(18),
        descripcion: "Parásitos intestinales",
        fecha: ISODate("2024-08-10T00:00:00Z"),
        tratamientos: [
          {
            id_tratamiento: NumberInt(18),
            tipo: "DESPARASITACION",
            medicamento: "Albendazol",
            motivo: "Parásitos intestinales",
            indicaciones: "Seguir indicaciones del veterinario",
            fecha_inicio: ISODate("2024-08-10T00:00:00Z"),
            fecha_fin: ISODate("2024-08-17T00:00:00Z"),
            fecha_proximo_control: ISODate("2024-09-09T00:00:00Z")
          }
        ]
      }
    ],
    observaciones: "Requiere control en 30 días"
  },
  {
    _id: NumberInt(19),
    id_animal: NumberInt(19),
    id_clinica: NumberInt(19),
    id_veterinario: NumberInt(19),
    fecha: ISODate("2024-08-19T00:00:00Z"),
    motivo: "Esterilización",
    peso_kg: Double(21.1),
    triaje: {
      temperatura_c: Double(38.2),
      frecuencia_cardiaca: NumberInt(93),
      frecuencia_respiratoria: NumberInt(35),
      peso_kg: Double(21.1),
      condicion_corporal: NumberInt(7),
      mucosas: "CONGESTIVAS"
    },
    examenes: [
      { tipo: "HEMOGRAMA", resultado: "Apto para cirugía", fecha: ISODate("2024-08-19T00:00:00Z") },
      { tipo: "BIOQUIMICA", resultado: "Función renal normal", fecha: ISODate("2024-08-19T00:00:00Z") }
    ],
    adjuntos: [
      { tipo: "FOTO", url: "https://storage.huellitas.pe/fotos/77b000000000000000000019.jpg", descripcion: "Foto de ingreso a consulta" }
    ],
    diagnosticos: [
      {
        id_diagnostico: NumberInt(19),
        descripcion: "Apto para esterilización",
        fecha: ISODate("2024-08-19T00:00:00Z"),
        observaciones: "Seguimiento según indicaciones",
        tratamientos: [
          {
            id_tratamiento: NumberInt(19),
            tipo: "ESTERILIZACION",
            motivo: "Apto para esterilización",
            indicaciones: "Seguir indicaciones del veterinario",
            fecha_inicio: ISODate("2024-08-19T00:00:00Z"),
            fecha_fin: ISODate("2024-08-26T00:00:00Z"),
            fecha_proximo_control: ISODate("2024-09-18T00:00:00Z")
          }
        ]
      }
    ],
    observaciones: "Paciente estable al alta"
  },
  {
    _id: NumberInt(20),
    id_animal: NumberInt(20),
    id_clinica: NumberInt(20),
    id_veterinario: NumberInt(20),
    fecha: ISODate("2024-08-28T00:00:00Z"),
    motivo: "Herida en pata",
    peso_kg: Double(22.0),
    triaje: {
      temperatura_c: Double(38.4),
      frecuencia_cardiaca: NumberInt(100),
      frecuencia_respiratoria: NumberInt(18),
      peso_kg: Double(22.0),
      condicion_corporal: NumberInt(3),
      mucosas: "ROSADAS"
    },
    examenes: [
      { tipo: "RADIOGRAFIA", resultado: "Sin compromiso óseo", fecha: ISODate("2024-08-28T00:00:00Z"), archivo_url: "https://storage.huellitas.pe/examenes/77b000000000000000000020-1.pdf" }
    ],
    adjuntos: [
      { tipo: "FOTO", url: "https://storage.huellitas.pe/fotos/77b000000000000000000020.jpg", descripcion: "Foto de ingreso a consulta" },
      { tipo: "IMAGEN_DIAGNOSTICA", url: "https://storage.huellitas.pe/imagenes/77b000000000000000000020.dcm", descripcion: "Radiografia" }
    ],
    diagnosticos: [
      {
        id_diagnostico: NumberInt(20),
        descripcion: "Laceración leve",
        fecha: ISODate("2024-08-28T00:00:00Z"),
        observaciones: "Seguimiento según indicaciones",
        tratamientos: [
          {
            id_tratamiento: NumberInt(20),
            tipo: "MEDICACION",
            medicamento: "Amoxicilina",
            motivo: "Laceración leve",
            indicaciones: "Seguir indicaciones del veterinario",
            fecha_inicio: ISODate("2024-08-28T00:00:00Z"),
            fecha_fin: ISODate("2024-09-04T00:00:00Z"),
            fecha_proximo_control: ISODate("2024-09-27T00:00:00Z")
          }
        ]
      }
    ],
    observaciones: "Paciente estable al alta"
  },
  {
    _id: NumberInt(21),
    id_animal: NumberInt(1),
    id_clinica: NumberInt(1),
    id_veterinario: NumberInt(1),
    fecha: ISODate("2024-09-06T00:00:00Z"),
    motivo: "Problema digestivo",
    peso_kg: Double(22.9),
    triaje: {
      temperatura_c: Double(39.8),
      frecuencia_cardiaca: NumberInt(107),
      frecuencia_respiratoria: NumberInt(21),
      peso_kg: Double(22.9),
      condicion_corporal: NumberInt(4),
      mucosas: "ROSADAS"
    },
    examenes: [
      { tipo: "COPROPARASITOLOGICO", resultado: "Negativo", fecha: ISODate("2024-09-06T00:00:00Z") },
      { tipo: "ECOGRAFIA", resultado: "Leve engrosamiento intestinal", fecha: ISODate("2024-09-06T00:00:00Z"), archivo_url: "https://storage.huellitas.pe/examenes/77b000000000000000000021-2.pdf" }
    ],
    adjuntos: [
      { tipo: "FOTO", url: "https://storage.huellitas.pe/fotos/77b000000000000000000021.jpg", descripcion: "Foto de ingreso a consulta" },
      { tipo: "IMAGEN_DIAGNOSTICA", url: "https://storage.huellitas.pe/imagenes/77b000000000000000000021.dcm", descripcion: "Ecografia" }
    ],
    diagnosticos: [
      {
        id_diagnostico: NumberInt(21),
        descripcion: "Gastroenteritis",
        fecha: ISODate("2024-09-06T00:00:00Z"),
        tratamientos: [
          {
            id_tratamiento: NumberInt(21),
            tipo: "MEDICACION",
            medicamento: "Metronidazol",
            motivo: "Gastroenteritis",
            indicaciones: "Seguir indicaciones del veterinario",
            fecha_inicio: ISODate("2024-09-06T00:00:00Z"),
            fecha_fin: ISODate("2024-09-13T00:00:00Z"),
            fecha_proximo_control: ISODate("2024-10-06T00:00:00Z")
          }
        ]
      }
    ],
    observaciones: "Requiere control en 30 días"
  },
  {
    _id: NumberInt(22),
    id_animal: NumberInt(2),
    id_clinica: NumberInt(2),
    id_veterinario: NumberInt(2),
    fecha: ISODate("2024-09-15T00:00:00Z"),
    motivo: "Revisión dental",
    peso_kg: Double(23.8),
    triaje: {
      temperatura_c: Double(38.8),
      frecuencia_cardiaca: NumberInt(114),
      frecuencia_respiratoria: NumberInt(24),
      peso_kg: Double(23.8),
      condicion_corporal: NumberInt(5),
      mucosas: "PALIDAS"
    },
    adjuntos: [
      { tipo: "FOTO", url: "https://storage.huellitas.pe/fotos/77b000000000000000000022.jpg", descripcion: "Foto de ingreso a consulta" }
    ],
    diagnosticos: [
      {
        id_diagnostico: NumberInt(22),
        descripcion: "Sarro dental",
        fecha: ISODate("2024-09-15T00:00:00Z"),
        observaciones: "Seguimiento según indicaciones",
        tratamientos: [
          {
            id_tratamiento: NumberInt(22),
            tipo: "OTRO",
            motivo: "Sarro dental",
            indicaciones: "Seguir indicaciones del veterinario",
            fecha_inicio: ISODate("2024-09-15T00:00:00Z"),
            fecha_fin: ISODate("2024-09-22T00:00:00Z"),
            fecha_proximo_control: ISODate("2024-10-15T00:00:00Z")
          }
        ]
      }
    ],
    observaciones: "Paciente estable al alta"
  },
  {
    _id: NumberInt(23),
    id_animal: NumberInt(3),
    id_clinica: NumberInt(3),
    id_veterinario: NumberInt(3),
    fecha: ISODate("2024-09-24T00:00:00Z"),
    motivo: "Dermatitis",
    peso_kg: Double(24.7),
    triaje: {
      temperatura_c: Double(39.0),
      frecuencia_cardiaca: NumberInt(121),
      frecuencia_respiratoria: NumberInt(27),
      peso_kg: Double(24.7),
      condicion_corporal: NumberInt(6),
      mucosas: "ROSADAS"
    },
    examenes: [
      { tipo: "RASPADO_CUTANEO", resultado: "Negativo a ácaros", fecha: ISODate("2024-09-24T00:00:00Z") }
    ],
    adjuntos: [
      { tipo: "FOTO", url: "https://storage.huellitas.pe/fotos/77b000000000000000000023.jpg", descripcion: "Foto de ingreso a consulta" }
    ],
    diagnosticos: [
      {
        id_diagnostico: NumberInt(23),
        descripcion: "Dermatitis alérgica",
        fecha: ISODate("2024-09-24T00:00:00Z"),
        observaciones: "Seguimiento según indicaciones",
        tratamientos: [
          {
            id_tratamiento: NumberInt(23),
            tipo: "MEDICACION",
            medicamento: "Prednisolona",
            motivo: "Dermatitis alérgica",
            indicaciones: "Seguir indicaciones del veterinario",
            fecha_inicio: ISODate("2024-09-24T00:00:00Z"),
            fecha_fin: ISODate("2024-10-01T00:00:00Z"),
            fecha_proximo_control: ISODate("2024-10-24T00:00:00Z")
          }
        ]
      }
    ],
    observaciones: "Paciente estable al alta"
  },
  {
    _id: NumberInt(24),
    id_animal: NumberInt(4),
    id_clinica: NumberInt(4),
    id_veterinario: NumberInt(4),
    fecha: ISODate("2024-10-03T00:00:00Z"),
    motivo: "Control general",
    peso_kg: Double(25.6),
    triaje: {
      temperatura_c: Double(39.2),
      frecuencia_cardiaca: NumberInt(128),
      frecuencia_respiratoria: NumberInt(30),
      peso_kg: Double(25.6),
      condicion_corporal: NumberInt(7),
      mucosas: "CONGESTIVAS"
    },
    examenes: [
      { tipo: "HEMOGRAMA", resultado: "Valores dentro de rango", fecha: ISODate("2024-10-03T00:00:00Z") }
    ],
    adjuntos: [
      { tipo: "FOTO", url: "https://storage.huellitas.pe/fotos/77b000000000000000000024.jpg", descripcion: "Foto de ingreso a consulta" }
    ],
    diagnosticos: [
      {
        id_diagnostico: NumberInt(24),
        descripcion: "Animal sano",
        fecha: ISODate("2024-10-03T00:00:00Z"),
        tratamientos: [
          {
            id_tratamiento: NumberInt(24),
            tipo: "OTRO",
            motivo: "Animal sano",
            indicaciones: "Seguir indicaciones del veterinario",
            fecha_inicio: ISODate("2024-10-03T00:00:00Z"),
            fecha_fin: ISODate("2024-10-10T00:00:00Z"),
            fecha_proximo_control: ISODate("2024-11-02T00:00:00Z")
          }
        ]
      }
    ],
    observaciones: "Requiere control en 30 días"
  },
  {
    _id: NumberInt(25),
    id_animal: NumberInt(5),
    id_clinica: NumberInt(5),
    id_veterinario: NumberInt(5),
    fecha: ISODate("2024-10-12T00:00:00Z"),
    motivo: "Vacunación anual",
    peso_kg: Double(26.5),
    triaje: {
      temperatura_c: Double(39.4),
      frecuencia_cardiaca: NumberInt(135),
      frecuencia_respiratoria: NumberInt(33),
      peso_kg: Double(26.5),
      condicion_corporal: NumberInt(3),
      mucosas: "ROSADAS"
    },
    adjuntos: [
      { tipo: "FOTO", url: "https://storage.huellitas.pe/fotos/77b000000000000000000025.jpg", descripcion: "Foto de ingreso a consulta" }
    ],
    diagnosticos: [
      {
        id_diagnostico: NumberInt(25),
        descripcion: "Requiere refuerzo de vacuna",
        fecha: ISODate("2024-10-12T00:00:00Z"),
        observaciones: "Seguimiento según indicaciones",
        tratamientos: [
          {
            id_tratamiento: NumberInt(25),
            tipo: "VACUNA",
            medicamento: "Vacuna séxtuple",
            motivo: "Requiere refuerzo de vacuna",
            indicaciones: "Seguir indicaciones del veterinario",
            fecha_inicio: ISODate("2024-10-12T00:00:00Z"),
            fecha_fin: ISODate("2024-10-19T00:00:00Z"),
            fecha_proximo_control: ISODate("2024-11-11T00:00:00Z")
          }
        ]
      }
    ],
    observaciones: "Paciente estable al alta"
  },
  {
    _id: NumberInt(26),
    id_animal: NumberInt(6),
    id_clinica: NumberInt(6),
    id_veterinario: NumberInt(6),
    fecha: ISODate("2024-10-21T00:00:00Z"),
    motivo: "Desparasitación",
    peso_kg: Double(27.4),
    triaje: {
      temperatura_c: Double(39.6),
      frecuencia_cardiaca: NumberInt(82),
      frecuencia_respiratoria: NumberInt(36),
      peso_kg: Double(27.4),
      condicion_corporal: NumberInt(4),
      mucosas: "ROSADAS"
    },
    examenes: [
      { tipo: "COPROPARASITOLOGICO", resultado: "Presencia de huevos de Toxocara", fecha: ISODate("2024-10-21T00:00:00Z") }
    ],
    adjuntos: [
      { tipo: "FOTO", url: "https://storage.huellitas.pe/fotos/77b000000000000000000026.jpg", descripcion: "Foto de ingreso a consulta" }
    ],
    diagnosticos: [
      {
        id_diagnostico: NumberInt(26),
        descripcion: "Parásitos intestinales",
        fecha: ISODate("2024-10-21T00:00:00Z"),
        observaciones: "Seguimiento según indicaciones",
        tratamientos: [
          {
            id_tratamiento: NumberInt(26),
            tipo: "DESPARASITACION",
            medicamento: "Albendazol",
            motivo: "Parásitos intestinales",
            indicaciones: "Seguir indicaciones del veterinario",
            fecha_inicio: ISODate("2024-10-21T00:00:00Z"),
            fecha_fin: ISODate("2024-10-28T00:00:00Z"),
            fecha_proximo_control: ISODate("2024-11-20T00:00:00Z")
          }
        ]
      }
    ],
    observaciones: "Paciente estable al alta"
  },
  {
    _id: NumberInt(27),
    id_animal: NumberInt(7),
    id_clinica: NumberInt(7),
    id_veterinario: NumberInt(7),
    fecha: ISODate("2024-10-30T00:00:00Z"),
    motivo: "Esterilización",
    peso_kg: Double(28.3),
    triaje: {
      temperatura_c: Double(38.0),
      frecuencia_cardiaca: NumberInt(89),
      frecuencia_respiratoria: NumberInt(19),
      peso_kg: Double(28.3),
      condicion_corporal: NumberInt(5),
      mucosas: "PALIDAS"
    },
    examenes: [
      { tipo: "HEMOGRAMA", resultado: "Apto para cirugía", fecha: ISODate("2024-10-30T00:00:00Z") },
      { tipo: "BIOQUIMICA", resultado: "Función renal normal", fecha: ISODate("2024-10-30T00:00:00Z") }
    ],
    adjuntos: [
      { tipo: "FOTO", url: "https://storage.huellitas.pe/fotos/77b000000000000000000027.jpg", descripcion: "Foto de ingreso a consulta" }
    ],
    diagnosticos: [
      {
        id_diagnostico: NumberInt(27),
        descripcion: "Apto para esterilización",
        fecha: ISODate("2024-10-30T00:00:00Z"),
        tratamientos: [
          {
            id_tratamiento: NumberInt(27),
            tipo: "ESTERILIZACION",
            motivo: "Apto para esterilización",
            indicaciones: "Seguir indicaciones del veterinario",
            fecha_inicio: ISODate("2024-10-30T00:00:00Z"),
            fecha_fin: ISODate("2024-11-06T00:00:00Z"),
            fecha_proximo_control: ISODate("2024-11-29T00:00:00Z")
          }
        ]
      }
    ],
    observaciones: "Requiere control en 30 días"
  },
  {
    _id: NumberInt(28),
    id_animal: NumberInt(8),
    id_clinica: NumberInt(8),
    id_veterinario: NumberInt(8),
    fecha: ISODate("2024-11-08T00:00:00Z"),
    motivo: "Herida en pata",
    peso_kg: Double(29.2),
    triaje: {
      temperatura_c: Double(39.8),
      frecuencia_cardiaca: NumberInt(96),
      frecuencia_respiratoria: NumberInt(22),
      peso_kg: Double(29.2),
      condicion_corporal: NumberInt(6),
      mucosas: "ROSADAS"
    },
    examenes: [
      { tipo: "RADIOGRAFIA", resultado: "Sin compromiso óseo", fecha: ISODate("2024-11-08T00:00:00Z"), archivo_url: "https://storage.huellitas.pe/examenes/77b000000000000000000028-1.pdf" }
    ],
    adjuntos: [
      { tipo: "FOTO", url: "https://storage.huellitas.pe/fotos/77b000000000000000000028.jpg", descripcion: "Foto de ingreso a consulta" },
      { tipo: "IMAGEN_DIAGNOSTICA", url: "https://storage.huellitas.pe/imagenes/77b000000000000000000028.dcm", descripcion: "Radiografia" }
    ],
    diagnosticos: [
      {
        id_diagnostico: NumberInt(28),
        descripcion: "Laceración leve",
        fecha: ISODate("2024-11-08T00:00:00Z"),
        observaciones: "Seguimiento según indicaciones",
        tratamientos: [
          {
            id_tratamiento: NumberInt(28),
            tipo: "MEDICACION",
            medicamento: "Amoxicilina",
            motivo: "Laceración leve",
            indicaciones: "Seguir indicaciones del veterinario",
            fecha_inicio: ISODate("2024-11-08T00:00:00Z"),
            fecha_fin: ISODate("2024-11-15T00:00:00Z"),
            fecha_proximo_control: ISODate("2024-12-08T00:00:00Z")
          }
        ]
      }
    ],
    observaciones: "Paciente estable al alta"
  },
  {
    _id: NumberInt(29),
    id_animal: NumberInt(9),
    id_clinica: NumberInt(9),
    id_veterinario: NumberInt(9),
    fecha: ISODate("2024-11-17T00:00:00Z"),
    motivo: "Problema digestivo",
    peso_kg: Double(30.1),
    triaje: {
      temperatura_c: Double(38.4),
      frecuencia_cardiaca: NumberInt(103),
      frecuencia_respiratoria: NumberInt(25),
      peso_kg: Double(30.1),
      condicion_corporal: NumberInt(7),
      mucosas: "CONGESTIVAS"
    },
    examenes: [
      { tipo: "COPROPARASITOLOGICO", resultado: "Negativo", fecha: ISODate("2024-11-17T00:00:00Z") },
      { tipo: "ECOGRAFIA", resultado: "Leve engrosamiento intestinal", fecha: ISODate("2024-11-17T00:00:00Z"), archivo_url: "https://storage.huellitas.pe/examenes/77b000000000000000000029-2.pdf" }
    ],
    adjuntos: [
      { tipo: "FOTO", url: "https://storage.huellitas.pe/fotos/77b000000000000000000029.jpg", descripcion: "Foto de ingreso a consulta" },
      { tipo: "IMAGEN_DIAGNOSTICA", url: "https://storage.huellitas.pe/imagenes/77b000000000000000000029.dcm", descripcion: "Ecografia" }
    ],
    diagnosticos: [
      {
        id_diagnostico: NumberInt(29),
        descripcion: "Gastroenteritis",
        fecha: ISODate("2024-11-17T00:00:00Z"),
        observaciones: "Seguimiento según indicaciones",
        tratamientos: [
          {
            id_tratamiento: NumberInt(29),
            tipo: "MEDICACION",
            medicamento: "Metronidazol",
            motivo: "Gastroenteritis",
            indicaciones: "Seguir indicaciones del veterinario",
            fecha_inicio: ISODate("2024-11-17T00:00:00Z"),
            fecha_fin: ISODate("2024-11-24T00:00:00Z"),
            fecha_proximo_control: ISODate("2024-12-17T00:00:00Z")
          }
        ]
      }
    ],
    observaciones: "Paciente estable al alta"
  },
  {
    _id: NumberInt(30),
    id_animal: NumberInt(10),
    id_clinica: NumberInt(10),
    id_veterinario: NumberInt(10),
    fecha: ISODate("2024-11-26T00:00:00Z"),
    motivo: "Revisión dental",
    peso_kg: Double(31.0),
    triaje: {
      temperatura_c: Double(38.6),
      frecuencia_cardiaca: NumberInt(110),
      frecuencia_respiratoria: NumberInt(28),
      peso_kg: Double(31.0),
      condicion_corporal: NumberInt(3),
      mucosas: "ROSADAS"
    },
    adjuntos: [
      { tipo: "FOTO", url: "https://storage.huellitas.pe/fotos/77b000000000000000000030.jpg", descripcion: "Foto de ingreso a consulta" }
    ],
    diagnosticos: [
      {
        id_diagnostico: NumberInt(30),
        descripcion: "Sarro dental",
        fecha: ISODate("2024-11-26T00:00:00Z"),
        tratamientos: [
          {
            id_tratamiento: NumberInt(30),
            tipo: "OTRO",
            motivo: "Sarro dental",
            indicaciones: "Seguir indicaciones del veterinario",
            fecha_inicio: ISODate("2024-11-26T00:00:00Z"),
            fecha_fin: ISODate("2024-12-03T00:00:00Z"),
            fecha_proximo_control: ISODate("2024-12-26T00:00:00Z")
          }
        ]
      }
    ],
    observaciones: "Requiere control en 30 días"
  }
]);

print("atenciones: " + tdb.atenciones.countDocuments() + " documentos");
