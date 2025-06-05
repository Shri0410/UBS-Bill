import mongoose from "mongoose";

const icecreamDemoSchema = new mongoose.Schema({
  ownerName: { type: String, required: true },
  restaurantName: { type: String, required: true },
  email: { type: String, required: true },
  contactNumber: { type: String, required: true },
  restaurantAddress: { type: String, required: true }
}, {
  timestamps: true
});

const IcecreamDemo = mongoose.model("IcecreamDemo", icecreamDemoSchema);
export default IcecreamDemo;
