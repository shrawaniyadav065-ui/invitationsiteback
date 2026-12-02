const User = require("../models/user");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// ================= REGISTER =================
const registerUser = async (req, res) => {
    try {
        const { name, fullname, phone, email, password, city } = req.body;

        if (!email || !password) {
            return res.status(400).json({ success: false, message: "Email and Password required" });
        }

        const existing = await User.findOne({ email: email.toLowerCase() });
        if (existing) {
            return res.status(400).json({ success: false, message: "Email already exists" });
        }

        const hashed = await bcrypt.hash(password, 10);

        const newUser = await User.create({
            name: name || fullname,
            fullname: fullname || name,
            phone: phone || "",
            email: email.toLowerCase(),
            password: hashed,
            city: city || "Satara",
            role: "user"
        });

        res.status(201).json({
            success: true,
            message: "User created",
            user: {
                id: newUser._id,
                name: newUser.name,
                email: newUser.email,
                phone: newUser.phone,
                city: newUser.city,
                role: newUser.role
            }
        });

    } catch (error) {
        console.log('REAL BACKEND ERROR:', error);
        res.status(500).json({ success: false, message: error.message });
    }
};

// ================= LOGIN =================
const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ success: false, message: "Email and Password are required" });
        }

        const user = await User.findOne({ email: email.toLowerCase() });
        if (!user) {
            return res.status(404).json({ success: false, message: "Invalid email or password" });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({ success: false, message: "Invalid email or password" });
        }

        const token = jwt.sign(
            { id: user._id.toString(), email: user.email, role: user.role },
            process.env.JWT_SECRET || "ecoshop-secret",
            { expiresIn: "1d" }
        );

        res.status(200).json({
            success: true,
            message: "Login successful",
            token: token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                phone: user.phone,
                city: user.city,
                role: user.role
            }
        });

    } catch (error) {
        console.log("Login Error:", error);
        res.status(500).json({ success: false, message: "Server error during login" });
    }
};

// ================= GET ALL USERS =================
const allUsers = async (req, res) => {
    try {
        const users = await User.find().select("-password");
        res.status(200).json({ success: true, users: users });
    } catch (error) {
        res.status(500).json({ success: false, message: "Server error during fetch" });
    }
};

// ================= SEARCH USER =================
const searchUser = async (req, res) => {
    try {
        const { q } = req.query;
        if (!q) {
            return res.status(400).json({ success: false, message: "Search query required" });
        }
        const users = await User.find({
            $or: [
                { name: { $regex: q, $options: "i" } },
                { email: { $regex: q, $options: "i" } }
            ]
        }).select("-password");

        res.status(200).json({ success: true, users: users });
    } catch (error) {
        console.log('REAL BACKEND ERROR:', error);
        res.status(500).json({ success: false, message: error.message });
    }
};

// ================= EXPORT - SAGLYAT MAHATVACHA =================
// Var je nav dile tech khali pan tech pahije - dusra nav taku nako
module.exports = {
    registerUser,
    loginUser,
    allUsers,
    searchUser
};