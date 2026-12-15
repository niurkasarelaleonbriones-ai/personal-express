// MODELO: contiene las consultas SQL. No maneja formularios ni respuestas HTTP.
const db = require("../config/db");

const Personal = {
  async crear(persona) {
    const sql = `INSERT INTO personal
      (nombre, edad, ciudad, telefono, sexo, email, fechanac, salario, profesion)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`;

    const valores = [
      persona.nombre,
      persona.edad,
      persona.ciudad,
      persona.telefono,
      persona.sexo,
      persona.email,
      persona.fechanac,
      persona.salario,
      persona.profesion
    ];

    const [resultado] = await db.execute(sql, valores);
    return resultado.insertId;
  },

  async listar() {
    const sql = `SELECT codigo, nombre, edad, ciudad, telefono, sexo,
      email, DATE_FORMAT(fechanac, '%Y-%m-%d') AS fechanac,
      salario, profesion
      FROM personal ORDER BY codigo ASC`;
    const [filas] = await db.execute(sql);
    return filas;
  }
};

module.exports = Personal;
