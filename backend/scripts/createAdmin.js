import "dotenv/config";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import User from "../models/User.js";

await mongoose.connect(process.env.MONGODB_URI);
const username = (process.env.ADMIN_USERNAME || "").trim().toLowerCase();
const email = (process.env.ADMIN_EMAIL || "").trim().toLowerCase();
const password = process.env.ADMIN_PASSWORD;
if (!username || !email || !password || password.length < 8 || !process.env.ADMIN_NAME?.trim()) {
  throw new Error("Set ADMIN_NAME, ADMIN_EMAIL, ADMIN_USERNAME and ADMIN_PASSWORD (at least 8 characters) in .env first.");
}
const existing = await User.findOne({ $or: [{ username }, { email }] });
if (existing) {
  existing.role = "admin";
  existing.isActive = true;
  if (existing.email !== email) existing.email = email;
  await existing.save();
  console.log("Existing account promoted to admin:", username);
} else {
  await User.create({
    firstName: process.env.ADMIN_NAME.trim(),
    lastName: "Admin",
    email,
    username,
    password: await bcrypt.hash(password, 12),
    role: "admin",
  });
  console.log("Admin account created:", username);
}
await mongoose.disconnect();
