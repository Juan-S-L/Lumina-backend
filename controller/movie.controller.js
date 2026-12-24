const Movie = require("../models/Movie")

//! Estas funciones solo son posibles de usarlas con un rol administrados (un usuario que solo ve peliculas no peude tener a este nivel)

// crear pelicula
const crearPelicula = async (peticion, respuesta) => {
    try {
        const {imdbID,title,genre,year,plot,poster,raiting} = peticion.body

        let pelicula = await Movie.findOne({imdbID: imdbID})

        if(pelicula){
            return respuesta.status(400).json({
                msg: "La pelicula ya está registrada"
            })
        }

        pelicula = new Movie({
            imdbID,
            title,
            genre,
            year,
            plot,
            poster,
            raiting
        })
        await pelicula.save()

        return respuesta.status(201).json({
            msg: "La pelicula fue registrada exitosamente",
            pelicula
        })
    } catch (error) {
        return respuesta.status(500).json({
            msg: `Error al registrar la pelicula: ${error.message}`
        })
    }
}

// editar/actualizar pelicula
const actualizarPelicula = async (peticion, respuesta) => {
    try {
        const {id} = peticion.params
        const pelicula = await Movie.findByIdAndUpdate(
            id,
            peticion.body,
            {new: true, runValidators: true}
        )

        if(!pelicula) {
            return respuesta.status(404).json({
                msg: "Pelicula no existe"
            })
        }

        return respuesta.status(200).json({
            msg: "Se actualizo correctamente",
            pelicula
        })
    } catch (error) {
        return respuesta.status(500).json({
            msg: `Error al editar/actualizar la pelicula: ${error.message} `
        })
    }
}

// eliminar pelicula
const eliminarPelicula = async (peticion, respuesta) => {
    try {
        const {id} = peticion.params
        const pelicula = await Movie.findByIdAndDelete(id)

        if(!pelicula) {
            return respuesta.status(404).json({
                msg: "Pelicula no existe"
            })
        }

        return respuesta.status(200).json({
            msg: "La pelicula fue eliminada exitosamente "
        })
    } catch (error) {
        return respuesta.status(500).json({
            msg: `Error al eliminar la pelicula: ${error.message}`
        })
    }
}

// obtener informacion de una sola pelicula
const obtenerInfoPelicula = async (peticion, respuesta) => {
    try {
        const {id} = peticion.params
        const pelicula = await Movie.findById(id)
    
        if(!pelicula) {
            return respuesta.status(404).json({
                msg: "Pelicula no encontrada"
            })
        }
    
        return respuesta.status(200).json(pelicula)
    } catch (error) {
        return respuesta.status(500).json({
            msg: `Error al obtener informacion de la pelicula: ${error.message}`
        })
    }
}

// obtener informacion de todas las peliculas registradas en la db
const obtenerPeliculas = async (peticion, respuesta) => {
    try {
        const peliculas = await Movie.find()
        return respuesta.status(200).json(peliculas)
    } catch (error) {
        return respuesta.status(500).json({
            msg: `Error al obtener todas las peliculas: ${error.message}`
        })
    }
}

module.exports = {
    crearPelicula,
    obtenerInfoPelicula,
    obtenerPeliculas,
    actualizarPelicula,
    eliminarPelicula
}