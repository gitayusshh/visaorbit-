import mongoose from "mongoose";
const documentSchema = new mongoose.Schema({
  originalName: String,
  filename: String,
  path: String,
  mimetype: String,
  size: Number
}, { _id: false });
const applicationSchema = new mongoose.Schema({
  applicationId: { type: String, unique: true, index: true },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null, index: true },
  fullName: { type: String, required: true, trim: true },
  email: { type: String, required: true, lowercase: true, trim: true },
  phone: { type: String, required: true },
  dob: { type: Date, required: true },
  passportNumber: { type: String, required: true, uppercase: true, trim: true },
  country: { type: String, required: true },
  visaType: { type: String, required: true },
  purposeOfTravel: { type: String, required: true },
  numberOfTravelers: { type: Number, min: 1, max: 20, default: 1 },
  travelDate: { type: Date, required: true },
  returnDate: { type: Date, required: true },
  documents: {
    passport: documentSchema,
    photograph: documentSchema,
    bankStatement: documentSchema,
    supportingDocument: documentSchema
  },
  status: { type: String, enum: ["Submitted", "Documents Verification", "Documents Verified", "Under Review", "Approved", "Rejected", "Completed"], default: "Submitted" },
  latestUpdate: { type: String, default: "Application submitted successfully." },
  statusHistory: [{ status: String, note: String, updatedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" }, createdAt: { type: Date, default: Date.now } }]
}, { timestamps: true });
applicationSchema.index({ fullName: "text", email: "text", country: "text", visaType: "text" });
export default mongoose.model("Application", applicationSchema);
