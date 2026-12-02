// TrazHuella - consultas find() de Luis Angel Cruz Lozano
const tdb = db.getSiblingDB("trazhuella");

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
