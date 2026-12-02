// TrazHuella - consultas aggregate() de Luis Angel Cruz Lozano
const tdb = db.getSiblingDB("trazhuella");

// AGGREGATE-04.1. Total donado en dinero por cada donante, con su nombre ($lookup a donantes)
printjson(tdb.donaciones.aggregate([
  { $match: { tipo: "MONETARIA" } },
  { $group: { _id: "$id_donante", donaciones: { $sum: 1 }, total: { $sum: "$monto" } } },
  { $lookup: { from: "donantes", localField: "_id", foreignField: "_id", as: "donante" } },
  { $unwind: "$donante" },
  { $project: { _id: 0, donante: "$donante.nombre", tipo: "$donante.tipo", donaciones: 1, total: 1 } },
  { $sort: { total: -1 } },
  { $limit: 5 }
]).toArray());

// AGGREGATE-04.2. Bienes recibidos en especie: cantidad total por bien y unidad
printjson(tdb.donaciones.aggregate([
  { $match: { tipo: "ESPECIE" } },
  { $unwind: "$detalles" },
  { $group: { _id: { bien: "$detalles.descripcion_bien", unidad: "$detalles.unidad" },
              cantidad: { $sum: "$detalles.cantidad" }, donaciones: { $sum: 1 } } },
  { $project: { _id: 0, bien: "$_id.bien", unidad: "$_id.unidad", cantidad: 1, donaciones: 1 } },
  { $sort: { cantidad: -1 } }
]).toArray());
