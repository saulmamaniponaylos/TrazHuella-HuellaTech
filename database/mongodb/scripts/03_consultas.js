// TrazHuella: consultas MongoDB (2 find y 2 aggregate por integrante)
// Se pueden ejecutar completas con mongosh o una por una en la pestaña >_MONGOSH de Compass.
const tdb = db.getSiblingDB("trazhuella");

// ===== 01. Abendaño Huarancca, Loy Berry (animales y albergues) =====

// FIND-01.1. Animales en adopción que pueden vivir en departamento, del perfil más visitado al menos visitado
printjson(tdb.animales.find(
  { estado: "EN_ADOPCION", "perfil_publico.publicado": true, "perfil_publico.compatibilidad.departamento": true },
  { nombre: 1, "especie.nombre": 1, "raza.nombre": 1, "perfil_publico.etiquetas": 1, "perfil_publico.visitas": 1 }
).sort({ "perfil_publico.visitas": -1 }).toArray());

// FIND-01.2. Animales con necesidades especiales que el adoptante debe conocer
printjson(tdb.animales.find(
  { "perfil_publico.necesidades_especiales.0": { $exists: true } },
  { nombre: 1, "especie.nombre": 1, estado: 1, "perfil_publico.necesidades_especiales": 1 }
).toArray());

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

// ===== 02. Alcántara Espinoza, Aldair Victor (clínicas, veterinarios y exámenes) =====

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

// ===== 03. Arana Concepcion, Paulo Mattias (adoptantes, solicitudes y seguimientos) =====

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

// ===== 04. Cruz Lozano, Luis Angel (donantes y donaciones) =====

// FIND-04.1. Donaciones en dinero mayores a S/ 200 hechas por billetera digital o depósito, con su comprobante
printjson(tdb.donaciones.find(
  { tipo: "MONETARIA", medio_pago: { $in: ["BILLETERA_DIGITAL", "DEPOSITO"] }, monto: { $gt: 200 } },
  { id_donante: 1, id_albergue: 1, fecha: 1, medio_pago: 1, monto: 1, "comprobante.numero": 1 }
).sort({ monto: -1 }).toArray());

// FIND-04.2. Donaciones en especie que incluyen alimento para los animales
printjson(tdb.donaciones.find(
  { tipo: "ESPECIE", detalles: { $elemMatch: { descripcion_bien: { $regex: "^Alimento" } } } },
  { id_donante: 1, id_albergue: 1, fecha: 1, detalles: 1 }
).toArray());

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

// ===== 05. Mamani Ponaylos, Saul (gastos, reportes y bitácora) =====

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

// ===== 06. Ticlla Quispe, Erick Jhampiere (atenciones, tratamientos y alertas) =====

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
