const mongoose = require('mongoose');

const feedbackSchema = new mongoose.Schema({
    name: String,
    occasion: String,
    mood: String,
    rating: Number,
    message: String,
    createdAt: { type: Date, default: Date.now }
}, { collection: 'feedback' });

module.exports = mongoose.model('Feedback', feedbackSchema);