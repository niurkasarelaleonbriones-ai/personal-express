// CONTROLADOR: recibe los datos del formulario, valida y llama al modelo.
const Personal = require("../models/personal.model");

async function renderizar(res, opciones = {}) {
  const datos = {
    persona: opciones.persona || {},
    personas: [],
    error: opciones.error || null,
    guardado: opciones.guardado || false
  };

  try {
    datos.personas = await Personal.listar();
  } catch (err) {
    console.error("Error al consultar MySQL:", err.message);
    datos.error = datos.error || "No se pudo conectar con MySQL. Revisa el servidor y el archivo .env.";
  }

  return res.status(opciones.status || 200).render("index", datos);
}

exports.mostrarFormulario = (req, res) => {
  renderizar(res, { guardado: req.query.guardado === "1" });
};

exports.guardar = async (req, res) => {
  const persona = {
    nombre: (req.body.nombre || "").trim(),
    edad: (req.body.edad || "").trim(),
    ciudad: (req.body.ciudad || "").trim(),
    telefono: (req.body.telefono || "").trim(),
    sexo: (req.body.sexo || "").trim(),
    email: (req.body.email || "").trim(),
    fechanac: (req.body.fechanac || "").trim(),
    salario: (req.body.salario || "").trim(),
    profesion: (req.body.profesion || "").trim()
  };

  const edad = Number(persona.edad);
  const salario = Number(persona.salario);
  const fechaValida = /^\d{4}-\d{2}-\d{2}$/.test(persona.fechanac)
    && !Number.isNaN(Date.parse(persona.fechanac));

  if (!persona.nombre || persona.nombre.length > 100 ||
      !persona.ciudad || !persona.telefono || !persona.sexo ||
      !persona.email || !persona.profesion) {
    return renderizar(res, {
      status: 400,
      persona,
      error: "Completa todos los campos obligatorios. Revisa que el nombre no supere 100 caracteres."
    });
  }

  if (!Number.isInteger(edad) || edad < 0 || edad > 120) {
    return renderizar(res, { status: 400, persona, error: "La edad debe ser un número entero entre 0 y 120." });
  }

  if (!fechaValida) {
    return renderizar(res, { status: 400, persona, error: "Selecciona una fecha de nacimiento válida." });
  }

  if (!Number.isFinite(salario) || salario < 0 || salario > 99999999.99) {
    return renderizar(res, { status: 400, persona, error: "Ingresa un salario válido y no negativo." });
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(persona.email)) {
    return renderizar(res, { status: 400, persona, error: "Escribe un correo electrónico válido." });
  }

  try {
    await Personal.crear({ ...persona, edad, salario });
    return res.redirect("/?guardado=1");
  } catch (err) {
    console.error("Error al guardar:", err.message);
    return renderizar(res, {
      status: 500,
      persona,
      error: "No se pudo guardar el registro. Verifica la tabla y la conexión a MySQL."
    });
  }
};
