const mongoose = require("mongoose")

const userSchema = new mongoose.Schema({
    name: String,
    email: {type: String, uinque: true},
    password: String
})

module.exports = mongoose.model("User",userSchema);