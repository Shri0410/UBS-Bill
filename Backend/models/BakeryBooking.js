import mongoose from "mongoose";

const bakeryBookingSchema = new mongoose.Schema({
  ownerName: { type: String, required: true },
  restaurantName: { type: String, required: true },
  email: { type: String, required: true },
  contactNumber: { type: String, required: true },
  restaurantAddress: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

const BakeryBooking = mongoose.model("BakeryBooking", bakeryBookingSchema);
export default BakeryBooking;
