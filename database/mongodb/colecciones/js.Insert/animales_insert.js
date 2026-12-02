// TrazHuella - carga de documentos de la colección animales
// Ejecutar después de animales_schema.js
const tdb = db.getSiblingDB("trazhuella");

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

print("animales: " + tdb.animales.countDocuments() + " documentos");
