const express = require("express")
const router = express.Router()

const verificarToken = require("../middleware/token.middleware")

const {crearPelicula, obtenerInfoPelicula, obtenerPeliculas, actualizarPelicula} = require("../controller/movie.controller")

router.post("/registrar", verificarToken, crearPelicula)
router.get("/:id", obtenerInfoPelicula)
router.get("/", obtenerPeliculas)
router.put("/editar/:id", verificarToken, actualizarPelicula)

module.exports = router