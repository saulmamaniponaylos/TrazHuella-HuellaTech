// TrazHuella - carga de documentos de la colección donantes
// Ejecutar después de donantes_schema.js
const tdb = db.getSiblingDB("trazhuella");

tdb.donantes.insertMany([
  {
    _id: NumberInt(1),
    tipo: "PERSONA",
    documento_identidad: "48004321",
    nombre: "Óscar Mendoza Castillo",
    correo: "donante01@hotmail.com",
    telefono: "954000001"
  },
  {
    _id: NumberInt(2),
    tipo: "PERSONA",
    documento_identidad: "48008642",
    nombre: "Liliana Vargas Ríos",
    correo: "donante02@hotmail.com",
    telefono: "954000002"
  },
  {
    _id: NumberInt(3),
    tipo: "PERSONA",
    documento_identidad: "48012963",
    nombre: "Víctor Chávez Paredes",
    correo: "donante03@hotmail.com",
    telefono: "954000003"
  },
  {
    _id: NumberInt(4),
    tipo: "EMPRESA",
    documento_identidad: "20500004936",
    nombre: "Empresa Solidaria 4 S.A.C.",
    correo: "rse04@empresa4.com.pe",
    telefono: "016000004"
  },
  {
    _id: NumberInt(5),
    tipo: "PERSONA",
    documento_identidad: "48021605",
    nombre: "Manuel Gutiérrez Vega",
    correo: "donante05@hotmail.com",
    telefono: "954000005"
  },
  {
    _id: NumberInt(6),
    tipo: "PERSONA",
    documento_identidad: "48025926",
    nombre: "Claudia Sánchez Ruiz",
    correo: "donante06@hotmail.com",
    telefono: "954000006"
  },
  {
    _id: NumberInt(7),
    tipo: "PERSONA",
    documento_identidad: "48030247",
    nombre: "Javier Díaz Cárdenas",
    correo: "donante07@hotmail.com",
    telefono: "954000007"
  },
  {
    _id: NumberInt(8),
    tipo: "EMPRESA",
    documento_identidad: "20500009872",
    nombre: "Empresa Solidaria 8 S.A.C.",
    correo: "rse08@empresa8.com.pe",
    telefono: "016000008"
  },
  {
    _id: NumberInt(9),
    tipo: "PERSONA",
    documento_identidad: "48038889",
    nombre: "Eduardo Herrera Salas",
    correo: "donante09@hotmail.com",
    telefono: "954000009"
  },
  {
    _id: NumberInt(10),
    tipo: "PERSONA",
    documento_identidad: "48043210",
    nombre: "Verónica Castro León",
    correo: "donante10@hotmail.com",
    telefono: "954000010"
  },
  {
    _id: NumberInt(11),
    tipo: "PERSONA",
    documento_identidad: "48047531",
    nombre: "Gustavo Silva Ortiz",
    correo: "donante11@hotmail.com",
    telefono: "954000011"
  },
  {
    _id: NumberInt(12),
    tipo: "EMPRESA",
    documento_identidad: "20500014808",
    nombre: "Empresa Solidaria 12 S.A.C.",
    correo: "rse12@empresa12.com.pe",
    telefono: "016000012"
  },
  {
    _id: NumberInt(13),
    tipo: "PERSONA",
    documento_identidad: "48056173",
    nombre: "Iván Navarro Ibáñez",
    correo: "donante13@hotmail.com",
    telefono: "954000013"
  },
  {
    _id: NumberInt(14),
    tipo: "PERSONA",
    documento_identidad: "48060494",
    nombre: "Daniela Ramos Aguilar",
    correo: "donante14@hotmail.com",
    telefono: "954000014"
  },
  {
    _id: NumberInt(15),
    tipo: "PERSONA",
    documento_identidad: "48064815",
    nombre: "Ricardo Medina Núñez",
    correo: "donante15@hotmail.com",
    telefono: "954000015"
  },
  {
    _id: NumberInt(16),
    tipo: "EMPRESA",
    documento_identidad: "20500019744",
    nombre: "Empresa Solidaria 16 S.A.C.",
    correo: "rse16@empresa16.com.pe",
    telefono: "016000016"
  },
  {
    _id: NumberInt(17),
    tipo: "PERSONA",
    documento_identidad: "48073457",
    nombre: "Alberto Huertas Vílchez",
    correo: "donante17@hotmail.com",
    telefono: "954000017"
  },
  {
    _id: NumberInt(18),
    tipo: "PERSONA",
    documento_identidad: "48077778",
    nombre: "Mónica Quispe Huamán",
    correo: "donante18@hotmail.com",
    telefono: "954000018"
  },
  {
    _id: NumberInt(19),
    tipo: "PERSONA",
    documento_identidad: "48082099",
    nombre: "Hugo García Torres",
    correo: "donante19@hotmail.com",
    telefono: "954000019"
  },
  {
    _id: NumberInt(20),
    tipo: "EMPRESA",
    documento_identidad: "20500024680",
    nombre: "Empresa Solidaria 20 S.A.C.",
    correo: "rse20@empresa20.com.pe",
    telefono: "016000020"
  }
]);

print("donantes: " + tdb.donantes.countDocuments() + " documentos");
