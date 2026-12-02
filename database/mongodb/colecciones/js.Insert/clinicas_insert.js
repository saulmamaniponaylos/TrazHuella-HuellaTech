// TrazHuella - carga de documentos de la colección clinicas
// Ejecutar después de clinicas_schema.js
const tdb = db.getSiblingDB("trazhuella");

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

print("clinicas: " + tdb.clinicas.countDocuments() + " documentos");
