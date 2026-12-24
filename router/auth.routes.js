const express = require("express")
const router = express.Router()

const {registrar, login} = require("../controller/auth.controller")

const verificarToken = require("../middleware/token.middleware")
const validadorMiddleware = require("../middleware/validator.middleware")

const {registerValidator, loginValidator} = require("../validator/auth.validator")

router.post("/registrar", registerValidator, validadorMiddleware, registrar)
router.post("/login", loginValidator, validadorMiddleware, login)

module.exports = router