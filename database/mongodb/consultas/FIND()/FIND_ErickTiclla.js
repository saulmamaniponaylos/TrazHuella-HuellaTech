// TrazHuella - consultas find() de Erick Jhampiere Ticlla Quispe
const tdb = db.getSiblingDB("trazhuella");

// FIND-06.1. Alertas con al menos un intento de envío fallido o rebotado
printjson(tdb.alertas.find(
  { "intentos.estado": { $in: ["FALLIDO", "REBOTADO"] } },
  { tipo: 1, canal: 1, estado: 1, "destinatario.tipo": 1, "intentos.numero": 1, "intentos.estado": 1 }
).sort({ _id: 1 }).toArray());

// FIND-06.2. Pacientes con fiebre (más de 39.5 °C) o mucosas anormales en el triaje
printjson(tdb.atenciones.find(
  { $or: [ { "triaje.temperatura_c": { $gt: 39.5 } }, { "triaje.mucosas": { $ne: "ROSADAS" } } ] },
  { id_animal: 1, fecha: 1, "triaje.temperatura_c": 1, "triaje.mucosas": 1 }
).toArray());
