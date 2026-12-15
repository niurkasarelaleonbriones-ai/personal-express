-- Ejecutar en DBeaver conectado al servidor MySQL.
CREATE DATABASE IF NOT EXISTS base01
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE base01;

CREATE TABLE IF NOT EXISTS personal (
  codigo INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  edad INT NOT NULL,
  ciudad VARCHAR(80) NOT NULL,
  telefono VARCHAR(25) NOT NULL,
  sexo VARCHAR(20) NOT NULL,
  email VARCHAR(120) NOT NULL,
  fechanac DATE NOT NULL,
  salario DECIMAL(10,2) NOT NULL,
  profesion VARCHAR(100) NOT NULL
);

-- Ejemplo para demostrar el registro directo SIN el sistema MVC.
-- Puedes ejecutar este INSERT una sola vez.
INSERT INTO personal
(nombre, edad, ciudad, telefono, sexo, email, fechanac, salario, profesion)
VALUES
('Ramon', 34, 'Babahoyo', '0991234567', 'Masculino',
 'ramon@example.com', '1992-05-14', 650.00, 'Administrador');

-- Ver los registros guardados.
SELECT * FROM personal ORDER BY codigo;
