USE TrazHuella;
GO
SET NOCOUNT ON;
GO

-- ===== Loy Abendaño =====

-- albergues (los 3 ultimos no estan activos)
SET IDENTITY_INSERT albergue ON;
INSERT INTO albergue (id_albergue, nombre, direccion, distrito, telefono, correo, estado_albergue) VALUES
    (1, 'Albergue Huellitas Miraflores', 'Av. Principal 107', 'Miraflores', '014000001', 'contacto01@huellitas.pe', 'ACTIVO'),
    (2, 'Albergue Huellitas San Isidro', 'Av. Principal 114', 'San Isidro', '014000002', 'contacto02@huellitas.pe', 'ACTIVO'),
    (3, 'Albergue Huellitas Surco', 'Av. Principal 121', 'Surco', '014000003', 'contacto03@huellitas.pe', 'ACTIVO'),
    (4, 'Albergue Huellitas La Molina', 'Av. Principal 128', 'La Molina', '014000004', 'contacto04@huellitas.pe', 'ACTIVO'),
    (5, 'Albergue Huellitas San Borja', 'Av. Principal 135', 'San Borja', '014000005', 'contacto05@huellitas.pe', 'ACTIVO'),
    (6, 'Albergue Huellitas Barranco', 'Av. Principal 142', 'Barranco', '014000006', 'contacto06@huellitas.pe', 'ACTIVO'),
    (7, 'Albergue Huellitas Lince', 'Av. Principal 149', 'Lince', '014000007', 'contacto07@huellitas.pe', 'ACTIVO'),
    (8, N'Albergue Huellitas Jesús María', 'Av. Principal 156', N'Jesús María', '014000008', 'contacto08@huellitas.pe', 'ACTIVO'),
    (9, 'Albergue Huellitas Pueblo Libre', 'Av. Principal 163', 'Pueblo Libre', '014000009', 'contacto09@huellitas.pe', 'ACTIVO'),
    (10, 'Albergue Huellitas Magdalena', 'Av. Principal 170', 'Magdalena', '014000010', 'contacto10@huellitas.pe', 'ACTIVO'),
    (11, 'Albergue Huellitas San Miguel', 'Av. Principal 177', 'San Miguel', '014000011', 'contacto11@huellitas.pe', 'ACTIVO'),
    (12, 'Albergue Huellitas Chorrillos', 'Av. Principal 184', 'Chorrillos', '014000012', 'contacto12@huellitas.pe', 'ACTIVO'),
    (13, 'Albergue Huellitas Los Olivos', 'Av. Principal 191', 'Los Olivos', '014000013', 'contacto13@huellitas.pe', 'ACTIVO'),
    (14, 'Albergue Huellitas Comas', 'Av. Principal 198', 'Comas', '014000014', 'contacto14@huellitas.pe', 'ACTIVO'),
    (15, 'Albergue Huellitas Ate', 'Av. Principal 205', 'Ate', '014000015', 'contacto15@huellitas.pe', 'ACTIVO'),
    (16, 'Albergue Huellitas San Juan de Lurigancho', 'Av. Principal 212', 'San Juan de Lurigancho', '014000016', 'contacto16@huellitas.pe', 'ACTIVO'),
    (17, 'Albergue Huellitas Villa El Salvador', 'Av. Principal 219', 'Villa El Salvador', '014000017', 'contacto17@huellitas.pe', 'ACTIVO'),
    (18, N'Albergue Huellitas Breña', 'Av. Principal 226', N'Breña', '014000018', 'contacto18@huellitas.pe', 'INACTIVO'),
    (19, N'Albergue Huellitas Rímac', 'Av. Principal 233', N'Rímac', '014000019', 'contacto19@huellitas.pe', 'INACTIVO'),
    (20, 'Albergue Huellitas Callao', 'Av. Principal 240', 'Callao', '014000020', 'contacto20@huellitas.pe', 'CLAUSURADO');
SET IDENTITY_INSERT albergue OFF;
GO

-- un admin por albergue
SET IDENTITY_INSERT administrador ON;
INSERT INTO administrador (id_administrador, id_albergue, documento_identidad, nombres, apellidos, correo, telefono, fecha_registro) VALUES
    (1, 1, '70001111', 'Luis', N'Quispe Huamán', 'admin01@huellitas.pe', '981000001', '2024-01-01T09:00:00'),
    (2, 2, '70002222', N'María', N'García Torres', 'admin02@huellitas.pe', '981000002', '2024-01-02T09:00:00'),
    (3, 3, '70003333', 'Carlos', 'Rojas Flores', 'admin03@huellitas.pe', '981000003', '2024-01-03T09:00:00'),
    (4, 4, '70004444', 'Ana', 'Mendoza Castillo', 'admin04@huellitas.pe', '981000004', '2024-01-04T09:00:00'),
    (5, 5, '70005555', 'Jorge', N'Vargas Ríos', 'admin05@huellitas.pe', '981000005', '2024-01-05T09:00:00'),
    (6, 6, '70006666', N'Lucía', N'Chávez Paredes', 'admin06@huellitas.pe', '981000006', '2024-01-06T09:00:00'),
    (7, 7, '70007777', 'Pedro', N'Ramírez Soto', 'admin07@huellitas.pe', '981000007', '2024-01-07T09:00:00'),
    (8, 8, '70008888', 'Rosa', N'Gutiérrez Vega', 'admin08@huellitas.pe', '981000008', '2024-01-08T09:00:00'),
    (9, 9, '70009999', 'Miguel', N'Sánchez Ruiz', 'admin09@huellitas.pe', '981000009', '2024-01-09T09:00:00'),
    (10, 10, '70011110', 'Carmen', N'Díaz Cárdenas', 'admin10@huellitas.pe', '981000010', '2024-01-10T09:00:00'),
    (11, 11, '70012221', N'José', N'Morales Peña', 'admin11@huellitas.pe', '981000011', '2024-01-11T09:00:00'),
    (12, 12, '70013332', 'Elena', 'Herrera Salas', 'admin12@huellitas.pe', '981000012', '2024-01-12T09:00:00'),
    (13, 13, '70014443', N'Raúl', N'Castro León', 'admin13@huellitas.pe', '981000013', '2024-01-13T09:00:00'),
    (14, 14, '70015554', N'Sofía', 'Silva Ortiz', 'admin14@huellitas.pe', '981000014', '2024-01-14T09:00:00'),
    (15, 15, '70016665', 'Diego', 'Romero Cruz', 'admin15@huellitas.pe', '981000015', '2024-01-15T09:00:00'),
    (16, 16, '70017776', 'Valeria', N'Navarro Ibáñez', 'admin16@huellitas.pe', '981000016', '2024-01-16T09:00:00'),
    (17, 17, '70018887', N'Andrés', 'Ramos Aguilar', 'admin17@huellitas.pe', '981000017', '2024-01-17T09:00:00'),
    (18, 18, '70019998', 'Paola', N'Medina Núñez', 'admin18@huellitas.pe', '981000018', '2024-01-18T09:00:00'),
    (19, 19, '70021109', 'Fernando', 'Espinoza Lazo', 'admin19@huellitas.pe', '981000019', '2024-01-19T09:00:00'),
    (20, 20, '70022220', 'Gabriela', N'Huertas Vílchez', 'admin20@huellitas.pe', '981000020', '2024-01-20T09:00:00');
SET IDENTITY_INSERT administrador OFF;
GO

-- especies
SET IDENTITY_INSERT especie ON;
INSERT INTO especie (id_especie, nombre_especie, descripcion) VALUES
    (1, 'Perro', 'Canis lupus familiaris'),
    (2, 'Gato', 'Felis catus'),
    (3, 'Conejo', 'Oryctolagus cuniculus'),
    (4, N'Hámster', N'Roedor pequeño doméstico'),
    (5, 'Cuy', 'Cavia porcellus'),
    (6, 'Loro', 'Ave psitaciforme'),
    (7, 'Tortuga', 'Reptil quelonio'),
    (8, N'Hurón', 'Mustela putorius furo'),
    (9, 'Chinchilla', 'Roedor andino'),
    (10, 'Periquito', 'Melopsittacus undulatus'),
    (11, 'Canario', 'Serinus canaria'),
    (12, 'Erizo', 'Erizo pigmeo africano'),
    (13, 'Iguana', 'Iguana iguana'),
    (14, 'Pato', 'Anas platyrhynchos'),
    (15, 'Gallina', 'Gallus gallus domesticus'),
    (16, 'Caballo', 'Equus ferus caballus'),
    (17, 'Burro', 'Equus africanus asinus'),
    (18, 'Cabra', 'Capra hircus'),
    (19, 'Oveja', 'Ovis aries'),
    (20, 'Cerdo vietnamita', 'Sus scrofa domesticus (mini)');
SET IDENTITY_INSERT especie OFF;
GO

-- razas, la mayoria de perro y gato
SET IDENTITY_INSERT raza ON;
INSERT INTO raza (id_raza, id_especie, nombre_raza, descripcion) VALUES
    (1, 1, 'Mestizo', 'Raza mestizo'),
    (2, 1, 'Labrador Retriever', 'Raza labrador retriever'),
    (3, 1, N'Pastor Alemán', N'Raza pastor alemán'),
    (4, 1, 'Shih Tzu', 'Raza shih tzu'),
    (5, 1, 'Schnauzer', 'Raza schnauzer'),
    (6, 1, 'Pitbull', 'Raza pitbull'),
    (7, 1, 'Beagle', 'Raza beagle'),
    (8, 1, 'Chihuahua', 'Raza chihuahua'),
    (9, 1, N'Perro sin pelo del Perú', N'Raza perro sin pelo del perú'),
    (10, 1, 'Golden Retriever', 'Raza golden retriever'),
    (11, 2, 'Mestizo', 'Raza mestizo'),
    (12, 2, N'Siamés', N'Raza siamés'),
    (13, 2, 'Persa', 'Raza persa'),
    (14, 2, 'Angora', 'Raza angora'),
    (15, 2, N'Bengalí', N'Raza bengalí'),
    (16, 3, N'Cabeza de León', N'Raza cabeza de león'),
    (17, 4, 'Sirio', 'Raza sirio'),
    (18, 5, 'Peruano', 'Raza peruano'),
    (19, 6, 'Amazona', 'Raza amazona'),
    (20, 9, N'Estándar', N'Raza estándar');
SET IDENTITY_INSERT raza OFF;
GO

