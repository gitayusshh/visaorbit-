import ContactMessage from "../models/ContactMessage.js";
export async function createContactMessage(req, res, next) {
  try {
    const { name, email, subject, message } = req.body;
    if (![name,email,subject,message].every(v => typeof v === "string" && v.trim())) return res.status(400).json({ message: "Please fill in all fields." });
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return res.status(400).json({ message: "Invalid email address." });
    const saved = await ContactMessage.create({ name, email, subject, message });
    res.status(201).json({ message: "Message saved successfully.", id: saved._id });
  } catch (e) { next(e); }
}
