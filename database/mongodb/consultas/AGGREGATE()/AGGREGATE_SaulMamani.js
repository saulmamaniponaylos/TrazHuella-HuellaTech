// TrazHuella - consultas aggregate() de Saul Mamani Ponaylos
const tdb = db.getSiblingDB("trazhuella");

// AGGREGATE-05.1. Balance por albergue: donaciones en dinero menos gastos ($lookup a donaciones y albergues)
printjson(tdb.gastos.aggregate([
  { $group: { _id: "$id_albergue", gastos: { $sum: "$monto" } } },
  { $lookup: { from: "donaciones", let: { alb: "$_id" },
               pipeline: [ { $match: { $expr: { $and: [ { $eq: ["$id_albergue", "$$alb"] }, { $eq: ["$tipo", "MONETARIA"] } ] } } },
                           { $group: { _id: null, total: { $sum: "$monto" } } } ],
               as: "ingresos" } },
  { $lookup: { from: "albergues", localField: "_id", foreignField: "_id", as: "albergue" } },
  { $unwind: "$albergue" },
  { $project: { _id: 0, albergue: "$albergue.nombre", gastos: 1,
                ingresos: { $ifNull: [{ $first: "$ingresos.total" }, 0] } } },
  { $project: { albergue: 1, ingresos: 1, gastos: 1, saldo: { $subtract: ["$ingresos", "$gastos"] } } },
  { $sort: { saldo: 1 } },
  { $limit: 5 }
]).toArray());

// AGGREGATE-05.2. Total reportado en cada reporte y su alcance, uniendo los gastos referenciados ($lookup a gastos)
printjson(tdb.reportes.aggregate([
  { $match: { "publicacion.estado": "PUBLICADO" } },
  { $lookup: { from: "gastos", localField: "gastos", foreignField: "_id", as: "detalle_gastos" } },
  { $project: { _id: 1, id_albergue: 1, periodo_inicio: 1, gastos_incluidos: { $size: "$detalle_gastos" },
                total_reportado: { $sum: "$detalle_gastos.monto" }, vistas: "$publicacion.interacciones.vistas" } },
  { $sort: { vistas: -1 } },
  { $limit: 5 }
]).toArray());
