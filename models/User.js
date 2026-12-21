const mondongo = require("mongoose")

const userSchema = new mondongo.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },
    password: {
        type: String,
        required: true
    },
    isVip: {
        type: Boolean,
        required: false
    },
    phone: {
        type: String,
        required: true,
        trim: true
    }
})

module.exports = mondongo.model("User", userSchema)