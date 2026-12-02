// TrazHuella - carga de documentos de la colección adoptantes
// Ejecutar después de adoptantes_schema.js
const tdb = db.getSiblingDB("trazhuella");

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

print("adoptantes: " + tdb.adoptantes.countDocuments() + " documentos");
