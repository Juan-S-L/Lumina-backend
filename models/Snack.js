const mondongo = require("mongoose")

const snackSchema = new mondongo.Schema({
    name: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true,
        min: 0
    },
    image: {
        type: String,
        required: true
    },
    isPromo: {
        type: Boolean,
        default: false,
    },
    stock: {
        type: Number,
        default: 50,
        min: 0
    }
})

module.exports = mondongo.model("Snack", snackSchema)