-- animales
SET IDENTITY_INSERT animal ON;
INSERT INTO animal (id_animal, id_raza, id_albergue, id_administrador_registro, nombre, fecha_nacimiento, sexo, tamanio, color, temperamento, peso_kg, fecha_ingreso, lugar_rescate, estado_animal) VALUES
    (1, 1, 1, 1, 'Firulais', '2020-02-02', 'M', 'MEDIANO', 'Negro', N'Juguetón y sociable', 4.75, '2024-02-06', 'Calle Miraflores', 'ADOPTADO'),
    (2, 2, 2, 2, 'Michi', '2021-03-03', 'H', 'GRANDE', 'Blanco', N'Tranquilo, algo tímido', 6.0, '2024-03-07', 'Calle San Isidro', 'ADOPTADO'),
    (3, 3, 3, 3, 'Rocky', '2022-04-04', 'M', 'PEQUENO', 'Atigrado', N'Juguetón y sociable', 7.25, '2024-04-08', 'Calle Surco', 'ADOPTADO'),
    (4, 4, 4, 4, 'Luna', '2023-05-05', 'H', 'MEDIANO', 'Dorado', N'Tranquilo, algo tímido', 8.5, '2024-05-09', 'Calle La Molina', 'ADOPTADO'),
    (5, 5, 5, 5, 'Max', '2024-06-06', 'M', 'GRANDE', 'Gris', N'Juguetón y sociable', 9.75, '2024-06-10', 'Calle San Borja', 'ADOPTADO'),
    (6, 6, 6, 6, 'Nala', '2019-07-07', 'H', 'PEQUENO', 'Blanco y negro', N'Tranquilo, algo tímido', 11.0, '2024-07-11', 'Calle Barranco', 'ADOPTADO'),
    (7, 7, 7, 7, 'Toby', '2020-08-08', 'M', 'MEDIANO', 'Crema', N'Juguetón y sociable', 12.25, '2024-08-12', 'Calle Lince', 'ADOPTADO'),
    (8, 8, 8, 8, 'Kira', '2021-09-09', 'H', 'GRANDE', 'Canela', N'Tranquilo, algo tímido', 13.5, '2024-09-13', N'Calle Jesús María', 'ADOPTADO'),
    (9, 9, 9, 9, 'Bruno', '2022-10-10', 'M', 'PEQUENO', 'Tricolor', N'Juguetón y sociable', 14.75, '2024-10-14', 'Calle Pueblo Libre', 'ADOPTADO'),
    (10, 10, 10, 10, 'Mia', '2023-11-11', 'H', 'MEDIANO', N'Marrón', N'Tranquilo, algo tímido', 16.0, '2024-11-15', 'Calle Magdalena', 'ADOPTADO'),
    (11, 11, 11, 11, 'Coco', '2024-12-12', 'M', 'GRANDE', 'Negro', N'Juguetón y sociable', 17.25, '2024-12-16', 'Calle San Miguel', 'EN_ADOPCION'),
    (12, 12, 12, 12, 'Simba', '2019-01-13', 'H', 'PEQUENO', 'Blanco', N'Tranquilo, algo tímido', 18.5, '2024-01-17', 'Calle Chorrillos', 'EN_ADOPCION'),
    (13, 13, 13, 13, 'Lola', '2020-02-14', 'M', 'MEDIANO', 'Atigrado', N'Juguetón y sociable', 19.75, '2024-02-18', 'Calle Los Olivos', 'EN_ADOPCION'),
    (14, 14, 14, 14, 'Thor', '2021-03-15', 'H', 'GRANDE', 'Dorado', N'Tranquilo, algo tímido', 21.0, '2024-03-19', 'Calle Comas', 'EN_ADOPCION'),
    (15, 15, 15, 15, 'Canela', '2022-04-16', 'M', 'PEQUENO', 'Gris', N'Juguetón y sociable', 22.25, '2024-04-20', 'Calle Ate', 'EN_ADOPCION'),
    (16, 1, 16, 16, 'Zeus', '2023-05-17', 'H', 'MEDIANO', 'Blanco y negro', N'Tranquilo, algo tímido', 23.5, '2024-05-21', 'Calle San Juan de Lurigancho', 'EN_ADOPCION'),
    (17, 2, 17, 17, 'Pelusa', '2024-06-18', 'M', 'GRANDE', 'Crema', N'Juguetón y sociable', 24.75, '2024-06-22', 'Calle Villa El Salvador', 'EN_ADOPCION'),
    (18, 3, 18, 18, 'Rex', '2019-07-19', 'H', 'PEQUENO', 'Canela', N'Tranquilo, algo tímido', 26.0, '2024-07-23', N'Calle Breña', 'EN_ADOPCION'),
    (19, 4, 19, 19, 'Bolita', '2020-08-20', 'M', 'MEDIANO', 'Tricolor', N'Juguetón y sociable', 27.25, '2024-08-24', N'Calle Rímac', 'ADOPTADO'),
    (20, 5, 20, 20, 'Chispa', '2021-09-21', 'H', 'GRANDE', N'Marrón', N'Tranquilo, algo tímido', 28.5, '2024-09-05', 'Calle Callao', 'ADOPTADO');
SET IDENTITY_INSERT animal OFF;
GO

-- ===== Aldair Alcántara =====

-- clinicas
SET IDENTITY_INSERT clinica_veterinaria ON;
INSERT INTO clinica_veterinaria (id_clinica, nombre, direccion, distrito, telefono, correo) VALUES
    (1, N'Clínica Veterinaria San Francisco Miraflores', 'Jr. Las Mascotas 201', 'Miraflores', '015000001', 'clinica01@vetsf.pe'),
    (2, N'Clínica Veterinaria San Francisco San Isidro', 'Jr. Las Mascotas 202', 'San Isidro', '015000002', 'clinica02@vetsf.pe'),
    (3, N'Clínica Veterinaria San Francisco Surco', 'Jr. Las Mascotas 203', 'Surco', '015000003', 'clinica03@vetsf.pe'),
    (4, N'Clínica Veterinaria San Francisco La Molina', 'Jr. Las Mascotas 204', 'La Molina', '015000004', 'clinica04@vetsf.pe'),
    (5, N'Clínica Veterinaria San Francisco San Borja', 'Jr. Las Mascotas 205', 'San Borja', '015000005', 'clinica05@vetsf.pe'),
    (6, N'Clínica Veterinaria San Francisco Barranco', 'Jr. Las Mascotas 206', 'Barranco', '015000006', 'clinica06@vetsf.pe'),
    (7, N'Clínica Veterinaria San Francisco Lince', 'Jr. Las Mascotas 207', 'Lince', '015000007', 'clinica07@vetsf.pe'),
    (8, N'Clínica Veterinaria San Francisco Jesús María', 'Jr. Las Mascotas 208', N'Jesús María', '015000008', 'clinica08@vetsf.pe'),
    (9, N'Clínica Veterinaria San Francisco Pueblo Libre', 'Jr. Las Mascotas 209', 'Pueblo Libre', '015000009', 'clinica09@vetsf.pe'),
    (10, N'Clínica Veterinaria San Francisco Magdalena', 'Jr. Las Mascotas 210', 'Magdalena', '015000010', 'clinica10@vetsf.pe'),
    (11, N'Clínica Veterinaria San Francisco San Miguel', 'Jr. Las Mascotas 211', 'San Miguel', '015000011', 'clinica11@vetsf.pe'),
    (12, N'Clínica Veterinaria San Francisco Chorrillos', 'Jr. Las Mascotas 212', 'Chorrillos', '015000012', 'clinica12@vetsf.pe'),
    (13, N'Clínica Veterinaria San Francisco Los Olivos', 'Jr. Las Mascotas 213', 'Los Olivos', '015000013', 'clinica13@vetsf.pe'),
    (14, N'Clínica Veterinaria San Francisco Comas', 'Jr. Las Mascotas 214', 'Comas', '015000014', 'clinica14@vetsf.pe'),
    (15, N'Clínica Veterinaria San Francisco Ate', 'Jr. Las Mascotas 215', 'Ate', '015000015', 'clinica15@vetsf.pe'),
    (16, N'Clínica Veterinaria San Francisco San Juan de Lurigancho', 'Jr. Las Mascotas 216', 'San Juan de Lurigancho', '015000016', 'clinica16@vetsf.pe'),
    (17, N'Clínica Veterinaria San Francisco Villa El Salvador', 'Jr. Las Mascotas 217', 'Villa El Salvador', '015000017', 'clinica17@vetsf.pe'),
    (18, N'Clínica Veterinaria San Francisco Breña', 'Jr. Las Mascotas 218', N'Breña', '015000018', 'clinica18@vetsf.pe'),
    (19, N'Clínica Veterinaria San Francisco Rímac', 'Jr. Las Mascotas 219', N'Rímac', '015000019', 'clinica19@vetsf.pe'),
    (20, N'Clínica Veterinaria San Francisco Callao', 'Jr. Las Mascotas 220', 'Callao', '015000020', 'clinica20@vetsf.pe');
SET IDENTITY_INSERT clinica_veterinaria OFF;
GO

-- veterinarios
SET IDENTITY_INSERT veterinario ON;
INSERT INTO veterinario (id_veterinario, documento_identidad, nombres, apellidos, correo, telefono, numero_colegiatura) VALUES
    (1, '41003131', 'Ricardo', N'Morales Peña', 'vet01@vetsf.pe', '963000001', 'CMVP-10201'),
    (2, '41006262', 'Patricia', 'Herrera Salas', 'vet02@vetsf.pe', '963000002', 'CMVP-10202'),
    (3, '41009393', 'Alberto', N'Castro León', 'vet03@vetsf.pe', '963000003', 'CMVP-10203'),
    (4, '41012524', N'Mónica', 'Silva Ortiz', 'vet04@vetsf.pe', '963000004', 'CMVP-10204'),
    (5, '41015655', 'Hugo', 'Romero Cruz', 'vet05@vetsf.pe', '963000005', 'CMVP-10205'),
    (6, '41018786', 'Silvia', N'Navarro Ibáñez', 'vet06@vetsf.pe', '963000006', 'CMVP-10206'),
    (7, '41021917', N'Óscar', 'Ramos Aguilar', 'vet07@vetsf.pe', '963000007', 'CMVP-10207'),
    (8, '41025048', 'Liliana', N'Medina Núñez', 'vet08@vetsf.pe', '963000008', 'CMVP-10208'),
    (9, '41028179', N'Víctor', 'Espinoza Lazo', 'vet09@vetsf.pe', '963000009', 'CMVP-10209'),
    (10, '41031310', 'Teresa', N'Huertas Vílchez', 'vet10@vetsf.pe', '963000010', 'CMVP-10210'),
    (11, '41034441', 'Manuel', N'Quispe Huamán', 'vet11@vetsf.pe', '963000011', 'CMVP-10211'),
    (12, '41037572', 'Claudia', N'García Torres', 'vet12@vetsf.pe', '963000012', 'CMVP-10212'),
    (13, '41040703', 'Javier', 'Rojas Flores', 'vet13@vetsf.pe', '963000013', 'CMVP-10213'),
    (14, '41043834', 'Natalia', 'Mendoza Castillo', 'vet14@vetsf.pe', '963000014', 'CMVP-10214'),
    (15, '41046965', 'Eduardo', N'Vargas Ríos', 'vet15@vetsf.pe', '963000015', 'CMVP-10215'),
    (16, '41050096', N'Verónica', N'Chávez Paredes', 'vet16@vetsf.pe', '963000016', 'CMVP-10216'),
    (17, '41053227', 'Gustavo', N'Ramírez Soto', 'vet17@vetsf.pe', '963000017', 'CMVP-10217'),
    (18, '41056358', 'Mariela', N'Gutiérrez Vega', 'vet18@vetsf.pe', '963000018', 'CMVP-10218'),
    (19, '41059489', N'Iván', N'Sánchez Ruiz', 'vet19@vetsf.pe', '963000019', 'CMVP-10219'),
    (20, '41062620', 'Daniela', N'Díaz Cárdenas', 'vet20@vetsf.pe', '963000020', 'CMVP-10220');
SET IDENTITY_INSERT veterinario OFF;
GO

