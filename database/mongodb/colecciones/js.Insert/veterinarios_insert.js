// TrazHuella - carga de documentos de la colección veterinarios
// Ejecutar después de veterinarios_schema.js
const tdb = db.getSiblingDB("trazhuella");

tdb.veterinarios.insertMany([
  {
    _id: NumberInt(1),
    documento_identidad: "41003131",
    nombres: "Ricardo",
    apellidos: "Morales Peña",
    correo: "vet01@vetsf.pe",
    telefono: "963000001",
    colegiatura: "CMVP-10201",
    especialidades: [
      { id_especialidad: NumberInt(1), nombre: "Medicina interna", fecha_acreditacion: ISODate("2022-02-10T00:00:00Z") }
    ],
    afiliaciones: [
      { id_clinica: NumberInt(1), fecha_inicio: ISODate("2023-02-01T00:00:00Z") }
    ]
  },
  {
    _id: NumberInt(2),
    documento_identidad: "41006262",
    nombres: "Patricia",
    apellidos: "Herrera Salas",
    correo: "vet02@vetsf.pe",
    telefono: "963000002",
    colegiatura: "CMVP-10202",
    especialidades: [
      { id_especialidad: NumberInt(2), nombre: "Cirugía general", fecha_acreditacion: ISODate("2022-03-10T00:00:00Z") }
    ],
    afiliaciones: [
      { id_clinica: NumberInt(2), fecha_inicio: ISODate("2023-03-01T00:00:00Z") }
    ]
  },
  {
    _id: NumberInt(3),
    documento_identidad: "41009393",
    nombres: "Alberto",
    apellidos: "Castro León",
    correo: "vet03@vetsf.pe",
    telefono: "963000003",
    colegiatura: "CMVP-10203",
    especialidades: [
      { id_especialidad: NumberInt(3), nombre: "Dermatología", fecha_acreditacion: ISODate("2022-04-10T00:00:00Z") }
    ],
    afiliaciones: [
      { id_clinica: NumberInt(3), fecha_inicio: ISODate("2023-04-01T00:00:00Z") }
    ]
  },
  {
    _id: NumberInt(4),
    documento_identidad: "41012524",
    nombres: "Mónica",
    apellidos: "Silva Ortiz",
    correo: "vet04@vetsf.pe",
    telefono: "963000004",
    colegiatura: "CMVP-10204",
    especialidades: [
      { id_especialidad: NumberInt(4), nombre: "Cardiología", fecha_acreditacion: ISODate("2022-05-10T00:00:00Z") }
    ],
    afiliaciones: [
      { id_clinica: NumberInt(4), fecha_inicio: ISODate("2023-05-01T00:00:00Z") }
    ]
  },
  {
    _id: NumberInt(5),
    documento_identidad: "41015655",
    nombres: "Hugo",
    apellidos: "Romero Cruz",
    correo: "vet05@vetsf.pe",
    telefono: "963000005",
    colegiatura: "CMVP-10205",
    especialidades: [
      { id_especialidad: NumberInt(5), nombre: "Oftalmología", fecha_acreditacion: ISODate("2022-06-10T00:00:00Z") }
    ],
    afiliaciones: [
      { id_clinica: NumberInt(5), fecha_inicio: ISODate("2023-06-01T00:00:00Z") }
    ]
  },
  {
    _id: NumberInt(6),
    documento_identidad: "41018786",
    nombres: "Silvia",
    apellidos: "Navarro Ibáñez",
    correo: "vet06@vetsf.pe",
    telefono: "963000006",
    colegiatura: "CMVP-10206",
    especialidades: [
      { id_especialidad: NumberInt(6), nombre: "Odontología", fecha_acreditacion: ISODate("2022-07-10T00:00:00Z") }
    ],
    afiliaciones: [
      { id_clinica: NumberInt(6), fecha_inicio: ISODate("2023-07-01T00:00:00Z") }
    ]
  },
  {
    _id: NumberInt(7),
    documento_identidad: "41021917",
    nombres: "Óscar",
    apellidos: "Ramos Aguilar",
    correo: "vet07@vetsf.pe",
    telefono: "963000007",
    colegiatura: "CMVP-10207",
    especialidades: [
      { id_especialidad: NumberInt(7), nombre: "Traumatología", fecha_acreditacion: ISODate("2022-08-10T00:00:00Z") }
    ],
    afiliaciones: [
      { id_clinica: NumberInt(7), fecha_inicio: ISODate("2023-08-01T00:00:00Z") }
    ]
  },
  {
    _id: NumberInt(8),
    documento_identidad: "41025048",
    nombres: "Liliana",
    apellidos: "Medina Núñez",
    correo: "vet08@vetsf.pe",
    telefono: "963000008",
    colegiatura: "CMVP-10208",
    especialidades: [
      { id_especialidad: NumberInt(8), nombre: "Neurología", fecha_acreditacion: ISODate("2022-09-10T00:00:00Z") }
    ],
    afiliaciones: [
      { id_clinica: NumberInt(8), fecha_inicio: ISODate("2023-09-01T00:00:00Z") }
    ]
  },
  {
    _id: NumberInt(9),
    documento_identidad: "41028179",
    nombres: "Víctor",
    apellidos: "Espinoza Lazo",
    correo: "vet09@vetsf.pe",
    telefono: "963000009",
    colegiatura: "CMVP-10209",
    especialidades: [
      { id_especialidad: NumberInt(9), nombre: "Oncología", fecha_acreditacion: ISODate("2022-10-10T00:00:00Z") }
    ],
    afiliaciones: [
      { id_clinica: NumberInt(9), fecha_inicio: ISODate("2023-10-01T00:00:00Z") }
    ]
  },
  {
    _id: NumberInt(10),
    documento_identidad: "41031310",
    nombres: "Teresa",
    apellidos: "Huertas Vílchez",
    correo: "vet10@vetsf.pe",
    telefono: "963000010",
    colegiatura: "CMVP-10210",
    especialidades: [
      { id_especialidad: NumberInt(10), nombre: "Nutrición", fecha_acreditacion: ISODate("2022-11-10T00:00:00Z") }
    ],
    afiliaciones: [
      { id_clinica: NumberInt(10), fecha_inicio: ISODate("2023-11-01T00:00:00Z") }
    ]
  },
  {
    _id: NumberInt(11),
    documento_identidad: "41034441",
    nombres: "Manuel",
    apellidos: "Quispe Huamán",
    correo: "vet11@vetsf.pe",
    telefono: "963000011",
    colegiatura: "CMVP-10211",
    especialidades: [
      { id_especialidad: NumberInt(11), nombre: "Etología", fecha_acreditacion: ISODate("2022-12-10T00:00:00Z") }
    ],
    afiliaciones: [
      { id_clinica: NumberInt(11), fecha_inicio: ISODate("2023-12-01T00:00:00Z") }
    ]
  },
  {
    _id: NumberInt(12),
    documento_identidad: "41037572",
    nombres: "Claudia",
    apellidos: "García Torres",
    correo: "vet12@vetsf.pe",
    telefono: "963000012",
    colegiatura: "CMVP-10212",
    especialidades: [
      { id_especialidad: NumberInt(12), nombre: "Animales exóticos", fecha_acreditacion: ISODate("2022-01-10T00:00:00Z") }
    ],
    afiliaciones: [
      { id_clinica: NumberInt(12), fecha_inicio: ISODate("2023-01-01T00:00:00Z") }
    ]
  },
  {
    _id: NumberInt(13),
    documento_identidad: "41040703",
    nombres: "Javier",
    apellidos: "Rojas Flores",
    correo: "vet13@vetsf.pe",
    telefono: "963000013",
    colegiatura: "CMVP-10213",
    especialidades: [
      { id_especialidad: NumberInt(13), nombre: "Anestesiología", fecha_acreditacion: ISODate("2022-02-10T00:00:00Z") }
    ],
    afiliaciones: [
      { id_clinica: NumberInt(13), fecha_inicio: ISODate("2023-02-01T00:00:00Z") }
    ]
  },
  {
    _id: NumberInt(14),
    documento_identidad: "41043834",
    nombres: "Natalia",
    apellidos: "Mendoza Castillo",
    correo: "vet14@vetsf.pe",
    telefono: "963000014",
    colegiatura: "CMVP-10214",
    especialidades: [
      { id_especialidad: NumberInt(14), nombre: "Imagenología", fecha_acreditacion: ISODate("2022-03-10T00:00:00Z") }
    ],
    afiliaciones: [
      { id_clinica: NumberInt(14), fecha_inicio: ISODate("2023-03-01T00:00:00Z") }
    ]
  },
  {
    _id: NumberInt(15),
    documento_identidad: "41046965",
    nombres: "Eduardo",
    apellidos: "Vargas Ríos",
    correo: "vet15@vetsf.pe",
    telefono: "963000015",
    colegiatura: "CMVP-10215",
    especialidades: [
      { id_especialidad: NumberInt(15), nombre: "Medicina preventiva", fecha_acreditacion: ISODate("2022-04-10T00:00:00Z") }
    ],
    afiliaciones: [
      { id_clinica: NumberInt(15), fecha_inicio: ISODate("2023-04-01T00:00:00Z") }
    ]
  },
  {
    _id: NumberInt(16),
    documento_identidad: "41050096",
    nombres: "Verónica",
    apellidos: "Chávez Paredes",
    correo: "vet16@vetsf.pe",
    telefono: "963000016",
    colegiatura: "CMVP-10216",
    especialidades: [
      { id_especialidad: NumberInt(16), nombre: "Reproducción", fecha_acreditacion: ISODate("2022-05-10T00:00:00Z") }
    ],
    afiliaciones: [
      { id_clinica: NumberInt(16), fecha_inicio: ISODate("2023-05-01T00:00:00Z") }
    ]
  },
  {
    _id: NumberInt(17),
    documento_identidad: "41053227",
    nombres: "Gustavo",
    apellidos: "Ramírez Soto",
    correo: "vet17@vetsf.pe",
    telefono: "963000017",
    colegiatura: "CMVP-10217",
    especialidades: [
      { id_especialidad: NumberInt(17), nombre: "Urgencias", fecha_acreditacion: ISODate("2022-06-10T00:00:00Z") }
    ],
    afiliaciones: [
      { id_clinica: NumberInt(17), fecha_inicio: ISODate("2023-06-01T00:00:00Z") }
    ]
  },
  {
    _id: NumberInt(18),
    documento_identidad: "41056358",
    nombres: "Mariela",
    apellidos: "Gutiérrez Vega",
    correo: "vet18@vetsf.pe",
    telefono: "963000018",
    colegiatura: "CMVP-10218",
    especialidades: [
      { id_especialidad: NumberInt(18), nombre: "Fisioterapia", fecha_acreditacion: ISODate("2022-07-10T00:00:00Z") }
    ],
    afiliaciones: [
      { id_clinica: NumberInt(18), fecha_inicio: ISODate("2023-07-01T00:00:00Z") }
    ]
  },
  {
    _id: NumberInt(19),
    documento_identidad: "41059489",
    nombres: "Iván",
    apellidos: "Sánchez Ruiz",
    correo: "vet19@vetsf.pe",
    telefono: "963000019",
    colegiatura: "CMVP-10219",
    especialidades: [
      { id_especialidad: NumberInt(19), nombre: "Endocrinología", fecha_acreditacion: ISODate("2022-08-10T00:00:00Z") }
    ],
    afiliaciones: [
      { id_clinica: NumberInt(19), fecha_inicio: ISODate("2023-08-01T00:00:00Z") }
    ]
  },
  {
    _id: NumberInt(20),
    documento_identidad: "41062620",
    nombres: "Daniela",
    apellidos: "Díaz Cárdenas",
    correo: "vet20@vetsf.pe",
    telefono: "963000020",
    colegiatura: "CMVP-10220",
    especialidades: [
      { id_especialidad: NumberInt(20), nombre: "Laboratorio clínico", fecha_acreditacion: ISODate("2022-09-10T00:00:00Z") }
    ],
    afiliaciones: [
      { id_clinica: NumberInt(20), fecha_inicio: ISODate("2023-09-01T00:00:00Z") }
    ]
  }
]);

print("veterinarios: " + tdb.veterinarios.countDocuments() + " documentos");
