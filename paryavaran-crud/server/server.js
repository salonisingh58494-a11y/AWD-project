const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json()); // Parse JSON request body

// ------------------ MongoDB Connection ------------------
mongoose.connect("mongodb://127.0.0.1:27017/paryavaran", {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
.then(() => console.log("MongoDB connected"))
.catch(err => console.log("MongoDB connection error:", err));

// ------------------ User Schema ------------------
const userSchema = new mongoose.Schema({
    firstName: String,
    lastName: String,
    email: String,
    address: String,
    contact: String,
    city: String,
    state: String,
    password: String
});

const User = mongoose.model("User", userSchema);

// ------------------ CRUD Routes ------------------

// Create User
app.post("/api/profile", async (req, res) => {
    try {
        console.log("Request body received:", req.body);
        const user = new User(req.body);
        await user.save();
        res.status(201).json(user);
    } catch (err) {
        console.error("Backend error:", err.message);
        res.status(400).json({ error: err.message });
    }
});


// Read All Users
app.get("/api/profile", async (req, res) => {
    try {
        const users = await User.find();
        res.json(users);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Read Single User
app.get("/api/profile/:id", async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        res.json(user);
    } catch (err) {
        res.status(404).json({ error: "User not found" });
    }
});

// Update User
app.put("/api/profile/:id", async (req, res) => {
    try {
        const user = await User.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(user);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// Delete User
app.delete("/api/profile/:id", async (req, res) => {
    try {
        await User.findByIdAndDelete(req.params.id);
        res.json({ message: "User deleted successfully" });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// ------------------ Start Server ------------------
const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));

