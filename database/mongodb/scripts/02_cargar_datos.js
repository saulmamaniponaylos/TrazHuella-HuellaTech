// TrazHuella: carga de documentos de las 13 colecciones
const tdb = db.getSiblingDB("trazhuella");

// albergues (20 documentos)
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

// animales (20 documentos)
tdb.animales.insertMany([
  {
    _id: NumberInt(1),
    id_albergue: NumberInt(1),
    id_administrador_registro: NumberInt(1),
    nombre: "Firulais",
    especie: { id_especie: NumberInt(1), nombre: "Perro" },
    raza: { id_raza: NumberInt(1), nombre: "Mestizo" },
    fecha_nacimiento: ISODate("2020-02-02T00:00:00Z"),
    sexo: "M",
    tamanio: "MEDIANO",
    color: "Negro",
    temperamento: "Juguetón y sociable",
    peso_kg: Double(4.75),
    fecha_ingreso: ISODate("2024-02-06T00:00:00Z"),
    lugar_rescate: "Calle Miraflores",
    estado: "ADOPTADO",
    perfil_publico: {
      publicado: false,
      historia: "Lo encontraron atado frente a un mercado; se recuperó y aprendió a pasear con correa.",
      fotos: [
        { url: "https://storage.huellitas.pe/perfiles/01_1.jpg", principal: true, fecha: ISODate("2024-01-07T00:00:00Z") },
        { url: "https://storage.huellitas.pe/perfiles/01_2.jpg", principal: false, fecha: ISODate("2024-01-07T00:00:00Z") },
        { url: "https://storage.huellitas.pe/perfiles/01_3.jpg", principal: false, fecha: ISODate("2024-01-07T00:00:00Z") }
      ],
      etiquetas: ["guardián", "adulto", "cachorro"],
      compatibilidad: { ninos: true, perros: false, gatos: true, departamento: false },
      visitas: NumberInt(259)
    }
  },
  {
    _id: NumberInt(2),
    id_albergue: NumberInt(2),
    id_administrador_registro: NumberInt(2),
    nombre: "Michi",
    especie: { id_especie: NumberInt(1), nombre: "Perro" },
    raza: { id_raza: NumberInt(2), nombre: "Labrador Retriever" },
    fecha_nacimiento: ISODate("2021-03-03T00:00:00Z"),
    sexo: "H",
    tamanio: "GRANDE",
    color: "Blanco",
    temperamento: "Tranquilo, algo tímido",
    peso_kg: Double(6.0),
    fecha_ingreso: ISODate("2024-03-07T00:00:00Z"),
    lugar_rescate: "Calle San Isidro",
    estado: "ADOPTADO",
    perfil_publico: {
      publicado: false,
      historia: "Fue rescatado de la calle con desnutrición y hoy está sano y lleno de energía.",
      fotos: [
        { url: "https://storage.huellitas.pe/perfiles/02_1.jpg", principal: true, fecha: ISODate("2024-02-06T00:00:00Z") }
      ],
      etiquetas: ["tranquilo", "adulto", "sociable"],
      compatibilidad: { ninos: true, perros: true, gatos: false, departamento: false },
      visitas: NumberInt(268)
    }
  },
  {
    _id: NumberInt(3),
    id_albergue: NumberInt(3),
    id_administrador_registro: NumberInt(3),
    nombre: "Rocky",
    especie: { id_especie: NumberInt(1), nombre: "Perro" },
    raza: { id_raza: NumberInt(3), nombre: "Pastor Alemán" },
    fecha_nacimiento: ISODate("2022-04-04T00:00:00Z"),
    sexo: "M",
    tamanio: "PEQUENO",
    color: "Atigrado",
    temperamento: "Juguetón y sociable",
    peso_kg: Double(7.25),
    fecha_ingreso: ISODate("2024-04-08T00:00:00Z"),
    lugar_rescate: "Calle Surco",
    estado: "ADOPTADO",
    perfil_publico: {
      publicado: false,
      historia: "Fue rescatado de la calle con desnutrición y hoy está sano y lleno de energía.",
      fotos: [
        { url: "https://storage.huellitas.pe/perfiles/03_1.jpg", principal: true, fecha: ISODate("2024-03-07T00:00:00Z") }
      ],
      etiquetas: ["adulto", "juguetón", "tranquilo"],
      compatibilidad: { ninos: true, perros: false, gatos: true, departamento: true },
      visitas: NumberInt(624)
    }
  },
  {
    _id: NumberInt(4),
    id_albergue: NumberInt(4),
    id_administrador_registro: NumberInt(4),
    nombre: "Luna",
    especie: { id_especie: NumberInt(1), nombre: "Perro" },
    raza: { id_raza: NumberInt(4), nombre: "Shih Tzu" },
    fecha_nacimiento: ISODate("2023-05-05T00:00:00Z"),
    sexo: "H",
    tamanio: "MEDIANO",
    color: "Dorado",
    temperamento: "Tranquilo, algo tímido",
    peso_kg: Double(8.5),
    fecha_ingreso: ISODate("2024-05-09T00:00:00Z"),
    lugar_rescate: "Calle La Molina",
    estado: "ADOPTADO",
    perfil_publico: {
      publicado: false,
      historia: "Fue rescatado de la calle con desnutrición y hoy está sano y lleno de energía.",
      fotos: [
        { url: "https://storage.huellitas.pe/perfiles/04_1.jpg", principal: true, fecha: ISODate("2024-04-06T00:00:00Z") },
        { url: "https://storage.huellitas.pe/perfiles/04_2.jpg", principal: false, fecha: ISODate("2024-04-06T00:00:00Z") },
        { url: "https://storage.huellitas.pe/perfiles/04_3.jpg", principal: false, fecha: ISODate("2024-04-06T00:00:00Z") }
      ],
      etiquetas: ["vacunado", "guardián", "juguetón"],
      compatibilidad: { ninos: true, perros: true, gatos: false, departamento: true },
      necesidades_especiales: ["dieta blanda", "control dermatológico"],
      visitas: NumberInt(673)
    }
  },
  {
    _id: NumberInt(5),
    id_albergue: NumberInt(5),
    id_administrador_registro: NumberInt(5),
    nombre: "Max",
    especie: { id_especie: NumberInt(1), nombre: "Perro" },
    raza: { id_raza: NumberInt(5), nombre: "Schnauzer" },
    fecha_nacimiento: ISODate("2024-06-06T00:00:00Z"),
    sexo: "M",
    tamanio: "GRANDE",
    color: "Gris",
    temperamento: "Juguetón y sociable",
    peso_kg: Double(9.75),
    fecha_ingreso: ISODate("2024-06-10T00:00:00Z"),
    lugar_rescate: "Calle San Borja",
    estado: "ADOPTADO",
    perfil_publico: {
      publicado: false,
      historia: "Fue rescatado de la calle con desnutrición y hoy está sano y lleno de energía.",
      fotos: [
        { url: "https://storage.huellitas.pe/perfiles/05_1.jpg", principal: true, fecha: ISODate("2024-05-06T00:00:00Z") },
        { url: "https://storage.huellitas.pe/perfiles/05_2.jpg", principal: false, fecha: ISODate("2024-05-06T00:00:00Z") }
      ],
      etiquetas: ["esterilizado", "adulto", "vacunado"],
      compatibilidad: { ninos: true, perros: true, gatos: false, departamento: true },
      visitas: NumberInt(755)
    }
  },
  {
    _id: NumberInt(6),
    id_albergue: NumberInt(6),
    id_administrador_registro: NumberInt(6),
    nombre: "Nala",
    especie: { id_especie: NumberInt(1), nombre: "Perro" },
    raza: { id_raza: NumberInt(6), nombre: "Pitbull" },
    fecha_nacimiento: ISODate("2019-07-07T00:00:00Z"),
    sexo: "H",
    tamanio: "PEQUENO",
    color: "Blanco y negro",
    temperamento: "Tranquilo, algo tímido",
    peso_kg: Double(11.0),
    fecha_ingreso: ISODate("2024-07-11T00:00:00Z"),
    lugar_rescate: "Calle Barranco",
    estado: "ADOPTADO",
    perfil_publico: {
      publicado: false,
      historia: "Fue rescatado de la calle con desnutrición y hoy está sano y lleno de energía.",
      fotos: [
        { url: "https://storage.huellitas.pe/perfiles/06_1.jpg", principal: true, fecha: ISODate("2024-06-05T00:00:00Z") },
        { url: "https://storage.huellitas.pe/perfiles/06_2.jpg", principal: false, fecha: ISODate("2024-06-05T00:00:00Z") }
      ],
      etiquetas: ["tranquilo", "paseador", "esterilizado"],
      compatibilidad: { ninos: true, perros: true, gatos: false, departamento: false },
      visitas: NumberInt(160)
    }
  },
  {
    _id: NumberInt(7),
    id_albergue: NumberInt(7),
    id_administrador_registro: NumberInt(7),
    nombre: "Toby",
    especie: { id_especie: NumberInt(1), nombre: "Perro" },
    raza: { id_raza: NumberInt(7), nombre: "Beagle" },
    fecha_nacimiento: ISODate("2020-08-08T00:00:00Z"),
    sexo: "M",
    tamanio: "MEDIANO",
    color: "Crema",
    temperamento: "Juguetón y sociable",
    peso_kg: Double(12.25),
    fecha_ingreso: ISODate("2024-08-12T00:00:00Z"),
    lugar_rescate: "Calle Lince",
    estado: "ADOPTADO",
    perfil_publico: {
      publicado: false,
      historia: "Lo encontraron atado frente a un mercado; se recuperó y aprendió a pasear con correa.",
      fotos: [
        { url: "https://storage.huellitas.pe/perfiles/07_1.jpg", principal: true, fecha: ISODate("2024-07-05T00:00:00Z") },
        { url: "https://storage.huellitas.pe/perfiles/07_2.jpg", principal: false, fecha: ISODate("2024-07-05T00:00:00Z") },
        { url: "https://storage.huellitas.pe/perfiles/07_3.jpg", principal: false, fecha: ISODate("2024-07-05T00:00:00Z") },
        { url: "https://storage.huellitas.pe/perfiles/07_4.jpg", principal: false, fecha: ISODate("2024-07-05T00:00:00Z") }
      ],
      etiquetas: ["guardián", "cachorro", "tranquilo"],
      compatibilidad: { ninos: false, perros: true, gatos: false, departamento: true },
      visitas: NumberInt(626)
    }
  },
  {
    _id: NumberInt(8),
    id_albergue: NumberInt(8),
    id_administrador_registro: NumberInt(8),
    nombre: "Kira",
    especie: { id_especie: NumberInt(1), nombre: "Perro" },
    raza: { id_raza: NumberInt(8), nombre: "Chihuahua" },
    fecha_nacimiento: ISODate("2021-09-09T00:00:00Z"),
    sexo: "H",
    tamanio: "GRANDE",
    color: "Canela",
    temperamento: "Tranquilo, algo tímido",
    peso_kg: Double(13.5),
    fecha_ingreso: ISODate("2024-09-13T00:00:00Z"),
    lugar_rescate: "Calle Jesús María",
    estado: "ADOPTADO",
    perfil_publico: {
      publicado: false,
      historia: "Llegó al albergue después de ser abandonado en un parque; es muy apegado a las personas.",
      fotos: [
        { url: "https://storage.huellitas.pe/perfiles/08_1.jpg", principal: true, fecha: ISODate("2024-08-04T00:00:00Z") },
        { url: "https://storage.huellitas.pe/perfiles/08_2.jpg", principal: false, fecha: ISODate("2024-08-04T00:00:00Z") },
        { url: "https://storage.huellitas.pe/perfiles/08_3.jpg", principal: false, fecha: ISODate("2024-08-04T00:00:00Z") }
      ],
      etiquetas: ["cachorro", "vacunado", "paseador"],
      compatibilidad: { ninos: true, perros: false, gatos: true, departamento: true },
      visitas: NumberInt(525)
    }
  },
  {
    _id: NumberInt(9),
    id_albergue: NumberInt(9),
    id_administrador_registro: NumberInt(9),
    nombre: "Bruno",
    especie: { id_especie: NumberInt(1), nombre: "Perro" },
    raza: { id_raza: NumberInt(9), nombre: "Perro sin pelo del Perú" },
    fecha_nacimiento: ISODate("2022-10-10T00:00:00Z"),
    sexo: "M",
    tamanio: "PEQUENO",
    color: "Tricolor",
    temperamento: "Juguetón y sociable",
    peso_kg: Double(14.75),
    fecha_ingreso: ISODate("2024-10-14T00:00:00Z"),
    lugar_rescate: "Calle Pueblo Libre",
    estado: "ADOPTADO",
    perfil_publico: {
      publicado: false,
      historia: "Llegó al albergue después de ser abandonado en un parque; es muy apegado a las personas.",
      fotos: [
        { url: "https://storage.huellitas.pe/perfiles/09_1.jpg", principal: true, fecha: ISODate("2024-09-03T00:00:00Z") }
      ],
      etiquetas: ["juguetón", "paseador", "cachorro"],
      compatibilidad: { ninos: true, perros: true, gatos: false, departamento: false },
      necesidades_especiales: ["control dermatológico", "dieta blanda"],
      visitas: NumberInt(403)
    }
  },
  {
    _id: NumberInt(10),
    id_albergue: NumberInt(10),
    id_administrador_registro: NumberInt(10),
    nombre: "Mia",
    especie: { id_especie: NumberInt(1), nombre: "Perro" },
    raza: { id_raza: NumberInt(10), nombre: "Golden Retriever" },
    fecha_nacimiento: ISODate("2023-11-11T00:00:00Z"),
    sexo: "H",
    tamanio: "MEDIANO",
    color: "Marrón",
    temperamento: "Tranquilo, algo tímido",
    peso_kg: Double(16.0),
    fecha_ingreso: ISODate("2024-11-15T00:00:00Z"),
    lugar_rescate: "Calle Magdalena",
    estado: "ADOPTADO",
    perfil_publico: {
      publicado: false,
      historia: "Llegó al albergue después de ser abandonado en un parque; es muy apegado a las personas.",
      fotos: [
        { url: "https://storage.huellitas.pe/perfiles/10_1.jpg", principal: true, fecha: ISODate("2024-10-03T00:00:00Z") },
        { url: "https://storage.huellitas.pe/perfiles/10_2.jpg", principal: false, fecha: ISODate("2024-10-03T00:00:00Z") }
      ],
      etiquetas: ["tranquilo", "esterilizado", "juguetón"],
      compatibilidad: { ninos: true, perros: true, gatos: false, departamento: true },
      visitas: NumberInt(122)
    }
  },
  {
    _id: NumberInt(11),
    id_albergue: NumberInt(11),
    id_administrador_registro: NumberInt(11),
    nombre: "Coco",
    especie: { id_especie: NumberInt(2), nombre: "Gato" },
    raza: { id_raza: NumberInt(11), nombre: "Mestizo" },
    fecha_nacimiento: ISODate("2024-12-12T00:00:00Z"),
    sexo: "M",
    tamanio: "GRANDE",
    color: "Negro",
    temperamento: "Juguetón y sociable",
    peso_kg: Double(17.25),
    fecha_ingreso: ISODate("2024-12-16T00:00:00Z"),
    lugar_rescate: "Calle San Miguel",
    estado: "EN_ADOPCION",
    perfil_publico: {
      publicado: true,
      historia: "Lo encontraron en un almacén; es independiente pero cariñoso con quien le tiene paciencia.",
      fotos: [
        { url: "https://storage.huellitas.pe/perfiles/11_1.jpg", principal: true, fecha: ISODate("2024-11-02T00:00:00Z") },
        { url: "https://storage.huellitas.pe/perfiles/11_2.jpg", principal: false, fecha: ISODate("2024-11-02T00:00:00Z") }
      ],
      etiquetas: ["joven", "cariñoso", "esterilizado"],
      compatibilidad: { ninos: true, perros: true, gatos: true, departamento: true },
      visitas: NumberInt(325)
    }
  },
  {
    _id: NumberInt(12),
    id_albergue: NumberInt(12),
    id_administrador_registro: NumberInt(12),
    nombre: "Simba",
    especie: { id_especie: NumberInt(2), nombre: "Gato" },
    raza: { id_raza: NumberInt(12), nombre: "Siamés" },
    fecha_nacimiento: ISODate("2019-01-13T00:00:00Z"),
    sexo: "H",
    tamanio: "PEQUENO",
    color: "Blanco",
    temperamento: "Tranquilo, algo tímido",
    peso_kg: Double(18.5),
    fecha_ingreso: ISODate("2024-01-17T00:00:00Z"),
    lugar_rescate: "Calle Chorrillos",
    estado: "EN_ADOPCION",
    perfil_publico: {
      publicado: true,
      historia: "Fue rescatado de un techo durante una lluvia; es tranquilo y le gusta dormir al sol.",
      fotos: [
        { url: "https://storage.huellitas.pe/perfiles/12_1.jpg", principal: true, fecha: ISODate("2024-12-02T00:00:00Z") },
        { url: "https://storage.huellitas.pe/perfiles/12_2.jpg", principal: false, fecha: ISODate("2024-12-02T00:00:00Z") },
        { url: "https://storage.huellitas.pe/perfiles/12_3.jpg", principal: false, fecha: ISODate("2024-12-02T00:00:00Z") },
        { url: "https://storage.huellitas.pe/perfiles/12_4.jpg", principal: false, fecha: ISODate("2024-12-02T00:00:00Z") }
      ],
      etiquetas: ["vacunado", "joven", "cariñoso"],
      compatibilidad: { ninos: false, perros: true, gatos: true, departamento: true },
      visitas: NumberInt(714)
    }
  },
  {
    _id: NumberInt(13),
    id_albergue: NumberInt(13),
    id_administrador_registro: NumberInt(13),
    nombre: "Lola",
    especie: { id_especie: NumberInt(2), nombre: "Gato" },
    raza: { id_raza: NumberInt(13), nombre: "Persa" },
    fecha_nacimiento: ISODate("2020-02-14T00:00:00Z"),
    sexo: "M",
    tamanio: "MEDIANO",
    color: "Atigrado",
    temperamento: "Juguetón y sociable",
    peso_kg: Double(19.75),
    fecha_ingreso: ISODate("2024-02-18T00:00:00Z"),
    lugar_rescate: "Calle Los Olivos",
    estado: "EN_ADOPCION",
    perfil_publico: {
      publicado: true,
      historia: "Lo encontraron en un almacén; es independiente pero cariñoso con quien le tiene paciencia.",
      fotos: [
        { url: "https://storage.huellitas.pe/perfiles/13_1.jpg", principal: true, fecha: ISODate("2024-01-07T00:00:00Z") },
        { url: "https://storage.huellitas.pe/perfiles/13_2.jpg", principal: false, fecha: ISODate("2024-01-07T00:00:00Z") }
      ],
      etiquetas: ["tranquilo", "cariñoso", "esterilizado"],
      compatibilidad: { ninos: true, perros: true, gatos: true, departamento: true },
      visitas: NumberInt(418)
    }
  },
  {
    _id: NumberInt(14),
    id_albergue: NumberInt(14),
    id_administrador_registro: NumberInt(14),
    nombre: "Thor",
    especie: { id_especie: NumberInt(2), nombre: "Gato" },
    raza: { id_raza: NumberInt(14), nombre: "Angora" },
    fecha_nacimiento: ISODate("2021-03-15T00:00:00Z"),
    sexo: "H",
    tamanio: "GRANDE",
    color: "Dorado",
    temperamento: "Tranquilo, algo tímido",
    peso_kg: Double(21.0),
    fecha_ingreso: ISODate("2024-03-19T00:00:00Z"),
    lugar_rescate: "Calle Comas",
    estado: "EN_ADOPCION",
    perfil_publico: {
      publicado: true,
      historia: "Lo encontraron en un almacén; es independiente pero cariñoso con quien le tiene paciencia.",
      fotos: [
        { url: "https://storage.huellitas.pe/perfiles/14_1.jpg", principal: true, fecha: ISODate("2024-02-06T00:00:00Z") },
        { url: "https://storage.huellitas.pe/perfiles/14_2.jpg", principal: false, fecha: ISODate("2024-02-06T00:00:00Z") },
        { url: "https://storage.huellitas.pe/perfiles/14_3.jpg", principal: false, fecha: ISODate("2024-02-06T00:00:00Z") }
      ],
      etiquetas: ["independiente", "vacunado", "esterilizado"],
      compatibilidad: { ninos: false, perros: false, gatos: true, departamento: false },
      necesidades_especiales: ["paseos cortos", "control dermatológico"],
      visitas: NumberInt(441)
    }
  },
  {
    _id: NumberInt(15),
    id_albergue: NumberInt(15),
    id_administrador_registro: NumberInt(15),
    nombre: "Canela",
    especie: { id_especie: NumberInt(2), nombre: "Gato" },
    raza: { id_raza: NumberInt(15), nombre: "Bengalí" },
    fecha_nacimiento: ISODate("2022-04-16T00:00:00Z"),
    sexo: "M",
    tamanio: "PEQUENO",
    color: "Gris",
    temperamento: "Juguetón y sociable",
    peso_kg: Double(22.25),
    fecha_ingreso: ISODate("2024-04-20T00:00:00Z"),
    lugar_rescate: "Calle Ate",
    estado: "EN_ADOPCION",
    perfil_publico: {
      publicado: true,
      historia: "Fue rescatado de un techo durante una lluvia; es tranquilo y le gusta dormir al sol.",
      fotos: [
        { url: "https://storage.huellitas.pe/perfiles/15_1.jpg", principal: true, fecha: ISODate("2024-03-07T00:00:00Z") },
        { url: "https://storage.huellitas.pe/perfiles/15_2.jpg", principal: false, fecha: ISODate("2024-03-07T00:00:00Z") },
        { url: "https://storage.huellitas.pe/perfiles/15_3.jpg", principal: false, fecha: ISODate("2024-03-07T00:00:00Z") },
        { url: "https://storage.huellitas.pe/perfiles/15_4.jpg", principal: false, fecha: ISODate("2024-03-07T00:00:00Z") }
      ],
      etiquetas: ["adulto", "cariñoso", "tranquilo"],
      compatibilidad: { ninos: true, perros: false, gatos: true, departamento: true },
      visitas: NumberInt(491)
    }
  },
  {
    _id: NumberInt(16),
    id_albergue: NumberInt(16),
    id_administrador_registro: NumberInt(16),
    nombre: "Zeus",
    especie: { id_especie: NumberInt(1), nombre: "Perro" },
    raza: { id_raza: NumberInt(1), nombre: "Mestizo" },
    fecha_nacimiento: ISODate("2023-05-17T00:00:00Z"),
    sexo: "H",
    tamanio: "MEDIANO",
    color: "Blanco y negro",
    temperamento: "Tranquilo, algo tímido",
    peso_kg: Double(23.5),
    fecha_ingreso: ISODate("2024-05-21T00:00:00Z"),
    lugar_rescate: "Calle San Juan de Lurigancho",
    estado: "EN_ADOPCION",
    perfil_publico: {
      publicado: true,
      historia: "Llegó al albergue después de ser abandonado en un parque; es muy apegado a las personas.",
      fotos: [
        { url: "https://storage.huellitas.pe/perfiles/16_1.jpg", principal: true, fecha: ISODate("2024-04-06T00:00:00Z") },
        { url: "https://storage.huellitas.pe/perfiles/16_2.jpg", principal: false, fecha: ISODate("2024-04-06T00:00:00Z") }
      ],
      etiquetas: ["tranquilo", "cachorro", "paseador"],
      compatibilidad: { ninos: true, perros: true, gatos: true, departamento: true },
      visitas: NumberInt(668)
    }
  },
  {
    _id: NumberInt(17),
    id_albergue: NumberInt(17),
    id_administrador_registro: NumberInt(17),
    nombre: "Pelusa",
    especie: { id_especie: NumberInt(1), nombre: "Perro" },
    raza: { id_raza: NumberInt(2), nombre: "Labrador Retriever" },
    fecha_nacimiento: ISODate("2024-06-18T00:00:00Z"),
    sexo: "M",
    tamanio: "GRANDE",
    color: "Crema",
    temperamento: "Juguetón y sociable",
    peso_kg: Double(24.75),
    fecha_ingreso: ISODate("2024-06-22T00:00:00Z"),
    lugar_rescate: "Calle Villa El Salvador",
    estado: "EN_ADOPCION",
    perfil_publico: {
      publicado: true,
      historia: "Llegó al albergue después de ser abandonado en un parque; es muy apegado a las personas.",
      fotos: [
        { url: "https://storage.huellitas.pe/perfiles/17_1.jpg", principal: true, fecha: ISODate("2024-05-06T00:00:00Z") }
      ],
      etiquetas: ["tranquilo", "sociable", "paseador"],
      compatibilidad: { ninos: true, perros: true, gatos: false, departamento: false },
      visitas: NumberInt(165)
    }
  },
  {
    _id: NumberInt(18),
    id_albergue: NumberInt(18),
    id_administrador_registro: NumberInt(18),
    nombre: "Rex",
    especie: { id_especie: NumberInt(1), nombre: "Perro" },
    raza: { id_raza: NumberInt(3), nombre: "Pastor Alemán" },
    fecha_nacimiento: ISODate("2019-07-19T00:00:00Z"),
    sexo: "H",
    tamanio: "PEQUENO",
    color: "Canela",
    temperamento: "Tranquilo, algo tímido",
    peso_kg: Double(26.0),
    fecha_ingreso: ISODate("2024-07-23T00:00:00Z"),
    lugar_rescate: "Calle Breña",
    estado: "EN_ADOPCION",
    perfil_publico: {
      publicado: true,
      historia: "Lo encontraron atado frente a un mercado; se recuperó y aprendió a pasear con correa.",
      fotos: [
        { url: "https://storage.huellitas.pe/perfiles/18_1.jpg", principal: true, fecha: ISODate("2024-06-05T00:00:00Z") }
      ],
      etiquetas: ["esterilizado", "vacunado", "sociable"],
      compatibilidad: { ninos: true, perros: true, gatos: true, departamento: true },
      necesidades_especiales: ["control dermatológico", "medicación diaria"],
      visitas: NumberInt(205)
    }
  },
  {
    _id: NumberInt(19),
    id_albergue: NumberInt(19),
    id_administrador_registro: NumberInt(19),
    nombre: "Bolita",
    especie: { id_especie: NumberInt(1), nombre: "Perro" },
    raza: { id_raza: NumberInt(4), nombre: "Shih Tzu" },
    fecha_nacimiento: ISODate("2020-08-20T00:00:00Z"),
    sexo: "M",
    tamanio: "MEDIANO",
    color: "Tricolor",
    temperamento: "Juguetón y sociable",
    peso_kg: Double(27.25),
    fecha_ingreso: ISODate("2024-08-24T00:00:00Z"),
    lugar_rescate: "Calle Rímac",
    estado: "ADOPTADO",
    perfil_publico: {
      publicado: false,
      historia: "Lo encontraron atado frente a un mercado; se recuperó y aprendió a pasear con correa.",
      fotos: [
        { url: "https://storage.huellitas.pe/perfiles/19_1.jpg", principal: true, fecha: ISODate("2024-07-05T00:00:00Z") }
      ],
      etiquetas: ["sociable", "cachorro", "tranquilo"],
      compatibilidad: { ninos: true, perros: false, gatos: false, departamento: true },
      visitas: NumberInt(133)
    }
  },
  {
    _id: NumberInt(20),
    id_albergue: NumberInt(20),
    id_administrador_registro: NumberInt(20),
    nombre: "Chispa",
    especie: { id_especie: NumberInt(1), nombre: "Perro" },
    raza: { id_raza: NumberInt(5), nombre: "Schnauzer" },
    fecha_nacimiento: ISODate("2021-09-21T00:00:00Z"),
    sexo: "H",
    tamanio: "GRANDE",
    color: "Marrón",
    temperamento: "Tranquilo, algo tímido",
    peso_kg: Double(28.5),
    fecha_ingreso: ISODate("2024-09-05T00:00:00Z"),
    lugar_rescate: "Calle Callao",
    estado: "ADOPTADO",
    perfil_publico: {
      publicado: false,
      historia: "Lo encontraron atado frente a un mercado; se recuperó y aprendió a pasear con correa.",
      fotos: [
        { url: "https://storage.huellitas.pe/perfiles/20_1.jpg", principal: true, fecha: ISODate("2024-08-04T00:00:00Z") },
        { url: "https://storage.huellitas.pe/perfiles/20_2.jpg", principal: false, fecha: ISODate("2024-08-04T00:00:00Z") },
        { url: "https://storage.huellitas.pe/perfiles/20_3.jpg", principal: false, fecha: ISODate("2024-08-04T00:00:00Z") }
      ],
      etiquetas: ["vacunado", "cachorro", "tranquilo"],
      compatibilidad: { ninos: true, perros: true, gatos: false, departamento: true },
      visitas: NumberInt(268)
    }
  }
]);

