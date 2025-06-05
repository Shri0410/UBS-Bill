// models/JuiceryDemo.js
import mongoose from "mongoose";

const juiceryDemoSchema = new mongoose.Schema({
  ownerName: { type: String, required: true },
  restaurantName: { type: String, required: true },
  email: { type: String, required: true },
  contactNumber: { type: String, required: true },
  restaurantAddress: { type: String, required: true },
}, {
  timestamps: true
});

const JuiceryDemo = mongoose.model("JuiceryDemo", juiceryDemoSchema);
export default JuiceryDemo;
