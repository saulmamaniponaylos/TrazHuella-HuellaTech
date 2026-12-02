// TrazHuella - consultas aggregate() de Loy Berry Abendaño Huarancca
const tdb = db.getSiblingDB("trazhuella");

// AGGREGATE-01.1. Cantidad de animales por albergue y estado, con el nombre del albergue ($lookup a albergues)
printjson(tdb.animales.aggregate([
  { $group: { _id: { albergue: "$id_albergue", estado: "$estado" }, animales: { $sum: 1 } } },
  { $lookup: { from: "albergues", localField: "_id.albergue", foreignField: "_id", as: "albergue" } },
  { $unwind: "$albergue" },
  { $project: { _id: 0, albergue: "$albergue.nombre", estado: "$_id.estado", animales: 1 } },
  { $sort: { estado: 1, albergue: 1 } },
  { $limit: 8 }
]).toArray());

// AGGREGATE-01.2. Etiquetas más usadas en los perfiles públicos, separadas por especie
printjson(tdb.animales.aggregate([
  { $unwind: "$perfil_publico.etiquetas" },
  { $group: { _id: { especie: "$especie.nombre", etiqueta: "$perfil_publico.etiquetas" }, perfiles: { $sum: 1 } } },
  { $project: { _id: 0, especie: "$_id.especie", etiqueta: "$_id.etiqueta", perfiles: 1 } },
  { $sort: { especie: 1, perfiles: -1, etiqueta: 1 } },
  { $limit: 8 }
]).toArray());