-- especialidades
SET IDENTITY_INSERT especialidad ON;
INSERT INTO especialidad (id_especialidad, nombre_especialidad, descripcion) VALUES
    (1, 'Medicina interna', N'Diagnóstico y tratamiento de enfermedades internas'),
    (2, N'Cirugía general', N'Procedimientos quirúrgicos de tejidos blandos'),
    (3, N'Dermatología', 'Enfermedades de piel y pelaje'),
    (4, N'Cardiología', N'Enfermedades del corazón'),
    (5, N'Oftalmología', 'Enfermedades oculares'),
    (6, N'Odontología', 'Salud dental'),
    (7, N'Traumatología', N'Lesiones óseas y articulares'),
    (8, N'Neurología', 'Sistema nervioso'),
    (9, N'Oncología', N'Tratamiento del cáncer'),
    (10, N'Nutrición', N'Dietas y nutrición clínica'),
    (11, N'Etología', 'Comportamiento animal'),
    (12, N'Animales exóticos', 'Aves, reptiles y roedores'),
    (13, N'Anestesiología', N'Manejo anestésico y del dolor'),
    (14, N'Imagenología', N'Rayos X y ecografía'),
    (15, 'Medicina preventiva', N'Vacunación y desparasitación'),
    (16, N'Reproducción', N'Esterilización y reproducción'),
    (17, 'Urgencias', N'Atención de emergencias'),
    (18, 'Fisioterapia', N'Rehabilitación física'),
    (19, N'Endocrinología', 'Trastornos hormonales'),
    (20, N'Laboratorio clínico', N'Análisis de muestras');
SET IDENTITY_INSERT especialidad OFF;
GO

-- convenio clinica - albergue
INSERT INTO clinica_albergue (id_clinica, id_albergue, fecha_convenio) VALUES
    (1, 1, '2024-02-01'),
    (2, 2, '2024-02-02'),
    (3, 3, '2024-02-03'),
    (4, 4, '2024-02-04'),
    (5, 5, '2024-02-05'),
    (6, 6, '2024-02-06'),
    (7, 7, '2024-02-07'),
    (8, 8, '2024-02-08'),
    (9, 9, '2024-02-09'),
    (10, 10, '2024-02-10'),
    (11, 11, '2024-02-11'),
    (12, 12, '2024-02-12'),
    (13, 13, '2024-02-13'),
    (14, 14, '2024-02-14'),
    (15, 15, '2024-02-15'),
    (16, 16, '2024-02-16'),
    (17, 17, '2024-02-17'),
    (18, 18, '2024-02-18'),
    (19, 19, '2024-02-19'),
    (20, 20, '2024-02-20');
GO

-- en que clinica trabaja cada vet
INSERT INTO veterinario_clinica (id_clinica, id_veterinario, fecha_inicio, fecha_fin) VALUES
    (1, 1, '2023-02-01', NULL),
    (2, 2, '2023-03-01', NULL),
    (3, 3, '2023-04-01', NULL),
    (4, 4, '2023-05-01', NULL),
    (5, 5, '2023-06-01', NULL),
    (6, 6, '2023-07-01', NULL),
    (7, 7, '2023-08-01', NULL),
    (8, 8, '2023-09-01', NULL),
    (9, 9, '2023-10-01', NULL),
    (10, 10, '2023-11-01', NULL),
    (11, 11, '2023-12-01', NULL),
    (12, 12, '2023-01-01', NULL),
    (13, 13, '2023-02-01', NULL),
    (14, 14, '2023-03-01', NULL),
    (15, 15, '2023-04-01', NULL),
    (16, 16, '2023-05-01', NULL),
    (17, 17, '2023-06-01', NULL),
    (18, 18, '2023-07-01', NULL),
    (19, 19, '2023-08-01', NULL),
    (20, 20, '2023-09-01', NULL);
GO

-- especialidad de cada vet
INSERT INTO veterinario_especialidad (id_veterinario, id_especialidad, fecha_acreditacion) VALUES
    (1, 1, '2022-02-10'),
    (2, 2, '2022-03-10'),
    (3, 3, '2022-04-10'),
    (4, 4, '2022-05-10'),
    (5, 5, '2022-06-10'),
    (6, 6, '2022-07-10'),
    (7, 7, '2022-08-10'),
    (8, 8, '2022-09-10'),
    (9, 9, '2022-10-10'),
    (10, 10, '2022-11-10'),
    (11, 11, '2022-12-10'),
    (12, 12, '2022-01-10'),
    (13, 13, '2022-02-10'),
    (14, 14, '2022-03-10'),
    (15, 15, '2022-04-10'),
    (16, 16, '2022-05-10'),
    (17, 17, '2022-06-10'),
    (18, 18, '2022-07-10'),
    (19, 19, '2022-08-10'),
    (20, 20, '2022-09-10');
GO

-- ===== Paulo Arana =====

-- adoptantes
SET IDENTITY_INSERT adoptante ON;
INSERT INTO adoptante (id_adoptante, documento_identidad, nombres, apellidos, correo, telefono, distrito_residencia) VALUES
    (1, '45002357', N'José', N'Chávez Paredes', 'adoptante01@gmail.com', '972000001', 'San Borja'),
    (2, '45004714', 'Elena', N'Ramírez Soto', 'adoptante02@gmail.com', '972000002', 'Barranco'),
    (3, '45007071', N'Raúl', N'Gutiérrez Vega', 'adoptante03@gmail.com', '972000003', 'Lince'),
    (4, '45009428', N'Sofía', N'Sánchez Ruiz', 'adoptante04@gmail.com', '972000004', N'Jesús María'),
    (5, '45011785', 'Diego', N'Díaz Cárdenas', 'adoptante05@gmail.com', '972000005', 'Pueblo Libre'),
    (6, '45014142', 'Valeria', N'Morales Peña', 'adoptante06@gmail.com', '972000006', 'Magdalena'),
    (7, '45016499', N'Andrés', 'Herrera Salas', 'adoptante07@gmail.com', '972000007', 'San Miguel'),
    (8, '45018856', 'Paola', N'Castro León', 'adoptante08@gmail.com', '972000008', 'Chorrillos'),
    (9, '45021213', 'Fernando', 'Silva Ortiz', 'adoptante09@gmail.com', '972000009', 'Los Olivos'),
    (10, '45023570', 'Gabriela', 'Romero Cruz', 'adoptante10@gmail.com', '972000010', 'Comas'),
    (11, '45025927', 'Luis', N'Navarro Ibáñez', 'adoptante11@gmail.com', '972000011', 'Ate'),
    (12, '45028284', N'María', 'Ramos Aguilar', 'adoptante12@gmail.com', '972000012', 'San Juan de Lurigancho'),
    (13, '45030641', 'Carlos', N'Medina Núñez', 'adoptante13@gmail.com', '972000013', 'Villa El Salvador'),
    (14, '45032998', 'Ana', 'Espinoza Lazo', 'adoptante14@gmail.com', '972000014', N'Breña'),
    (15, '45035355', 'Jorge', N'Huertas Vílchez', 'adoptante15@gmail.com', '972000015', N'Rímac'),
    (16, '45037712', N'Lucía', N'Quispe Huamán', 'adoptante16@gmail.com', '972000016', 'Callao'),
    (17, '45040069', 'Pedro', N'García Torres', 'adoptante17@gmail.com', '972000017', 'Miraflores'),
    (18, '45042426', 'Rosa', 'Rojas Flores', 'adoptante18@gmail.com', '972000018', 'San Isidro'),
    (19, '45044783', 'Miguel', 'Mendoza Castillo', 'adoptante19@gmail.com', '972000019', 'Surco'),
    (20, '45047140', 'Carmen', N'Vargas Ríos', 'adoptante20@gmail.com', '972000020', 'La Molina');
SET IDENTITY_INSERT adoptante OFF;
GO

-- solicitudes (de la 21 en adelante son readopciones)
SET IDENTITY_INSERT solicitud_adopcion ON;
INSERT INTO solicitud_adopcion (id_solicitud, id_animal, id_adoptante, id_administrador_evaluador, fecha_solicitud, estado_solicitud, motivo_solicitud, fecha_resolucion) VALUES
    (1, 1, 1, 1, '2025-01-08', 'APROBADA', 'Deseo darle un hogar responsable', '2025-01-15'),
    (2, 2, 2, 2, '2025-01-11', 'APROBADA', 'Deseo darle un hogar responsable', '2025-01-18'),
    (3, 3, 3, 3, '2025-01-14', 'APROBADA', 'Deseo darle un hogar responsable', '2025-01-21'),
    (4, 4, 4, 4, '2025-01-17', 'APROBADA', 'Deseo darle un hogar responsable', '2025-01-24'),
    (5, 5, 5, 5, '2025-01-20', 'APROBADA', 'Deseo darle un hogar responsable', '2025-01-27'),
    (6, 6, 6, 6, '2025-01-23', 'APROBADA', 'Deseo darle un hogar responsable', '2025-01-30'),
    (7, 7, 7, 7, '2025-01-26', 'APROBADA', 'Deseo darle un hogar responsable', '2025-02-02'),
    (8, 8, 8, 8, '2025-01-29', 'APROBADA', 'Deseo darle un hogar responsable', '2025-02-05'),
    (9, 9, 9, 9, '2025-02-01', 'APROBADA', 'Deseo darle un hogar responsable', '2025-02-08'),
    (10, 10, 10, 10, '2025-02-04', 'APROBADA', 'Deseo darle un hogar responsable', '2025-02-11'),
    (11, 11, 11, 11, '2025-02-07', 'APROBADA', 'Deseo darle un hogar responsable', '2025-02-14'),
    (12, 12, 12, 12, '2025-02-10', 'APROBADA', 'Deseo darle un hogar responsable', '2025-02-17'),
    (13, 13, 13, 13, '2025-02-13', 'APROBADA', 'Deseo darle un hogar responsable', '2025-02-20'),
    (14, 14, 14, 14, '2025-02-16', 'APROBADA', 'Deseo darle un hogar responsable', '2025-02-23'),
    (15, 15, 15, 15, '2025-02-19', 'APROBADA', 'Deseo darle un hogar responsable', '2025-02-26'),
    (16, 16, 16, 16, '2025-02-22', 'APROBADA', 'Deseo darle un hogar responsable', '2025-03-01'),
    (17, 17, 17, 17, '2025-02-25', 'APROBADA', 'Deseo darle un hogar responsable', '2025-03-04'),
    (18, 18, 18, 18, '2025-02-28', 'APROBADA', 'Deseo darle un hogar responsable', '2025-03-07'),
    (19, 19, 19, 19, '2025-03-03', 'APROBADA', 'Deseo darle un hogar responsable', '2025-03-10'),
    (20, 20, 20, 20, '2025-03-06', 'APROBADA', 'Deseo darle un hogar responsable', '2025-03-13'),
    (21, 1, 8, 1, '2025-09-22', 'APROBADA', 'Deseo darle un hogar responsable', '2025-09-29'),
    (22, 2, 9, 2, '2025-09-23', 'APROBADA', 'Deseo darle un hogar responsable', '2025-09-30'),
    (23, 3, 10, 3, '2025-09-24', 'APROBADA', 'Deseo darle un hogar responsable', '2025-10-01'),
    (24, 4, 11, 4, '2025-09-25', 'APROBADA', 'Deseo darle un hogar responsable', '2025-10-02'),
    (25, 5, 12, 5, '2025-09-26', 'APROBADA', 'Deseo darle un hogar responsable', '2025-10-03'),
    (26, 6, 13, 6, '2025-09-27', 'APROBADA', 'Deseo darle un hogar responsable', '2025-10-04'),
    (27, 7, 14, 7, '2025-09-28', 'APROBADA', 'Deseo darle un hogar responsable', '2025-10-05'),
    (28, 8, 15, 8, '2025-09-29', 'APROBADA', 'Deseo darle un hogar responsable', '2025-10-06'),
    (29, 9, 16, 9, '2025-09-30', 'APROBADA', 'Deseo darle un hogar responsable', '2025-10-07'),
    (30, 10, 17, 10, '2025-10-01', 'APROBADA', 'Deseo darle un hogar responsable', '2025-10-08');
SET IDENTITY_INSERT solicitud_adopcion OFF;
GO

