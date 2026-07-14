const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect(
    "mongodb://sanjaysanthosh411_db_user:sanjaymongo@ac-cau8tnt-shard-00-00.oizbpqu.mongodb.net:27017,ac-cau8tnt-shard-00-01.oizbpqu.mongodb.net:27017,ac-cau8tnt-shard-00-02.oizbpqu.mongodb.net:27017/labdb?ssl=true&replicaSet=atlas-11v5dq-shard-0&authSource=admin&retryWrites=true&w=majority&appName=Cluster0"
)
    .then(() => {
        console.log("MongoDB Connected");
    })
    .catch((error) => {
        console.log(error);
    });

// EV Charging Booking Schema
const Booking = mongoose.model(
    "Booking",
    new mongoose.Schema({
        booking_id: String,
        owner_name: String,
        email: String,
        phone: String,
        vehicle_registration_number: String,
        vehicle_brand: String,
        vehicle_model: String,
        battery_capacity: Number,
        connector_type: String,
        charging_date: String,
        time_slot: String,
        estimated_units: Number,
        charging_bay_number: String
    })
);

// Test API
app.get("/test", (req, res) => {
    res.send("Server Running");
});

// View All Bookings
app.get("/view-booking", async (req, res) => {
    try {
        const data = await Booking.find();

        res.json(data);
    } catch (error) {
        res.json({
            status: "error",
            message: error.message
        });
    }
});

// Add Booking
app.post("/add-booking", async (req, res) => {
    try {
        await Booking.create(req.body);

        res.json({
            status: "success",
            message: "Booking Added Successfully"
        });
    } catch (error) {
        res.json({
            status: "error",
            message: error.message
        });
    }
});

// Start Server
app.listen(3000, () => {
    console.log("Server Started");
});