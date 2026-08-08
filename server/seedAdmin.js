require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./models/User");

const createAdmin = async () => {
    try {
        // Connect to MongoDB
        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB Connected");

        // Check if admin already exists
        const admin = await User.findOne({
            email: "admin@servicehub.com"
        });

        if (admin) {
            console.log("Admin already exists");
            process.exit();
        }

        const password = await bcrypt.hash("Admin@123", 10);

        await User.create({
            name: "Super Admin",
            email: "admin@servicehub.com",
            password,
            role: "admin"
        });

        console.log("Admin Created Successfully");

        process.exit();

    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

createAdmin();