-- adopciones, las primeras 18 se devolvieron o revocaron
SET IDENTITY_INSERT adopcion ON;
INSERT INTO adopcion (id_adopcion, id_solicitud, id_animal, fecha_adopcion, fecha_entrega, numero_contrato, estado_adopcion) VALUES
    (1, 1, 1, '2025-01-15', '2025-01-18', 'CT-2025-0001', 'DEVUELTA'),
    (2, 2, 2, '2025-01-18', '2025-01-21', 'CT-2025-0002', 'REVOCADA'),
    (3, 3, 3, '2025-01-21', '2025-01-24', 'CT-2025-0003', 'DEVUELTA'),
    (4, 4, 4, '2025-01-24', '2025-01-27', 'CT-2025-0004', 'REVOCADA'),
    (5, 5, 5, '2025-01-27', '2025-01-30', 'CT-2025-0005', 'DEVUELTA'),
    (6, 6, 6, '2025-01-30', '2025-02-02', 'CT-2025-0006', 'REVOCADA'),
    (7, 7, 7, '2025-02-02', '2025-02-05', 'CT-2025-0007', 'DEVUELTA'),
    (8, 8, 8, '2025-02-05', '2025-02-08', 'CT-2025-0008', 'REVOCADA'),
    (9, 9, 9, '2025-02-08', '2025-02-11', 'CT-2025-0009', 'DEVUELTA'),
    (10, 10, 10, '2025-02-11', '2025-02-14', 'CT-2025-0010', 'REVOCADA'),
    (11, 11, 11, '2025-02-14', '2025-02-17', 'CT-2025-0011', 'DEVUELTA'),
    (12, 12, 12, '2025-02-17', '2025-02-20', 'CT-2025-0012', 'REVOCADA'),
    (13, 13, 13, '2025-02-20', '2025-02-23', 'CT-2025-0013', 'DEVUELTA'),
    (14, 14, 14, '2025-02-23', '2025-02-26', 'CT-2025-0014', 'REVOCADA'),
    (15, 15, 15, '2025-02-26', '2025-03-01', 'CT-2025-0015', 'DEVUELTA'),
    (16, 16, 16, '2025-03-01', '2025-03-04', 'CT-2025-0016', 'REVOCADA'),
    (17, 17, 17, '2025-03-04', '2025-03-07', 'CT-2025-0017', 'DEVUELTA'),
    (18, 18, 18, '2025-03-07', '2025-03-10', 'CT-2025-0018', 'REVOCADA'),
    (19, 19, 19, '2025-03-10', '2025-03-13', 'CT-2025-0019', 'VIGENTE'),
    (20, 20, 20, '2025-03-13', '2025-03-16', 'CT-2025-0020', 'VIGENTE'),
    (21, 21, 1, '2025-09-29', '2025-10-02', 'CT-2025-0021', 'VIGENTE'),
    (22, 22, 2, '2025-09-30', '2025-10-03', 'CT-2025-0022', 'VIGENTE'),
    (23, 23, 3, '2025-10-01', '2025-10-04', 'CT-2025-0023', 'VIGENTE'),
    (24, 24, 4, '2025-10-02', '2025-10-05', 'CT-2025-0024', 'VIGENTE'),
    (25, 25, 5, '2025-10-03', '2025-10-06', 'CT-2025-0025', 'VIGENTE'),
    (26, 26, 6, '2025-10-04', '2025-10-07', 'CT-2025-0026', 'VIGENTE'),
    (27, 27, 7, '2025-10-05', '2025-10-08', 'CT-2025-0027', 'VIGENTE'),
    (28, 28, 8, '2025-10-06', '2025-10-09', 'CT-2025-0028', 'VIGENTE'),
    (29, 29, 9, '2025-10-07', '2025-10-10', 'CT-2025-0029', 'VIGENTE'),
    (30, 30, 10, '2025-10-08', '2025-10-11', 'CT-2025-0030', 'VIGENTE');
SET IDENTITY_INSERT adopcion OFF;
GO

-- seguimientos, los ultimos aun no se completan
SET IDENTITY_INSERT seguimiento_post_adopcion ON;
INSERT INTO seguimiento_post_adopcion (id_seguimiento, id_adopcion, fecha_programada, fecha_reporte, estado_seguimiento, estado_salud, puntaje_bienestar, observaciones, id_documento_mongo) VALUES
    (1, 1, '2025-02-17', '2025-02-19', 'COMPLETADO', 'BUENO', 4, 'Mascota adaptada al nuevo hogar', '66a000000000000000000001'),
    (2, 2, '2025-02-20', '2025-02-22', 'COMPLETADO', 'REGULAR', 5, 'Mascota adaptada al nuevo hogar', '66a000000000000000000002'),
    (3, 3, '2025-02-23', '2025-02-25', 'COMPLETADO', 'BUENO', 3, 'Mascota adaptada al nuevo hogar', '66a000000000000000000003'),
    (4, 4, '2025-02-26', '2025-02-28', 'COMPLETADO', 'EXCELENTE', 4, 'Mascota adaptada al nuevo hogar', '66a000000000000000000004'),
    (5, 5, '2025-03-01', '2025-03-03', 'COMPLETADO', 'EXCELENTE', 5, 'Mascota adaptada al nuevo hogar', '66a000000000000000000005'),
    (6, 6, '2025-03-04', '2025-03-06', 'COMPLETADO', 'BUENO', 3, 'Mascota adaptada al nuevo hogar', '66a000000000000000000006'),
    (7, 7, '2025-03-07', '2025-03-09', 'COMPLETADO', 'REGULAR', 4, 'Mascota adaptada al nuevo hogar', '66a000000000000000000007'),
    (8, 8, '2025-03-10', '2025-03-12', 'COMPLETADO', 'BUENO', 5, 'Mascota adaptada al nuevo hogar', '66a000000000000000000008'),
    (9, 9, '2025-03-13', '2025-03-15', 'COMPLETADO', 'EXCELENTE', 3, 'Mascota adaptada al nuevo hogar', '66a000000000000000000009'),
    (10, 10, '2025-03-16', '2025-03-18', 'COMPLETADO', 'EXCELENTE', 4, 'Mascota adaptada al nuevo hogar', '66a000000000000000000010'),
    (11, 11, '2025-03-19', '2025-03-21', 'COMPLETADO', 'BUENO', 5, 'Mascota adaptada al nuevo hogar', '66a000000000000000000011'),
    (12, 12, '2025-03-22', '2025-03-24', 'COMPLETADO', 'REGULAR', 3, 'Mascota adaptada al nuevo hogar', '66a000000000000000000012'),
    (13, 13, '2025-03-25', '2025-03-27', 'COMPLETADO', 'BUENO', 4, 'Mascota adaptada al nuevo hogar', '66a000000000000000000013'),
    (14, 14, '2025-03-28', '2025-03-30', 'COMPLETADO', 'EXCELENTE', 5, 'Mascota adaptada al nuevo hogar', '66a000000000000000000014'),
    (15, 15, '2025-03-31', '2025-04-02', 'COMPLETADO', 'EXCELENTE', 3, 'Mascota adaptada al nuevo hogar', '66a000000000000000000015'),
    (16, 16, '2025-04-03', '2025-04-05', 'COMPLETADO', 'BUENO', 4, 'Mascota adaptada al nuevo hogar', '66a000000000000000000016'),
    (17, 17, '2025-04-06', '2025-04-08', 'COMPLETADO', 'REGULAR', 5, 'Mascota adaptada al nuevo hogar', '66a000000000000000000017'),
    (18, 18, '2025-04-09', '2025-04-11', 'COMPLETADO', 'BUENO', 3, 'Mascota adaptada al nuevo hogar', '66a000000000000000000018'),
    (19, 19, '2025-04-12', '2025-04-14', 'COMPLETADO', 'EXCELENTE', 4, 'Mascota adaptada al nuevo hogar', '66a000000000000000000019'),
    (20, 20, '2025-04-15', '2025-04-17', 'COMPLETADO', 'EXCELENTE', 5, 'Mascota adaptada al nuevo hogar', '66a000000000000000000020'),
    (21, 21, '2025-11-01', '2025-11-03', 'COMPLETADO', 'BUENO', 3, 'Mascota adaptada al nuevo hogar', '66a000000000000000000021'),
    (22, 22, '2025-11-02', '2025-11-04', 'COMPLETADO', 'REGULAR', 4, 'Mascota adaptada al nuevo hogar', '66a000000000000000000022'),
    (23, 23, '2025-11-03', '2025-11-05', 'COMPLETADO', 'BUENO', 5, 'Mascota adaptada al nuevo hogar', '66a000000000000000000023'),
    (24, 24, '2025-11-04', '2025-11-06', 'COMPLETADO', 'EXCELENTE', 3, 'Mascota adaptada al nuevo hogar', '66a000000000000000000024'),
    (25, 25, '2025-11-05', NULL, 'VENCIDO', NULL, NULL, N'Adoptante no respondió', NULL),
    (26, 26, '2025-11-06', NULL, 'VENCIDO', NULL, NULL, N'Adoptante no respondió', NULL),
    (27, 27, '2025-11-07', NULL, 'VENCIDO', NULL, NULL, N'Adoptante no respondió', NULL),
    (28, 28, '2025-11-08', NULL, 'PENDIENTE', NULL, NULL, NULL, NULL),
    (29, 29, '2025-11-09', NULL, 'PENDIENTE', NULL, NULL, NULL, NULL),
    (30, 30, '2025-11-10', NULL, 'PENDIENTE', NULL, NULL, NULL, NULL);
SET IDENTITY_INSERT seguimiento_post_adopcion OFF;
GO

-- ===== Erick Ticlla =====

-- atenciones
SET IDENTITY_INSERT atencion_veterinaria ON;
INSERT INTO atencion_veterinaria (id_atencion, id_animal, id_clinica, id_veterinario, fecha_atencion, motivo_atencion, peso_kg, id_documento_mongo) VALUES
    (1, 1, 1, 1, '2024-03-10', N'Vacunación anual', 4.9, '77b000000000000000000001'),
    (2, 2, 2, 2, '2024-03-19', N'Desparasitación', 5.8, '77b000000000000000000002'),
    (3, 3, 3, 3, '2024-03-28', N'Esterilización', 6.7, '77b000000000000000000003'),
    (4, 4, 4, 4, '2024-04-06', 'Herida en pata', 7.6, '77b000000000000000000004'),
    (5, 5, 5, 5, '2024-04-15', 'Problema digestivo', 8.5, '77b000000000000000000005'),
    (6, 6, 6, 6, '2024-04-24', N'Revisión dental', 9.4, '77b000000000000000000006'),
    (7, 7, 7, 7, '2024-05-03', 'Dermatitis', 10.3, '77b000000000000000000007'),
    (8, 8, 8, 8, '2024-05-12', 'Control general', 11.2, '77b000000000000000000008'),
    (9, 9, 9, 9, '2024-05-21', N'Vacunación anual', 12.1, '77b000000000000000000009'),
    (10, 10, 10, 10, '2024-05-30', N'Desparasitación', 13.0, '77b000000000000000000010'),
    (11, 11, 11, 11, '2024-06-08', N'Esterilización', 13.9, '77b000000000000000000011'),
    (12, 12, 12, 12, '2024-06-17', 'Herida en pata', 14.8, '77b000000000000000000012'),
    (13, 13, 13, 13, '2024-06-26', 'Problema digestivo', 15.7, '77b000000000000000000013'),
    (14, 14, 14, 14, '2024-07-05', N'Revisión dental', 16.6, '77b000000000000000000014'),
    (15, 15, 15, 15, '2024-07-14', 'Dermatitis', 17.5, '77b000000000000000000015'),
    (16, 16, 16, 16, '2024-07-23', 'Control general', 18.4, '77b000000000000000000016'),
    (17, 17, 17, 17, '2024-08-01', N'Vacunación anual', 19.3, '77b000000000000000000017'),
    (18, 18, 18, 18, '2024-08-10', N'Desparasitación', 20.2, '77b000000000000000000018'),
    (19, 19, 19, 19, '2024-08-19', N'Esterilización', 21.1, '77b000000000000000000019'),
    (20, 20, 20, 20, '2024-08-28', 'Herida en pata', 22.0, '77b000000000000000000020'),
    (21, 1, 1, 1, '2024-09-06', 'Problema digestivo', 22.9, '77b000000000000000000021'),
    (22, 2, 2, 2, '2024-09-15', N'Revisión dental', 23.8, '77b000000000000000000022'),
    (23, 3, 3, 3, '2024-09-24', 'Dermatitis', 24.7, '77b000000000000000000023'),
    (24, 4, 4, 4, '2024-10-03', 'Control general', 25.6, '77b000000000000000000024'),
    (25, 5, 5, 5, '2024-10-12', N'Vacunación anual', 26.5, '77b000000000000000000025'),
    (26, 6, 6, 6, '2024-10-21', N'Desparasitación', 27.4, '77b000000000000000000026'),
    (27, 7, 7, 7, '2024-10-30', N'Esterilización', 28.3, '77b000000000000000000027'),
    (28, 8, 8, 8, '2024-11-08', 'Herida en pata', 29.2, '77b000000000000000000028'),
    (29, 9, 9, 9, '2024-11-17', 'Problema digestivo', 30.1, '77b000000000000000000029'),
    (30, 10, 10, 10, '2024-11-26', N'Revisión dental', 31.0, '77b000000000000000000030');
