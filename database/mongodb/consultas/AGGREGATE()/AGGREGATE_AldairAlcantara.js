// TrazHuella - consultas aggregate() de Aldair Victor Alcántara Espinoza
const tdb = db.getSiblingDB("trazhuella");

// AGGREGATE-02.1. Atenciones por clínica y veterinarios que atendieron en ella ($lookup a clinicas)
printjson(tdb.atenciones.aggregate([
  { $group: { _id: "$id_clinica", atenciones: { $sum: 1 }, veterinarios: { $addToSet: "$id_veterinario" } } },
  { $lookup: { from: "clinicas", localField: "_id", foreignField: "_id", as: "clinica" } },
  { $unwind: "$clinica" },
  { $project: { _id: 0, clinica: "$clinica.nombre", distrito: "$clinica.distrito", atenciones: 1,
                veterinarios: { $size: "$veterinarios" } } },
  { $sort: { atenciones: -1, clinica: 1 } },
  { $limit: 5 }
]).toArray());

// AGGREGATE-02.2. Exámenes más solicitados y a cuántos animales distintos se les pidió
printjson(tdb.atenciones.aggregate([
  { $unwind: "$examenes" },
  { $group: { _id: "$examenes.tipo", veces: { $sum: 1 }, animales: { $addToSet: "$id_animal" } } },
  { $project: { _id: 0, examen: "$_id", veces: 1, animales_distintos: { $size: "$animales" } } },
  { $sort: { veces: -1, examen: 1 } }
]).toArray());
