const express = require("express")
const router = express.Router()

const verificarToken = require("../middleware/token.middleware")

const {crearPelicula, obtenerInfoPelicula, obtenerPeliculas, actualizarPelicula, eliminarPelicula} = require("../controller/movie.controller")

router.post("/registrar", verificarToken, crearPelicula)
router.get("/:id", obtenerInfoPelicula)
router.get("/", obtenerPeliculas)
router.put("/editar/:id", verificarToken, actualizarPelicula)
router.delete("/eliminar/:id", verificarToken, eliminarPelicula)

module.exports = router