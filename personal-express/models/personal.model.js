// MODELO: el único archivo que habla con la base de datos.
const db = require("../config/db");

const CAMPOS = ["nombre", "edad", "ciudad", "telefono", "sexo", "email", "fechanac", "salario", "profesion"];

module.exports = {
  CAMPOS,
  // Los signos ? evitan la inyección SQL
  async crear(datos) {
    const marcas = CAMPOS.map(() => "?").join(", ");
    const sql = `INSERT INTO personal (${CAMPOS.join(", ")}) VALUES (${marcas})`;
    const [resultado] = await db.execute(sql, CAMPOS.map((c) => datos[c]));
    return resultado.insertId;
  },
  async listar() {
    const sql = `SELECT codigo, nombre, edad, ciudad, telefono, sexo, email,
      DATE_FORMAT(fechanac, '%Y-%m-%d') AS fechanac, salario, profesion
      FROM personal ORDER BY codigo DESC`;
    const [filas] = await db.execute(sql);
    return filas;
  }
};
