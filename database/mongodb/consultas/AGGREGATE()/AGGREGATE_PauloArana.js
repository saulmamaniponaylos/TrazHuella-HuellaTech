// TrazHuella - consultas aggregate() de Paulo Mattias Arana Concepcion
const tdb = db.getSiblingDB("trazhuella");

// AGGREGATE-03.1. Bienestar promedio después de la adopción según el resultado de la evaluación previa
printjson(tdb.solicitudes_adopcion.aggregate([
  { $unwind: "$adopcion.seguimientos" },
  { $match: { "adopcion.seguimientos.estado": "COMPLETADO" } },
  { $group: { _id: "$evaluacion.resultado", seguimientos: { $sum: 1 },
              puntaje_evaluacion: { $avg: "$evaluacion.puntaje" },
              bienestar_prom: { $avg: "$adopcion.seguimientos.puntaje_bienestar" } } },
  { $project: { _id: 0, resultado: "$_id", seguimientos: 1,
                puntaje_evaluacion: { $round: ["$puntaje_evaluacion", 1] }, bienestar_prom: { $round: ["$bienestar_prom", 2] } } },
  { $sort: { puntaje_evaluacion: -1 } }
]).toArray());

// AGGREGATE-03.2. Adoptantes con más de una adopción y sus contratos ($lookup a adoptantes)
printjson(tdb.solicitudes_adopcion.aggregate([
  { $match: { adopcion: { $exists: true } } },
  { $group: { _id: "$id_adoptante", adopciones: { $sum: 1 }, contratos: { $push: "$adopcion.numero_contrato" } } },
  { $match: { adopciones: { $gt: 1 } } },
  { $lookup: { from: "adoptantes", localField: "_id", foreignField: "_id", as: "adoptante" } },
  { $unwind: "$adoptante" },
  { $project: { _id: 0, adoptante: { $concat: ["$adoptante.nombres", " ", "$adoptante.apellidos"] }, adopciones: 1, contratos: 1 } },
  { $sort: { adoptante: 1 } }
]).toArray());
