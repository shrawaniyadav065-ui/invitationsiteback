const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const feedbackController = require('./contactroutes');
const feedbackController = require('./feedbackroutes');
const feedbackController = require('./userRoutes');


dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

// 👆 FILE CHA NAV EXACT BAGH - Tuza file userRoutes.js asel tar hech lih
const userRoutes = require("./routes/userRoutes");

mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("Connected to Database"))
    .catch((err) => console.log("Problem", err));

// 👆 ITHE /api/users CH PAHIJE - 's' visru nako
app.use("/api/users", userRoutes);
app.use('/api/contact', contactRoutes);
app.use('/api/feedback', feedbackRoutes);
;

app.listen(5000, () => console.log("Server running on port 5000"));
