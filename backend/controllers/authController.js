import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";

const makeToken = (id) => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || "7d" });
const safeUser = (u) => ({ id: u._id, firstName: u.firstName, lastName: u.lastName, email: u.email, username: u.username, role: u.role });

export async function register(req, res, next) {
  try {
    const { firstName, lastName, email, username, password } = req.body;
    if (![firstName, lastName, email, username, password].every(v => typeof v === "string" && v.trim())) return res.status(400).json({ message: "All fields are required." });
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return res.status(400).json({ message: "Invalid email address." });
    if (!/^[a-zA-Z0-9_]{3,20}$/.test(username)) return res.status(400).json({ message: "Username must contain 3–20 letters, numbers or underscores." });
    if (password.length < 8) return res.status(400).json({ message: "Password must be at least 8 characters." });
    const exists = await User.findOne({ $or: [{ email: email.toLowerCase() }, { username: username.toLowerCase() }] });
    if (exists) return res.status(409).json({ message: "Email or username is already registered." });
    const user = await User.create({ firstName, lastName, email, username, password: await bcrypt.hash(password, 12) });
    res.status(201).json({ ...safeUser(user), message: "Account created successfully." });
  } catch (e) { next(e); }
}

export async function login(req, res, next) {
  try {
    const { username, password } = req.body;
    if (!username || !password) return res.status(400).json({ message: "Username and password are required." });
    const user = await User.findOne({ username: username.toLowerCase() }).select("+password");
    if (!user || !(await bcrypt.compare(password, user.password))) return res.status(401).json({ message: "Invalid username or password." });
    if (!user.isActive) return res.status(403).json({ message: "Account is disabled." });
    res.json({ ...safeUser(user), accessToken: makeToken(user._id) });
  } catch (e) { next(e); }
}

export async function me(req, res) {
  res.json(safeUser(req.user));
}
