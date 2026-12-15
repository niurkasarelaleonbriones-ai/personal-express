-- MariaDB. Sirve si la tabla es nueva o si ya tiene codigo, nombre y edad.
CREATE DATABASE IF NOT EXISTS base01 CHARACTER SET utf8mb4;
USE base01;
CREATE TABLE IF NOT EXISTS personal (
  codigo INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  edad INT NOT NULL
);
-- Columnas nuevas (no borra los registros que ya tienes)
ALTER TABLE personal
  ADD COLUMN IF NOT EXISTS ciudad VARCHAR(60),
  ADD COLUMN IF NOT EXISTS telefono VARCHAR(15),
  ADD COLUMN IF NOT EXISTS sexo CHAR(1),
  ADD COLUMN IF NOT EXISTS email VARCHAR(100),
  ADD COLUMN IF NOT EXISTS fechanac DATE,
  ADD COLUMN IF NOT EXISTS salario DECIMAL(10,2),
  ADD COLUMN IF NOT EXISTS profesion VARCHAR(60);

-- SIN SISTEMA: grabar un registro a mano
INSERT INTO personal (nombre, edad, ciudad, telefono, sexo, email, fechanac, salario, profesion)
VALUES ('Ana Perez', 22, 'Babahoyo', '0991234567', 'F', 'ana@example.com', '2004-03-12', 500, 'Abogada');
SELECT * FROM personal;
