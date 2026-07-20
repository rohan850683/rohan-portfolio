// Run with: npm run seed:admin
require("dotenv").config();
const mongoose = require("mongoose");
const Admin = require("../models/Admin");

(async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    const existing = await Admin.findOne({ email: process.env.ADMIN_EMAIL });
    if (existing) {
      console.log(`Admin already exists for ${process.env.ADMIN_EMAIL}`);
      process.exit(0);
    }
const admin = await Admin.create({
  email: process.env.ADMIN_EMAIL,
  password: process.env.ADMIN_PASSWORD,
  name: "Rohan",
});

    console.log(`Admin created: ${admin.email}`);
    console.log("You can now log in to the admin dashboard with this email and the password from your .env file.");
    process.exit(0);
  } catch (error) {
    console.error("Seeding failed:", error.message);
    process.exit(1);
  }
})();
