// CONTROLADOR: recibe la petición, valida, llama al modelo y elige la vista.
const Personal = require("../models/personal.model");

async function renderizar(res, { status = 200, datos = {}, error = null, guardado = false }) {
  let personas = [];
  try {
    personas = await Personal.listar();
  } catch (err) {
    console.error(err);
    status = 500;
    error = error || "No se pudo conectar con la base de datos. Revisa MariaDB y el archivo .env.";
  }
  res.status(status).render("index", { datos, personas, error, guardado });
}

// GET /
exports.mostrarFormulario = (req, res) => renderizar(res, { guardado: req.query.guardado === "1" });

// POST /guardar
exports.guardar = async (req, res) => {
  const datos = {};
  Personal.CAMPOS.forEach((c) => (datos[c] = String(req.body[c] || "").trim()));
  const edad = Number(datos.edad);

  let error = null;
  if (Personal.CAMPOS.some((c) => datos[c] === "")) error = "Llena todos los campos.";
  else if (!Number.isInteger(edad) || edad < 0 || edad > 120) error = "La edad debe estar entre 0 y 120.";
  else if (!(Number(datos.salario) >= 0)) error = "El salario debe ser un número.";
  if (error) return renderizar(res, { status: 400, datos, error });

  try {
    await Personal.crear(datos);
    res.redirect("/?guardado=1");
  } catch (err) {
    console.error(err);
    renderizar(res, { status: 500, datos, error: "No se pudo guardar. Revisa los datos." });
  }
};
