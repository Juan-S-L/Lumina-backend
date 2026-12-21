const mondongo = require("mongoose")

const showtimeSchema = new mondongo.Schema({
    movie: {
        type: mondongo.Schema.Types.ObjectId,
        ref: "Movie",
        required: true
    },
    room: {
        type: String,
        required: true
    },
    date: {
        type: String,
        required: true
    },
    time: {
        type: String,
        required: true
    },
    format: {
        type: String,
        default: "2D Doblada"
    },
    standarPrice: {
        type: Number,
        default: 30000
    },
    vipPrice: {
        type: Number,
        default: 75000
    },
    occupiedSeats: {
        type: [String],
        default: []
    }
})

module.exports = mondongo.model("Showtime", showtimeSchema)