const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    username: {
        type: String,
        required: true,
        trim: true,
        unique: true
    },
    password: {
        type: String,
        required: true,
        trim: true
    },
    role: {
        required: true,
        enum: ["admin", "user"],
        default: "user"
    }
}, {
    timestamps: true,
    collection: "Users"
})

let userModel = mongoose.model("User", userSchema, "Users")

module.exports = userModel