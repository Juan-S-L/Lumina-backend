const mondongo = require("mongoose")

const orderSchema = new mondongo.Schema({
    user: {
        type: mondongo.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    showtime: {
        type: mondongo.Schema.Types.ObjectId,
        ref: "Showtime",
        required: true
    },
    seats: {
        type: [String],
        required: true
    },
    snacks: [
        {
            snack: {
                type: mondongo.Schema.Types.ObjectId,
                ref: "Snack"
            },
            name: String,
            quantity: {
                type: Number,
                required: true,
                min: 1
            },
            unitPrice: {
                type: Number,
                required: true
            }
        }
    ],
    serviceFee: {
        type: Number,
        default: 4500
    },
    ticketsSubtotal: {
        type: Number,
        required: true
    },
    snacksSubtotal: {
        type: Number,
        default: 0
    },
    total: {
        type: Number,
        required: true
    },
    status: {
        type: String,
        enum: ["pending", "paid", "cancelled"],
        default: "paid"
    }
})

module.exports = mondongo.model("Order", orderSchema)