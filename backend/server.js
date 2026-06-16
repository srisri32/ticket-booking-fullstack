const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// ✅ Connect to MySQL
const db = mysql.createConnection({
    host: "localhost",
    user: "root", // your MySQL username
    password: "root", // your MySQL password
    database: "ticketbooking"
});

// Route: Save booking
app.post("/book", (req, res) => {
    const { name, dept, tickets } = req.body;
    const sql = "INSERT INTO bookings (name, dept, tickets) VALUES (?, ?, ?)";
    db.query(sql, [name, dept, tickets], (err, result) => {
        if (err) return res.status(500).json({ error: "Failed to save booking" });
        res.json({ message: "Booking saved successfully!" });
    });
});

// Route: Get all bookings
app.get("/bookings", (req, res) => {
    const sql = "SELECT * FROM bookings";
    db.query(sql, (err, results) => {
        if (err) return res.status(500).json({ error: "Failed to fetch bookings" });
        res.json(results);
    });
});

// Start server
app.listen(5000, () => {
    console.log("Backend running on http://localhost:5000");
});