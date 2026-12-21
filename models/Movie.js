const mondongo = require("mongoose")

const movieSchema = new mondongo.Schema({
    imdbID: {
        type: String,
        required: true,
        unique: true
    },
    title: {
        type: String,
        required: true,
    },
    genre: {
        type: String,
        required: true
    },
    year: {
        type: String,
        required: true
    },
    plot: {
        type: String,
        required: true
    },
    poster: {
        type: String,
        required: true
    },
    raiting: {
        type: String,
        default: "N/A"
    },
})

module.exports = mondongo.model("Movie", movieSchema)