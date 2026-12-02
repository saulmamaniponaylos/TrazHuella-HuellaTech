// TrazHuella - consultas find() de Saul Mamani Ponaylos
const tdb = db.getSiblingDB("trazhuella");

// FIND-05.1. Reportes publicados con comentarios que todavía no fueron respondidos
printjson(tdb.reportes.find(
  { "publicacion.estado": "PUBLICADO", "publicacion.comentarios": { $elemMatch: { respondido: false } } },
  { id_albergue: 1, periodo_inicio: 1, "publicacion.comentarios.texto": 1, "publicacion.comentarios.respondido": 1 }
).sort({ _id: 1 }).toArray());

// FIND-05.2. Gastos de medicina o alimento mayores a S/ 500 con su comprobante
printjson(tdb.gastos.find(
  { categoria: { $in: ["MEDICINA", "ALIMENTO"] }, monto: { $gt: 500 } },
  { id_albergue: 1, fecha: 1, categoria: 1, monto: 1, "comprobante.tipo": 1, "comprobante.numero": 1 }
).sort({ monto: -1 }).toArray());