// clinicas (20 documentos)
tdb.clinicas.insertMany([
  {
    _id: NumberInt(1),
    nombre: "Clínica Veterinaria San Francisco Miraflores",
    direccion: "Jr. Las Mascotas 201",
    distrito: "Miraflores",
    telefono: "015000001",
    correo: "clinica01@vetsf.pe"
  },
  {
    _id: NumberInt(2),
    nombre: "Clínica Veterinaria San Francisco San Isidro",
    direccion: "Jr. Las Mascotas 202",
    distrito: "San Isidro",
    telefono: "015000002",
    correo: "clinica02@vetsf.pe"
  },
  {
    _id: NumberInt(3),
    nombre: "Clínica Veterinaria San Francisco Surco",
    direccion: "Jr. Las Mascotas 203",
    distrito: "Surco",
    telefono: "015000003",
    correo: "clinica03@vetsf.pe"
  },
  {
    _id: NumberInt(4),
    nombre: "Clínica Veterinaria San Francisco La Molina",
    direccion: "Jr. Las Mascotas 204",
    distrito: "La Molina",
    telefono: "015000004",
    correo: "clinica04@vetsf.pe"
  },
  {
    _id: NumberInt(5),
    nombre: "Clínica Veterinaria San Francisco San Borja",
    direccion: "Jr. Las Mascotas 205",
    distrito: "San Borja",
    telefono: "015000005",
    correo: "clinica05@vetsf.pe"
  },
  {
    _id: NumberInt(6),
    nombre: "Clínica Veterinaria San Francisco Barranco",
    direccion: "Jr. Las Mascotas 206",
    distrito: "Barranco",
    telefono: "015000006",
    correo: "clinica06@vetsf.pe"
  },
  {
    _id: NumberInt(7),
    nombre: "Clínica Veterinaria San Francisco Lince",
    direccion: "Jr. Las Mascotas 207",
    distrito: "Lince",
    telefono: "015000007",
    correo: "clinica07@vetsf.pe"
  },
  {
    _id: NumberInt(8),
    nombre: "Clínica Veterinaria San Francisco Jesús María",
    direccion: "Jr. Las Mascotas 208",
    distrito: "Jesús María",
    telefono: "015000008",
    correo: "clinica08@vetsf.pe"
  },
  {
    _id: NumberInt(9),
    nombre: "Clínica Veterinaria San Francisco Pueblo Libre",
    direccion: "Jr. Las Mascotas 209",
    distrito: "Pueblo Libre",
    telefono: "015000009",
    correo: "clinica09@vetsf.pe"
  },
  {
    _id: NumberInt(10),
    nombre: "Clínica Veterinaria San Francisco Magdalena",
    direccion: "Jr. Las Mascotas 210",
    distrito: "Magdalena",
    telefono: "015000010",
    correo: "clinica10@vetsf.pe"
  },
  {
    _id: NumberInt(11),
    nombre: "Clínica Veterinaria San Francisco San Miguel",
    direccion: "Jr. Las Mascotas 211",
    distrito: "San Miguel",
    telefono: "015000011",
    correo: "clinica11@vetsf.pe"
  },
  {
    _id: NumberInt(12),
    nombre: "Clínica Veterinaria San Francisco Chorrillos",
    direccion: "Jr. Las Mascotas 212",
    distrito: "Chorrillos",
    telefono: "015000012",
    correo: "clinica12@vetsf.pe"
  },
  {
    _id: NumberInt(13),
    nombre: "Clínica Veterinaria San Francisco Los Olivos",
    direccion: "Jr. Las Mascotas 213",
    distrito: "Los Olivos",
    telefono: "015000013",
    correo: "clinica13@vetsf.pe"
  },
  {
    _id: NumberInt(14),
    nombre: "Clínica Veterinaria San Francisco Comas",
    direccion: "Jr. Las Mascotas 214",
    distrito: "Comas",
    telefono: "015000014",
    correo: "clinica14@vetsf.pe"
  },
  {
    _id: NumberInt(15),
    nombre: "Clínica Veterinaria San Francisco Ate",
    direccion: "Jr. Las Mascotas 215",
    distrito: "Ate",
    telefono: "015000015",
    correo: "clinica15@vetsf.pe"
  },
  {
    _id: NumberInt(16),
    nombre: "Clínica Veterinaria San Francisco San Juan de Lurigancho",
    direccion: "Jr. Las Mascotas 216",
    distrito: "San Juan de Lurigancho",
    telefono: "015000016",
    correo: "clinica16@vetsf.pe"
  },
  {
    _id: NumberInt(17),
    nombre: "Clínica Veterinaria San Francisco Villa El Salvador",
    direccion: "Jr. Las Mascotas 217",
    distrito: "Villa El Salvador",
    telefono: "015000017",
    correo: "clinica17@vetsf.pe"
  },
  {
    _id: NumberInt(18),
    nombre: "Clínica Veterinaria San Francisco Breña",
    direccion: "Jr. Las Mascotas 218",
    distrito: "Breña",
    telefono: "015000018",
    correo: "clinica18@vetsf.pe"
  },
  {
    _id: NumberInt(19),
    nombre: "Clínica Veterinaria San Francisco Rímac",
    direccion: "Jr. Las Mascotas 219",
    distrito: "Rímac",
    telefono: "015000019",
    correo: "clinica19@vetsf.pe"
  },
  {
    _id: NumberInt(20),
    nombre: "Clínica Veterinaria San Francisco Callao",
    direccion: "Jr. Las Mascotas 220",
    distrito: "Callao",
    telefono: "015000020",
    correo: "clinica20@vetsf.pe"
  }
]);

