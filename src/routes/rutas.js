const { Router } = require("express");
const router = Router();

//Rutas

router.get("/Welcome", (req, res) => {
  console.log("Hola desde la pantalla de bienvenida");
  res.send("Hola!, esta es la primera ruta de nuestra aplicación!");
});
router.get("/registro", (req, res) => {
  console.log("Esta es la pantalla de registro");
  res.send("Hola!, esta es el formulario de registro de nuestra aplicación!");
});
router.get("/login", (req, res) => {
  console.log("Esta es la pantalla de Login");
  res.send("Hola!, esta es el formulario de login de nuestra aplicación!");
});
router.get("/inicio", (req, res) => {
  console.log("Hola desde la pantalla de inicio");
  res.send("Hola!, esta es la pantalla de inicio de nuestra aplicación!");
});
router.get("/listaMascotas", (req, res) => {
  console.log("Hola desde el listado de mascotas.");
  res.send("Hola!, esta es el listado de tus mascotas!");
});
router.get("/anyadirMascotas", (req, res) => {
  console.log("Hola desde el formulario de añadir mascota");
  res.send(
    "Hola!, esta es el formulario para añadir mascotas de nuestra aplicación!",
  );
});
router.get("/detallesMascotas", (req, res) => {
  console.log("Hola desde el formulario de Detalles de mascota");
  res.send(
    "Hola!, esta es el formulario detalles de mascota de nuestra aplicación!",
  );
});
router.get("/Calendario", (req, res) => {
  console.log("Hola desde el formulario de Calendario");
  res.send(
    "Hola!, esta es el formulario Calendario de nuestra aplicación!",
  );
});

module.exports = router;