SET IDENTITY_INSERT atencion_veterinaria OFF;
GO

-- diagnosticos
SET IDENTITY_INSERT diagnostico ON;
INSERT INTO diagnostico (id_diagnostico, id_atencion, descripcion, fecha_diagnostico, observaciones) VALUES
    (1, 1, 'Requiere refuerzo de vacuna', '2024-03-10', N'Seguimiento según indicaciones'),
    (2, 2, N'Parásitos intestinales', '2024-03-19', N'Seguimiento según indicaciones'),
    (3, 3, N'Apto para esterilización', '2024-03-28', NULL),
    (4, 4, N'Laceración leve', '2024-04-06', N'Seguimiento según indicaciones'),
    (5, 5, 'Gastroenteritis', '2024-04-15', N'Seguimiento según indicaciones'),
    (6, 6, 'Sarro dental', '2024-04-24', NULL),
    (7, 7, N'Dermatitis alérgica', '2024-05-03', N'Seguimiento según indicaciones'),
    (8, 8, 'Animal sano', '2024-05-12', N'Seguimiento según indicaciones'),
    (9, 9, 'Requiere refuerzo de vacuna', '2024-05-21', NULL),
    (10, 10, N'Parásitos intestinales', '2024-05-30', N'Seguimiento según indicaciones'),
    (11, 11, N'Apto para esterilización', '2024-06-08', N'Seguimiento según indicaciones'),
    (12, 12, N'Laceración leve', '2024-06-17', NULL),
    (13, 13, 'Gastroenteritis', '2024-06-26', N'Seguimiento según indicaciones'),
    (14, 14, 'Sarro dental', '2024-07-05', N'Seguimiento según indicaciones'),
    (15, 15, N'Dermatitis alérgica', '2024-07-14', NULL),
    (16, 16, 'Animal sano', '2024-07-23', N'Seguimiento según indicaciones'),
    (17, 17, 'Requiere refuerzo de vacuna', '2024-08-01', N'Seguimiento según indicaciones'),
    (18, 18, N'Parásitos intestinales', '2024-08-10', NULL),
    (19, 19, N'Apto para esterilización', '2024-08-19', N'Seguimiento según indicaciones'),
    (20, 20, N'Laceración leve', '2024-08-28', N'Seguimiento según indicaciones'),
    (21, 21, 'Gastroenteritis', '2024-09-06', NULL),
    (22, 22, 'Sarro dental', '2024-09-15', N'Seguimiento según indicaciones'),
    (23, 23, N'Dermatitis alérgica', '2024-09-24', N'Seguimiento según indicaciones'),
    (24, 24, 'Animal sano', '2024-10-03', NULL),
    (25, 25, 'Requiere refuerzo de vacuna', '2024-10-12', N'Seguimiento según indicaciones'),
    (26, 26, N'Parásitos intestinales', '2024-10-21', N'Seguimiento según indicaciones'),
    (27, 27, N'Apto para esterilización', '2024-10-30', NULL),
    (28, 28, N'Laceración leve', '2024-11-08', N'Seguimiento según indicaciones'),
    (29, 29, 'Gastroenteritis', '2024-11-17', N'Seguimiento según indicaciones'),
    (30, 30, 'Sarro dental', '2024-11-26', NULL);
SET IDENTITY_INSERT diagnostico OFF;
GO

-- tratamientos
SET IDENTITY_INSERT tratamiento ON;
INSERT INTO tratamiento (id_tratamiento, id_diagnostico, tipo_tratamiento, medicamento, motivo, indicaciones, fecha_inicio, fecha_fin, fecha_proximo_control) VALUES
    (1, 1, 'VACUNA', N'Vacuna séxtuple', 'Requiere refuerzo de vacuna', 'Seguir indicaciones del veterinario', '2024-03-10', '2024-03-17', '2024-04-09'),
    (2, 2, 'DESPARASITACION', 'Albendazol', N'Parásitos intestinales', 'Seguir indicaciones del veterinario', '2024-03-19', '2024-03-26', '2024-04-18'),
    (3, 3, 'ESTERILIZACION', NULL, N'Apto para esterilización', 'Seguir indicaciones del veterinario', '2024-03-28', '2024-04-04', '2024-04-27'),
    (4, 4, 'MEDICACION', 'Amoxicilina', N'Laceración leve', 'Seguir indicaciones del veterinario', '2024-04-06', '2024-04-13', '2024-05-06'),
    (5, 5, 'MEDICACION', 'Metronidazol', 'Gastroenteritis', 'Seguir indicaciones del veterinario', '2024-04-15', '2024-04-22', '2024-05-15'),
    (6, 6, 'OTRO', NULL, 'Sarro dental', 'Seguir indicaciones del veterinario', '2024-04-24', '2024-05-01', '2024-05-24'),
    (7, 7, 'MEDICACION', 'Prednisolona', N'Dermatitis alérgica', 'Seguir indicaciones del veterinario', '2024-05-03', '2024-05-10', '2024-06-02'),
    (8, 8, 'OTRO', NULL, 'Animal sano', 'Seguir indicaciones del veterinario', '2024-05-12', '2024-05-19', '2024-06-11'),
    (9, 9, 'VACUNA', N'Vacuna séxtuple', 'Requiere refuerzo de vacuna', 'Seguir indicaciones del veterinario', '2024-05-21', '2024-05-28', '2024-06-20'),
    (10, 10, 'DESPARASITACION', 'Albendazol', N'Parásitos intestinales', 'Seguir indicaciones del veterinario', '2024-05-30', '2024-06-06', '2024-06-29'),
    (11, 11, 'ESTERILIZACION', NULL, N'Apto para esterilización', 'Seguir indicaciones del veterinario', '2024-06-08', '2024-06-15', '2024-07-08'),
    (12, 12, 'MEDICACION', 'Amoxicilina', N'Laceración leve', 'Seguir indicaciones del veterinario', '2024-06-17', '2024-06-24', '2024-07-17'),
    (13, 13, 'MEDICACION', 'Metronidazol', 'Gastroenteritis', 'Seguir indicaciones del veterinario', '2024-06-26', '2024-07-03', '2024-07-26'),
    (14, 14, 'OTRO', NULL, 'Sarro dental', 'Seguir indicaciones del veterinario', '2024-07-05', '2024-07-12', '2024-08-04'),
    (15, 15, 'MEDICACION', 'Prednisolona', N'Dermatitis alérgica', 'Seguir indicaciones del veterinario', '2024-07-14', '2024-07-21', '2024-08-13'),
    (16, 16, 'OTRO', NULL, 'Animal sano', 'Seguir indicaciones del veterinario', '2024-07-23', '2024-07-30', '2024-08-22'),
    (17, 17, 'VACUNA', N'Vacuna séxtuple', 'Requiere refuerzo de vacuna', 'Seguir indicaciones del veterinario', '2024-08-01', '2024-08-08', '2024-08-31'),
    (18, 18, 'DESPARASITACION', 'Albendazol', N'Parásitos intestinales', 'Seguir indicaciones del veterinario', '2024-08-10', '2024-08-17', '2024-09-09'),
    (19, 19, 'ESTERILIZACION', NULL, N'Apto para esterilización', 'Seguir indicaciones del veterinario', '2024-08-19', '2024-08-26', '2024-09-18'),
    (20, 20, 'MEDICACION', 'Amoxicilina', N'Laceración leve', 'Seguir indicaciones del veterinario', '2024-08-28', '2024-09-04', '2024-09-27'),
    (21, 21, 'MEDICACION', 'Metronidazol', 'Gastroenteritis', 'Seguir indicaciones del veterinario', '2024-09-06', '2024-09-13', '2024-10-06'),
    (22, 22, 'OTRO', NULL, 'Sarro dental', 'Seguir indicaciones del veterinario', '2024-09-15', '2024-09-22', '2024-10-15'),
    (23, 23, 'MEDICACION', 'Prednisolona', N'Dermatitis alérgica', 'Seguir indicaciones del veterinario', '2024-09-24', '2024-10-01', '2024-10-24'),
    (24, 24, 'OTRO', NULL, 'Animal sano', 'Seguir indicaciones del veterinario', '2024-10-03', '2024-10-10', '2024-11-02'),
    (25, 25, 'VACUNA', N'Vacuna séxtuple', 'Requiere refuerzo de vacuna', 'Seguir indicaciones del veterinario', '2024-10-12', '2024-10-19', '2024-11-11'),
    (26, 26, 'DESPARASITACION', 'Albendazol', N'Parásitos intestinales', 'Seguir indicaciones del veterinario', '2024-10-21', '2024-10-28', '2024-11-20'),
    (27, 27, 'ESTERILIZACION', NULL, N'Apto para esterilización', 'Seguir indicaciones del veterinario', '2024-10-30', '2024-11-06', '2024-11-29'),
    (28, 28, 'MEDICACION', 'Amoxicilina', N'Laceración leve', 'Seguir indicaciones del veterinario', '2024-11-08', '2024-11-15', '2024-12-08'),
    (29, 29, 'MEDICACION', 'Metronidazol', 'Gastroenteritis', 'Seguir indicaciones del veterinario', '2024-11-17', '2024-11-24', '2024-12-17'),
    (30, 30, 'OTRO', NULL, 'Sarro dental', 'Seguir indicaciones del veterinario', '2024-11-26', '2024-12-03', '2024-12-26');
SET IDENTITY_INSERT tratamiento OFF;
GO

