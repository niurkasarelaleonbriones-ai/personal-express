PROYECTO: REGISTRO DE PERSONAL - EXPRESS + MYSQL + MVC

Este proyecto adapta el ejemplo enviado y el diseño de la tabla de referencia.
Incluye los campos:
codigo, nombre, edad, CIUDAD, TELEFONO, SEXO, EMAIL, FECHANAC, SALARIO y PROFESION.

REQUISITOS
- Node.js instalado.
- MySQL encendido.
- DBeaver para ejecutar y revisar SQL.
- NetBeans no se utiliza en este proyecto: el ZIP original es Node.js + Express + EJS.
  Se puede abrir en Visual Studio Code o en otro editor.

PASO 1: BASE DE DATOS
1. Abre DBeaver y conéctate a MySQL.
2. Abre sql/base01.sql y ejecútalo.
3. Si ya tienes una tabla personal antigua con solo codigo, nombre y edad,
   NO ejecutes el CREATE como si fuera una tabla nueva: ejecuta una sola vez
   las instrucciones de sql/actualizar_tabla_existente.sql.
4. Comprueba con: USE base01; SELECT * FROM personal;

PASO 2: ARCHIVO .env
El proyecto ya incluye un archivo .env con configuración local:
DB_HOST=127.0.0.1
DB_PORT=3306
DB_USER=root
DB_PASSWORD=
DB_NAME=base01
PORT=3000

Si tu MySQL tiene contraseña, escribe esa contraseña después de DB_PASSWORD=.
No compartas el .env públicamente porque contiene credenciales. El archivo .gitignore
está configurado para no subirlo a Git.

PASO 3: INSTALAR Y EJECUTAR
1. Descomprime el ZIP.
2. Abre la carpeta personal-express en una terminal.
3. Ejecuta: npm install
4. Ejecuta: npm start
5. Abre en el navegador: http://localhost:3000

PASO 4: PROBAR
Completa los nueve campos del formulario y pulsa Guardar registro.
El registro aparecerá debajo en la tabla.
También puedes comprobarlo en DBeaver con:
USE base01;
SELECT * FROM personal ORDER BY codigo;

EXPLICACIÓN MVC
- Modelo: models/personal.model.js realiza INSERT y SELECT en MySQL.
- Vista: views/index.ejs muestra el formulario y la tabla HTML.
- Controlador: controllers/personal.controller.js recibe, valida y coordina.
- Rutas: routes/personal.routes.js conecta las URL con el controlador.
- Conexión: config/db.js crea el pool MySQL usando las variables del .env.
- app.js carga .env, configura Express y levanta el servidor.

REGISTRO DIRECTO SIN MVC
En DBeaver puedes ejecutar un INSERT manual como el ejemplo incluido en sql/base01.sql.
Luego ejecuta SELECT * FROM personal para mostrar el registro.
