-- Crear la base de datos (ejecutar solo una vez desde psql o PgAdmin)
CREATE DATABASE asistencia_evento;

\c asistencia_evento;

-- Tabla: sub_comisiones
CREATE TABLE sub_comisiones (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(50) NOT NULL UNIQUE
);

-- Tabla: asistentes
CREATE TABLE asistentes (
    id SERIAL PRIMARY KEY,
    sub_comision_id INT REFERENCES sub_comisiones(id) ON DELETE SET NULL,
    responsables VARCHAR(500),
    apellidos_nombres VARCHAR(200) NOT NULL,
    dni VARCHAR(10),
    celular VARCHAR(9),
    cargo VARCHAR(200),
    comunidad_nativa VARCHAR(100),
    distrito VARCHAR(100),
    asistio BOOLEAN DEFAULT FALSE,
    fecha_registro TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Algunos registros iniciales para sub_comisiones
INSERT INTO sub_comisiones (nombre) VALUES
('Chanchamayo'),
('San Ramon'),
('Perene'),
('Pichanaqui'),
('Satipo'),
('Mazamari'),
('Pangoa'),
('RioTambo'),
('Oxapampa'),
('Villa Rica'),
('Puerto Bermudez');