-- alertas: 1-15 salen de un tratamiento y van al admin,
-- 16-30 salen de un seguimiento y van al adoptante (por eso los NULL)
SET IDENTITY_INSERT alerta ON;
INSERT INTO alerta (id_alerta, id_tratamiento, id_seguimiento, id_adoptante, id_administrador, tipo_alerta, canal, mensaje, fecha_programada, fecha_envio, estado_alerta) VALUES
    (1, 1, NULL, NULL, 1, 'VACUNACION', 'SISTEMA', 'Control programado para el animal Firulais', '2024-04-08T08:00:00', '2024-04-08T08:05:00', 'ATENDIDA'),
    (2, 2, NULL, NULL, 2, 'CONTROL_MEDICO', 'EMAIL', 'Control programado para el animal Michi', '2024-04-17T08:00:00', '2024-04-17T08:05:00', 'ATENDIDA'),
    (3, 3, NULL, NULL, 3, 'CONTROL_MEDICO', 'SISTEMA', 'Control programado para el animal Rocky', '2024-04-26T08:00:00', '2024-04-26T08:05:00', 'ENVIADA'),
    (4, 4, NULL, NULL, 4, 'CONTROL_MEDICO', 'EMAIL', 'Control programado para el animal Luna', '2024-05-05T08:00:00', '2024-05-05T08:05:00', 'ATENDIDA'),
    (5, 5, NULL, NULL, 5, 'CONTROL_MEDICO', 'SISTEMA', 'Control programado para el animal Max', '2024-05-14T08:00:00', '2024-05-14T08:05:00', 'ATENDIDA'),
    (6, 6, NULL, NULL, 6, 'CONTROL_MEDICO', 'EMAIL', 'Control programado para el animal Nala', '2024-05-23T08:00:00', '2024-05-23T08:05:00', 'ENVIADA'),
    (7, 7, NULL, NULL, 7, 'CONTROL_MEDICO', 'SISTEMA', 'Control programado para el animal Toby', '2024-06-01T08:00:00', '2024-06-01T08:05:00', 'ATENDIDA'),
    (8, 8, NULL, NULL, 8, 'CONTROL_MEDICO', 'EMAIL', 'Control programado para el animal Kira', '2024-06-10T08:00:00', '2024-06-10T08:05:00', 'ATENDIDA'),
    (9, 9, NULL, NULL, 9, 'VACUNACION', 'SISTEMA', 'Control programado para el animal Bruno', '2024-06-19T08:00:00', '2024-06-19T08:05:00', 'ENVIADA'),
    (10, 10, NULL, NULL, 10, 'CONTROL_MEDICO', 'EMAIL', 'Control programado para el animal Mia', '2024-06-28T08:00:00', '2024-06-28T08:05:00', 'ATENDIDA'),
    (11, 11, NULL, NULL, 11, 'CONTROL_MEDICO', 'SISTEMA', 'Control programado para el animal Coco', '2024-07-07T08:00:00', '2024-07-07T08:05:00', 'ATENDIDA'),
    (12, 12, NULL, NULL, 12, 'CONTROL_MEDICO', 'EMAIL', 'Control programado para el animal Simba', '2024-07-16T08:00:00', '2024-07-16T08:05:00', 'ENVIADA'),
    (13, 13, NULL, NULL, 13, 'CONTROL_MEDICO', 'SISTEMA', 'Control programado para el animal Lola', '2024-07-25T08:00:00', '2024-07-25T08:05:00', 'ATENDIDA'),
    (14, 14, NULL, NULL, 14, 'CONTROL_MEDICO', 'EMAIL', 'Control programado para el animal Thor', '2024-08-03T08:00:00', '2024-08-03T08:05:00', 'ATENDIDA'),
    (15, 15, NULL, NULL, 15, 'CONTROL_MEDICO', 'SISTEMA', 'Control programado para el animal Canela', '2024-08-12T08:00:00', '2024-08-12T08:05:00', 'ENVIADA'),
    (16, NULL, 16, 16, NULL, 'SEGUIMIENTO_POST_ADOPCION', 'EMAIL', 'Recuerde completar el seguimiento de su mascota adoptada', '2025-04-01T09:00:00', '2025-04-01T09:01:00', 'ENVIADA'),
    (17, NULL, 17, 17, NULL, 'SEGUIMIENTO_POST_ADOPCION', 'WHATSAPP', 'Recuerde completar el seguimiento de su mascota adoptada', '2025-04-04T09:00:00', '2025-04-04T09:01:00', 'ENVIADA'),
    (18, NULL, 18, 18, NULL, 'SEGUIMIENTO_POST_ADOPCION', 'EMAIL', 'Recuerde completar el seguimiento de su mascota adoptada', '2025-04-07T09:00:00', '2025-04-07T09:01:00', 'ENVIADA'),
    (19, NULL, 19, 19, NULL, 'SEGUIMIENTO_POST_ADOPCION', 'WHATSAPP', 'Recuerde completar el seguimiento de su mascota adoptada', '2025-04-10T09:00:00', '2025-04-10T09:01:00', 'ENVIADA'),
    (20, NULL, 20, 20, NULL, 'SEGUIMIENTO_POST_ADOPCION', 'EMAIL', 'Recuerde completar el seguimiento de su mascota adoptada', '2025-04-13T09:00:00', '2025-04-13T09:01:00', 'ENVIADA'),
    (21, NULL, 21, 8, NULL, 'SEGUIMIENTO_POST_ADOPCION', 'WHATSAPP', 'Recuerde completar el seguimiento de su mascota adoptada', '2025-10-30T09:00:00', '2025-10-30T09:01:00', 'ENVIADA'),
    (22, NULL, 22, 9, NULL, 'SEGUIMIENTO_POST_ADOPCION', 'EMAIL', 'Recuerde completar el seguimiento de su mascota adoptada', '2025-10-31T09:00:00', '2025-10-31T09:01:00', 'ENVIADA'),
    (23, NULL, 23, 10, NULL, 'SEGUIMIENTO_POST_ADOPCION', 'WHATSAPP', 'Recuerde completar el seguimiento de su mascota adoptada', '2025-11-01T09:00:00', '2025-11-01T09:01:00', 'ENVIADA'),
    (24, NULL, 24, 11, NULL, 'SEGUIMIENTO_POST_ADOPCION', 'EMAIL', 'Recuerde completar el seguimiento de su mascota adoptada', '2025-11-02T09:00:00', '2025-11-02T09:01:00', 'ENVIADA'),
    (25, NULL, 25, 12, NULL, 'SEGUIMIENTO_POST_ADOPCION', 'WHATSAPP', 'Recuerde completar el seguimiento de su mascota adoptada', '2025-11-03T09:00:00', '2025-11-03T09:01:00', 'ENVIADA'),
    (26, NULL, 26, 13, NULL, 'SEGUIMIENTO_POST_ADOPCION', 'EMAIL', 'Recuerde completar el seguimiento de su mascota adoptada', '2025-11-04T09:00:00', '2025-11-04T09:01:00', 'ENVIADA'),
    (27, NULL, 27, 14, NULL, 'SEGUIMIENTO_POST_ADOPCION', 'WHATSAPP', 'Recuerde completar el seguimiento de su mascota adoptada', '2025-11-05T09:00:00', '2025-11-05T09:01:00', 'ENVIADA'),
    (28, NULL, 28, 15, NULL, 'SEGUIMIENTO_POST_ADOPCION', 'EMAIL', 'Recuerde completar el seguimiento de su mascota adoptada', '2025-11-06T09:00:00', NULL, 'PENDIENTE'),
    (29, NULL, 29, 16, NULL, 'SEGUIMIENTO_POST_ADOPCION', 'WHATSAPP', 'Recuerde completar el seguimiento de su mascota adoptada', '2025-11-07T09:00:00', NULL, 'PENDIENTE'),
    (30, NULL, 30, 17, NULL, 'SEGUIMIENTO_POST_ADOPCION', 'EMAIL', 'Recuerde completar el seguimiento de su mascota adoptada', '2025-11-08T09:00:00', NULL, 'PENDIENTE');
SET IDENTITY_INSERT alerta OFF;
GO

-- ===== Luis Cruz =====

-- donantes (cada 4 es empresa)
SET IDENTITY_INSERT donante ON;
INSERT INTO donante (id_donante, tipo_donante, documento_identidad, nombre, correo, telefono) VALUES
    (1, 'PERSONA', '48004321', N'Óscar Mendoza Castillo', 'donante01@hotmail.com', '954000001'),
    (2, 'PERSONA', '48008642', N'Liliana Vargas Ríos', 'donante02@hotmail.com', '954000002'),
    (3, 'PERSONA', '48012963', N'Víctor Chávez Paredes', 'donante03@hotmail.com', '954000003'),
    (4, 'EMPRESA', '20500004936', 'Empresa Solidaria 4 S.A.C.', 'rse04@empresa4.com.pe', '016000004'),
    (5, 'PERSONA', '48021605', N'Manuel Gutiérrez Vega', 'donante05@hotmail.com', '954000005'),
    (6, 'PERSONA', '48025926', N'Claudia Sánchez Ruiz', 'donante06@hotmail.com', '954000006'),
    (7, 'PERSONA', '48030247', N'Javier Díaz Cárdenas', 'donante07@hotmail.com', '954000007'),
    (8, 'EMPRESA', '20500009872', 'Empresa Solidaria 8 S.A.C.', 'rse08@empresa8.com.pe', '016000008'),
    (9, 'PERSONA', '48038889', 'Eduardo Herrera Salas', 'donante09@hotmail.com', '954000009'),
    (10, 'PERSONA', '48043210', N'Verónica Castro León', 'donante10@hotmail.com', '954000010'),
    (11, 'PERSONA', '48047531', 'Gustavo Silva Ortiz', 'donante11@hotmail.com', '954000011'),
    (12, 'EMPRESA', '20500014808', 'Empresa Solidaria 12 S.A.C.', 'rse12@empresa12.com.pe', '016000012'),
    (13, 'PERSONA', '48056173', N'Iván Navarro Ibáñez', 'donante13@hotmail.com', '954000013'),
    (14, 'PERSONA', '48060494', 'Daniela Ramos Aguilar', 'donante14@hotmail.com', '954000014'),
    (15, 'PERSONA', '48064815', N'Ricardo Medina Núñez', 'donante15@hotmail.com', '954000015'),
    (16, 'EMPRESA', '20500019744', 'Empresa Solidaria 16 S.A.C.', 'rse16@empresa16.com.pe', '016000016'),
    (17, 'PERSONA', '48073457', N'Alberto Huertas Vílchez', 'donante17@hotmail.com', '954000017'),
    (18, 'PERSONA', '48077778', N'Mónica Quispe Huamán', 'donante18@hotmail.com', '954000018'),
    (19, 'PERSONA', '48082099', N'Hugo García Torres', 'donante19@hotmail.com', '954000019'),
    (20, 'EMPRESA', '20500024680', 'Empresa Solidaria 20 S.A.C.', 'rse20@empresa20.com.pe', '016000020');
SET IDENTITY_INSERT donante OFF;
GO

