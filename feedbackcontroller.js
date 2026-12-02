const Feedback = require('../models/feedback');

const submitFeedback = async (req, res) => {
    try {
        console.log('FEEDBACK AALA:', req.body);
        const { name, occasion, mood, rating, message } = req.body;

        if (!name || !message) {
            return res.status(400).json({ message: 'Please fill Name and Message' });
        }

        const newFeedback = new Feedback({ name, occasion, mood, rating, message });
        await newFeedback.save();
        console.log('FEEDBACK SAVED!');
        res.status(201).json({ message: 'Feedback Sent Successfully! Thank You!' });
    } catch (err) {
        console.log('FEEDBACK ERROR:', err);
        res.status(500).json({ message: 'Server Error' });
    }
};

const getFeedbacks = async (req, res) => {
    try {
        const feedbacks = await Feedback.find().sort({ createdAt: -1 });
        res.json(feedbacks);
    } catch (err) {
        res.status(500).json({ message: 'Server Error' });
    }
};

module.exports = { submitFeedback, getFeedbacks };