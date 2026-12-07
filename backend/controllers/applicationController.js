import Application from "../models/Application.js";
import Country from "../models/Country.js";
import countryCatalogue from "../data/countries.json" with { type: "json" };

const countryById = new Map(countryCatalogue.map((country) => [country.id, country]));
const countryByName = new Map(countryCatalogue.map((country) => [country.name.toLowerCase(), country]));
const fileInfo = (file) => file ? { originalName: file.originalname, filename: file.filename, path: file.filename, mimetype: file.mimetype, size: file.size } : undefined;

export async function createApplication(req, res, next) {
  try {
    const b = req.body;
    const required = ["fullName","email","phone","dob","passportNumber","country","visaType","purposeOfTravel","travelDate","returnDate"];
    if (required.some(k => !String(b[k] || "").trim())) return res.status(400).json({ message: "Please complete all required application fields." });
    if (!/^[6-9]\d{9}$/.test(b.phone)) return res.status(400).json({ message: "Please enter a valid 10-digit phone number." });
    if (!/^[A-Z0-9]{6,12}$/i.test(b.passportNumber)) return res.status(400).json({ message: "Invalid passport number." });
    const submittedCountry = String(b.country || "").trim();
    const countryFromCatalogue =
      countryById.get(submittedCountry.toLowerCase()) ||
      countryByName.get(submittedCountry.toLowerCase());
    const countryFromDatabase = await Country.findOne({ id: submittedCountry.toLowerCase() }).lean();
    const matchedCountry = countryFromDatabase || countryFromCatalogue;
    if (!matchedCountry || !matchedCountry.categories?.includes(String(b.visaType).trim())) {
      return res.status(400).json({ message: "Invalid country or visa category. Please select a valid country and category." });
    }
    b.country = matchedCountry.id;
    const travelDate = new Date(b.travelDate), returnDate = new Date(b.returnDate), dob = new Date(b.dob);
    if ([travelDate, returnDate, dob].some(d => Number.isNaN(d.getTime())) || returnDate < travelDate || dob >= new Date()) return res.status(400).json({ message: "Please check your travel dates and date of birth." });
    const count = Number(b.numberOfTravelers || 1);
    if (!Number.isInteger(count) || count < 1 || count > 20) return res.status(400).json({ message: "Number of travelers must be between 1 and 20." });
    const files = req.files || {};
    if (!files.passport?.[0] || !files.photograph?.[0] || !files.bankStatement?.[0]) return res.status(400).json({ message: "Passport, photograph and bank statement documents are required." });
    const applicationId = `VC-${Date.now()}-${Math.random().toString(36).slice(2,6).toUpperCase()}`;
    const application = await Application.create({
      applicationId, userId: req.user?._id || null, ...b,
      email: b.email.toLowerCase(), passportNumber: b.passportNumber.toUpperCase(),
      numberOfTravelers: count, dob, travelDate, returnDate,
      documents: {
        passport: fileInfo(files.passport?.[0]),
        photograph: fileInfo(files.photograph?.[0]),
        bankStatement: fileInfo(files.bankStatement?.[0]),
        supportingDocument: fileInfo(files.supportingDocument?.[0])
      },
      statusHistory: [{ status: "Submitted", note: "Application submitted successfully.", updatedBy: req.user?._id }]
    });
    res.status(201).json({ message: "Application submitted successfully.", application });
  } catch (e) { next(e); }
}

export async function getMyApplications(req, res, next) {
  try {
    const applications = await Application.find({ userId: req.user._id }).sort({ createdAt: -1 });
    res.json({ applications });
  } catch (e) { next(e); }
}

export async function trackApplication(req, res, next) {
  try {
    const term = req.query.q?.trim();
    if (!term) return res.status(400).json({ message: "Enter an application ID, applicant name, country or visa type." });
    const query = {
      $or: [
        { applicationId: new RegExp(term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i") },
        { fullName: new RegExp(term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i") },
        { country: new RegExp(term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i") },
        { visaType: new RegExp(term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i") }
      ]
    };
    if (req.user?.role !== "admin") query.userId = req.user?._id;
    const applications = await Application.find(query).select("-passportNumber -documents").sort({ createdAt: -1 }).limit(20);
    res.json({ applications });
  } catch (e) { next(e); }
}
