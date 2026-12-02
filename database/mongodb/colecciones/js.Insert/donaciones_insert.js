// TrazHuella - carga de documentos de la colección donaciones
// Ejecutar después de donaciones_schema.js
const tdb = db.getSiblingDB("trazhuella");

tdb.donaciones.insertMany([
  {
    _id: NumberInt(1),
    id_albergue: NumberInt(1),
    id_donante: NumberInt(1),
    fecha: ISODate("2025-02-10T11:00:00Z"),
    tipo: "MONETARIA",
    medio_pago: "BILLETERA_DIGITAL",
    monto: Double(75.0),
    comprobante: {
      id_comprobante: NumberInt(1),
      tipo: "RECIBO",
      numero: "R001-000001",
      fecha_emision: ISODate("2025-02-10T00:00:00Z"),
      monto: Double(75.0),
      archivo_url: "https://storage.huellitas.pe/recibos/R001-000001.pdf"
    }
  },
  {
    _id: NumberInt(2),
    id_albergue: NumberInt(2),
    id_donante: NumberInt(2),
    fecha: ISODate("2025-03-10T12:00:00Z"),
    tipo: "MONETARIA",
    medio_pago: "EFECTIVO",
    monto: Double(100.0),
    comprobante: {
      id_comprobante: NumberInt(2),
      tipo: "RECIBO",
      numero: "R001-000002",
      fecha_emision: ISODate("2025-03-10T00:00:00Z"),
      monto: Double(100.0),
      archivo_url: "https://storage.huellitas.pe/recibos/R001-000002.pdf"
    }
  },
  {
    _id: NumberInt(3),
    id_albergue: NumberInt(3),
    id_donante: NumberInt(3),
    fecha: ISODate("2025-04-10T13:00:00Z"),
    tipo: "MONETARIA",
    medio_pago: "DEPOSITO",
    monto: Double(125.0),
    comprobante: {
      id_comprobante: NumberInt(3),
      tipo: "RECIBO",
      numero: "R001-000003",
      fecha_emision: ISODate("2025-04-10T00:00:00Z"),
      monto: Double(125.0),
      archivo_url: "https://storage.huellitas.pe/recibos/R001-000003.pdf"
    }
  },
  {
    _id: NumberInt(4),
    id_albergue: NumberInt(4),
    id_donante: NumberInt(4),
    fecha: ISODate("2025-05-10T14:00:00Z"),
    tipo: "MONETARIA",
    medio_pago: "BANCARIO_DIGITAL",
    monto: Double(150.0),
    comprobante: {
      id_comprobante: NumberInt(4),
      tipo: "RECIBO",
      numero: "R001-000004",
      fecha_emision: ISODate("2025-05-10T00:00:00Z"),
      monto: Double(150.0),
      archivo_url: "https://storage.huellitas.pe/recibos/R001-000004.pdf"
    }
  },
  {
    _id: NumberInt(5),
    id_albergue: NumberInt(5),
    id_donante: NumberInt(5),
    fecha: ISODate("2025-06-10T15:00:00Z"),
    tipo: "MONETARIA",
    medio_pago: "BILLETERA_DIGITAL",
    monto: Double(175.0),
    comprobante: {
      id_comprobante: NumberInt(5),
      tipo: "RECIBO",
      numero: "R001-000005",
      fecha_emision: ISODate("2025-06-10T00:00:00Z"),
      monto: Double(175.0),
      archivo_url: "https://storage.huellitas.pe/recibos/R001-000005.pdf"
    }
  },
  {
    _id: NumberInt(6),
    id_albergue: NumberInt(6),
    id_donante: NumberInt(6),
    fecha: ISODate("2025-07-10T16:00:00Z"),
    tipo: "MONETARIA",
    medio_pago: "EFECTIVO",
    monto: Double(200.0),
    comprobante: {
      id_comprobante: NumberInt(6),
      tipo: "RECIBO",
      numero: "R001-000006",
      fecha_emision: ISODate("2025-07-10T00:00:00Z"),
      monto: Double(200.0),
      archivo_url: "https://storage.huellitas.pe/recibos/R001-000006.pdf"
    }
  },
  {
    _id: NumberInt(7),
    id_albergue: NumberInt(7),
    id_donante: NumberInt(7),
    fecha: ISODate("2025-08-10T17:00:00Z"),
    tipo: "MONETARIA",
    medio_pago: "DEPOSITO",
    monto: Double(225.0),
    comprobante: {
      id_comprobante: NumberInt(7),
      tipo: "RECIBO",
      numero: "R001-000007",
      fecha_emision: ISODate("2025-08-10T00:00:00Z"),
      monto: Double(225.0),
      archivo_url: "https://storage.huellitas.pe/recibos/R001-000007.pdf"
    }
  },
  {
    _id: NumberInt(8),
    id_albergue: NumberInt(8),
    id_donante: NumberInt(8),
    fecha: ISODate("2025-09-10T10:00:00Z"),
    tipo: "MONETARIA",
    medio_pago: "BANCARIO_DIGITAL",
    monto: Double(250.0),
    comprobante: {
      id_comprobante: NumberInt(8),
      tipo: "RECIBO",
      numero: "R001-000008",
      fecha_emision: ISODate("2025-09-10T00:00:00Z"),
      monto: Double(250.0),
      archivo_url: "https://storage.huellitas.pe/recibos/R001-000008.pdf"
    }
  },
  {
    _id: NumberInt(9),
    id_albergue: NumberInt(9),
    id_donante: NumberInt(9),
    fecha: ISODate("2025-10-10T11:00:00Z"),
    tipo: "MONETARIA",
    medio_pago: "BILLETERA_DIGITAL",
    monto: Double(275.0),
    comprobante: {
      id_comprobante: NumberInt(9),
      tipo: "RECIBO",
      numero: "R001-000009",
      fecha_emision: ISODate("2025-10-10T00:00:00Z"),
      monto: Double(275.0),
      archivo_url: "https://storage.huellitas.pe/recibos/R001-000009.pdf"
    }
  },
  {
    _id: NumberInt(10),
    id_albergue: NumberInt(10),
    id_donante: NumberInt(10),
    fecha: ISODate("2025-11-10T12:00:00Z"),
    tipo: "MONETARIA",
    medio_pago: "EFECTIVO",
    monto: Double(300.0),
    comprobante: {
      id_comprobante: NumberInt(10),
      tipo: "RECIBO",
      numero: "R001-000010",
      fecha_emision: ISODate("2025-11-10T00:00:00Z"),
      monto: Double(300.0),
      archivo_url: "https://storage.huellitas.pe/recibos/R001-000010.pdf"
    }
  },
  {
    _id: NumberInt(11),
    id_albergue: NumberInt(11),
    id_donante: NumberInt(11),
    fecha: ISODate("2025-12-10T13:00:00Z"),
    tipo: "MONETARIA",
    medio_pago: "DEPOSITO",
    monto: Double(325.0),
    comprobante: {
      id_comprobante: NumberInt(11),
      tipo: "RECIBO",
      numero: "R001-000011",
      fecha_emision: ISODate("2025-12-10T00:00:00Z"),
      monto: Double(325.0),
      archivo_url: "https://storage.huellitas.pe/recibos/R001-000011.pdf"
    }
  },
  {
    _id: NumberInt(12),
    id_albergue: NumberInt(12),
    id_donante: NumberInt(12),
    fecha: ISODate("2025-01-10T14:00:00Z"),
    tipo: "MONETARIA",
    medio_pago: "BANCARIO_DIGITAL",
    monto: Double(350.0),
    comprobante: {
      id_comprobante: NumberInt(12),
      tipo: "RECIBO",
      numero: "R001-000012",
      fecha_emision: ISODate("2025-01-10T00:00:00Z"),
      monto: Double(350.0),
      archivo_url: "https://storage.huellitas.pe/recibos/R001-000012.pdf"
    }
  },
  {
    _id: NumberInt(13),
    id_albergue: NumberInt(13),
    id_donante: NumberInt(13),
    fecha: ISODate("2025-02-10T15:00:00Z"),
    tipo: "MONETARIA",
    medio_pago: "BILLETERA_DIGITAL",
    monto: Double(375.0),
    comprobante: {
      id_comprobante: NumberInt(13),
      tipo: "RECIBO",
      numero: "R001-000013",
      fecha_emision: ISODate("2025-02-10T00:00:00Z"),
      monto: Double(375.0),
      archivo_url: "https://storage.huellitas.pe/recibos/R001-000013.pdf"
    }
  },
  {
    _id: NumberInt(14),
    id_albergue: NumberInt(14),
    id_donante: NumberInt(14),
    fecha: ISODate("2025-03-10T16:00:00Z"),
    tipo: "MONETARIA",
    medio_pago: "EFECTIVO",
    monto: Double(400.0),
    comprobante: {
      id_comprobante: NumberInt(14),
      tipo: "RECIBO",
      numero: "R001-000014",
      fecha_emision: ISODate("2025-03-10T00:00:00Z"),
      monto: Double(400.0),
      archivo_url: "https://storage.huellitas.pe/recibos/R001-000014.pdf"
    }
  },
  {
    _id: NumberInt(15),
    id_albergue: NumberInt(15),
    id_donante: NumberInt(15),
    fecha: ISODate("2025-04-10T17:00:00Z"),
    tipo: "MONETARIA",
    medio_pago: "DEPOSITO",
    monto: Double(425.0),
    comprobante: {
      id_comprobante: NumberInt(15),
      tipo: "RECIBO",
      numero: "R001-000015",
      fecha_emision: ISODate("2025-04-10T00:00:00Z"),
      monto: Double(425.0),
      archivo_url: "https://storage.huellitas.pe/recibos/R001-000015.pdf"
    }
  },
  {
    _id: NumberInt(16),
    id_albergue: NumberInt(16),
    id_donante: NumberInt(16),
    fecha: ISODate("2025-05-10T10:00:00Z"),
    tipo: "ESPECIE",
    detalles: [
      { id_detalle: NumberInt(1), descripcion_bien: "Alimento para gato", cantidad: Double(6.0), unidad: "KG" },
      { id_detalle: NumberInt(2), descripcion_bien: "Mantas", cantidad: Double(7.0), unidad: "UNIDAD" }
    ]
  },
  {
    _id: NumberInt(17),
    id_albergue: NumberInt(17),
    id_donante: NumberInt(17),
    fecha: ISODate("2025-06-10T11:00:00Z"),
    tipo: "ESPECIE",
    detalles: [
      { id_detalle: NumberInt(3), descripcion_bien: "Collares", cantidad: Double(8.0), unidad: "UNIDAD" },
      { id_detalle: NumberInt(4), descripcion_bien: "Arena sanitaria", cantidad: Double(9.0), unidad: "KG" }
    ]
  },
  {
    _id: NumberInt(18),
    id_albergue: NumberInt(18),
    id_donante: NumberInt(18),
    fecha: ISODate("2025-07-10T12:00:00Z"),
    tipo: "ESPECIE",
    detalles: [
      { id_detalle: NumberInt(5), descripcion_bien: "Desinfectante", cantidad: Double(10.0), unidad: "LITRO" },
      { id_detalle: NumberInt(6), descripcion_bien: "Platos de acero", cantidad: Double(11.0), unidad: "UNIDAD" }
    ]
  },
  {
    _id: NumberInt(19),
    id_albergue: NumberInt(19),
    id_donante: NumberInt(19),
    fecha: ISODate("2025-08-10T13:00:00Z"),
    tipo: "ESPECIE",
    detalles: [
      { id_detalle: NumberInt(7), descripcion_bien: "Medicamentos antiparasitarios", cantidad: Double(12.0), unidad: "CAJA" },
      { id_detalle: NumberInt(8), descripcion_bien: "Alimento balanceado para perro", cantidad: Double(13.0), unidad: "KG" }
    ]
  },
  {
    _id: NumberInt(20),
    id_albergue: NumberInt(20),
    id_donante: NumberInt(20),
    fecha: ISODate("2025-09-10T14:00:00Z"),
    tipo: "ESPECIE",
    detalles: [
      { id_detalle: NumberInt(9), descripcion_bien: "Alimento para gato", cantidad: Double(14.0), unidad: "KG" },
      { id_detalle: NumberInt(10), descripcion_bien: "Mantas", cantidad: Double(5.0), unidad: "UNIDAD" }
    ]
  },
  {
    _id: NumberInt(21),
    id_albergue: NumberInt(1),
    id_donante: NumberInt(1),
    fecha: ISODate("2025-10-10T15:00:00Z"),
    tipo: "ESPECIE",
    detalles: [
      { id_detalle: NumberInt(11), descripcion_bien: "Collares", cantidad: Double(6.0), unidad: "UNIDAD" },
      { id_detalle: NumberInt(12), descripcion_bien: "Arena sanitaria", cantidad: Double(7.0), unidad: "KG" }
    ]
  },
  {
    _id: NumberInt(22),
    id_albergue: NumberInt(2),
    id_donante: NumberInt(2),
    fecha: ISODate("2025-11-10T16:00:00Z"),
    tipo: "ESPECIE",
    detalles: [
      { id_detalle: NumberInt(13), descripcion_bien: "Desinfectante", cantidad: Double(8.0), unidad: "LITRO" },
      { id_detalle: NumberInt(14), descripcion_bien: "Platos de acero", cantidad: Double(9.0), unidad: "UNIDAD" }
    ]
  },
  {
    _id: NumberInt(23),
    id_albergue: NumberInt(3),
    id_donante: NumberInt(3),
    fecha: ISODate("2025-12-10T17:00:00Z"),
    tipo: "ESPECIE",
    detalles: [
      { id_detalle: NumberInt(15), descripcion_bien: "Medicamentos antiparasitarios", cantidad: Double(10.0), unidad: "CAJA" },
      { id_detalle: NumberInt(16), descripcion_bien: "Alimento balanceado para perro", cantidad: Double(11.0), unidad: "KG" }
    ]
  },
  {
    _id: NumberInt(24),
    id_albergue: NumberInt(4),
    id_donante: NumberInt(4),
    fecha: ISODate("2025-01-10T10:00:00Z"),
    tipo: "ESPECIE",
    detalles: [
      { id_detalle: NumberInt(17), descripcion_bien: "Alimento para gato", cantidad: Double(12.0), unidad: "KG" },
      { id_detalle: NumberInt(18), descripcion_bien: "Mantas", cantidad: Double(13.0), unidad: "UNIDAD" }
    ]
  },
  {
    _id: NumberInt(25),
    id_albergue: NumberInt(5),
    id_donante: NumberInt(5),
    fecha: ISODate("2025-02-10T11:00:00Z"),
    tipo: "ESPECIE",
    detalles: [
      { id_detalle: NumberInt(19), descripcion_bien: "Collares", cantidad: Double(14.0), unidad: "UNIDAD" },
      { id_detalle: NumberInt(20), descripcion_bien: "Arena sanitaria", cantidad: Double(5.0), unidad: "KG" }
    ]
  },
  {
    _id: NumberInt(26),
    id_albergue: NumberInt(6),
    id_donante: NumberInt(6),
    fecha: ISODate("2025-03-10T12:00:00Z"),
    tipo: "ESPECIE",
    detalles: [
      { id_detalle: NumberInt(21), descripcion_bien: "Desinfectante", cantidad: Double(6.0), unidad: "LITRO" },
      { id_detalle: NumberInt(22), descripcion_bien: "Platos de acero", cantidad: Double(7.0), unidad: "UNIDAD" }
    ]
  },
  {
    _id: NumberInt(27),
    id_albergue: NumberInt(7),
    id_donante: NumberInt(7),
    fecha: ISODate("2025-04-10T13:00:00Z"),
    tipo: "ESPECIE",
    detalles: [
      { id_detalle: NumberInt(23), descripcion_bien: "Medicamentos antiparasitarios", cantidad: Double(8.0), unidad: "CAJA" },
      { id_detalle: NumberInt(24), descripcion_bien: "Alimento balanceado para perro", cantidad: Double(9.0), unidad: "KG" }
    ]
  },
  {
    _id: NumberInt(28),
    id_albergue: NumberInt(8),
    id_donante: NumberInt(8),
    fecha: ISODate("2025-05-10T14:00:00Z"),
    tipo: "ESPECIE",
    detalles: [
      { id_detalle: NumberInt(25), descripcion_bien: "Alimento para gato", cantidad: Double(10.0), unidad: "KG" },
      { id_detalle: NumberInt(26), descripcion_bien: "Mantas", cantidad: Double(11.0), unidad: "UNIDAD" }
    ]
  },
  {
    _id: NumberInt(29),
    id_albergue: NumberInt(9),
    id_donante: NumberInt(9),
    fecha: ISODate("2025-06-10T15:00:00Z"),
    tipo: "ESPECIE",
    detalles: [
      { id_detalle: NumberInt(27), descripcion_bien: "Collares", cantidad: Double(12.0), unidad: "UNIDAD" },
      { id_detalle: NumberInt(28), descripcion_bien: "Arena sanitaria", cantidad: Double(13.0), unidad: "KG" }
    ]
  },
  {
    _id: NumberInt(30),
    id_albergue: NumberInt(10),
    id_donante: NumberInt(10),
    fecha: ISODate("2025-07-10T16:00:00Z"),
    tipo: "ESPECIE",
    detalles: [
      { id_detalle: NumberInt(29), descripcion_bien: "Desinfectante", cantidad: Double(14.0), unidad: "LITRO" },
      { id_detalle: NumberInt(30), descripcion_bien: "Platos de acero", cantidad: Double(5.0), unidad: "UNIDAD" }
    ]
  }
]);

print("donaciones: " + tdb.donaciones.countDocuments() + " documentos");
