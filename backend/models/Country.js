import mongoose from "mongoose";
const schema = new mongoose.Schema({
  id: { type: String, required: true, unique: true, lowercase: true },
  name: { type: String, required: true },
  flag: String,
  categories: [String],
  purpose: String,
  processing: String,
  fee: Number
}, { timestamps: true });
export default mongoose.model("Country", schema);