// veterinarios (20 documentos)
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

// atenciones (30 documentos)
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

// adoptantes (20 documentos)
tdb.adoptantes.insertMany([
  {
    _id: NumberInt(1),
    documento_identidad: "45002357",
    nombres: "José",
    apellidos: "Chávez Paredes",
    correo: "adoptante01@gmail.com",
    telefono: "972000001",
    distrito: "San Borja"
  },
  {
    _id: NumberInt(2),
    documento_identidad: "45004714",
    nombres: "Elena",
    apellidos: "Ramírez Soto",
    correo: "adoptante02@gmail.com",
    telefono: "972000002",
    distrito: "Barranco"
  },
  {
    _id: NumberInt(3),
    documento_identidad: "45007071",
    nombres: "Raúl",
    apellidos: "Gutiérrez Vega",
    correo: "adoptante03@gmail.com",
    telefono: "972000003",
    distrito: "Lince"
  },
  {
    _id: NumberInt(4),
    documento_identidad: "45009428",
    nombres: "Sofía",
    apellidos: "Sánchez Ruiz",
    correo: "adoptante04@gmail.com",
    telefono: "972000004",
    distrito: "Jesús María"
  },
  {
    _id: NumberInt(5),
    documento_identidad: "45011785",
    nombres: "Diego",
    apellidos: "Díaz Cárdenas",
    correo: "adoptante05@gmail.com",
    telefono: "972000005",
    distrito: "Pueblo Libre"
  },
  {
    _id: NumberInt(6),
    documento_identidad: "45014142",
    nombres: "Valeria",
    apellidos: "Morales Peña",
    correo: "adoptante06@gmail.com",
    telefono: "972000006",
    distrito: "Magdalena"
  },
  {
    _id: NumberInt(7),
    documento_identidad: "45016499",
    nombres: "Andrés",
    apellidos: "Herrera Salas",
    correo: "adoptante07@gmail.com",
    telefono: "972000007",
    distrito: "San Miguel"
  },
  {
    _id: NumberInt(8),
    documento_identidad: "45018856",
    nombres: "Paola",
    apellidos: "Castro León",
    correo: "adoptante08@gmail.com",
    telefono: "972000008",
    distrito: "Chorrillos"
  },
  {
    _id: NumberInt(9),
    documento_identidad: "45021213",
    nombres: "Fernando",
    apellidos: "Silva Ortiz",
    correo: "adoptante09@gmail.com",
    telefono: "972000009",
    distrito: "Los Olivos"
  },
  {
    _id: NumberInt(10),
    documento_identidad: "45023570",
    nombres: "Gabriela",
    apellidos: "Romero Cruz",
    correo: "adoptante10@gmail.com",
    telefono: "972000010",
    distrito: "Comas"
  },
  {
    _id: NumberInt(11),
    documento_identidad: "45025927",
    nombres: "Luis",
    apellidos: "Navarro Ibáñez",
    correo: "adoptante11@gmail.com",
    telefono: "972000011",
    distrito: "Ate"
  },
  {
    _id: NumberInt(12),
    documento_identidad: "45028284",
    nombres: "María",
    apellidos: "Ramos Aguilar",
    correo: "adoptante12@gmail.com",
    telefono: "972000012",
    distrito: "San Juan de Lurigancho"
  },
  {
    _id: NumberInt(13),
    documento_identidad: "45030641",
    nombres: "Carlos",
    apellidos: "Medina Núñez",
    correo: "adoptante13@gmail.com",
    telefono: "972000013",
    distrito: "Villa El Salvador"
  },
  {
    _id: NumberInt(14),
    documento_identidad: "45032998",
    nombres: "Ana",
    apellidos: "Espinoza Lazo",
    correo: "adoptante14@gmail.com",
    telefono: "972000014",
    distrito: "Breña"
  },
  {
    _id: NumberInt(15),
    documento_identidad: "45035355",
    nombres: "Jorge",
    apellidos: "Huertas Vílchez",
    correo: "adoptante15@gmail.com",
    telefono: "972000015",
    distrito: "Rímac"
  },
  {
    _id: NumberInt(16),
    documento_identidad: "45037712",
    nombres: "Lucía",
    apellidos: "Quispe Huamán",
    correo: "adoptante16@gmail.com",
    telefono: "972000016",
    distrito: "Callao"
  },
  {
    _id: NumberInt(17),
    documento_identidad: "45040069",
    nombres: "Pedro",
    apellidos: "García Torres",
    correo: "adoptante17@gmail.com",
    telefono: "972000017",
    distrito: "Miraflores"
  },
  {
    _id: NumberInt(18),
    documento_identidad: "45042426",
    nombres: "Rosa",
    apellidos: "Rojas Flores",
    correo: "adoptante18@gmail.com",
    telefono: "972000018",
    distrito: "San Isidro"
  },
  {
    _id: NumberInt(19),
    documento_identidad: "45044783",
    nombres: "Miguel",
    apellidos: "Mendoza Castillo",
    correo: "adoptante19@gmail.com",
    telefono: "972000019",
    distrito: "Surco"
  },
  {
    _id: NumberInt(20),
    documento_identidad: "45047140",
    nombres: "Carmen",
    apellidos: "Vargas Ríos",
    correo: "adoptante20@gmail.com",
    telefono: "972000020",
    distrito: "La Molina"
  }
]);

