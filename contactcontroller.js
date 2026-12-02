const Contact = require('../models/contact');

const submitContact = async (req, res) => {
    try {
        console.log('CONTACT AALA:', req.body);
        const { name, email, phone, subject, message } = req.body;

        if (!name || !email || !message) {
            return res.status(400).json({ message: 'Please fill Name, Email and Message' });
        }

        const newContact = new Contact({ name, email, phone, subject, message });
        await newContact.save();
        console.log('CONTACT SAVED!');
        res.status(201).json({ message: 'Message Sent Successfully! We will contact you soon.' });
    } catch (err) {
        console.log('CONTACT ERROR:', err);
        res.status(500).json({ message: 'Server Error' });
    }
};

const getContacts = async (req, res) => {
    try {
        const contacts = await Contact.find().sort({ createdAt: -1 });
        res.json(contacts);
    } catch (err) {
        res.status(500).json({ message: 'Server Error' });
    }
};

module.exports = { submitContact, getContacts };