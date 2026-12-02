// TrazHuella - carga de documentos de la colección albergues
// Ejecutar después de albergues_schema.js
const tdb = db.getSiblingDB("trazhuella");

tdb.albergues.insertMany([
  {
    _id: NumberInt(1),
    nombre: "Albergue Huellitas Miraflores",
    direccion: "Av. Principal 107",
    distrito: "Miraflores",
    telefono: "014000001",
    correo: "contacto01@huellitas.pe",
    estado: "ACTIVO",
    administradores: [
      {
        id_administrador: NumberInt(1),
        documento_identidad: "70001111",
        nombres: "Luis",
        apellidos: "Quispe Huamán",
        correo: "admin01@huellitas.pe",
        telefono: "981000001",
        fecha_registro: ISODate("2024-01-01T09:00:00Z")
      }
    ],
    convenios_clinica: [
      { id_clinica: NumberInt(1), fecha_convenio: ISODate("2024-02-01T00:00:00Z") }
    ]
  },
  {
    _id: NumberInt(2),
    nombre: "Albergue Huellitas San Isidro",
    direccion: "Av. Principal 114",
    distrito: "San Isidro",
    telefono: "014000002",
    correo: "contacto02@huellitas.pe",
    estado: "ACTIVO",
    administradores: [
      {
        id_administrador: NumberInt(2),
        documento_identidad: "70002222",
        nombres: "María",
        apellidos: "García Torres",
        correo: "admin02@huellitas.pe",
        telefono: "981000002",
        fecha_registro: ISODate("2024-01-02T09:00:00Z")
      }
    ],
    convenios_clinica: [
      { id_clinica: NumberInt(2), fecha_convenio: ISODate("2024-02-02T00:00:00Z") }
    ]
  },
  {
    _id: NumberInt(3),
    nombre: "Albergue Huellitas Surco",
    direccion: "Av. Principal 121",
    distrito: "Surco",
    telefono: "014000003",
    correo: "contacto03@huellitas.pe",
    estado: "ACTIVO",
    administradores: [
      {
        id_administrador: NumberInt(3),
        documento_identidad: "70003333",
        nombres: "Carlos",
        apellidos: "Rojas Flores",
        correo: "admin03@huellitas.pe",
        telefono: "981000003",
        fecha_registro: ISODate("2024-01-03T09:00:00Z")
      }
    ],
    convenios_clinica: [
      { id_clinica: NumberInt(3), fecha_convenio: ISODate("2024-02-03T00:00:00Z") }
    ]
  },
  {
    _id: NumberInt(4),
    nombre: "Albergue Huellitas La Molina",
    direccion: "Av. Principal 128",
    distrito: "La Molina",
    telefono: "014000004",
    correo: "contacto04@huellitas.pe",
    estado: "ACTIVO",
    administradores: [
      {
        id_administrador: NumberInt(4),
        documento_identidad: "70004444",
        nombres: "Ana",
        apellidos: "Mendoza Castillo",
        correo: "admin04@huellitas.pe",
        telefono: "981000004",
        fecha_registro: ISODate("2024-01-04T09:00:00Z")
      }
    ],
    convenios_clinica: [
      { id_clinica: NumberInt(4), fecha_convenio: ISODate("2024-02-04T00:00:00Z") }
    ]
  },
  {
    _id: NumberInt(5),
    nombre: "Albergue Huellitas San Borja",
    direccion: "Av. Principal 135",
    distrito: "San Borja",
    telefono: "014000005",
    correo: "contacto05@huellitas.pe",
    estado: "ACTIVO",
    administradores: [
      {
        id_administrador: NumberInt(5),
        documento_identidad: "70005555",
        nombres: "Jorge",
        apellidos: "Vargas Ríos",
        correo: "admin05@huellitas.pe",
        telefono: "981000005",
        fecha_registro: ISODate("2024-01-05T09:00:00Z")
      }
    ],
    convenios_clinica: [
      { id_clinica: NumberInt(5), fecha_convenio: ISODate("2024-02-05T00:00:00Z") }
    ]
  },
  {
    _id: NumberInt(6),
    nombre: "Albergue Huellitas Barranco",
    direccion: "Av. Principal 142",
    distrito: "Barranco",
    telefono: "014000006",
    correo: "contacto06@huellitas.pe",
    estado: "ACTIVO",
    administradores: [
      {
        id_administrador: NumberInt(6),
        documento_identidad: "70006666",
        nombres: "Lucía",
        apellidos: "Chávez Paredes",
        correo: "admin06@huellitas.pe",
        telefono: "981000006",
        fecha_registro: ISODate("2024-01-06T09:00:00Z")
      }
    ],
    convenios_clinica: [
      { id_clinica: NumberInt(6), fecha_convenio: ISODate("2024-02-06T00:00:00Z") }
    ]
  },
  {
    _id: NumberInt(7),
    nombre: "Albergue Huellitas Lince",
    direccion: "Av. Principal 149",
    distrito: "Lince",
    telefono: "014000007",
    correo: "contacto07@huellitas.pe",
    estado: "ACTIVO",
    administradores: [
      {
        id_administrador: NumberInt(7),
        documento_identidad: "70007777",
        nombres: "Pedro",
        apellidos: "Ramírez Soto",
        correo: "admin07@huellitas.pe",
        telefono: "981000007",
        fecha_registro: ISODate("2024-01-07T09:00:00Z")
      }
    ],
    convenios_clinica: [
      { id_clinica: NumberInt(7), fecha_convenio: ISODate("2024-02-07T00:00:00Z") }
    ]
  },
  {
    _id: NumberInt(8),
    nombre: "Albergue Huellitas Jesús María",
    direccion: "Av. Principal 156",
    distrito: "Jesús María",
    telefono: "014000008",
    correo: "contacto08@huellitas.pe",
    estado: "ACTIVO",
    administradores: [
      {
        id_administrador: NumberInt(8),
        documento_identidad: "70008888",
        nombres: "Rosa",
        apellidos: "Gutiérrez Vega",
        correo: "admin08@huellitas.pe",
        telefono: "981000008",
        fecha_registro: ISODate("2024-01-08T09:00:00Z")
      }
    ],
    convenios_clinica: [
      { id_clinica: NumberInt(8), fecha_convenio: ISODate("2024-02-08T00:00:00Z") }
    ]
  },
  {
    _id: NumberInt(9),
    nombre: "Albergue Huellitas Pueblo Libre",
    direccion: "Av. Principal 163",
    distrito: "Pueblo Libre",
    telefono: "014000009",
    correo: "contacto09@huellitas.pe",
    estado: "ACTIVO",
    administradores: [
      {
        id_administrador: NumberInt(9),
        documento_identidad: "70009999",
        nombres: "Miguel",
        apellidos: "Sánchez Ruiz",
        correo: "admin09@huellitas.pe",
        telefono: "981000009",
        fecha_registro: ISODate("2024-01-09T09:00:00Z")
      }
    ],
    convenios_clinica: [
      { id_clinica: NumberInt(9), fecha_convenio: ISODate("2024-02-09T00:00:00Z") }
    ]
  },
  {
    _id: NumberInt(10),
    nombre: "Albergue Huellitas Magdalena",
    direccion: "Av. Principal 170",
    distrito: "Magdalena",
    telefono: "014000010",
    correo: "contacto10@huellitas.pe",
    estado: "ACTIVO",
    administradores: [
      {
        id_administrador: NumberInt(10),
        documento_identidad: "70011110",
        nombres: "Carmen",
        apellidos: "Díaz Cárdenas",
        correo: "admin10@huellitas.pe",
        telefono: "981000010",
        fecha_registro: ISODate("2024-01-10T09:00:00Z")
      }
    ],
    convenios_clinica: [
      { id_clinica: NumberInt(10), fecha_convenio: ISODate("2024-02-10T00:00:00Z") }
    ]
  },
  {
    _id: NumberInt(11),
    nombre: "Albergue Huellitas San Miguel",
    direccion: "Av. Principal 177",
    distrito: "San Miguel",
    telefono: "014000011",
    correo: "contacto11@huellitas.pe",
    estado: "ACTIVO",
    administradores: [
      {
        id_administrador: NumberInt(11),
        documento_identidad: "70012221",
        nombres: "José",
        apellidos: "Morales Peña",
        correo: "admin11@huellitas.pe",
        telefono: "981000011",
        fecha_registro: ISODate("2024-01-11T09:00:00Z")
      }
    ],
    convenios_clinica: [
      { id_clinica: NumberInt(11), fecha_convenio: ISODate("2024-02-11T00:00:00Z") }
    ]
  },
  {
    _id: NumberInt(12),
    nombre: "Albergue Huellitas Chorrillos",
    direccion: "Av. Principal 184",
    distrito: "Chorrillos",
    telefono: "014000012",
    correo: "contacto12@huellitas.pe",
    estado: "ACTIVO",
    administradores: [
      {
        id_administrador: NumberInt(12),
        documento_identidad: "70013332",
        nombres: "Elena",
        apellidos: "Herrera Salas",
        correo: "admin12@huellitas.pe",
        telefono: "981000012",
        fecha_registro: ISODate("2024-01-12T09:00:00Z")
      }
    ],
    convenios_clinica: [
      { id_clinica: NumberInt(12), fecha_convenio: ISODate("2024-02-12T00:00:00Z") }
    ]
  },
  {
    _id: NumberInt(13),
    nombre: "Albergue Huellitas Los Olivos",
    direccion: "Av. Principal 191",
    distrito: "Los Olivos",
    telefono: "014000013",
    correo: "contacto13@huellitas.pe",
    estado: "ACTIVO",
    administradores: [
      {
        id_administrador: NumberInt(13),
        documento_identidad: "70014443",
        nombres: "Raúl",
        apellidos: "Castro León",
        correo: "admin13@huellitas.pe",
        telefono: "981000013",
        fecha_registro: ISODate("2024-01-13T09:00:00Z")
      }
    ],
    convenios_clinica: [
      { id_clinica: NumberInt(13), fecha_convenio: ISODate("2024-02-13T00:00:00Z") }
    ]
  },
  {
    _id: NumberInt(14),
    nombre: "Albergue Huellitas Comas",
    direccion: "Av. Principal 198",
    distrito: "Comas",
    telefono: "014000014",
    correo: "contacto14@huellitas.pe",
    estado: "ACTIVO",
    administradores: [
      {
        id_administrador: NumberInt(14),
        documento_identidad: "70015554",
        nombres: "Sofía",
        apellidos: "Silva Ortiz",
        correo: "admin14@huellitas.pe",
        telefono: "981000014",
        fecha_registro: ISODate("2024-01-14T09:00:00Z")
      }
    ],
    convenios_clinica: [
      { id_clinica: NumberInt(14), fecha_convenio: ISODate("2024-02-14T00:00:00Z") }
    ]
  },
  {
    _id: NumberInt(15),
    nombre: "Albergue Huellitas Ate",
    direccion: "Av. Principal 205",
    distrito: "Ate",
    telefono: "014000015",
    correo: "contacto15@huellitas.pe",
    estado: "ACTIVO",
    administradores: [
      {
        id_administrador: NumberInt(15),
        documento_identidad: "70016665",
        nombres: "Diego",
        apellidos: "Romero Cruz",
        correo: "admin15@huellitas.pe",
        telefono: "981000015",
        fecha_registro: ISODate("2024-01-15T09:00:00Z")
      }
    ],
    convenios_clinica: [
      { id_clinica: NumberInt(15), fecha_convenio: ISODate("2024-02-15T00:00:00Z") }
    ]
  },
  {
    _id: NumberInt(16),
    nombre: "Albergue Huellitas San Juan de Lurigancho",
    direccion: "Av. Principal 212",
    distrito: "San Juan de Lurigancho",
    telefono: "014000016",
    correo: "contacto16@huellitas.pe",
    estado: "ACTIVO",
    administradores: [
      {
        id_administrador: NumberInt(16),
        documento_identidad: "70017776",
        nombres: "Valeria",
        apellidos: "Navarro Ibáñez",
        correo: "admin16@huellitas.pe",
        telefono: "981000016",
        fecha_registro: ISODate("2024-01-16T09:00:00Z")
      }
    ],
    convenios_clinica: [
      { id_clinica: NumberInt(16), fecha_convenio: ISODate("2024-02-16T00:00:00Z") }
    ]
  },
  {
    _id: NumberInt(17),
    nombre: "Albergue Huellitas Villa El Salvador",
    direccion: "Av. Principal 219",
    distrito: "Villa El Salvador",
    telefono: "014000017",
    correo: "contacto17@huellitas.pe",
    estado: "ACTIVO",
    administradores: [
      {
        id_administrador: NumberInt(17),
        documento_identidad: "70018887",
        nombres: "Andrés",
        apellidos: "Ramos Aguilar",
        correo: "admin17@huellitas.pe",
        telefono: "981000017",
        fecha_registro: ISODate("2024-01-17T09:00:00Z")
      }
    ],
    convenios_clinica: [
      { id_clinica: NumberInt(17), fecha_convenio: ISODate("2024-02-17T00:00:00Z") }
    ]
  },
  {
    _id: NumberInt(18),
    nombre: "Albergue Huellitas Breña",
    direccion: "Av. Principal 226",
    distrito: "Breña",
    telefono: "014000018",
    correo: "contacto18@huellitas.pe",
    estado: "INACTIVO",
    administradores: [
      {
        id_administrador: NumberInt(18),
        documento_identidad: "70019998",
        nombres: "Paola",
        apellidos: "Medina Núñez",
        correo: "admin18@huellitas.pe",
        telefono: "981000018",
        fecha_registro: ISODate("2024-01-18T09:00:00Z")
      }
    ],
    convenios_clinica: [
      { id_clinica: NumberInt(18), fecha_convenio: ISODate("2024-02-18T00:00:00Z") }
    ]
  },
  {
    _id: NumberInt(19),
    nombre: "Albergue Huellitas Rímac",
    direccion: "Av. Principal 233",
    distrito: "Rímac",
    telefono: "014000019",
    correo: "contacto19@huellitas.pe",
    estado: "INACTIVO",
    administradores: [
      {
        id_administrador: NumberInt(19),
        documento_identidad: "70021109",
        nombres: "Fernando",
        apellidos: "Espinoza Lazo",
        correo: "admin19@huellitas.pe",
        telefono: "981000019",
        fecha_registro: ISODate("2024-01-19T09:00:00Z")
      }
    ],
    convenios_clinica: [
      { id_clinica: NumberInt(19), fecha_convenio: ISODate("2024-02-19T00:00:00Z") }
    ]
  },
  {
    _id: NumberInt(20),
    nombre: "Albergue Huellitas Callao",
    direccion: "Av. Principal 240",
    distrito: "Callao",
    telefono: "014000020",
    correo: "contacto20@huellitas.pe",
    estado: "CLAUSURADO",
    administradores: [
      {
        id_administrador: NumberInt(20),
        documento_identidad: "70022220",
        nombres: "Gabriela",
        apellidos: "Huertas Vílchez",
        correo: "admin20@huellitas.pe",
        telefono: "981000020",
        fecha_registro: ISODate("2024-01-20T09:00:00Z")
      }
    ],
    convenios_clinica: [
      { id_clinica: NumberInt(20), fecha_convenio: ISODate("2024-02-20T00:00:00Z") }
    ]
  }
]);

print("albergues: " + tdb.albergues.countDocuments() + " documentos");