// solicitudes_adopcion (30 documentos)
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

// alertas (30 documentos)
tdb.alertas.insertMany([
  {
    _id: NumberInt(1),
    tipo: "VACUNACION",
    canal: "SISTEMA",
    mensaje: "Control programado para el animal Firulais",
    fecha_programada: ISODate("2024-04-08T08:00:00Z"),
    fecha_envio: ISODate("2024-04-08T08:05:00Z"),
    estado: "ATENDIDA",
    origen: { tipo: "TRATAMIENTO", id_tratamiento: NumberInt(1) },
    destinatario: { tipo: "ADMINISTRADOR", id_administrador: NumberInt(1) },
    intentos: [
      {
        numero: NumberInt(1),
        fecha: ISODate("2024-04-08T08:05:00Z"),
        estado: "ENTREGADO",
        proveedor: "TrazHuella",
        codigo_respuesta: NumberInt(0),
        detalle: "Entregado al destinatario"
      }
    ],
    lectura: { leido: true, fecha_lectura: ISODate("2024-04-08T10:05:00Z") }
  },
  {
    _id: NumberInt(2),
    tipo: "CONTROL_MEDICO",
    canal: "EMAIL",
    mensaje: "Control programado para el animal Michi",
    fecha_programada: ISODate("2024-04-17T08:00:00Z"),
    fecha_envio: ISODate("2024-04-17T08:05:00Z"),
    estado: "ATENDIDA",
    origen: { tipo: "TRATAMIENTO", id_tratamiento: NumberInt(2) },
    destinatario: { tipo: "ADMINISTRADOR", id_administrador: NumberInt(2), correo: "admin02@huellitas.pe", asunto: "Recordatorio de control veterinario" },
    intentos: [
      {
        numero: NumberInt(1),
        fecha: ISODate("2024-04-17T08:02:00Z"),
        estado: "FALLIDO",
        proveedor: "SendGrid",
        codigo_respuesta: NumberInt(503),
        detalle: "Servicio del proveedor no disponible"
      },
      {
        numero: NumberInt(2),
        fecha: ISODate("2024-04-17T08:05:00Z"),
        estado: "ENTREGADO",
        proveedor: "SendGrid",
        codigo_respuesta: NumberInt(200),
        detalle: "Entregado al destinatario"
      }
    ],
    lectura: { leido: true, fecha_lectura: ISODate("2024-04-18T00:05:00Z") }
  },
  {
    _id: NumberInt(3),
    tipo: "CONTROL_MEDICO",
    canal: "SISTEMA",
    mensaje: "Control programado para el animal Rocky",
    fecha_programada: ISODate("2024-04-26T08:00:00Z"),
    fecha_envio: ISODate("2024-04-26T08:05:00Z"),
    estado: "ENVIADA",
    origen: { tipo: "TRATAMIENTO", id_tratamiento: NumberInt(3) },
    destinatario: { tipo: "ADMINISTRADOR", id_administrador: NumberInt(3) },
    intentos: [
      {
        numero: NumberInt(1),
        fecha: ISODate("2024-04-26T08:05:00Z"),
        estado: "ENTREGADO",
        proveedor: "TrazHuella",
        codigo_respuesta: NumberInt(0),
        detalle: "Entregado al destinatario"
      }
    ],
    lectura: { leido: true, fecha_lectura: ISODate("2024-04-27T13:05:00Z") }
  },
  {
    _id: NumberInt(4),
    tipo: "CONTROL_MEDICO",
    canal: "EMAIL",
    mensaje: "Control programado para el animal Luna",
    fecha_programada: ISODate("2024-05-05T08:00:00Z"),
    fecha_envio: ISODate("2024-05-05T08:05:00Z"),
    estado: "ATENDIDA",
    origen: { tipo: "TRATAMIENTO", id_tratamiento: NumberInt(4) },
    destinatario: { tipo: "ADMINISTRADOR", id_administrador: NumberInt(4), correo: "admin04@huellitas.pe", asunto: "Recordatorio de control veterinario" },
    intentos: [
      {
        numero: NumberInt(1),
        fecha: ISODate("2024-05-05T08:05:00Z"),
        estado: "ENTREGADO",
        proveedor: "SendGrid",
        codigo_respuesta: NumberInt(200),
        detalle: "Entregado al destinatario"
      }
    ],
    lectura: { leido: true, fecha_lectura: ISODate("2024-05-05T22:05:00Z") }
  },
  {
    _id: NumberInt(5),
    tipo: "CONTROL_MEDICO",
    canal: "SISTEMA",
    mensaje: "Control programado para el animal Max",
    fecha_programada: ISODate("2024-05-14T08:00:00Z"),
    fecha_envio: ISODate("2024-05-14T08:05:00Z"),
    estado: "ATENDIDA",
    origen: { tipo: "TRATAMIENTO", id_tratamiento: NumberInt(5) },
    destinatario: { tipo: "ADMINISTRADOR", id_administrador: NumberInt(5) },
    intentos: [
      {
        numero: NumberInt(1),
        fecha: ISODate("2024-05-14T08:05:00Z"),
        estado: "ENTREGADO",
        proveedor: "TrazHuella",
        codigo_respuesta: NumberInt(0),
        detalle: "Entregado al destinatario"
      }
    ],
    lectura: { leido: true, fecha_lectura: ISODate("2024-05-14T11:05:00Z") }
  },
  {
    _id: NumberInt(6),
    tipo: "CONTROL_MEDICO",
    canal: "EMAIL",
    mensaje: "Control programado para el animal Nala",
    fecha_programada: ISODate("2024-05-23T08:00:00Z"),
    fecha_envio: ISODate("2024-05-23T08:05:00Z"),
    estado: "ENVIADA",
    origen: { tipo: "TRATAMIENTO", id_tratamiento: NumberInt(6) },
    destinatario: { tipo: "ADMINISTRADOR", id_administrador: NumberInt(6), correo: "admin06@huellitas.pe", asunto: "Recordatorio de control veterinario" },
    intentos: [
      {
        numero: NumberInt(1),
        fecha: ISODate("2024-05-23T08:02:00Z"),
        estado: "FALLIDO",
        proveedor: "SendGrid",
        codigo_respuesta: NumberInt(503),
        detalle: "Servicio del proveedor no disponible"
      },
      {
        numero: NumberInt(2),
        fecha: ISODate("2024-05-23T08:05:00Z"),
        estado: "ENTREGADO",
        proveedor: "SendGrid",
        codigo_respuesta: NumberInt(200),
        detalle: "Entregado al destinatario"
      }
    ],
    lectura: { leido: true, fecha_lectura: ISODate("2024-05-24T06:05:00Z") }
  },
  {
    _id: NumberInt(7),
    tipo: "CONTROL_MEDICO",
    canal: "SISTEMA",
    mensaje: "Control programado para el animal Toby",
    fecha_programada: ISODate("2024-06-01T08:00:00Z"),
    fecha_envio: ISODate("2024-06-01T08:05:00Z"),
    estado: "ATENDIDA",
    origen: { tipo: "TRATAMIENTO", id_tratamiento: NumberInt(7) },
    destinatario: { tipo: "ADMINISTRADOR", id_administrador: NumberInt(7) },
    intentos: [
      {
        numero: NumberInt(1),
        fecha: ISODate("2024-06-01T08:05:00Z"),
        estado: "ENTREGADO",
        proveedor: "TrazHuella",
        codigo_respuesta: NumberInt(0),
        detalle: "Entregado al destinatario"
      }
    ],
    lectura: { leido: true, fecha_lectura: ISODate("2024-06-01T22:05:00Z") }
  },
  {
    _id: NumberInt(8),
    tipo: "CONTROL_MEDICO",
    canal: "EMAIL",
    mensaje: "Control programado para el animal Kira",
    fecha_programada: ISODate("2024-06-10T08:00:00Z"),
    fecha_envio: ISODate("2024-06-10T08:05:00Z"),
    estado: "ATENDIDA",
    origen: { tipo: "TRATAMIENTO", id_tratamiento: NumberInt(8) },
    destinatario: { tipo: "ADMINISTRADOR", id_administrador: NumberInt(8), correo: "admin08@huellitas.pe", asunto: "Recordatorio de control veterinario" },
    intentos: [
      {
        numero: NumberInt(1),
        fecha: ISODate("2024-06-10T08:05:00Z"),
        estado: "ENTREGADO",
        proveedor: "SendGrid",
        codigo_respuesta: NumberInt(200),
        detalle: "Entregado al destinatario"
      }
    ],
    lectura: { leido: true, fecha_lectura: ISODate("2024-06-10T16:05:00Z") }
  },
  {
    _id: NumberInt(9),
    tipo: "VACUNACION",
    canal: "SISTEMA",
    mensaje: "Control programado para el animal Bruno",
    fecha_programada: ISODate("2024-06-19T08:00:00Z"),
    fecha_envio: ISODate("2024-06-19T08:05:00Z"),
    estado: "ENVIADA",
    origen: { tipo: "TRATAMIENTO", id_tratamiento: NumberInt(9) },
    destinatario: { tipo: "ADMINISTRADOR", id_administrador: NumberInt(9) },
    intentos: [
      {
        numero: NumberInt(1),
        fecha: ISODate("2024-06-19T08:05:00Z"),
        estado: "ENTREGADO",
        proveedor: "TrazHuella",
        codigo_respuesta: NumberInt(0),
        detalle: "Entregado al destinatario"
      }
    ],
    lectura: { leido: true, fecha_lectura: ISODate("2024-06-20T00:05:00Z") }
  },
  {
    _id: NumberInt(10),
    tipo: "CONTROL_MEDICO",
    canal: "EMAIL",
    mensaje: "Control programado para el animal Mia",
    fecha_programada: ISODate("2024-06-28T08:00:00Z"),
    fecha_envio: ISODate("2024-06-28T08:05:00Z"),
    estado: "ATENDIDA",
    origen: { tipo: "TRATAMIENTO", id_tratamiento: NumberInt(10) },
    destinatario: { tipo: "ADMINISTRADOR", id_administrador: NumberInt(10), correo: "admin10@huellitas.pe", asunto: "Recordatorio de control veterinario" },
    intentos: [
      {
        numero: NumberInt(1),
        fecha: ISODate("2024-06-28T08:02:00Z"),
        estado: "FALLIDO",
        proveedor: "SendGrid",
        codigo_respuesta: NumberInt(503),
        detalle: "Servicio del proveedor no disponible"
      },
      {
        numero: NumberInt(2),
        fecha: ISODate("2024-06-28T08:05:00Z"),
        estado: "ENTREGADO",
        proveedor: "SendGrid",
        codigo_respuesta: NumberInt(200),
        detalle: "Entregado al destinatario"
      }
    ],
    lectura: { leido: true, fecha_lectura: ISODate("2024-06-28T19:05:00Z") }
  },
  {
    _id: NumberInt(11),
    tipo: "CONTROL_MEDICO",
    canal: "SISTEMA",
    mensaje: "Control programado para el animal Coco",
    fecha_programada: ISODate("2024-07-07T08:00:00Z"),
    fecha_envio: ISODate("2024-07-07T08:05:00Z"),
    estado: "ATENDIDA",
    origen: { tipo: "TRATAMIENTO", id_tratamiento: NumberInt(11) },
    destinatario: { tipo: "ADMINISTRADOR", id_administrador: NumberInt(11) },
    intentos: [
      {
        numero: NumberInt(1),
        fecha: ISODate("2024-07-07T08:05:00Z"),
        estado: "ENTREGADO",
        proveedor: "TrazHuella",
        codigo_respuesta: NumberInt(0),
        detalle: "Entregado al destinatario"
      }
    ],
    lectura: { leido: true, fecha_lectura: ISODate("2024-07-08T07:05:00Z") }
  },
  {
    _id: NumberInt(12),
    tipo: "CONTROL_MEDICO",
    canal: "EMAIL",
    mensaje: "Control programado para el animal Simba",
    fecha_programada: ISODate("2024-07-16T08:00:00Z"),
    fecha_envio: ISODate("2024-07-16T08:05:00Z"),
    estado: "ENVIADA",
    origen: { tipo: "TRATAMIENTO", id_tratamiento: NumberInt(12) },
    destinatario: { tipo: "ADMINISTRADOR", id_administrador: NumberInt(12), correo: "admin12@huellitas.pe", asunto: "Recordatorio de control veterinario" },
    intentos: [
      {
        numero: NumberInt(1),
        fecha: ISODate("2024-07-16T08:05:00Z"),
        estado: "ENTREGADO",
        proveedor: "SendGrid",
        codigo_respuesta: NumberInt(200),
        detalle: "Entregado al destinatario"
      }
    ],
    lectura: { leido: true, fecha_lectura: ISODate("2024-07-17T06:05:00Z") }
  },
  {
    _id: NumberInt(13),
    tipo: "CONTROL_MEDICO",
    canal: "SISTEMA",
    mensaje: "Control programado para el animal Lola",
    fecha_programada: ISODate("2024-07-25T08:00:00Z"),
    fecha_envio: ISODate("2024-07-25T08:05:00Z"),
    estado: "ATENDIDA",
    origen: { tipo: "TRATAMIENTO", id_tratamiento: NumberInt(13) },
    destinatario: { tipo: "ADMINISTRADOR", id_administrador: NumberInt(13) },
    intentos: [
      {
        numero: NumberInt(1),
        fecha: ISODate("2024-07-25T08:05:00Z"),
        estado: "ENTREGADO",
        proveedor: "TrazHuella",
        codigo_respuesta: NumberInt(0),
        detalle: "Entregado al destinatario"
      }
    ],
    lectura: { leido: true, fecha_lectura: ISODate("2024-07-25T21:05:00Z") }
  },
  {
    _id: NumberInt(14),
    tipo: "CONTROL_MEDICO",
    canal: "EMAIL",
    mensaje: "Control programado para el animal Thor",
    fecha_programada: ISODate("2024-08-03T08:00:00Z"),
    fecha_envio: ISODate("2024-08-03T08:05:00Z"),
    estado: "ATENDIDA",
    origen: { tipo: "TRATAMIENTO", id_tratamiento: NumberInt(14) },
    destinatario: { tipo: "ADMINISTRADOR", id_administrador: NumberInt(14), correo: "admin14@huellitas.pe", asunto: "Recordatorio de control veterinario" },
    intentos: [
      {
        numero: NumberInt(1),
        fecha: ISODate("2024-08-03T08:02:00Z"),
        estado: "FALLIDO",
        proveedor: "SendGrid",
        codigo_respuesta: NumberInt(503),
        detalle: "Servicio del proveedor no disponible"
      },
      {
        numero: NumberInt(2),
        fecha: ISODate("2024-08-03T08:05:00Z"),
        estado: "ENTREGADO",
        proveedor: "SendGrid",
        codigo_respuesta: NumberInt(200),
        detalle: "Entregado al destinatario"
      }
    ],
    lectura: { leido: true, fecha_lectura: ISODate("2024-08-04T10:05:00Z") }
  },
  {
    _id: NumberInt(15),
    tipo: "CONTROL_MEDICO",
    canal: "SISTEMA",
    mensaje: "Control programado para el animal Canela",
    fecha_programada: ISODate("2024-08-12T08:00:00Z"),
    fecha_envio: ISODate("2024-08-12T08:05:00Z"),
    estado: "ENVIADA",
    origen: { tipo: "TRATAMIENTO", id_tratamiento: NumberInt(15) },
    destinatario: { tipo: "ADMINISTRADOR", id_administrador: NumberInt(15) },
    intentos: [
      {
        numero: NumberInt(1),
        fecha: ISODate("2024-08-12T08:05:00Z"),
        estado: "ENTREGADO",
        proveedor: "TrazHuella",
        codigo_respuesta: NumberInt(0),
        detalle: "Entregado al destinatario"
      }
    ],
    lectura: { leido: true, fecha_lectura: ISODate("2024-08-12T18:05:00Z") }
  },
  {
    _id: NumberInt(16),
    tipo: "SEGUIMIENTO_POST_ADOPCION",
    canal: "EMAIL",
    mensaje: "Recuerde completar el seguimiento de su mascota adoptada",
    fecha_programada: ISODate("2025-04-01T09:00:00Z"),
    fecha_envio: ISODate("2025-04-01T09:01:00Z"),
    estado: "ENVIADA",
    origen: { tipo: "SEGUIMIENTO", id_seguimiento: NumberInt(16) },
    destinatario: { tipo: "ADOPTANTE", id_adoptante: NumberInt(16), correo: "adoptante16@gmail.com", asunto: "Seguimiento de su mascota adoptada" },
    intentos: [
      {
        numero: NumberInt(1),
        fecha: ISODate("2025-04-01T09:01:00Z"),
        estado: "ENTREGADO",
        proveedor: "SendGrid",
        codigo_respuesta: NumberInt(200),
        detalle: "Entregado al destinatario"
      }
    ],
    lectura: { leido: false }
  },
  {
    _id: NumberInt(17),
    tipo: "SEGUIMIENTO_POST_ADOPCION",
    canal: "WHATSAPP",
    mensaje: "Recuerde completar el seguimiento de su mascota adoptada",
    fecha_programada: ISODate("2025-04-04T09:00:00Z"),
    fecha_envio: ISODate("2025-04-04T09:01:00Z"),
    estado: "ENVIADA",
    origen: { tipo: "SEGUIMIENTO", id_seguimiento: NumberInt(17) },
    destinatario: { tipo: "ADOPTANTE", id_adoptante: NumberInt(17), telefono: "972000017", plantilla: "seguimiento_post_adopcion_v1" },
    intentos: [
      {
        numero: NumberInt(1),
        fecha: ISODate("2025-04-04T09:01:00Z"),
        estado: "ENTREGADO",
        proveedor: "Twilio",
        codigo_respuesta: NumberInt(200),
        detalle: "Entregado al destinatario"
      }
    ],
    lectura: { leido: true, fecha_lectura: ISODate("2025-04-04T19:01:00Z") }
  },
  {
    _id: NumberInt(18),
    tipo: "SEGUIMIENTO_POST_ADOPCION",
    canal: "EMAIL",
    mensaje: "Recuerde completar el seguimiento de su mascota adoptada",
    fecha_programada: ISODate("2025-04-07T09:00:00Z"),
    fecha_envio: ISODate("2025-04-07T09:01:00Z"),
    estado: "ENVIADA",
    origen: { tipo: "SEGUIMIENTO", id_seguimiento: NumberInt(18) },
    destinatario: { tipo: "ADOPTANTE", id_adoptante: NumberInt(18), correo: "adoptante18@gmail.com", asunto: "Seguimiento de su mascota adoptada" },
    intentos: [
      {
        numero: NumberInt(1),
        fecha: ISODate("2025-04-07T09:00:00Z"),
        estado: "FALLIDO",
        proveedor: "SendGrid",
        codigo_respuesta: NumberInt(503),
        detalle: "Servicio del proveedor no disponible"
      },
      {
        numero: NumberInt(2),
        fecha: ISODate("2025-04-07T09:01:00Z"),
        estado: "ENTREGADO",
        proveedor: "SendGrid",
        codigo_respuesta: NumberInt(200),
        detalle: "Entregado al destinatario"
      }
    ],
    lectura: { leido: false }
  },
  {
    _id: NumberInt(19),
    tipo: "SEGUIMIENTO_POST_ADOPCION",
    canal: "WHATSAPP",
    mensaje: "Recuerde completar el seguimiento de su mascota adoptada",
    fecha_programada: ISODate("2025-04-10T09:00:00Z"),
    fecha_envio: ISODate("2025-04-10T09:01:00Z"),
    estado: "ENVIADA",
    origen: { tipo: "SEGUIMIENTO", id_seguimiento: NumberInt(19) },
    destinatario: { tipo: "ADOPTANTE", id_adoptante: NumberInt(19), telefono: "972000019", plantilla: "seguimiento_post_adopcion_v1" },
    intentos: [
      {
        numero: NumberInt(1),
        fecha: ISODate("2025-04-10T09:00:00Z"),
        estado: "FALLIDO",
        proveedor: "Twilio",
        codigo_respuesta: NumberInt(503),
        detalle: "Servicio del proveedor no disponible"
      },
      {
        numero: NumberInt(2),
        fecha: ISODate("2025-04-10T09:01:00Z"),
        estado: "ENTREGADO",
        proveedor: "Twilio",
        codigo_respuesta: NumberInt(200),
        detalle: "Entregado al destinatario"
      }
    ],
    lectura: { leido: true, fecha_lectura: ISODate("2025-04-11T14:01:00Z") }
  },
  {
    _id: NumberInt(20),
    tipo: "SEGUIMIENTO_POST_ADOPCION",
    canal: "EMAIL",
    mensaje: "Recuerde completar el seguimiento de su mascota adoptada",
    fecha_programada: ISODate("2025-04-13T09:00:00Z"),
    fecha_envio: ISODate("2025-04-13T09:01:00Z"),
    estado: "ENVIADA",
    origen: { tipo: "SEGUIMIENTO", id_seguimiento: NumberInt(20) },
    destinatario: { tipo: "ADOPTANTE", id_adoptante: NumberInt(20), correo: "adoptante20@gmail.com", asunto: "Seguimiento de su mascota adoptada" },
    intentos: [
      {
        numero: NumberInt(1),
        fecha: ISODate("2025-04-13T09:01:00Z"),
        estado: "ENTREGADO",
        proveedor: "SendGrid",
        codigo_respuesta: NumberInt(200),
        detalle: "Entregado al destinatario"
      }
    ],
    lectura: { leido: true, fecha_lectura: ISODate("2025-04-14T01:01:00Z") }
  },
  {
    _id: NumberInt(21),
    tipo: "SEGUIMIENTO_POST_ADOPCION",
    canal: "WHATSAPP",
    mensaje: "Recuerde completar el seguimiento de su mascota adoptada",
    fecha_programada: ISODate("2025-10-30T09:00:00Z"),
    fecha_envio: ISODate("2025-10-30T09:01:00Z"),
    estado: "ENVIADA",
    origen: { tipo: "SEGUIMIENTO", id_seguimiento: NumberInt(21) },
    destinatario: { tipo: "ADOPTANTE", id_adoptante: NumberInt(8), telefono: "972000008", plantilla: "seguimiento_post_adopcion_v1" },
    intentos: [
      {
        numero: NumberInt(1),
        fecha: ISODate("2025-10-30T09:01:00Z"),
        estado: "ENTREGADO",
        proveedor: "Twilio",
        codigo_respuesta: NumberInt(200),
        detalle: "Entregado al destinatario"
      }
    ],
    lectura: { leido: false }
  },
  {
    _id: NumberInt(22),
    tipo: "SEGUIMIENTO_POST_ADOPCION",
    canal: "EMAIL",
    mensaje: "Recuerde completar el seguimiento de su mascota adoptada",
    fecha_programada: ISODate("2025-10-31T09:00:00Z"),
    fecha_envio: ISODate("2025-10-31T09:01:00Z"),
    estado: "ENVIADA",
    origen: { tipo: "SEGUIMIENTO", id_seguimiento: NumberInt(22) },
    destinatario: { tipo: "ADOPTANTE", id_adoptante: NumberInt(9), correo: "adoptante09@gmail.com", asunto: "Seguimiento de su mascota adoptada" },
    intentos: [
      {
        numero: NumberInt(1),
        fecha: ISODate("2025-10-31T09:01:00Z"),
        estado: "ENTREGADO",
        proveedor: "SendGrid",
        codigo_respuesta: NumberInt(200),
        detalle: "Entregado al destinatario"
      }
    ],
    lectura: { leido: true, fecha_lectura: ISODate("2025-10-31T11:01:00Z") }
  },
  {
    _id: NumberInt(23),
    tipo: "SEGUIMIENTO_POST_ADOPCION",
    canal: "WHATSAPP",
    mensaje: "Recuerde completar el seguimiento de su mascota adoptada",
    fecha_programada: ISODate("2025-11-01T09:00:00Z"),
    fecha_envio: ISODate("2025-11-01T09:01:00Z"),
    estado: "ENVIADA",
    origen: { tipo: "SEGUIMIENTO", id_seguimiento: NumberInt(23) },
    destinatario: { tipo: "ADOPTANTE", id_adoptante: NumberInt(10), telefono: "972000010", plantilla: "seguimiento_post_adopcion_v1" },
    intentos: [
      {
        numero: NumberInt(1),
        fecha: ISODate("2025-11-01T09:00:00Z"),
        estado: "FALLIDO",
        proveedor: "Twilio",
        codigo_respuesta: NumberInt(503),
        detalle: "Servicio del proveedor no disponible"
      },
      {
        numero: NumberInt(2),
        fecha: ISODate("2025-11-01T09:01:00Z"),
        estado: "ENTREGADO",
        proveedor: "Twilio",
        codigo_respuesta: NumberInt(200),
        detalle: "Entregado al destinatario"
      }
    ],
    lectura: { leido: false }
  },
  {
    _id: NumberInt(24),
    tipo: "SEGUIMIENTO_POST_ADOPCION",
    canal: "EMAIL",
    mensaje: "Recuerde completar el seguimiento de su mascota adoptada",
    fecha_programada: ISODate("2025-11-02T09:00:00Z"),
    fecha_envio: ISODate("2025-11-02T09:01:00Z"),
    estado: "ENVIADA",
    origen: { tipo: "SEGUIMIENTO", id_seguimiento: NumberInt(24) },
    destinatario: { tipo: "ADOPTANTE", id_adoptante: NumberInt(11), correo: "adoptante11@gmail.com", asunto: "Seguimiento de su mascota adoptada" },
    intentos: [
      {
        numero: NumberInt(1),
        fecha: ISODate("2025-11-02T09:00:00Z"),
        estado: "FALLIDO",
        proveedor: "SendGrid",
        codigo_respuesta: NumberInt(503),
        detalle: "Servicio del proveedor no disponible"
      },
      {
        numero: NumberInt(2),
        fecha: ISODate("2025-11-02T09:01:00Z"),
        estado: "ENTREGADO",
        proveedor: "SendGrid",
        codigo_respuesta: NumberInt(200),
        detalle: "Entregado al destinatario"
      }
    ],
    lectura: { leido: true, fecha_lectura: ISODate("2025-11-03T05:01:00Z") }
  },
  {
    _id: NumberInt(25),
    tipo: "SEGUIMIENTO_POST_ADOPCION",
    canal: "WHATSAPP",
    mensaje: "Recuerde completar el seguimiento de su mascota adoptada",
    fecha_programada: ISODate("2025-11-03T09:00:00Z"),
    fecha_envio: ISODate("2025-11-03T09:01:00Z"),
    estado: "ENVIADA",
    origen: { tipo: "SEGUIMIENTO", id_seguimiento: NumberInt(25) },
    destinatario: { tipo: "ADOPTANTE", id_adoptante: NumberInt(12), telefono: "972000012", plantilla: "seguimiento_post_adopcion_v1" },
    intentos: [
      {
        numero: NumberInt(1),
        fecha: ISODate("2025-11-03T09:00:00Z"),
        estado: "FALLIDO",
        proveedor: "Twilio",
        codigo_respuesta: NumberInt(503),
        detalle: "Servicio del proveedor no disponible"
      },
      {
        numero: NumberInt(2),
        fecha: ISODate("2025-11-03T09:01:00Z"),
        estado: "ENTREGADO",
        proveedor: "Twilio",
        codigo_respuesta: NumberInt(200),
        detalle: "Entregado al destinatario"
      }
    ],
    lectura: { leido: true, fecha_lectura: ISODate("2025-11-03T11:01:00Z") }
  },
  {
    _id: NumberInt(26),
    tipo: "SEGUIMIENTO_POST_ADOPCION",
    canal: "EMAIL",
    mensaje: "Recuerde completar el seguimiento de su mascota adoptada",
    fecha_programada: ISODate("2025-11-04T09:00:00Z"),
    fecha_envio: ISODate("2025-11-04T09:01:00Z"),
    estado: "ENVIADA",
    origen: { tipo: "SEGUIMIENTO", id_seguimiento: NumberInt(26) },
    destinatario: { tipo: "ADOPTANTE", id_adoptante: NumberInt(13), correo: "adoptante13@gmail.com", asunto: "Seguimiento de su mascota adoptada" },
    intentos: [
      {
        numero: NumberInt(1),
        fecha: ISODate("2025-11-04T09:01:00Z"),
        estado: "ENTREGADO",
        proveedor: "SendGrid",
        codigo_respuesta: NumberInt(200),
        detalle: "Entregado al destinatario"
      }
    ],
    lectura: { leido: true, fecha_lectura: ISODate("2025-11-05T08:01:00Z") }
  },
  {
    _id: NumberInt(27),
    tipo: "SEGUIMIENTO_POST_ADOPCION",
    canal: "WHATSAPP",
    mensaje: "Recuerde completar el seguimiento de su mascota adoptada",
    fecha_programada: ISODate("2025-11-05T09:00:00Z"),
    fecha_envio: ISODate("2025-11-05T09:01:00Z"),
    estado: "ENVIADA",
    origen: { tipo: "SEGUIMIENTO", id_seguimiento: NumberInt(27) },
    destinatario: { tipo: "ADOPTANTE", id_adoptante: NumberInt(14), telefono: "972000014", plantilla: "seguimiento_post_adopcion_v1" },
    intentos: [
      {
        numero: NumberInt(1),
        fecha: ISODate("2025-11-05T09:01:00Z"),
        estado: "ENTREGADO",
        proveedor: "Twilio",
        codigo_respuesta: NumberInt(200),
        detalle: "Entregado al destinatario"
      }
    ],
    lectura: { leido: false }
  },
  {
    _id: NumberInt(28),
    tipo: "SEGUIMIENTO_POST_ADOPCION",
    canal: "EMAIL",
    mensaje: "Recuerde completar el seguimiento de su mascota adoptada",
    fecha_programada: ISODate("2025-11-06T09:00:00Z"),
    estado: "PENDIENTE",
    origen: { tipo: "SEGUIMIENTO", id_seguimiento: NumberInt(28) },
    destinatario: { tipo: "ADOPTANTE", id_adoptante: NumberInt(15), correo: "adoptante15@gmail.com", asunto: "Seguimiento de su mascota adoptada" },
    intentos: [
      {
        numero: NumberInt(1),
        fecha: ISODate("2025-11-06T09:15:00Z"),
        estado: "FALLIDO",
        proveedor: "SendGrid",
        codigo_respuesta: NumberInt(550),
        detalle: "Destino no disponible, se reintentará"
      },
      {
        numero: NumberInt(2),
        fecha: ISODate("2025-11-06T09:30:00Z"),
        estado: "FALLIDO",
        proveedor: "SendGrid",
        codigo_respuesta: NumberInt(550),
        detalle: "Destino no disponible, se reintentará"
      }
    ],
    lectura: { leido: false }
  },
  {
    _id: NumberInt(29),
    tipo: "SEGUIMIENTO_POST_ADOPCION",
    canal: "WHATSAPP",
    mensaje: "Recuerde completar el seguimiento de su mascota adoptada",
    fecha_programada: ISODate("2025-11-07T09:00:00Z"),
    estado: "PENDIENTE",
    origen: { tipo: "SEGUIMIENTO", id_seguimiento: NumberInt(29) },
    destinatario: { tipo: "ADOPTANTE", id_adoptante: NumberInt(16), telefono: "972000016", plantilla: "seguimiento_post_adopcion_v1" },
    intentos: [
      {
        numero: NumberInt(1),
        fecha: ISODate("2025-11-07T09:15:00Z"),
        estado: "REBOTADO",
        proveedor: "Twilio",
        codigo_respuesta: NumberInt(470),
        detalle: "Destino no disponible, se reintentará"
      },
      {
        numero: NumberInt(2),
        fecha: ISODate("2025-11-07T09:30:00Z"),
        estado: "REBOTADO",
        proveedor: "Twilio",
        codigo_respuesta: NumberInt(470),
        detalle: "Destino no disponible, se reintentará"
      }
    ],
    lectura: { leido: false }
  },
  {
    _id: NumberInt(30),
    tipo: "SEGUIMIENTO_POST_ADOPCION",
    canal: "EMAIL",
    mensaje: "Recuerde completar el seguimiento de su mascota adoptada",
    fecha_programada: ISODate("2025-11-08T09:00:00Z"),
    estado: "PENDIENTE",
    origen: { tipo: "SEGUIMIENTO", id_seguimiento: NumberInt(30) },
    destinatario: { tipo: "ADOPTANTE", id_adoptante: NumberInt(17), correo: "adoptante17@gmail.com", asunto: "Seguimiento de su mascota adoptada" },
    intentos: [
      {
        numero: NumberInt(1),
        fecha: ISODate("2025-11-08T09:15:00Z"),
        estado: "FALLIDO",
        proveedor: "SendGrid",
        codigo_respuesta: NumberInt(550),
        detalle: "Destino no disponible, se reintentará"
      },
      {
        numero: NumberInt(2),
        fecha: ISODate("2025-11-08T09:30:00Z"),
        estado: "FALLIDO",
        proveedor: "SendGrid",
        codigo_respuesta: NumberInt(550),
        detalle: "Destino no disponible, se reintentará"
      }
    ],
    lectura: { leido: false }
  }
]);

