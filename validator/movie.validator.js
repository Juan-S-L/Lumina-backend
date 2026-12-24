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
        .isURL()
        .notEmpty().withMessage("El campo poster no puede estar vacio"),
    body("raiting")
        .optional().notEmpty().withMessage("Es opcional pero, el raiting no puede quedar vacio, o lo quitas o le agregas valor"),
]

const optionalValidator = [
    body("imdbID")
        .optional().notEmpty().withMessage("El imdbID no puede quedar vacio"),
    body("title")
        .optional().notEmpty().withMessage("El título no puede quedar vacío"),
    body("genre")
        .optional().notEmpty().withMessage("El genero no puede quedar vacio"),
    body("year")
        .optional().notEmpty().withMessage("El año no puede quedar vacio"),
    body("plot")
        .optional().notEmpty().withMessage("La descripcion no puede quedar vacio"),
    body("poster")
        .isURL()
        .optional().notEmpty().withMessage("El poster no puede quedar vacio"),
    body("raiting")
        .optional().notEmpty().withMessage("El raiting no puede quedar vacio"),
]

const idValidator = [
    param("id")
        .isMongoId().withMessage("El id no tiene un formato válido")
]

module.exports = {
    registerValidator,
    optionalValidator,
    idValidator
}