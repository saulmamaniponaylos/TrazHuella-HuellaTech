// TrazHuella - carga de documentos de la colección gastos
// Ejecutar después de gastos_schema.js
const tdb = db.getSiblingDB("trazhuella");

tdb.gastos.insertMany([
  {
    _id: NumberInt(1),
    id_albergue: NumberInt(1),
    id_administrador_registro: NumberInt(1),
    fecha: ISODate("2025-02-15T00:00:00Z"),
    categoria: "MEDICINA",
    descripcion: "Compra de medicina para el albergue",
    monto: Double(103.5),
    comprobante: {
      id_comprobante: NumberInt(16),
      tipo: "FACTURA",
      numero: "F001-000001",
      fecha_emision: ISODate("2025-02-15T00:00:00Z"),
      monto: Double(230.5)
    }
  },
  {
    _id: NumberInt(2),
    id_albergue: NumberInt(1),
    id_administrador_registro: NumberInt(1),
    fecha: ISODate("2025-02-15T00:00:00Z"),
    categoria: "SERVICIOS",
    descripcion: "Compra de servicios para el albergue",
    monto: Double(127.0),
    comprobante: {
      id_comprobante: NumberInt(16),
      tipo: "FACTURA",
      numero: "F001-000001",
      fecha_emision: ISODate("2025-02-15T00:00:00Z"),
      monto: Double(230.5)
    }
  },
  {
    _id: NumberInt(3),
    id_albergue: NumberInt(2),
    id_administrador_registro: NumberInt(2),
    fecha: ISODate("2025-03-15T00:00:00Z"),
    categoria: "ALQUILER",
    descripcion: "Compra de alquiler para el albergue",
    monto: Double(150.5),
    comprobante: {
      id_comprobante: NumberInt(17),
      tipo: "BOLETA",
      numero: "B001-000002",
      fecha_emision: ISODate("2025-03-15T00:00:00Z"),
      monto: Double(324.5)
    }
  },
  {
    _id: NumberInt(4),
    id_albergue: NumberInt(2),
    id_administrador_registro: NumberInt(2),
    fecha: ISODate("2025-03-15T00:00:00Z"),
    categoria: "LIMPIEZA",
    descripcion: "Compra de limpieza para el albergue",
    monto: Double(174.0),
    comprobante: {
      id_comprobante: NumberInt(17),
      tipo: "BOLETA",
      numero: "B001-000002",
      fecha_emision: ISODate("2025-03-15T00:00:00Z"),
      monto: Double(324.5)
    }
  },
  {
    _id: NumberInt(5),
    id_albergue: NumberInt(3),
    id_administrador_registro: NumberInt(3),
    fecha: ISODate("2025-04-15T00:00:00Z"),
    categoria: "OTROS",
    descripcion: "Compra de otros para el albergue",
    monto: Double(197.5),
    comprobante: {
      id_comprobante: NumberInt(18),
      tipo: "FACTURA",
      numero: "F001-000003",
      fecha_emision: ISODate("2025-04-15T00:00:00Z"),
      monto: Double(418.5)
    }
  },
  {
    _id: NumberInt(6),
    id_albergue: NumberInt(3),
    id_administrador_registro: NumberInt(3),
    fecha: ISODate("2025-04-15T00:00:00Z"),
    categoria: "ALIMENTO",
    descripcion: "Compra de alimento para el albergue",
    monto: Double(221.0),
    comprobante: {
      id_comprobante: NumberInt(18),
      tipo: "FACTURA",
      numero: "F001-000003",
      fecha_emision: ISODate("2025-04-15T00:00:00Z"),
      monto: Double(418.5)
    }
  },
  {
    _id: NumberInt(7),
    id_albergue: NumberInt(4),
    id_administrador_registro: NumberInt(4),
    fecha: ISODate("2025-05-15T00:00:00Z"),
    categoria: "MEDICINA",
    descripcion: "Compra de medicina para el albergue",
    monto: Double(244.5),
    comprobante: {
      id_comprobante: NumberInt(19),
      tipo: "BOLETA",
      numero: "B001-000004",
      fecha_emision: ISODate("2025-05-15T00:00:00Z"),
      monto: Double(512.5)
    }
  },
  {
    _id: NumberInt(8),
    id_albergue: NumberInt(4),
    id_administrador_registro: NumberInt(4),
    fecha: ISODate("2025-05-15T00:00:00Z"),
    categoria: "SERVICIOS",
    descripcion: "Compra de servicios para el albergue",
    monto: Double(268.0),
    comprobante: {
      id_comprobante: NumberInt(19),
      tipo: "BOLETA",
      numero: "B001-000004",
      fecha_emision: ISODate("2025-05-15T00:00:00Z"),
      monto: Double(512.5)
    }
  },
  {
    _id: NumberInt(9),
    id_albergue: NumberInt(5),
    id_administrador_registro: NumberInt(5),
    fecha: ISODate("2025-06-15T00:00:00Z"),
    categoria: "ALQUILER",
    descripcion: "Compra de alquiler para el albergue",
    monto: Double(291.5),
    comprobante: {
      id_comprobante: NumberInt(20),
      tipo: "FACTURA",
      numero: "F001-000005",
      fecha_emision: ISODate("2025-06-15T00:00:00Z"),
      monto: Double(606.5)
    }
  },
  {
    _id: NumberInt(10),
    id_albergue: NumberInt(5),
    id_administrador_registro: NumberInt(5),
    fecha: ISODate("2025-06-15T00:00:00Z"),
    categoria: "LIMPIEZA",
    descripcion: "Compra de limpieza para el albergue",
    monto: Double(315.0),
    comprobante: {
      id_comprobante: NumberInt(20),
      tipo: "FACTURA",
      numero: "F001-000005",
      fecha_emision: ISODate("2025-06-15T00:00:00Z"),
      monto: Double(606.5)
    }
  },
  {
    _id: NumberInt(11),
    id_albergue: NumberInt(6),
    id_administrador_registro: NumberInt(6),
    fecha: ISODate("2025-07-15T00:00:00Z"),
    categoria: "OTROS",
    descripcion: "Compra de otros para el albergue",
    monto: Double(338.5),
    comprobante: {
      id_comprobante: NumberInt(21),
      tipo: "BOLETA",
      numero: "B001-000006",
      fecha_emision: ISODate("2025-07-15T00:00:00Z"),
      monto: Double(700.5)
    }
  },
  {
    _id: NumberInt(12),
    id_albergue: NumberInt(6),
    id_administrador_registro: NumberInt(6),
    fecha: ISODate("2025-07-15T00:00:00Z"),
    categoria: "ALIMENTO",
    descripcion: "Compra de alimento para el albergue",
    monto: Double(362.0),
    comprobante: {
      id_comprobante: NumberInt(21),
      tipo: "BOLETA",
      numero: "B001-000006",
      fecha_emision: ISODate("2025-07-15T00:00:00Z"),
      monto: Double(700.5)
    }
  },
  {
    _id: NumberInt(13),
    id_albergue: NumberInt(7),
    id_administrador_registro: NumberInt(7),
    fecha: ISODate("2025-08-15T00:00:00Z"),
    categoria: "MEDICINA",
    descripcion: "Compra de medicina para el albergue",
    monto: Double(385.5),
    comprobante: {
      id_comprobante: NumberInt(22),
      tipo: "FACTURA",
      numero: "F001-000007",
      fecha_emision: ISODate("2025-08-15T00:00:00Z"),
      monto: Double(794.5)
    }
  },
  {
    _id: NumberInt(14),
    id_albergue: NumberInt(7),
    id_administrador_registro: NumberInt(7),
    fecha: ISODate("2025-08-15T00:00:00Z"),
    categoria: "SERVICIOS",
    descripcion: "Compra de servicios para el albergue",
    monto: Double(409.0),
    comprobante: {
      id_comprobante: NumberInt(22),
      tipo: "FACTURA",
      numero: "F001-000007",
      fecha_emision: ISODate("2025-08-15T00:00:00Z"),
      monto: Double(794.5)
    }
  },
  {
    _id: NumberInt(15),
    id_albergue: NumberInt(8),
    id_administrador_registro: NumberInt(8),
    fecha: ISODate("2025-09-15T00:00:00Z"),
    categoria: "ALQUILER",
    descripcion: "Compra de alquiler para el albergue",
    monto: Double(432.5),
    comprobante: {
      id_comprobante: NumberInt(23),
      tipo: "BOLETA",
      numero: "B001-000008",
      fecha_emision: ISODate("2025-09-15T00:00:00Z"),
      monto: Double(888.5)
    }
  },
  {
    _id: NumberInt(16),
    id_albergue: NumberInt(8),
    id_administrador_registro: NumberInt(8),
    fecha: ISODate("2025-09-15T00:00:00Z"),
    categoria: "LIMPIEZA",
    descripcion: "Compra de limpieza para el albergue",
    monto: Double(456.0),
    comprobante: {
      id_comprobante: NumberInt(23),
      tipo: "BOLETA",
      numero: "B001-000008",
      fecha_emision: ISODate("2025-09-15T00:00:00Z"),
      monto: Double(888.5)
    }
  },
  {
    _id: NumberInt(17),
    id_albergue: NumberInt(9),
    id_administrador_registro: NumberInt(9),
    fecha: ISODate("2025-10-15T00:00:00Z"),
    categoria: "OTROS",
    descripcion: "Compra de otros para el albergue",
    monto: Double(479.5),
    comprobante: {
      id_comprobante: NumberInt(24),
      tipo: "FACTURA",
      numero: "F001-000009",
      fecha_emision: ISODate("2025-10-15T00:00:00Z"),
      monto: Double(982.5)
    }
  },
  {
    _id: NumberInt(18),
    id_albergue: NumberInt(9),
    id_administrador_registro: NumberInt(9),
    fecha: ISODate("2025-10-15T00:00:00Z"),
    categoria: "ALIMENTO",
    descripcion: "Compra de alimento para el albergue",
    monto: Double(503.0),
    comprobante: {
      id_comprobante: NumberInt(24),
      tipo: "FACTURA",
      numero: "F001-000009",
      fecha_emision: ISODate("2025-10-15T00:00:00Z"),
      monto: Double(982.5)
    }
  },
  {
    _id: NumberInt(19),
    id_albergue: NumberInt(10),
    id_administrador_registro: NumberInt(10),
    fecha: ISODate("2025-11-15T00:00:00Z"),
    categoria: "MEDICINA",
    descripcion: "Compra de medicina para el albergue",
    monto: Double(526.5),
    comprobante: {
      id_comprobante: NumberInt(25),
      tipo: "BOLETA",
      numero: "B001-000010",
      fecha_emision: ISODate("2025-11-15T00:00:00Z"),
      monto: Double(1076.5)
    }
  },
  {
    _id: NumberInt(20),
    id_albergue: NumberInt(10),
    id_administrador_registro: NumberInt(10),
    fecha: ISODate("2025-11-15T00:00:00Z"),
    categoria: "SERVICIOS",
    descripcion: "Compra de servicios para el albergue",
    monto: Double(550.0),
    comprobante: {
      id_comprobante: NumberInt(25),
      tipo: "BOLETA",
      numero: "B001-000010",
      fecha_emision: ISODate("2025-11-15T00:00:00Z"),
      monto: Double(1076.5)
    }
  },
  {
    _id: NumberInt(21),
    id_albergue: NumberInt(11),
    id_administrador_registro: NumberInt(11),
    fecha: ISODate("2025-12-15T00:00:00Z"),
    categoria: "ALQUILER",
    descripcion: "Compra de alquiler para el albergue",
    monto: Double(573.5),
    comprobante: {
      id_comprobante: NumberInt(26),
      tipo: "FACTURA",
      numero: "F001-000011",
      fecha_emision: ISODate("2025-12-15T00:00:00Z"),
      monto: Double(1170.5)
    }
  },
  {
    _id: NumberInt(22),
    id_albergue: NumberInt(11),
    id_administrador_registro: NumberInt(11),
    fecha: ISODate("2025-12-15T00:00:00Z"),
    categoria: "LIMPIEZA",
    descripcion: "Compra de limpieza para el albergue",
    monto: Double(597.0),
    comprobante: {
      id_comprobante: NumberInt(26),
      tipo: "FACTURA",
      numero: "F001-000011",
      fecha_emision: ISODate("2025-12-15T00:00:00Z"),
      monto: Double(1170.5)
    }
  },
  {
    _id: NumberInt(23),
    id_albergue: NumberInt(12),
    id_administrador_registro: NumberInt(12),
    fecha: ISODate("2025-01-15T00:00:00Z"),
    categoria: "OTROS",
    descripcion: "Compra de otros para el albergue",
    monto: Double(620.5),
    comprobante: {
      id_comprobante: NumberInt(27),
      tipo: "BOLETA",
      numero: "B001-000012",
      fecha_emision: ISODate("2025-01-15T00:00:00Z"),
      monto: Double(1264.5)
    }
  },
  {
    _id: NumberInt(24),
    id_albergue: NumberInt(12),
    id_administrador_registro: NumberInt(12),
    fecha: ISODate("2025-01-15T00:00:00Z"),
    categoria: "ALIMENTO",
    descripcion: "Compra de alimento para el albergue",
    monto: Double(644.0),
    comprobante: {
      id_comprobante: NumberInt(27),
      tipo: "BOLETA",
      numero: "B001-000012",
      fecha_emision: ISODate("2025-01-15T00:00:00Z"),
      monto: Double(1264.5)
    }
  },
  {
    _id: NumberInt(25),
    id_albergue: NumberInt(13),
    id_administrador_registro: NumberInt(13),
    fecha: ISODate("2025-02-15T00:00:00Z"),
    categoria: "MEDICINA",
    descripcion: "Compra de medicina para el albergue",
    monto: Double(667.5),
    comprobante: {
      id_comprobante: NumberInt(28),
      tipo: "FACTURA",
      numero: "F001-000013",
      fecha_emision: ISODate("2025-02-15T00:00:00Z"),
      monto: Double(1358.5)
    }
  },
  {
    _id: NumberInt(26),
    id_albergue: NumberInt(13),
    id_administrador_registro: NumberInt(13),
    fecha: ISODate("2025-02-15T00:00:00Z"),
    categoria: "SERVICIOS",
    descripcion: "Compra de servicios para el albergue",
    monto: Double(691.0),
    comprobante: {
      id_comprobante: NumberInt(28),
      tipo: "FACTURA",
      numero: "F001-000013",
      fecha_emision: ISODate("2025-02-15T00:00:00Z"),
      monto: Double(1358.5)
    }
  },
  {
    _id: NumberInt(27),
    id_albergue: NumberInt(14),
    id_administrador_registro: NumberInt(14),
    fecha: ISODate("2025-03-15T00:00:00Z"),
    categoria: "ALQUILER",
    descripcion: "Compra de alquiler para el albergue",
    monto: Double(714.5),
    comprobante: {
      id_comprobante: NumberInt(29),
      tipo: "BOLETA",
      numero: "B001-000014",
      fecha_emision: ISODate("2025-03-15T00:00:00Z"),
      monto: Double(1452.5)
    }
  },
  {
    _id: NumberInt(28),
    id_albergue: NumberInt(14),
    id_administrador_registro: NumberInt(14),
    fecha: ISODate("2025-03-15T00:00:00Z"),
    categoria: "LIMPIEZA",
    descripcion: "Compra de limpieza para el albergue",
    monto: Double(738.0),
    comprobante: {
      id_comprobante: NumberInt(29),
      tipo: "BOLETA",
      numero: "B001-000014",
      fecha_emision: ISODate("2025-03-15T00:00:00Z"),
      monto: Double(1452.5)
    }
  },
  {
    _id: NumberInt(29),
    id_albergue: NumberInt(15),
    id_administrador_registro: NumberInt(15),
    fecha: ISODate("2025-04-15T00:00:00Z"),
    categoria: "OTROS",
    descripcion: "Compra de otros para el albergue",
    monto: Double(761.5),
    comprobante: {
      id_comprobante: NumberInt(30),
      tipo: "FACTURA",
      numero: "F001-000015",
      fecha_emision: ISODate("2025-04-15T00:00:00Z"),
      monto: Double(1546.5)
    }
  },
  {
    _id: NumberInt(30),
    id_albergue: NumberInt(15),
    id_administrador_registro: NumberInt(15),
    fecha: ISODate("2025-04-15T00:00:00Z"),
    categoria: "ALIMENTO",
    descripcion: "Compra de alimento para el albergue",
    monto: Double(785.0),
    comprobante: {
      id_comprobante: NumberInt(30),
      tipo: "FACTURA",
      numero: "F001-000015",
      fecha_emision: ISODate("2025-04-15T00:00:00Z"),
      monto: Double(1546.5)
    }
  }
]);

print("gastos: " + tdb.gastos.countDocuments() + " documentos");