-- comprobantes: recibos de donaciones y facturas/boletas de gastos
SET IDENTITY_INSERT comprobante ON;
INSERT INTO comprobante (id_comprobante, tipo_comprobante, numero_comprobante, fecha_emision, monto, archivo_url) VALUES
    (1, 'RECIBO', 'R001-000001', '2025-02-10', 75.0, 'https://storage.huellitas.pe/recibos/R001-000001.pdf'),
    (2, 'RECIBO', 'R001-000002', '2025-03-10', 100.0, 'https://storage.huellitas.pe/recibos/R001-000002.pdf'),
    (3, 'RECIBO', 'R001-000003', '2025-04-10', 125.0, 'https://storage.huellitas.pe/recibos/R001-000003.pdf'),
    (4, 'RECIBO', 'R001-000004', '2025-05-10', 150.0, 'https://storage.huellitas.pe/recibos/R001-000004.pdf'),
    (5, 'RECIBO', 'R001-000005', '2025-06-10', 175.0, 'https://storage.huellitas.pe/recibos/R001-000005.pdf'),
    (6, 'RECIBO', 'R001-000006', '2025-07-10', 200.0, 'https://storage.huellitas.pe/recibos/R001-000006.pdf'),
    (7, 'RECIBO', 'R001-000007', '2025-08-10', 225.0, 'https://storage.huellitas.pe/recibos/R001-000007.pdf'),
    (8, 'RECIBO', 'R001-000008', '2025-09-10', 250.0, 'https://storage.huellitas.pe/recibos/R001-000008.pdf'),
    (9, 'RECIBO', 'R001-000009', '2025-10-10', 275.0, 'https://storage.huellitas.pe/recibos/R001-000009.pdf'),
    (10, 'RECIBO', 'R001-000010', '2025-11-10', 300.0, 'https://storage.huellitas.pe/recibos/R001-000010.pdf'),
    (11, 'RECIBO', 'R001-000011', '2025-12-10', 325.0, 'https://storage.huellitas.pe/recibos/R001-000011.pdf'),
    (12, 'RECIBO', 'R001-000012', '2025-01-10', 350.0, 'https://storage.huellitas.pe/recibos/R001-000012.pdf'),
    (13, 'RECIBO', 'R001-000013', '2025-02-10', 375.0, 'https://storage.huellitas.pe/recibos/R001-000013.pdf'),
    (14, 'RECIBO', 'R001-000014', '2025-03-10', 400.0, 'https://storage.huellitas.pe/recibos/R001-000014.pdf'),
    (15, 'RECIBO', 'R001-000015', '2025-04-10', 425.0, 'https://storage.huellitas.pe/recibos/R001-000015.pdf'),
    (16, 'FACTURA', 'F001-000001', '2025-02-15', 230.5, NULL),
    (17, 'BOLETA', 'B001-000002', '2025-03-15', 324.5, NULL),
    (18, 'FACTURA', 'F001-000003', '2025-04-15', 418.5, NULL),
    (19, 'BOLETA', 'B001-000004', '2025-05-15', 512.5, NULL),
    (20, 'FACTURA', 'F001-000005', '2025-06-15', 606.5, NULL),
    (21, 'BOLETA', 'B001-000006', '2025-07-15', 700.5, NULL),
    (22, 'FACTURA', 'F001-000007', '2025-08-15', 794.5, NULL),
    (23, 'BOLETA', 'B001-000008', '2025-09-15', 888.5, NULL),
    (24, 'FACTURA', 'F001-000009', '2025-10-15', 982.5, NULL),
    (25, 'BOLETA', 'B001-000010', '2025-11-15', 1076.5, NULL),
    (26, 'FACTURA', 'F001-000011', '2025-12-15', 1170.5, NULL),
    (27, 'BOLETA', 'B001-000012', '2025-01-15', 1264.5, NULL),
    (28, 'FACTURA', 'F001-000013', '2025-02-15', 1358.5, NULL),
    (29, 'BOLETA', 'B001-000014', '2025-03-15', 1452.5, NULL),
    (30, 'FACTURA', 'F001-000015', '2025-04-15', 1546.5, NULL);
SET IDENTITY_INSERT comprobante OFF;
GO

-- donaciones, 1-15 en plata y 16-30 en especie
SET IDENTITY_INSERT donacion ON;
INSERT INTO donacion (id_donacion, id_albergue, id_donante, id_comprobante, fecha_donacion, tipo_donacion, medio_pago, monto) VALUES
    (1, 1, 1, 1, '2025-02-10T11:00:00', 'MONETARIA', 'BILLETERA_DIGITAL', 75.0),
    (2, 2, 2, 2, '2025-03-10T12:00:00', 'MONETARIA', 'EFECTIVO', 100.0),
    (3, 3, 3, 3, '2025-04-10T13:00:00', 'MONETARIA', 'DEPOSITO', 125.0),
    (4, 4, 4, 4, '2025-05-10T14:00:00', 'MONETARIA', 'BANCARIO_DIGITAL', 150.0),
    (5, 5, 5, 5, '2025-06-10T15:00:00', 'MONETARIA', 'BILLETERA_DIGITAL', 175.0),
    (6, 6, 6, 6, '2025-07-10T16:00:00', 'MONETARIA', 'EFECTIVO', 200.0),
    (7, 7, 7, 7, '2025-08-10T17:00:00', 'MONETARIA', 'DEPOSITO', 225.0),
    (8, 8, 8, 8, '2025-09-10T10:00:00', 'MONETARIA', 'BANCARIO_DIGITAL', 250.0),
    (9, 9, 9, 9, '2025-10-10T11:00:00', 'MONETARIA', 'BILLETERA_DIGITAL', 275.0),
    (10, 10, 10, 10, '2025-11-10T12:00:00', 'MONETARIA', 'EFECTIVO', 300.0),
    (11, 11, 11, 11, '2025-12-10T13:00:00', 'MONETARIA', 'DEPOSITO', 325.0),
    (12, 12, 12, 12, '2025-01-10T14:00:00', 'MONETARIA', 'BANCARIO_DIGITAL', 350.0),
    (13, 13, 13, 13, '2025-02-10T15:00:00', 'MONETARIA', 'BILLETERA_DIGITAL', 375.0),
    (14, 14, 14, 14, '2025-03-10T16:00:00', 'MONETARIA', 'EFECTIVO', 400.0),
    (15, 15, 15, 15, '2025-04-10T17:00:00', 'MONETARIA', 'DEPOSITO', 425.0),
    (16, 16, 16, NULL, '2025-05-10T10:00:00', 'ESPECIE', NULL, NULL),
    (17, 17, 17, NULL, '2025-06-10T11:00:00', 'ESPECIE', NULL, NULL),
    (18, 18, 18, NULL, '2025-07-10T12:00:00', 'ESPECIE', NULL, NULL),
    (19, 19, 19, NULL, '2025-08-10T13:00:00', 'ESPECIE', NULL, NULL),
    (20, 20, 20, NULL, '2025-09-10T14:00:00', 'ESPECIE', NULL, NULL),
    (21, 1, 1, NULL, '2025-10-10T15:00:00', 'ESPECIE', NULL, NULL),
    (22, 2, 2, NULL, '2025-11-10T16:00:00', 'ESPECIE', NULL, NULL),
    (23, 3, 3, NULL, '2025-12-10T17:00:00', 'ESPECIE', NULL, NULL),
    (24, 4, 4, NULL, '2025-01-10T10:00:00', 'ESPECIE', NULL, NULL),
    (25, 5, 5, NULL, '2025-02-10T11:00:00', 'ESPECIE', NULL, NULL),
    (26, 6, 6, NULL, '2025-03-10T12:00:00', 'ESPECIE', NULL, NULL),
    (27, 7, 7, NULL, '2025-04-10T13:00:00', 'ESPECIE', NULL, NULL),
    (28, 8, 8, NULL, '2025-05-10T14:00:00', 'ESPECIE', NULL, NULL),
    (29, 9, 9, NULL, '2025-06-10T15:00:00', 'ESPECIE', NULL, NULL),
    (30, 10, 10, NULL, '2025-07-10T16:00:00', 'ESPECIE', NULL, NULL);
SET IDENTITY_INSERT donacion OFF;
GO

-- que se dono en las donaciones en especie
SET IDENTITY_INSERT detalle_donacion ON;
INSERT INTO detalle_donacion (id_detalle, id_donacion, descripcion_bien, cantidad, unidad) VALUES
    (1, 16, 'Alimento para gato', 6.0, 'KG'),
    (2, 16, 'Mantas', 7.0, 'UNIDAD'),
    (3, 17, 'Collares', 8.0, 'UNIDAD'),
    (4, 17, 'Arena sanitaria', 9.0, 'KG'),
    (5, 18, 'Desinfectante', 10.0, 'LITRO'),
    (6, 18, 'Platos de acero', 11.0, 'UNIDAD'),
    (7, 19, 'Medicamentos antiparasitarios', 12.0, 'CAJA'),
    (8, 19, 'Alimento balanceado para perro', 13.0, 'KG'),
    (9, 20, 'Alimento para gato', 14.0, 'KG'),
    (10, 20, 'Mantas', 5.0, 'UNIDAD'),
    (11, 21, 'Collares', 6.0, 'UNIDAD'),
    (12, 21, 'Arena sanitaria', 7.0, 'KG'),
    (13, 22, 'Desinfectante', 8.0, 'LITRO'),
    (14, 22, 'Platos de acero', 9.0, 'UNIDAD'),
    (15, 23, 'Medicamentos antiparasitarios', 10.0, 'CAJA'),
    (16, 23, 'Alimento balanceado para perro', 11.0, 'KG'),
    (17, 24, 'Alimento para gato', 12.0, 'KG'),
    (18, 24, 'Mantas', 13.0, 'UNIDAD'),
    (19, 25, 'Collares', 14.0, 'UNIDAD'),
    (20, 25, 'Arena sanitaria', 5.0, 'KG'),
    (21, 26, 'Desinfectante', 6.0, 'LITRO'),
    (22, 26, 'Platos de acero', 7.0, 'UNIDAD'),
    (23, 27, 'Medicamentos antiparasitarios', 8.0, 'CAJA'),
    (24, 27, 'Alimento balanceado para perro', 9.0, 'KG'),
    (25, 28, 'Alimento para gato', 10.0, 'KG'),
    (26, 28, 'Mantas', 11.0, 'UNIDAD'),
    (27, 29, 'Collares', 12.0, 'UNIDAD'),
    (28, 29, 'Arena sanitaria', 13.0, 'KG'),
    (29, 30, 'Desinfectante', 14.0, 'LITRO'),
    (30, 30, 'Platos de acero', 5.0, 'UNIDAD');
SET IDENTITY_INSERT detalle_donacion OFF;
GO

-- ===== Saul Mamani =====

