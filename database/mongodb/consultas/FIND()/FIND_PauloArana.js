// TrazHuella - consultas find() de Paulo Mattias Arana Concepcion
const tdb = db.getSiblingDB("trazhuella");

// FIND-03.1. Postulantes observados porque su vivienda no tiene un espacio seguro
printjson(tdb.solicitudes_adopcion.find(
  { "evaluacion.resultado": "OBSERVADO",
    "evaluacion.checklist": { $elemMatch: { item: "Vivienda con espacio seguro", cumple: false } } },
  { id_adoptante: 1, id_animal: 1, "evaluacion.vivienda.tipo": 1, "evaluacion.puntaje": 1 }
).toArray());

// FIND-03.2. Adopciones con seguimientos vencidos o pendientes, para programar visitas
printjson(tdb.solicitudes_adopcion.find(
  { "adopcion.seguimientos.estado": { $in: ["VENCIDO", "PENDIENTE"] } },
  { id_adoptante: 1, id_animal: 1, "adopcion.numero_contrato": 1,
    "adopcion.seguimientos.estado": 1, "adopcion.seguimientos.fecha_programada": 1 }
).sort({ _id: 1 }).toArray());
