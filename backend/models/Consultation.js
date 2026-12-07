import mongoose from "mongoose";
const schema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null, index: true },
  fullName: { type: String, required: true, trim: true },
  email: { type: String, required: true, lowercase: true, trim: true },
  phone: { type: String, required: true },
  country: { type: String, required: true },
  visaType: { type: String, required: true },
  date: { type: String, required: true },
  time: { type: String, required: true },
  mode: { type: String, enum: ["Online", "Offline"], default: "Online" },
  status: { type: String, enum: ["Pending", "Confirmed", "Declined", "Cancelled"], default: "Pending" },
  latestUpdate: { type: String, default: "Consultation request is awaiting confirmation." },
  confirmedByAdmin: { type: Boolean, default: false }
}, { timestamps: true });
schema.index({ date: 1, time: 1, mode: 1 });
export default mongoose.model("Consultation", schema);
