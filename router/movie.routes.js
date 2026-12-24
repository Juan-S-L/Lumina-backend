const express = require("express")
const router = express.Router()

const {crearPelicula, obtenerInfoPelicula, obtenerPeliculas, actualizarPelicula, eliminarPelicula} = require("../controller/movie.controller")

const verificarToken = require("../middleware/token.middleware")
const validadorMiddleware = require("../middleware/validator.middleware")

const {registerValidator, optionalValidator, idValidator} = require("../validator/movie.validator")

router.post("/registrar", verificarToken, registerValidator, validadorMiddleware, crearPelicula)
router.get("/:id", idValidator, validadorMiddleware, obtenerInfoPelicula)
router.get("/", obtenerPeliculas)
router.put("/editar/:id", verificarToken, idValidator, optionalValidator, validadorMiddleware, actualizarPelicula)
router.delete("/eliminar/:id", verificarToken, idValidator, validadorMiddleware, eliminarPelicula)

module.exports = router