-- gastos
SET IDENTITY_INSERT gasto ON;
INSERT INTO gasto (id_gasto, id_albergue, id_administrador_registro, id_comprobante, fecha_gasto, categoria, descripcion, monto) VALUES
    (1, 1, 1, 16, '2025-02-15', 'MEDICINA', 'Compra de medicina para el albergue', 103.5),
    (2, 1, 1, 16, '2025-02-15', 'SERVICIOS', 'Compra de servicios para el albergue', 127.0),
    (3, 2, 2, 17, '2025-03-15', 'ALQUILER', 'Compra de alquiler para el albergue', 150.5),
    (4, 2, 2, 17, '2025-03-15', 'LIMPIEZA', 'Compra de limpieza para el albergue', 174.0),
    (5, 3, 3, 18, '2025-04-15', 'OTROS', 'Compra de otros para el albergue', 197.5),
    (6, 3, 3, 18, '2025-04-15', 'ALIMENTO', 'Compra de alimento para el albergue', 221.0),
    (7, 4, 4, 19, '2025-05-15', 'MEDICINA', 'Compra de medicina para el albergue', 244.5),
    (8, 4, 4, 19, '2025-05-15', 'SERVICIOS', 'Compra de servicios para el albergue', 268.0),
    (9, 5, 5, 20, '2025-06-15', 'ALQUILER', 'Compra de alquiler para el albergue', 291.5),
    (10, 5, 5, 20, '2025-06-15', 'LIMPIEZA', 'Compra de limpieza para el albergue', 315.0),
    (11, 6, 6, 21, '2025-07-15', 'OTROS', 'Compra de otros para el albergue', 338.5),
    (12, 6, 6, 21, '2025-07-15', 'ALIMENTO', 'Compra de alimento para el albergue', 362.0),
    (13, 7, 7, 22, '2025-08-15', 'MEDICINA', 'Compra de medicina para el albergue', 385.5),
    (14, 7, 7, 22, '2025-08-15', 'SERVICIOS', 'Compra de servicios para el albergue', 409.0),
    (15, 8, 8, 23, '2025-09-15', 'ALQUILER', 'Compra de alquiler para el albergue', 432.5),
    (16, 8, 8, 23, '2025-09-15', 'LIMPIEZA', 'Compra de limpieza para el albergue', 456.0),
    (17, 9, 9, 24, '2025-10-15', 'OTROS', 'Compra de otros para el albergue', 479.5),
    (18, 9, 9, 24, '2025-10-15', 'ALIMENTO', 'Compra de alimento para el albergue', 503.0),
    (19, 10, 10, 25, '2025-11-15', 'MEDICINA', 'Compra de medicina para el albergue', 526.5),
    (20, 10, 10, 25, '2025-11-15', 'SERVICIOS', 'Compra de servicios para el albergue', 550.0),
    (21, 11, 11, 26, '2025-12-15', 'ALQUILER', 'Compra de alquiler para el albergue', 573.5),
    (22, 11, 11, 26, '2025-12-15', 'LIMPIEZA', 'Compra de limpieza para el albergue', 597.0),
    (23, 12, 12, 27, '2025-01-15', 'OTROS', 'Compra de otros para el albergue', 620.5),
    (24, 12, 12, 27, '2025-01-15', 'ALIMENTO', 'Compra de alimento para el albergue', 644.0),
    (25, 13, 13, 28, '2025-02-15', 'MEDICINA', 'Compra de medicina para el albergue', 667.5),
    (26, 13, 13, 28, '2025-02-15', 'SERVICIOS', 'Compra de servicios para el albergue', 691.0),
    (27, 14, 14, 29, '2025-03-15', 'ALQUILER', 'Compra de alquiler para el albergue', 714.5),
    (28, 14, 14, 29, '2025-03-15', 'LIMPIEZA', 'Compra de limpieza para el albergue', 738.0),
    (29, 15, 15, 30, '2025-04-15', 'OTROS', 'Compra de otros para el albergue', 761.5),
    (30, 15, 15, 30, '2025-04-15', 'ALIMENTO', 'Compra de alimento para el albergue', 785.0);
SET IDENTITY_INSERT gasto OFF;
GO

-- reportes
SET IDENTITY_INSERT reporte ON;
INSERT INTO reporte (id_reporte, id_albergue, id_donante, fecha_reporte, periodo_inicio, periodo_fin, observacion) VALUES
    (1, 1, NULL, '2025-12-02T09:00:00', '2025-01-01', '2025-01-31', 'Reporte general de transparencia'),
    (2, 1, NULL, '2025-12-03T09:00:00', '2025-02-01', '2025-02-28', 'Reporte general de transparencia'),
    (3, 2, 3, '2025-12-04T09:00:00', '2025-03-01', '2025-03-31', 'Reporte personalizado para donante'),
    (4, 2, NULL, '2025-12-05T09:00:00', '2025-04-01', '2025-04-30', 'Reporte general de transparencia'),
    (5, 3, NULL, '2025-12-06T09:00:00', '2025-05-01', '2025-05-31', 'Reporte general de transparencia'),
    (6, 3, 6, '2025-12-07T09:00:00', '2025-06-01', '2025-06-30', 'Reporte personalizado para donante'),
    (7, 4, NULL, '2025-12-08T09:00:00', '2025-07-01', '2025-07-31', 'Reporte general de transparencia'),
    (8, 4, NULL, '2025-12-09T09:00:00', '2025-08-01', '2025-08-31', 'Reporte general de transparencia'),
    (9, 5, 9, '2025-12-10T09:00:00', '2025-09-01', '2025-09-30', 'Reporte personalizado para donante'),
    (10, 5, NULL, '2025-12-11T09:00:00', '2025-10-01', '2025-10-31', 'Reporte general de transparencia'),
    (11, 6, NULL, '2025-12-12T09:00:00', '2025-11-01', '2025-11-30', 'Reporte general de transparencia'),
    (12, 6, 12, '2025-12-13T09:00:00', '2025-12-01', '2025-12-31', 'Reporte personalizado para donante'),
    (13, 7, NULL, '2025-12-14T09:00:00', '2025-01-01', '2025-01-31', 'Reporte general de transparencia'),
    (14, 7, NULL, '2025-12-15T09:00:00', '2025-02-01', '2025-02-28', 'Reporte general de transparencia'),
    (15, 8, 15, '2025-12-16T09:00:00', '2025-03-01', '2025-03-31', 'Reporte personalizado para donante'),
    (16, 8, NULL, '2025-12-17T09:00:00', '2025-04-01', '2025-04-30', 'Reporte general de transparencia'),
    (17, 9, NULL, '2025-12-18T09:00:00', '2025-05-01', '2025-05-31', 'Reporte general de transparencia'),
    (18, 9, 18, '2025-12-19T09:00:00', '2025-06-01', '2025-06-30', 'Reporte personalizado para donante'),
    (19, 10, NULL, '2025-12-20T09:00:00', '2025-07-01', '2025-07-31', 'Reporte general de transparencia'),
    (20, 10, NULL, '2025-12-21T09:00:00', '2025-08-01', '2025-08-31', 'Reporte general de transparencia'),
    (21, 11, 1, '2025-12-22T09:00:00', '2025-09-01', '2025-09-30', 'Reporte personalizado para donante'),
    (22, 11, NULL, '2025-12-23T09:00:00', '2025-10-01', '2025-10-31', 'Reporte general de transparencia'),
    (23, 12, NULL, '2025-12-24T09:00:00', '2025-11-01', '2025-11-30', 'Reporte general de transparencia'),
    (24, 12, 4, '2025-12-25T09:00:00', '2025-12-01', '2025-12-31', 'Reporte personalizado para donante'),
    (25, 13, NULL, '2025-12-26T09:00:00', '2025-01-01', '2025-01-31', 'Reporte general de transparencia'),
    (26, 13, NULL, '2025-12-27T09:00:00', '2025-02-01', '2025-02-28', 'Reporte general de transparencia'),
    (27, 14, 7, '2025-12-28T09:00:00', '2025-03-01', '2025-03-31', 'Reporte personalizado para donante'),
    (28, 14, NULL, '2025-12-01T09:00:00', '2025-04-01', '2025-04-30', 'Reporte general de transparencia'),
    (29, 15, NULL, '2025-12-02T09:00:00', '2025-05-01', '2025-05-31', 'Reporte general de transparencia'),
    (30, 15, 10, '2025-12-03T09:00:00', '2025-06-01', '2025-06-30', 'Reporte personalizado para donante');
SET IDENTITY_INSERT reporte OFF;
GO

-- gastos incluidos en cada reporte
INSERT INTO reporte_gasto (id_reporte, id_gasto) VALUES
    (1, 1),
    (2, 2),
    (3, 3),
    (4, 4),
    (5, 5),
    (6, 6),
    (7, 7),
    (8, 8),
    (9, 9),
    (10, 10),
    (11, 11),
    (12, 12),
    (13, 13),
    (14, 14),
    (15, 15),
    (16, 16),
    (17, 17),
    (18, 18),
    (19, 19),
    (20, 20),
    (21, 21),
    (22, 22),
    (23, 23),
    (24, 24),
    (25, 25),
    (26, 26),
    (27, 27),
    (28, 28),
    (29, 29),
    (30, 30);
GO

-- bitacora
SET IDENTITY_INSERT bitacora_auditoria ON;
INSERT INTO bitacora_auditoria (id_auditoria, id_administrador, tabla_afectada, id_registro_modificado, accion, fecha_hora, detalle_cambio) VALUES
    (1, 1, 'adopcion', 1, 'INSERT', '2025-02-02T09:01:00', 'Registro creado en adopcion'),
    (2, 2, 'donacion', 2, 'INSERT', '2025-03-03T10:02:00', 'Registro creado en donacion'),
    (3, 3, 'gasto', 3, 'INSERT', '2025-04-04T11:03:00', 'Registro creado en gasto'),
    (4, 4, 'solicitud_adopcion', 4, 'UPDATE', '2025-05-05T12:04:00', 'Registro actualizado en solicitud_adopcion'),
    (5, 5, 'animal', 5, 'INSERT', '2025-06-06T13:05:00', 'Registro creado en animal'),
    (6, 6, 'adopcion', 6, 'INSERT', '2025-07-07T14:06:00', 'Registro creado en adopcion'),
    (7, 7, 'donacion', 7, 'INSERT', '2025-08-08T15:07:00', 'Registro creado en donacion'),
    (8, 8, 'gasto', 8, 'UPDATE', '2025-09-09T16:08:00', 'Registro actualizado en gasto'),
    (9, 9, 'solicitud_adopcion', 9, 'INSERT', '2025-10-10T17:09:00', 'Registro creado en solicitud_adopcion'),
    (10, 10, 'animal', 10, 'INSERT', '2025-11-11T08:10:00', 'Registro creado en animal'),
    (11, 11, 'adopcion', 11, 'INSERT', '2025-12-12T09:11:00', 'Registro creado en adopcion'),
    (12, 12, 'donacion', 12, 'UPDATE', '2025-01-13T10:12:00', 'Registro actualizado en donacion'),
    (13, 13, 'gasto', 13, 'INSERT', '2025-02-14T11:13:00', 'Registro creado en gasto'),
    (14, 14, 'solicitud_adopcion', 14, 'INSERT', '2025-03-15T12:14:00', 'Registro creado en solicitud_adopcion'),
    (15, 15, 'animal', 15, 'INSERT', '2025-04-16T13:15:00', 'Registro creado en animal'),
    (16, 16, 'adopcion', 16, 'UPDATE', '2025-05-17T14:16:00', 'Registro actualizado en adopcion'),
    (17, 17, 'donacion', 17, 'INSERT', '2025-06-18T15:17:00', 'Registro creado en donacion'),
    (18, 18, 'gasto', 18, 'INSERT', '2025-07-19T16:18:00', 'Registro creado en gasto'),
    (19, 19, 'solicitud_adopcion', 19, 'INSERT', '2025-08-20T17:19:00', 'Registro creado en solicitud_adopcion'),
    (20, 20, 'animal', 20, 'UPDATE', '2025-09-21T08:20:00', 'Registro actualizado en animal'),
    (21, 1, 'adopcion', 1, 'INSERT', '2025-10-22T09:21:00', 'Registro creado en adopcion'),
    (22, 2, 'donacion', 2, 'INSERT', '2025-11-23T10:22:00', 'Registro creado en donacion'),
    (23, 3, 'gasto', 3, 'INSERT', '2025-12-24T11:23:00', 'Registro creado en gasto'),
    (24, 4, 'solicitud_adopcion', 4, 'UPDATE', '2025-01-25T12:24:00', 'Registro actualizado en solicitud_adopcion'),
    (25, 5, 'animal', 5, 'INSERT', '2025-02-26T13:25:00', 'Registro creado en animal'),
    (26, 6, 'adopcion', 6, 'INSERT', '2025-03-27T14:26:00', 'Registro creado en adopcion'),
    (27, 7, 'donacion', 7, 'INSERT', '2025-04-28T15:27:00', 'Registro creado en donacion'),
    (28, 8, 'gasto', 8, 'UPDATE', '2025-05-01T16:28:00', 'Registro actualizado en gasto'),
    (29, 9, 'solicitud_adopcion', 9, 'INSERT', '2025-06-02T17:29:00', 'Registro creado en solicitud_adopcion'),
    (30, 10, 'animal', 10, 'INSERT', '2025-07-03T08:30:00', 'Registro creado en animal');
SET IDENTITY_INSERT bitacora_auditoria OFF;
GO
