const express = require("express")
const router = express.Router()
const {registerValidator, loginValidator} = require("../validator/auth.validator")
const validadorMiddleware = require("../middleware/auth.middleware")
const verificarToken = require("../middleware/token.middleware")

const {registrar, login} = require("../controller/auth.controller")

router.post("/registrar", registerValidator, validadorMiddleware, registrar)
router.post("/login", loginValidator, validadorMiddleware, login)

router.get("/perfil", verificarToken, (peticion, respuesta) => {
    respuesta.json({ usuario: peticion.usuario})
})


module.exports = router