import countryCatalogue from "../data/countries.json" with { type: "json" };
import Consultation from "../models/Consultation.js";
const slots = ["09:00","10:00","11:00","12:00","14:00","15:00","16:00","17:00"];

export async function createConsultation(req, res, next) {
  try {
    const b = req.body;
    if (!["fullName","email","phone","country","visaType","date","time"].every(k => String(b[k] || "").trim())) return res.status(400).json({ message: "All required fields must be filled." });
    const selectedCountry = countryCatalogue.find((country) => country.id === String(b.country).toLowerCase());
    if (!selectedCountry || !selectedCountry.categories.includes(String(b.visaType).trim())) {
      return res.status(400).json({ message: "Please select a valid country and visa category." });
    }
    if (!/^[6-9]\d{9}$/.test(b.phone)) return res.status(400).json({ message: "Please enter a valid 10-digit phone number." });
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(b.email)) return res.status(400).json({ message: "Invalid email address." });
    if (!slots.includes(b.time) || !["Online","Offline"].includes(b.mode || "Online")) return res.status(400).json({ message: "Invalid consultation slot or mode." });
    const when = new Date(`${b.date}T${b.time}:00`);
    if (Number.isNaN(when.getTime()) || when <= new Date()) return res.status(400).json({ message: "Choose a future consultation time." });
    const existing = await Consultation.findOne({ date: b.date, time: b.time, mode: b.mode || "Online", status: { $nin: ["Declined","Cancelled"] } });
    if (existing) return res.status(409).json({ message: "This consultation slot is already booked." });
    const booking = await Consultation.create({ ...b, mode: b.mode || "Online", userId: req.user?._id || null });
    res.status(201).json({ message: "Consultation request submitted.", booking });
  } catch (e) { next(e); }
}
export async function getMyConsultations(req, res, next) {
  try { res.json({ bookings: await Consultation.find({ userId: req.user._id }).sort({ date: 1, time: 1 }) }); }
  catch (e) { next(e); }
}
