// TrazHuella - consultas aggregate() de Erick Jhampiere Ticlla Quispe
const tdb = db.getSiblingDB("trazhuella");

// AGGREGATE-06.1. Efectividad de cada canal de alertas: intentos entregados frente a intentos realizados
printjson(tdb.alertas.aggregate([
  { $unwind: "$intentos" },
  { $group: { _id: "$canal", intentos: { $sum: 1 },
              entregados: { $sum: { $cond: [{ $eq: ["$intentos.estado", "ENTREGADO"] }, 1, 0] } } } },
  { $project: { _id: 0, canal: "$_id", intentos: 1, entregados: 1,
                efectividad_pct: { $round: [{ $multiply: [{ $divide: ["$entregados", "$intentos"] }, 100] }, 1] } } },
  { $sort: { efectividad_pct: -1 } }
]).toArray());

// AGGREGATE-06.2. Tratamientos con próximo control, el animal tratado y el estado de su alerta ($lookup a animales y alertas)
printjson(tdb.atenciones.aggregate([
  { $unwind: "$diagnosticos" },
  { $unwind: "$diagnosticos.tratamientos" },
  { $match: { "diagnosticos.tratamientos.fecha_proximo_control": { $exists: true } } },
  { $lookup: { from: "animales", localField: "id_animal", foreignField: "_id", as: "animal" } },
  { $lookup: { from: "alertas", localField: "diagnosticos.tratamientos.id_tratamiento", foreignField: "origen.id_tratamiento", as: "alerta" } },
  { $project: { _id: 0, animal: { $first: "$animal.nombre" }, tratamiento: "$diagnosticos.tratamientos.tipo",
                proximo_control: "$diagnosticos.tratamientos.fecha_proximo_control",
                estado_alerta: { $ifNull: [{ $first: "$alerta.estado" }, "SIN ALERTA"] } } },
  { $sort: { proximo_control: 1 } },
  { $limit: 6 }
]).toArray());
