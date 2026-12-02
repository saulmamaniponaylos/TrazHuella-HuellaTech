// TrazHuella - carga de documentos de la colección reportes
// Ejecutar después de reportes_schema.js
const tdb = db.getSiblingDB("trazhuella");

tdb.reportes.insertMany([
  {
    _id: NumberInt(1),
    id_albergue: NumberInt(1),
    fecha: ISODate("2025-12-02T09:00:00Z"),
    periodo_inicio: ISODate("2025-01-01T00:00:00Z"),
    periodo_fin: ISODate("2025-01-31T00:00:00Z"),
    observacion: "Reporte general de transparencia",
    gastos: [NumberInt(1)],
    publicacion: {
      estado: "PUBLICADO",
      fecha: ISODate("2025-12-03T09:00:00Z"),
      canales: ["WEB", "FACEBOOK", "INSTAGRAM"],
      interacciones: { vistas: NumberInt(586), descargas: NumberInt(73), compartidos: NumberInt(21) },
      comentarios: [
        { autor: "PUBLICO", texto: "¿Aceptan voluntarios?", fecha: ISODate("2025-12-08T09:00:00Z"), respondido: true }
      ],
      evidencias: [
        { id_gasto: NumberInt(1), tipo: "COMPROBANTE_ESCANEADO", url: "https://storage.huellitas.pe/evidencias/g01_comprobante_escaneado.jpg" },
        { id_gasto: NumberInt(1), tipo: "FOTO_USO", url: "https://storage.huellitas.pe/evidencias/g01_foto_uso.jpg" }
      ]
    }
  },
  {
    _id: NumberInt(2),
    id_albergue: NumberInt(1),
    fecha: ISODate("2025-12-03T09:00:00Z"),
    periodo_inicio: ISODate("2025-02-01T00:00:00Z"),
    periodo_fin: ISODate("2025-02-28T00:00:00Z"),
    observacion: "Reporte general de transparencia",
    gastos: [NumberInt(2)],
    publicacion: {
      estado: "PUBLICADO",
      fecha: ISODate("2025-12-04T09:00:00Z"),
      canales: ["WEB", "FACEBOOK"],
      interacciones: { vistas: NumberInt(583), descargas: NumberInt(41), compartidos: NumberInt(16) },
      comentarios: [
        { autor: "PUBLICO", texto: "¿Cómo puedo donar alimento?", fecha: ISODate("2025-12-11T09:00:00Z"), respondido: true }
      ],
      evidencias: [
        { id_gasto: NumberInt(2), tipo: "COMPROBANTE_ESCANEADO", url: "https://storage.huellitas.pe/evidencias/g02_comprobante_escaneado.jpg" },
        { id_gasto: NumberInt(2), tipo: "FOTO_COMPRA", url: "https://storage.huellitas.pe/evidencias/g02_foto_compra.jpg" }
      ]
    }
  },
  {
    _id: NumberInt(3),
    id_albergue: NumberInt(2),
    id_donante: NumberInt(3),
    fecha: ISODate("2025-12-04T09:00:00Z"),
    periodo_inicio: ISODate("2025-03-01T00:00:00Z"),
    periodo_fin: ISODate("2025-03-31T00:00:00Z"),
    observacion: "Reporte personalizado para donante",
    gastos: [NumberInt(3)],
    publicacion: {
      estado: "PUBLICADO",
      fecha: ISODate("2025-12-05T09:00:00Z"),
      canales: ["WEB"],
      interacciones: { vistas: NumberInt(289), descargas: NumberInt(48), compartidos: NumberInt(8) },
      comentarios: [
        {
          autor: "DONANTE",
          id_donante: NumberInt(3),
          texto: "Gracias por mostrar en qué se usó mi aporte",
          fecha: ISODate("2025-12-06T09:00:00Z"),
          respondido: true
        }
      ],
      evidencias: [
        { id_gasto: NumberInt(3), tipo: "COMPROBANTE_ESCANEADO", url: "https://storage.huellitas.pe/evidencias/g03_comprobante_escaneado.jpg" }
      ]
    }
  },
  {
    _id: NumberInt(4),
    id_albergue: NumberInt(2),
    fecha: ISODate("2025-12-05T09:00:00Z"),
    periodo_inicio: ISODate("2025-04-01T00:00:00Z"),
    periodo_fin: ISODate("2025-04-30T00:00:00Z"),
    observacion: "Reporte general de transparencia",
    gastos: [NumberInt(4)],
    publicacion: {
      estado: "PUBLICADO",
      fecha: ISODate("2025-12-06T09:00:00Z"),
      canales: ["WEB", "CORREO"],
      interacciones: { vistas: NumberInt(681), descargas: NumberInt(75), compartidos: NumberInt(29) },
      comentarios: [],
      evidencias: [
        { id_gasto: NumberInt(4), tipo: "COMPROBANTE_ESCANEADO", url: "https://storage.huellitas.pe/evidencias/g04_comprobante_escaneado.jpg" }
      ]
    }
  },
  {
    _id: NumberInt(5),
    id_albergue: NumberInt(3),
    fecha: ISODate("2025-12-06T09:00:00Z"),
    periodo_inicio: ISODate("2025-05-01T00:00:00Z"),
    periodo_fin: ISODate("2025-05-31T00:00:00Z"),
    observacion: "Reporte general de transparencia",
    gastos: [NumberInt(5)],
    publicacion: {
      estado: "PUBLICADO",
      fecha: ISODate("2025-12-07T09:00:00Z"),
      canales: ["WEB", "FACEBOOK"],
      interacciones: { vistas: NumberInt(1441), descargas: NumberInt(240), compartidos: NumberInt(62) },
      comentarios: [
        { autor: "PUBLICO", texto: "Excelente trabajo", fecha: ISODate("2025-12-09T09:00:00Z"), respondido: true },
        { autor: "PUBLICO", texto: "Excelente trabajo", fecha: ISODate("2025-12-15T09:00:00Z"), respondido: false }
      ],
      evidencias: [
        { id_gasto: NumberInt(5), tipo: "COMPROBANTE_ESCANEADO", url: "https://storage.huellitas.pe/evidencias/g05_comprobante_escaneado.jpg" }
      ]
    }
  },
  {
    _id: NumberInt(6),
    id_albergue: NumberInt(3),
    id_donante: NumberInt(6),
    fecha: ISODate("2025-12-07T09:00:00Z"),
    periodo_inicio: ISODate("2025-06-01T00:00:00Z"),
    periodo_fin: ISODate("2025-06-30T00:00:00Z"),
    observacion: "Reporte personalizado para donante",
    gastos: [NumberInt(6)],
    publicacion: {
      estado: "PUBLICADO",
      fecha: ISODate("2025-12-08T09:00:00Z"),
      canales: ["INSTAGRAM", "WEB", "CORREO"],
      interacciones: { vistas: NumberInt(497), descargas: NumberInt(49), compartidos: NumberInt(23) },
      comentarios: [
        {
          autor: "DONANTE",
          id_donante: NumberInt(6),
          texto: "Gracias por mostrar en qué se usó mi aporte",
          fecha: ISODate("2025-12-09T09:00:00Z"),
          respondido: true
        }
      ],
      evidencias: [
        { id_gasto: NumberInt(6), tipo: "COMPROBANTE_ESCANEADO", url: "https://storage.huellitas.pe/evidencias/g06_comprobante_escaneado.jpg" },
        { id_gasto: NumberInt(6), tipo: "FOTO_COMPRA", url: "https://storage.huellitas.pe/evidencias/g06_foto_compra.jpg" }
      ]
    }
  },
  {
    _id: NumberInt(7),
    id_albergue: NumberInt(4),
    fecha: ISODate("2025-12-08T09:00:00Z"),
    periodo_inicio: ISODate("2025-07-01T00:00:00Z"),
    periodo_fin: ISODate("2025-07-31T00:00:00Z"),
    observacion: "Reporte general de transparencia",
    gastos: [NumberInt(7)],
    publicacion: {
      estado: "PUBLICADO",
      fecha: ISODate("2025-12-09T09:00:00Z"),
      canales: ["FACEBOOK", "WEB", "CORREO"],
      interacciones: { vistas: NumberInt(1351), descargas: NumberInt(135), compartidos: NumberInt(61) },
      comentarios: [],
      evidencias: [
        { id_gasto: NumberInt(7), tipo: "COMPROBANTE_ESCANEADO", url: "https://storage.huellitas.pe/evidencias/g07_comprobante_escaneado.jpg" },
        { id_gasto: NumberInt(7), tipo: "FOTO_USO", url: "https://storage.huellitas.pe/evidencias/g07_foto_uso.jpg" }
      ]
    }
  },
  {
    _id: NumberInt(8),
    id_albergue: NumberInt(4),
    fecha: ISODate("2025-12-09T09:00:00Z"),
    periodo_inicio: ISODate("2025-08-01T00:00:00Z"),
    periodo_fin: ISODate("2025-08-31T00:00:00Z"),
    observacion: "Reporte general de transparencia",
    gastos: [NumberInt(8)],
    publicacion: {
      estado: "PUBLICADO",
      fecha: ISODate("2025-12-10T09:00:00Z"),
      canales: ["WEB"],
      interacciones: { vistas: NumberInt(1173), descargas: NumberInt(167), compartidos: NumberInt(29) },
      comentarios: [
        { autor: "PUBLICO", texto: "Muy claro el reporte", fecha: ISODate("2025-12-12T09:00:00Z"), respondido: true },
        { autor: "PUBLICO", texto: "Muy claro el reporte", fecha: ISODate("2025-12-19T09:00:00Z"), respondido: true }
      ],
      evidencias: [
        { id_gasto: NumberInt(8), tipo: "COMPROBANTE_ESCANEADO", url: "https://storage.huellitas.pe/evidencias/g08_comprobante_escaneado.jpg" }
      ]
    }
  },
  {
    _id: NumberInt(9),
    id_albergue: NumberInt(5),
    id_donante: NumberInt(9),
    fecha: ISODate("2025-12-10T09:00:00Z"),
    periodo_inicio: ISODate("2025-09-01T00:00:00Z"),
    periodo_fin: ISODate("2025-09-30T00:00:00Z"),
    observacion: "Reporte personalizado para donante",
    gastos: [NumberInt(9)],
    publicacion: {
      estado: "PUBLICADO",
      fecha: ISODate("2025-12-11T09:00:00Z"),
      canales: ["WEB", "CORREO"],
      interacciones: { vistas: NumberInt(185), descargas: NumberInt(18), compartidos: NumberInt(4) },
      comentarios: [
        {
          autor: "DONANTE",
          id_donante: NumberInt(9),
          texto: "Gracias por mostrar en qué se usó mi aporte",
          fecha: ISODate("2025-12-12T09:00:00Z"),
          respondido: true
        },
        { autor: "PUBLICO", texto: "¿Aceptan voluntarios?", fecha: ISODate("2025-12-16T09:00:00Z"), respondido: true }
      ],
      evidencias: [
        { id_gasto: NumberInt(9), tipo: "COMPROBANTE_ESCANEADO", url: "https://storage.huellitas.pe/evidencias/g09_comprobante_escaneado.jpg" }
      ]
    }
  },
  {
    _id: NumberInt(10),
    id_albergue: NumberInt(5),
    fecha: ISODate("2025-12-11T09:00:00Z"),
    periodo_inicio: ISODate("2025-10-01T00:00:00Z"),
    periodo_fin: ISODate("2025-10-31T00:00:00Z"),
    observacion: "Reporte general de transparencia",
    gastos: [NumberInt(10)],
    publicacion: {
      estado: "PUBLICADO",
      fecha: ISODate("2025-12-12T09:00:00Z"),
      canales: ["WEB", "CORREO", "FACEBOOK"],
      interacciones: { vistas: NumberInt(400), descargas: NumberInt(33), compartidos: NumberInt(17) },
      comentarios: [
        { autor: "PUBLICO", texto: "Excelente trabajo", fecha: ISODate("2025-12-19T09:00:00Z"), respondido: false },
        { autor: "PUBLICO", texto: "Excelente trabajo", fecha: ISODate("2025-12-13T09:00:00Z"), respondido: true }
      ],
      evidencias: [
        { id_gasto: NumberInt(10), tipo: "COMPROBANTE_ESCANEADO", url: "https://storage.huellitas.pe/evidencias/g10_comprobante_escaneado.jpg" },
        { id_gasto: NumberInt(10), tipo: "FOTO_USO", url: "https://storage.huellitas.pe/evidencias/g10_foto_uso.jpg" }
      ]
    }
  },
  {
    _id: NumberInt(11),
    id_albergue: NumberInt(6),
    fecha: ISODate("2025-12-12T09:00:00Z"),
    periodo_inicio: ISODate("2025-11-01T00:00:00Z"),
    periodo_fin: ISODate("2025-11-30T00:00:00Z"),
    observacion: "Reporte general de transparencia",
    gastos: [NumberInt(11)],
    publicacion: {
      estado: "PUBLICADO",
      fecha: ISODate("2025-12-13T09:00:00Z"),
      canales: ["WEB", "CORREO"],
      interacciones: { vistas: NumberInt(1209), descargas: NumberInt(151), compartidos: NumberInt(30) },
      comentarios: [
        { autor: "PUBLICO", texto: "Excelente trabajo", fecha: ISODate("2025-12-16T09:00:00Z"), respondido: true }
      ],
      evidencias: [
        { id_gasto: NumberInt(11), tipo: "COMPROBANTE_ESCANEADO", url: "https://storage.huellitas.pe/evidencias/g11_comprobante_escaneado.jpg" },
        { id_gasto: NumberInt(11), tipo: "FOTO_USO", url: "https://storage.huellitas.pe/evidencias/g11_foto_uso.jpg" }
      ]
    }
  },
  {
    _id: NumberInt(12),
    id_albergue: NumberInt(6),
    id_donante: NumberInt(12),
    fecha: ISODate("2025-12-13T09:00:00Z"),
    periodo_inicio: ISODate("2025-12-01T00:00:00Z"),
    periodo_fin: ISODate("2025-12-31T00:00:00Z"),
    observacion: "Reporte personalizado para donante",
    gastos: [NumberInt(12)],
    publicacion: {
      estado: "PUBLICADO",
      fecha: ISODate("2025-12-14T09:00:00Z"),
      canales: ["WEB", "INSTAGRAM"],
      interacciones: { vistas: NumberInt(411), descargas: NumberInt(29), compartidos: NumberInt(16) },
      comentarios: [
        {
          autor: "DONANTE",
          id_donante: NumberInt(12),
          texto: "Gracias por mostrar en qué se usó mi aporte",
          fecha: ISODate("2025-12-15T09:00:00Z"),
          respondido: true
        },
        { autor: "PUBLICO", texto: "Excelente trabajo", fecha: ISODate("2025-12-17T09:00:00Z"), respondido: true }
      ],
      evidencias: [
        { id_gasto: NumberInt(12), tipo: "COMPROBANTE_ESCANEADO", url: "https://storage.huellitas.pe/evidencias/g12_comprobante_escaneado.jpg" }
      ]
    }
  },
  {
    _id: NumberInt(13),
    id_albergue: NumberInt(7),
    fecha: ISODate("2025-12-14T09:00:00Z"),
    periodo_inicio: ISODate("2025-01-01T00:00:00Z"),
    periodo_fin: ISODate("2025-01-31T00:00:00Z"),
    observacion: "Reporte general de transparencia",
    gastos: [NumberInt(13)],
    publicacion: {
      estado: "PUBLICADO",
      fecha: ISODate("2025-12-15T09:00:00Z"),
      canales: ["WEB"],
      interacciones: { vistas: NumberInt(1068), descargas: NumberInt(97), compartidos: NumberInt(50) },
      comentarios: [
        { autor: "PUBLICO", texto: "Excelente trabajo", fecha: ISODate("2025-12-16T09:00:00Z"), respondido: false }
      ],
      evidencias: [
        { id_gasto: NumberInt(13), tipo: "COMPROBANTE_ESCANEADO", url: "https://storage.huellitas.pe/evidencias/g13_comprobante_escaneado.jpg" },
        { id_gasto: NumberInt(13), tipo: "FOTO_COMPRA", url: "https://storage.huellitas.pe/evidencias/g13_foto_compra.jpg" }
      ]
    }
  },
  {
    _id: NumberInt(14),
    id_albergue: NumberInt(7),
    fecha: ISODate("2025-12-15T09:00:00Z"),
    periodo_inicio: ISODate("2025-02-01T00:00:00Z"),
    periodo_fin: ISODate("2025-02-28T00:00:00Z"),
    observacion: "Reporte general de transparencia",
    gastos: [NumberInt(14)],
    publicacion: {
      estado: "PUBLICADO",
      fecha: ISODate("2025-12-16T09:00:00Z"),
      canales: ["CORREO", "WEB", "INSTAGRAM"],
      interacciones: { vistas: NumberInt(1351), descargas: NumberInt(112), compartidos: NumberInt(34) },
      comentarios: [],
      evidencias: [
        { id_gasto: NumberInt(14), tipo: "COMPROBANTE_ESCANEADO", url: "https://storage.huellitas.pe/evidencias/g14_comprobante_escaneado.jpg" }
      ]
    }
  },
  {
    _id: NumberInt(15),
    id_albergue: NumberInt(8),
    id_donante: NumberInt(15),
    fecha: ISODate("2025-12-16T09:00:00Z"),
    periodo_inicio: ISODate("2025-03-01T00:00:00Z"),
    periodo_fin: ISODate("2025-03-31T00:00:00Z"),
    observacion: "Reporte personalizado para donante",
    gastos: [NumberInt(15)],
    publicacion: {
      estado: "PUBLICADO",
      fecha: ISODate("2025-12-17T09:00:00Z"),
      canales: ["WEB", "CORREO"],
      interacciones: { vistas: NumberInt(898), descargas: NumberInt(64), compartidos: NumberInt(35) },
      comentarios: [
        {
          autor: "DONANTE",
          id_donante: NumberInt(15),
          texto: "Gracias por mostrar en qué se usó mi aporte",
          fecha: ISODate("2025-12-18T09:00:00Z"),
          respondido: true
        }
      ],
      evidencias: [
        { id_gasto: NumberInt(15), tipo: "COMPROBANTE_ESCANEADO", url: "https://storage.huellitas.pe/evidencias/g15_comprobante_escaneado.jpg" },
        { id_gasto: NumberInt(15), tipo: "FOTO_COMPRA", url: "https://storage.huellitas.pe/evidencias/g15_foto_compra.jpg" }
      ]
    }
  },
  {
    _id: NumberInt(16),
    id_albergue: NumberInt(8),
    fecha: ISODate("2025-12-17T09:00:00Z"),
    periodo_inicio: ISODate("2025-04-01T00:00:00Z"),
    periodo_fin: ISODate("2025-04-30T00:00:00Z"),
    observacion: "Reporte general de transparencia",
    gastos: [NumberInt(16)],
    publicacion: {
      estado: "PUBLICADO",
      fecha: ISODate("2025-12-18T09:00:00Z"),
      canales: ["INSTAGRAM", "WEB"],
      interacciones: { vistas: NumberInt(1231), descargas: NumberInt(205), compartidos: NumberInt(41) },
      comentarios: [],
      evidencias: [
        { id_gasto: NumberInt(16), tipo: "COMPROBANTE_ESCANEADO", url: "https://storage.huellitas.pe/evidencias/g16_comprobante_escaneado.jpg" },
        { id_gasto: NumberInt(16), tipo: "FOTO_COMPRA", url: "https://storage.huellitas.pe/evidencias/g16_foto_compra.jpg" }
      ]
    }
  },
  {
    _id: NumberInt(17),
    id_albergue: NumberInt(9),
    fecha: ISODate("2025-12-18T09:00:00Z"),
    periodo_inicio: ISODate("2025-05-01T00:00:00Z"),
    periodo_fin: ISODate("2025-05-31T00:00:00Z"),
    observacion: "Reporte general de transparencia",
    gastos: [NumberInt(17)],
    publicacion: {
      estado: "PUBLICADO",
      fecha: ISODate("2025-12-19T09:00:00Z"),
      canales: ["WEB", "CORREO"],
      interacciones: { vistas: NumberInt(995), descargas: NumberInt(71), compartidos: NumberInt(29) },
      comentarios: [
        { autor: "PUBLICO", texto: "Muy claro el reporte", fecha: ISODate("2025-12-24T09:00:00Z"), respondido: false },
        { autor: "PUBLICO", texto: "Muy claro el reporte", fecha: ISODate("2025-12-26T09:00:00Z"), respondido: false }
      ],
      evidencias: [
        { id_gasto: NumberInt(17), tipo: "COMPROBANTE_ESCANEADO", url: "https://storage.huellitas.pe/evidencias/g17_comprobante_escaneado.jpg" },
        { id_gasto: NumberInt(17), tipo: "FOTO_USO", url: "https://storage.huellitas.pe/evidencias/g17_foto_uso.jpg" }
      ]
    }
  },
  {
    _id: NumberInt(18),
    id_albergue: NumberInt(9),
    id_donante: NumberInt(18),
    fecha: ISODate("2025-12-19T09:00:00Z"),
    periodo_inicio: ISODate("2025-06-01T00:00:00Z"),
    periodo_fin: ISODate("2025-06-30T00:00:00Z"),
    observacion: "Reporte personalizado para donante",
    gastos: [NumberInt(18)],
    publicacion: {
      estado: "PUBLICADO",
      fecha: ISODate("2025-12-20T09:00:00Z"),
      canales: ["WEB"],
      interacciones: { vistas: NumberInt(1018), descargas: NumberInt(127), compartidos: NumberInt(29) },
      comentarios: [
        {
          autor: "DONANTE",
          id_donante: NumberInt(18),
          texto: "Gracias por mostrar en qué se usó mi aporte",
          fecha: ISODate("2025-12-21T09:00:00Z"),
          respondido: true
        },
        { autor: "PUBLICO", texto: "Excelente trabajo", fecha: ISODate("2025-12-28T09:00:00Z"), respondido: false }
      ],
      evidencias: [
        { id_gasto: NumberInt(18), tipo: "COMPROBANTE_ESCANEADO", url: "https://storage.huellitas.pe/evidencias/g18_comprobante_escaneado.jpg" },
        { id_gasto: NumberInt(18), tipo: "FOTO_USO", url: "https://storage.huellitas.pe/evidencias/g18_foto_uso.jpg" }
      ]
    }
  },
  {
    _id: NumberInt(19),
    id_albergue: NumberInt(10),
    fecha: ISODate("2025-12-20T09:00:00Z"),
    periodo_inicio: ISODate("2025-07-01T00:00:00Z"),
    periodo_fin: ISODate("2025-07-31T00:00:00Z"),
    observacion: "Reporte general de transparencia",
    gastos: [NumberInt(19)],
    publicacion: {
      estado: "PUBLICADO",
      fecha: ISODate("2025-12-21T09:00:00Z"),
      canales: ["WEB", "CORREO"],
      interacciones: { vistas: NumberInt(1425), descargas: NumberInt(237), compartidos: NumberInt(67) },
      comentarios: [
        { autor: "PUBLICO", texto: "¿Cómo puedo donar alimento?", fecha: ISODate("2025-12-29T09:00:00Z"), respondido: false }
      ],
      evidencias: [
        { id_gasto: NumberInt(19), tipo: "COMPROBANTE_ESCANEADO", url: "https://storage.huellitas.pe/evidencias/g19_comprobante_escaneado.jpg" },
        { id_gasto: NumberInt(19), tipo: "FOTO_USO", url: "https://storage.huellitas.pe/evidencias/g19_foto_uso.jpg" }
      ]
    }
  },
  {
    _id: NumberInt(20),
    id_albergue: NumberInt(10),
    fecha: ISODate("2025-12-21T09:00:00Z"),
    periodo_inicio: ISODate("2025-08-01T00:00:00Z"),
    periodo_fin: ISODate("2025-08-31T00:00:00Z"),
    observacion: "Reporte general de transparencia",
    gastos: [NumberInt(20)],
    publicacion: {
      estado: "PUBLICADO",
      fecha: ISODate("2025-12-22T09:00:00Z"),
      canales: ["FACEBOOK", "WEB", "CORREO"],
      interacciones: { vistas: NumberInt(215), descargas: NumberInt(14), compartidos: NumberInt(9) },
      comentarios: [
        { autor: "PUBLICO", texto: "¿Cómo puedo donar alimento?", fecha: ISODate("2025-12-23T09:00:00Z"), respondido: false },
        { autor: "PUBLICO", texto: "Muy claro el reporte", fecha: ISODate("2025-12-25T09:00:00Z"), respondido: true }
      ],
      evidencias: [
        { id_gasto: NumberInt(20), tipo: "COMPROBANTE_ESCANEADO", url: "https://storage.huellitas.pe/evidencias/g20_comprobante_escaneado.jpg" }
      ]
    }
  },
  {
    _id: NumberInt(21),
    id_albergue: NumberInt(11),
    id_donante: NumberInt(1),
    fecha: ISODate("2025-12-22T09:00:00Z"),
    periodo_inicio: ISODate("2025-09-01T00:00:00Z"),
    periodo_fin: ISODate("2025-09-30T00:00:00Z"),
    observacion: "Reporte personalizado para donante",
    gastos: [NumberInt(21)],
    publicacion: {
      estado: "PUBLICADO",
      fecha: ISODate("2025-12-23T09:00:00Z"),
      canales: ["WEB", "FACEBOOK"],
      interacciones: { vistas: NumberInt(532), descargas: NumberInt(76), compartidos: NumberInt(17) },
      comentarios: [
        {
          autor: "DONANTE",
          id_donante: NumberInt(1),
          texto: "Gracias por mostrar en qué se usó mi aporte",
          fecha: ISODate("2025-12-24T09:00:00Z"),
          respondido: true
        },
        { autor: "PUBLICO", texto: "¿Aceptan voluntarios?", fecha: ISODate("2025-12-26T09:00:00Z"), respondido: false }
      ],
      evidencias: [
        { id_gasto: NumberInt(21), tipo: "COMPROBANTE_ESCANEADO", url: "https://storage.huellitas.pe/evidencias/g21_comprobante_escaneado.jpg" }
      ]
    }
  },
  {
    _id: NumberInt(22),
    id_albergue: NumberInt(11),
    fecha: ISODate("2025-12-23T09:00:00Z"),
    periodo_inicio: ISODate("2025-10-01T00:00:00Z"),
    periodo_fin: ISODate("2025-10-31T00:00:00Z"),
    observacion: "Reporte general de transparencia",
    gastos: [NumberInt(22)],
    publicacion: {
      estado: "PUBLICADO",
      fecha: ISODate("2025-12-24T09:00:00Z"),
      canales: ["INSTAGRAM", "WEB", "FACEBOOK"],
      interacciones: { vistas: NumberInt(1063), descargas: NumberInt(118), compartidos: NumberInt(27) },
      comentarios: [
        { autor: "PUBLICO", texto: "Muy claro el reporte", fecha: ISODate("2025-12-27T09:00:00Z"), respondido: true }
      ],
      evidencias: [
        { id_gasto: NumberInt(22), tipo: "COMPROBANTE_ESCANEADO", url: "https://storage.huellitas.pe/evidencias/g22_comprobante_escaneado.jpg" }
      ]
    }
  },
  {
    _id: NumberInt(23),
    id_albergue: NumberInt(12),
    fecha: ISODate("2025-12-24T09:00:00Z"),
    periodo_inicio: ISODate("2025-11-01T00:00:00Z"),
    periodo_fin: ISODate("2025-11-30T00:00:00Z"),
    observacion: "Reporte general de transparencia",
    gastos: [NumberInt(23)],
    publicacion: {
      estado: "PUBLICADO",
      fecha: ISODate("2025-12-25T09:00:00Z"),
      canales: ["WEB", "FACEBOOK", "CORREO"],
      interacciones: { vistas: NumberInt(906), descargas: NumberInt(113), compartidos: NumberInt(22) },
      comentarios: [],
      evidencias: [
        { id_gasto: NumberInt(23), tipo: "COMPROBANTE_ESCANEADO", url: "https://storage.huellitas.pe/evidencias/g23_comprobante_escaneado.jpg" },
        { id_gasto: NumberInt(23), tipo: "FOTO_COMPRA", url: "https://storage.huellitas.pe/evidencias/g23_foto_compra.jpg" }
      ]
    }
  },
  {
    _id: NumberInt(24),
    id_albergue: NumberInt(12),
    id_donante: NumberInt(4),
    fecha: ISODate("2025-12-25T09:00:00Z"),
    periodo_inicio: ISODate("2025-12-01T00:00:00Z"),
    periodo_fin: ISODate("2025-12-31T00:00:00Z"),
    observacion: "Reporte personalizado para donante",
    gastos: [NumberInt(24)],
    publicacion: {
      estado: "PUBLICADO",
      fecha: ISODate("2025-12-26T09:00:00Z"),
      canales: ["WEB", "INSTAGRAM", "FACEBOOK"],
      interacciones: { vistas: NumberInt(1166), descargas: NumberInt(194), compartidos: NumberInt(29) },
      comentarios: [
        {
          autor: "DONANTE",
          id_donante: NumberInt(4),
          texto: "Gracias por mostrar en qué se usó mi aporte",
          fecha: ISODate("2025-12-27T09:00:00Z"),
          respondido: true
        }
      ],
      evidencias: [
        { id_gasto: NumberInt(24), tipo: "COMPROBANTE_ESCANEADO", url: "https://storage.huellitas.pe/evidencias/g24_comprobante_escaneado.jpg" },
        { id_gasto: NumberInt(24), tipo: "FOTO_USO", url: "https://storage.huellitas.pe/evidencias/g24_foto_uso.jpg" }
      ]
    }
  },
  {
    _id: NumberInt(25),
    id_albergue: NumberInt(13),
    fecha: ISODate("2025-12-26T09:00:00Z"),
    periodo_inicio: ISODate("2025-01-01T00:00:00Z"),
    periodo_fin: ISODate("2025-01-31T00:00:00Z"),
    observacion: "Reporte general de transparencia",
    gastos: [NumberInt(25)],
    publicacion: {
      estado: "PUBLICADO",
      fecha: ISODate("2025-12-27T09:00:00Z"),
      canales: ["WEB", "CORREO", "INSTAGRAM"],
      interacciones: { vistas: NumberInt(835), descargas: NumberInt(55), compartidos: NumberInt(34) },
      comentarios: [
        { autor: "PUBLICO", texto: "Muy claro el reporte", fecha: ISODate("2026-01-02T09:00:00Z"), respondido: true }
      ],
      evidencias: [
        { id_gasto: NumberInt(25), tipo: "COMPROBANTE_ESCANEADO", url: "https://storage.huellitas.pe/evidencias/g25_comprobante_escaneado.jpg" },
        { id_gasto: NumberInt(25), tipo: "FOTO_COMPRA", url: "https://storage.huellitas.pe/evidencias/g25_foto_compra.jpg" }
      ]
    }
  },
  {
    _id: NumberInt(26),
    id_albergue: NumberInt(13),
    fecha: ISODate("2025-12-27T09:00:00Z"),
    periodo_inicio: ISODate("2025-02-01T00:00:00Z"),
    periodo_fin: ISODate("2025-02-28T00:00:00Z"),
    observacion: "Reporte general de transparencia",
    gastos: [NumberInt(26)],
    publicacion: {
      estado: "PUBLICADO",
      fecha: ISODate("2025-12-28T09:00:00Z"),
      canales: ["INSTAGRAM", "WEB"],
      interacciones: { vistas: NumberInt(1279), descargas: NumberInt(116), compartidos: NumberInt(63) },
      comentarios: [
        { autor: "PUBLICO", texto: "¿Cómo puedo donar alimento?", fecha: ISODate("2026-01-02T09:00:00Z"), respondido: false },
        { autor: "PUBLICO", texto: "¿Aceptan voluntarios?", fecha: ISODate("2026-01-02T09:00:00Z"), respondido: false }
      ],
      evidencias: [
        { id_gasto: NumberInt(26), tipo: "COMPROBANTE_ESCANEADO", url: "https://storage.huellitas.pe/evidencias/g26_comprobante_escaneado.jpg" },
        { id_gasto: NumberInt(26), tipo: "FOTO_COMPRA", url: "https://storage.huellitas.pe/evidencias/g26_foto_compra.jpg" }
      ]
    }
  },
  {
    _id: NumberInt(27),
    id_albergue: NumberInt(14),
    id_donante: NumberInt(7),
    fecha: ISODate("2025-12-28T09:00:00Z"),
    periodo_inicio: ISODate("2025-03-01T00:00:00Z"),
    periodo_fin: ISODate("2025-03-31T00:00:00Z"),
    observacion: "Reporte personalizado para donante",
    gastos: [NumberInt(27)],
    publicacion: {
      estado: "BORRADOR",
      fecha: ISODate("2025-12-29T09:00:00Z"),
      canales: ["WEB", "CORREO", "INSTAGRAM"],
      interacciones: { vistas: NumberInt(0), descargas: NumberInt(0), compartidos: NumberInt(0) },
      comentarios: [],
      evidencias: [
        { id_gasto: NumberInt(27), tipo: "COMPROBANTE_ESCANEADO", url: "https://storage.huellitas.pe/evidencias/g27_comprobante_escaneado.jpg" },
        { id_gasto: NumberInt(27), tipo: "FOTO_USO", url: "https://storage.huellitas.pe/evidencias/g27_foto_uso.jpg" }
      ]
    }
  },
  {
    _id: NumberInt(28),
    id_albergue: NumberInt(14),
    fecha: ISODate("2025-12-01T09:00:00Z"),
    periodo_inicio: ISODate("2025-04-01T00:00:00Z"),
    periodo_fin: ISODate("2025-04-30T00:00:00Z"),
    observacion: "Reporte general de transparencia",
    gastos: [NumberInt(28)],
    publicacion: {
      estado: "BORRADOR",
      fecha: ISODate("2025-12-30T09:00:00Z"),
      canales: ["INSTAGRAM", "WEB"],
      interacciones: { vistas: NumberInt(0), descargas: NumberInt(0), compartidos: NumberInt(0) },
      comentarios: [],
      evidencias: [
        { id_gasto: NumberInt(28), tipo: "COMPROBANTE_ESCANEADO", url: "https://storage.huellitas.pe/evidencias/g28_comprobante_escaneado.jpg" },
        { id_gasto: NumberInt(28), tipo: "FOTO_COMPRA", url: "https://storage.huellitas.pe/evidencias/g28_foto_compra.jpg" }
      ]
    }
  },
  {
    _id: NumberInt(29),
    id_albergue: NumberInt(15),
    fecha: ISODate("2025-12-02T09:00:00Z"),
    periodo_inicio: ISODate("2025-05-01T00:00:00Z"),
    periodo_fin: ISODate("2025-05-31T00:00:00Z"),
    observacion: "Reporte general de transparencia",
    gastos: [NumberInt(29)],
    publicacion: {
      estado: "ARCHIVADO",
      fecha: ISODate("2025-12-03T09:00:00Z"),
      canales: ["WEB", "CORREO", "INSTAGRAM"],
      interacciones: { vistas: NumberInt(0), descargas: NumberInt(0), compartidos: NumberInt(0) },
      comentarios: [],
      evidencias: [
        { id_gasto: NumberInt(29), tipo: "COMPROBANTE_ESCANEADO", url: "https://storage.huellitas.pe/evidencias/g29_comprobante_escaneado.jpg" },
        { id_gasto: NumberInt(29), tipo: "FOTO_USO", url: "https://storage.huellitas.pe/evidencias/g29_foto_uso.jpg" }
      ]
    }
  },
  {
    _id: NumberInt(30),
    id_albergue: NumberInt(15),
    id_donante: NumberInt(10),
    fecha: ISODate("2025-12-03T09:00:00Z"),
    periodo_inicio: ISODate("2025-06-01T00:00:00Z"),
    periodo_fin: ISODate("2025-06-30T00:00:00Z"),
    observacion: "Reporte personalizado para donante",
    gastos: [NumberInt(30)],
    publicacion: {
      estado: "ARCHIVADO",
      fecha: ISODate("2025-12-04T09:00:00Z"),
      canales: ["WEB", "INSTAGRAM"],
      interacciones: { vistas: NumberInt(0), descargas: NumberInt(0), compartidos: NumberInt(0) },
      comentarios: [],
      evidencias: [
        { id_gasto: NumberInt(30), tipo: "COMPROBANTE_ESCANEADO", url: "https://storage.huellitas.pe/evidencias/g30_comprobante_escaneado.jpg" },
        { id_gasto: NumberInt(30), tipo: "FOTO_COMPRA", url: "https://storage.huellitas.pe/evidencias/g30_foto_compra.jpg" }
      ]
    }
  }
]);

print("reportes: " + tdb.reportes.countDocuments() + " documentos");
