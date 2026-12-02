// TrazHuella - consultas find() de Aldair Victor Alcántara Espinoza
const tdb = db.getSiblingDB("trazhuella");

// FIND-02.1. Veterinarios con especialidad quirúrgica o en traumatología y sus clínicas
printjson(tdb.veterinarios.find(
  { "especialidades.nombre": { $in: ["Cirugía general", "Traumatología", "Anestesiología"] } },
  { nombres: 1, apellidos: 1, colegiatura: 1, "especialidades.nombre": 1, "afiliaciones.id_clinica": 1 }
).toArray());

// FIND-02.2. Atenciones con una radiografía o ecografía que tiene archivo adjunto
printjson(tdb.atenciones.find(
  { examenes: { $elemMatch: { tipo: { $in: ["RADIOGRAFIA", "ECOGRAFIA"] }, archivo_url: { $exists: true } } } },
  { id_animal: 1, fecha: 1, "examenes.tipo": 1, "examenes.archivo_url": 1 }
).toArray());
