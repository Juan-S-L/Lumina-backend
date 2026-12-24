const {body, param} = require("express-validator")

const registerValidator = [
    body("imdbID")
        .notEmpty().withMessage("El campo imdbID no puede estar vacio"),
    body("title")
        .notEmpty().withMessage("El campo title no puede estar vacio"),
    body("genre")
        .notEmpty().withMessage("El campo genre no puede estar vacio"),
    body("year")
        .notEmpty().withMessage("El campo year no puede estar vacio"),
    body("plot")
        .notEmpty().withMessage("El campo plot no puede estar vacio"),
    body("poster")
        .notEmpty().withMessage("El campo poster no puede estar vacio"),
]

const idValidator = [
    param("id")
        .isMongoId().withMessage("El id no tiene un formato válido")
]

module.exports = {
    registerValidator,
    idValidator
}