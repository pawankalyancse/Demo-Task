const mongoose = require('mongoose')

const taskSchema = new mongoose.Schema({
    title: {
        type: mongoose.Schema.Types.String,
        required: true,
        trim: true,
        unique: true
    },
    done: {
        type: mongoose.Schema.Types.Boolean,
        default: false
    },
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'User'
    }
}, {
    timestamps: true,
    collection: "Tasks"
})

let taskModel = mongoose.model("Task", taskSchema, "Tasks")

module.exports = taskModel