// donantes (20 documentos)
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

// donaciones (30 documentos)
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

// gastos (30 documentos)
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

// reportes (30 documentos)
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

// bitacora_auditoria (30 documentos)
tdb.bitacora_auditoria.insertMany([
  {
    _id: NumberInt(1),
    id_administrador: NumberInt(1),
    tabla_afectada: "adopcion",
    id_registro: NumberInt(1),
    accion: "INSERT",
    fecha_hora: ISODate("2025-02-02T09:01:00Z"),
    detalle: "Registro creado en adopcion"
  },
  {
    _id: NumberInt(2),
    id_administrador: NumberInt(2),
    tabla_afectada: "donacion",
    id_registro: NumberInt(2),
    accion: "INSERT",
    fecha_hora: ISODate("2025-03-03T10:02:00Z"),
    detalle: "Registro creado en donacion"
  },
  {
    _id: NumberInt(3),
    id_administrador: NumberInt(3),
    tabla_afectada: "gasto",
    id_registro: NumberInt(3),
    accion: "INSERT",
    fecha_hora: ISODate("2025-04-04T11:03:00Z"),
    detalle: "Registro creado en gasto"
  },
  {
    _id: NumberInt(4),
    id_administrador: NumberInt(4),
    tabla_afectada: "solicitud_adopcion",
    id_registro: NumberInt(4),
    accion: "UPDATE",
    fecha_hora: ISODate("2025-05-05T12:04:00Z"),
    detalle: "Registro actualizado en solicitud_adopcion"
  },
  {
    _id: NumberInt(5),
    id_administrador: NumberInt(5),
    tabla_afectada: "animal",
    id_registro: NumberInt(5),
    accion: "INSERT",
    fecha_hora: ISODate("2025-06-06T13:05:00Z"),
    detalle: "Registro creado en animal"
  },
  {
    _id: NumberInt(6),
    id_administrador: NumberInt(6),
    tabla_afectada: "adopcion",
    id_registro: NumberInt(6),
    accion: "INSERT",
    fecha_hora: ISODate("2025-07-07T14:06:00Z"),
    detalle: "Registro creado en adopcion"
  },
  {
    _id: NumberInt(7),
    id_administrador: NumberInt(7),
    tabla_afectada: "donacion",
    id_registro: NumberInt(7),
    accion: "INSERT",
    fecha_hora: ISODate("2025-08-08T15:07:00Z"),
    detalle: "Registro creado en donacion"
  },
  {
    _id: NumberInt(8),
    id_administrador: NumberInt(8),
    tabla_afectada: "gasto",
    id_registro: NumberInt(8),
    accion: "UPDATE",
    fecha_hora: ISODate("2025-09-09T16:08:00Z"),
    detalle: "Registro actualizado en gasto"
  },
  {
    _id: NumberInt(9),
    id_administrador: NumberInt(9),
    tabla_afectada: "solicitud_adopcion",
    id_registro: NumberInt(9),
    accion: "INSERT",
    fecha_hora: ISODate("2025-10-10T17:09:00Z"),
    detalle: "Registro creado en solicitud_adopcion"
  },
  {
    _id: NumberInt(10),
    id_administrador: NumberInt(10),
    tabla_afectada: "animal",
    id_registro: NumberInt(10),
    accion: "INSERT",
    fecha_hora: ISODate("2025-11-11T08:10:00Z"),
    detalle: "Registro creado en animal"
  },
  {
    _id: NumberInt(11),
    id_administrador: NumberInt(11),
    tabla_afectada: "adopcion",
    id_registro: NumberInt(11),
    accion: "INSERT",
    fecha_hora: ISODate("2025-12-12T09:11:00Z"),
    detalle: "Registro creado en adopcion"
  },
  {
    _id: NumberInt(12),
    id_administrador: NumberInt(12),
    tabla_afectada: "donacion",
    id_registro: NumberInt(12),
    accion: "UPDATE",
    fecha_hora: ISODate("2025-01-13T10:12:00Z"),
    detalle: "Registro actualizado en donacion"
  },
  {
    _id: NumberInt(13),
    id_administrador: NumberInt(13),
    tabla_afectada: "gasto",
    id_registro: NumberInt(13),
    accion: "INSERT",
    fecha_hora: ISODate("2025-02-14T11:13:00Z"),
    detalle: "Registro creado en gasto"
  },
  {
    _id: NumberInt(14),
    id_administrador: NumberInt(14),
    tabla_afectada: "solicitud_adopcion",
    id_registro: NumberInt(14),
    accion: "INSERT",
    fecha_hora: ISODate("2025-03-15T12:14:00Z"),
    detalle: "Registro creado en solicitud_adopcion"
  },
  {
    _id: NumberInt(15),
    id_administrador: NumberInt(15),
    tabla_afectada: "animal",
    id_registro: NumberInt(15),
    accion: "INSERT",
    fecha_hora: ISODate("2025-04-16T13:15:00Z"),
    detalle: "Registro creado en animal"
  },
  {
    _id: NumberInt(16),
    id_administrador: NumberInt(16),
    tabla_afectada: "adopcion",
    id_registro: NumberInt(16),
    accion: "UPDATE",
    fecha_hora: ISODate("2025-05-17T14:16:00Z"),
    detalle: "Registro actualizado en adopcion"
  },
  {
    _id: NumberInt(17),
    id_administrador: NumberInt(17),
    tabla_afectada: "donacion",
    id_registro: NumberInt(17),
    accion: "INSERT",
    fecha_hora: ISODate("2025-06-18T15:17:00Z"),
    detalle: "Registro creado en donacion"
  },
  {
    _id: NumberInt(18),
    id_administrador: NumberInt(18),
    tabla_afectada: "gasto",
    id_registro: NumberInt(18),
    accion: "INSERT",
    fecha_hora: ISODate("2025-07-19T16:18:00Z"),
    detalle: "Registro creado en gasto"
  },
  {
    _id: NumberInt(19),
    id_administrador: NumberInt(19),
    tabla_afectada: "solicitud_adopcion",
    id_registro: NumberInt(19),
    accion: "INSERT",
    fecha_hora: ISODate("2025-08-20T17:19:00Z"),
    detalle: "Registro creado en solicitud_adopcion"
  },
  {
    _id: NumberInt(20),
    id_administrador: NumberInt(20),
    tabla_afectada: "animal",
    id_registro: NumberInt(20),
    accion: "UPDATE",
    fecha_hora: ISODate("2025-09-21T08:20:00Z"),
    detalle: "Registro actualizado en animal"
  },
  {
    _id: NumberInt(21),
    id_administrador: NumberInt(1),
    tabla_afectada: "adopcion",
    id_registro: NumberInt(1),
    accion: "INSERT",
    fecha_hora: ISODate("2025-10-22T09:21:00Z"),
    detalle: "Registro creado en adopcion"
  },
  {
    _id: NumberInt(22),
    id_administrador: NumberInt(2),
    tabla_afectada: "donacion",
    id_registro: NumberInt(2),
    accion: "INSERT",
    fecha_hora: ISODate("2025-11-23T10:22:00Z"),
    detalle: "Registro creado en donacion"
  },
  {
    _id: NumberInt(23),
    id_administrador: NumberInt(3),
    tabla_afectada: "gasto",
    id_registro: NumberInt(3),
    accion: "INSERT",
    fecha_hora: ISODate("2025-12-24T11:23:00Z"),
    detalle: "Registro creado en gasto"
  },
  {
    _id: NumberInt(24),
    id_administrador: NumberInt(4),
    tabla_afectada: "solicitud_adopcion",
    id_registro: NumberInt(4),
    accion: "UPDATE",
    fecha_hora: ISODate("2025-01-25T12:24:00Z"),
    detalle: "Registro actualizado en solicitud_adopcion"
  },
  {
    _id: NumberInt(25),
    id_administrador: NumberInt(5),
    tabla_afectada: "animal",
    id_registro: NumberInt(5),
    accion: "INSERT",
    fecha_hora: ISODate("2025-02-26T13:25:00Z"),
    detalle: "Registro creado en animal"
  },
  {
    _id: NumberInt(26),
    id_administrador: NumberInt(6),
    tabla_afectada: "adopcion",
    id_registro: NumberInt(6),
    accion: "INSERT",
    fecha_hora: ISODate("2025-03-27T14:26:00Z"),
    detalle: "Registro creado en adopcion"
  },
  {
    _id: NumberInt(27),
    id_administrador: NumberInt(7),
    tabla_afectada: "donacion",
    id_registro: NumberInt(7),
    accion: "INSERT",
    fecha_hora: ISODate("2025-04-28T15:27:00Z"),
    detalle: "Registro creado en donacion"
  },
  {
    _id: NumberInt(28),
    id_administrador: NumberInt(8),
    tabla_afectada: "gasto",
    id_registro: NumberInt(8),
    accion: "UPDATE",
    fecha_hora: ISODate("2025-05-01T16:28:00Z"),
    detalle: "Registro actualizado en gasto"
  },
  {
    _id: NumberInt(29),
    id_administrador: NumberInt(9),
    tabla_afectada: "solicitud_adopcion",
    id_registro: NumberInt(9),
    accion: "INSERT",
    fecha_hora: ISODate("2025-06-02T17:29:00Z"),
    detalle: "Registro creado en solicitud_adopcion"
  },
  {
    _id: NumberInt(30),
    id_administrador: NumberInt(10),
    tabla_afectada: "animal",
    id_registro: NumberInt(10),
    accion: "INSERT",
    fecha_hora: ISODate("2025-07-03T08:30:00Z"),
    detalle: "Registro creado en animal"
  }
]);

["albergues", "animales", "clinicas", "veterinarios", "atenciones", "adoptantes", "solicitudes_adopcion", "alertas", "donantes", "donaciones", "gastos", "reportes", "bitacora_auditoria"]
  .forEach(c => print(c + ": " + tdb.getCollection(c).countDocuments()));
