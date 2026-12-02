// TrazHuella - consultas find() de Loy Berry Abendaño Huarancca
const tdb = db.getSiblingDB("trazhuella");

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
