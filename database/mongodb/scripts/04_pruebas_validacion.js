// TrazHuella: pruebas del validador $jsonSchema (un documento aceptado y uno rechazado)
const tdb = db.getSiblingDB("trazhuella");

// Prueba 1. Adoptante con todos sus datos correctos: MongoDB lo acepta (luego se borra para no alterar los datos)
const ok = tdb.adoptantes.insertOne({
  _id: NumberInt(99), documento_identidad: "45999999", nombres: "Prueba", apellidos: "Validación Correcta",
  correo: "prueba99@gmail.com", telefono: "972000099", distrito: "Surco"
});
printjson(ok);
tdb.adoptantes.deleteOne({ _id: NumberInt(99) });

// Prueba 2. Veterinario con colegiatura mal escrita y teléfono incompleto: MongoDB lo rechaza
try {
  tdb.veterinarios.insertOne({
    _id: NumberInt(99), documento_identidad: "41999999", nombres: "Prueba", apellidos: "Validación Errada",
    colegiatura: "CMVP-1", telefono: "123"
  });
} catch (e) {
  print(e.errmsg);
  printjson(e.errInfo.details.schemaRulesNotSatisfied[0].propertiesNotSatisfied.map(p => p.propertyName));
}
