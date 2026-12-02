const mongoose = require("mongoose");
const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    fullname: { type: String },
    phone: { type: String },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    city: { type: String, default: "Satara" },
    role: { type: String, default: "user" }
}, { timestamps: true });
module.exports = mongoose.model("User", userSchema);