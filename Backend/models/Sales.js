// models/Sales.js
import mongoose from "mongoose";

const salesSchema = new mongoose.Schema({
  name: { type: String, required: true },
  contact: { type: String, required: true },
  email: { type: String, required: true },
  experience: { type: String, required: true },
  about: { type: String },
}, { timestamps: true });

const Sales = mongoose.model("Sales", salesSchema);

export default Sales;
